#!/usr/bin/env python3
"""
X1miyaStudio Cloud YouTube Radar
Runs on GitHub Actions (and locally for dry-run testing) using YouTube Data API v3.

Pipeline:
  1. Re-checks existing commentQueue in data/radar-state.json and prunes videos that
     already received a studio comment (or have comments disabled).
  2. Searches YouTube via search.list (order=date, publishedAfter) across studio queries.
  3. Filters out videos already in data/community.json, data/radar-state.json,
     videos from studio's own channels, and pre-studio videos (< 2023-03-23).
  4. Fetches full snippets & statistics via videos.list (1 quota unit per 50 videos).
  5. Classifies HIGH (URL/slug/brand match) vs MEDIUM (title match).
  6. Checks commentThreads.list (1 quota unit per video) to see if @X1miya /
     @X1miyaStudio / @ChaoticX1miya already commented.
  7. Optionally drafts a natural anti-AI-slop comment via Gemini API (if GEMINI_API_KEY is set).
  8. Sends clean Telegram moderation cards (no raw base64 block!) with inline buttons
     handled by X1miyaStudio-Site-Worker (`radar:add:<vid>`, `radar:queue:<vid>`, `radar:ignore:<vid>`).
"""

import argparse
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COMMUNITY_JSON = ROOT / "data" / "community.json"
RADAR_STATE_JSON = ROOT / "data" / "radar-state.json"

STUDIO_FOUNDING_DATE = "2023-03-23"
PREVIEW_DELIMITER = "────────────────────"
DEFAULT_GEMINI_MODEL = "gemini-4-hydrogen"
GEMINI_FALLBACK_MODELS = [
    "gemini-4-hydrogen",
    "gemini-3.5-flash-lite",
    "gemini-3.1-flash-lite",
    "gemini-3-flash-preview",
]

MY_CHANNELS = {
    "UCs6BaQB3Su290GD9frFH3qg": "@X1miya",
    "UCTiZmnExCmPvN1hgSzDN0gg": "@X1miyaStudio",
    "UCDlVdhc4affhwTngHNXIJIw": "@ChaoticX1miya",
}

# 16 clean queries without `|` or rigid quotes (YouTube Search API v3 breaks
# Russian morphology on quotes and breaks publishedAfter/order=date on `|`).
# 1,600 quota units/run = 3,200/day at 2 runs/day out of 40,000 daily quota (8%).
MIN_LOOKBACK_DAYS = 7

SEARCH_QUERIES = [
    "X1miyaStudio",
    "ХимияСтудио",
    "X1miya майнкрафт",
    "угадай по голосу майнкрафт",
    "угадай майнкрафтера по голосу",
    "угадай по фото майнкрафт",
    "угадай майнкрафтера по фото",
    '"Secret Hidden Buttons" minecraft',
    "Симулятор шахтера майнкрафт карта",
    "Симулятор флеша майнкрафт карта",
    "Симулятор лесоруба майнкрафт карта",
    "Симулятор муравья майнкрафт карта",
    "Эффект Манделы майнкрафт карта",
    "SalvationPoint minecraft",
    "Visual Drops Cosmetics minecraft",
    "Better Blast Furnace datapack minecraft",
]

# Matched strictly inside minecraft-inside.ru URLs to prevent false matches on random numbers
MCI_ID_TO_PROJECT = {
    "165529": "guess-voice-1",
    "166817": "guess-voice-2",
    "168990": "guess-voice-3",
    "169045": "guess-photo-1",
    "166663": "secret-hidden-buttons",
    "168088": "combination",
    "167340": "flash-simulator",
    "166697": "lumberjack-simulator",
    "165901": "miner-simulator",
    "166802": "ant-simulator",
    "171857": "mandela-effect",
    "172397": "salvation-point",
    "179066": "better-blast-furnace",
    "194873": "vdac",
    "197322": "lactose",
    "197777": "acid-rain",
    "197778": "artisans-sockets",
    "197779": "quickstack-plus",
    "197780": "explosion-item",
    "166590": "pvp-colors-64",
    "168542": "warden-to-lukas",
}

STRONG_SLUG_SIGNATURES = {
    "secret-hidden-buttons": "secret-hidden-buttons",
    "worlds/combination": "combination",
    "better-blast-furnace": "better-blast-furnace",
    "visual-drops-and-cosmetics": "vdac",
    "visual-drops-cosmetics": "vdac",
    "explosion-item": "explosion-item",
    "lactose-intolerance": "lactose",
    "better-furnaces-bedrock": "bedrock-furnaces-id",
    "ugadayu-maynkraftera-po-golosu": "guess-voice-1",
    "ugaday-maynkraftera-po-golosu.-chast-2": "guess-voice-2",
    "ugaday-maynkraftera-po-golosu-chast-3": "guess-voice-3",
    "ugaday-maynkraftera-po-foto-chast-1": "guess-photo-1",
    "x1miyastudio.github.io": "studio-general",
    "minecraft-inside.ru/user/x1miyastudio": "studio-general",
    "modrinth.com/organization/x1miyastudio": "studio-general",
    "curseforge.com/members/x1miyastudio": "studio-general",
}

PROJECT_INFO = {
    "guess-voice-1": {
        "title": "Угадай майнкрафтера по голосу — Часть 1",
        "hint": "Доступен ремастер V3.0 под Java 1.21.11 без OptiFine (30 уровней, 90 ютуберов, 3D-радио).",
    },
    "guess-voice-2": {
        "title": "Угадай майнкрафтера по голосу — Часть 2",
        "hint": "Карта на 1.16.5; студия готовит ремастер V3.0 под 1.21.11.",
    },
    "guess-voice-3": {
        "title": "Угадай майнкрафтера по голосу — Часть 3",
        "hint": "Карта на 1.19.2 с босс-ареной; в разработке реворк V2.0 под 1.21.11 до 50 уровней.",
    },
    "guess-photo-1": {
        "title": "Угадай майнкрафтера по фото — Часть 1",
        "hint": "Выпущен ремастер V3.0 под 1.21.11 без OptiFine (30 уровней, голокарточки вместо кнопок, 5 пасхалок и боссфайт).",
    },
    "secret-hidden-buttons": {
        "title": "Secret Hidden Buttons",
        "hint": "Обновлена до v2.2.1 под Java 1.21.11 (официальные EN + RU версии, 5 паков Animated Java).",
    },
    "combination": {
        "title": "Комбинация",
        "hint": "Актуальная версия v1.2.1 под Java 1.21.11 (EN + RU).",
    },
    "flash-simulator": {
        "title": "Симулятор Флеша",
        "hint": "Версия 1.16.5 выпущена; V2.0 на финальной полировке.",
    },
    "lumberjack-simulator": {
        "title": "Симулятор лесоруба",
        "hint": "Версия 1.20.4 выпущена; V2.0 в разработке.",
    },
    "miner-simulator": {
        "title": "Симулятор шахтёра",
        "hint": "Версия 1.20.4 выпущена; планируется крупное обновление V4.0.",
    },
    "ant-simulator": {
        "title": "Симулятор муравья",
        "hint": "Версия 1.16.5 выпущена; V2.0 перезапускается под 1.21.11 с 6 локациями.",
    },
    "mandela-effect": {
        "title": "Эффект Манделы",
        "hint": "Версия 1.20.2 выпущена; V2.0 под 1.21.11 в активной разработке.",
    },
    "salvation-point": {
        "title": "SalvationPoint",
        "hint": "Выпущена на Minecraft Java 1.20.1.",
    },
    "better-blast-furnace": {
        "title": "Better Blast Furnace",
        "hint": "Датапак на CurseForge и Minecraft Inside.",
    },
    "vdac": {
        "title": "Visual Drops & Cosmetics",
        "hint": "Датапак + ресурспак на CurseForge и Minecraft Inside.",
    },
    "explosion-item": {
        "title": "Explosion Item",
        "hint": "Датапак/мод на CurseForge и Minecraft Inside (также есть версия для Bedrock).",
    },
    "lactose": {
        "title": "Lactose Intolerance",
        "hint": "Датапак/мод на CurseForge и Minecraft Inside (также есть версия для Bedrock).",
    },
    "acid-rain": {
        "title": "Acid Rain (Кислотный дождь)",
        "hint": "Датапак/мод на Minecraft Inside и аддон для Bedrock.",
    },
    "artisans-sockets": {
        "title": "Artisan's Sockets",
        "hint": "Датапак/мод на Minecraft Inside и аддон для Bedrock.",
    },
    "quickstack-plus": {
        "title": "QuickStack+",
        "hint": "Датапак/мод на Minecraft Inside и аддон для Bedrock.",
    },
    "bedrock-furnaces-id": {
        "title": "Better Furnaces (Bedrock)",
        "hint": "Аддон для Minecraft Bedrock на CurseForge.",
    },
    "pvp-colors-64": {
        "title": "Ресурспаки всех цветов [64x64]",
        "hint": "Набор PvP-ресурспаков на Minecraft Inside.",
    },
    "warden-to-lukas": {
        "title": "Warden to Lukas",
        "hint": "Ресурспак на Minecraft Inside.",
    },
}


def http_json(url, method="GET", headers=None, payload=None, timeout=20):
    hdrs = {"User-Agent": "X1miyaStudio-YTRadar/1.1", **(headers or {})}
    data = None
    if payload is not None:
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        hdrs.setdefault("Content-Type", "application/json; charset=utf-8")
    req = urllib.request.Request(url, data=data, headers=hdrs, method=method)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def get_oauth_access_token(token_path):
    with open(token_path, encoding="utf-8") as f:
        tok = json.load(f)
    expiry_raw = tok.get("expiry")
    if expiry_raw and tok.get("token"):
        try:
            exp = datetime.fromisoformat(expiry_raw.replace("Z", "+00:00"))
            if exp.tzinfo is None:
                exp = exp.replace(tzinfo=timezone.utc)
            if exp > datetime.now(timezone.utc) + timedelta(minutes=2):
                return tok["token"]
        except Exception:
            pass
    form = urllib.parse.urlencode({
        "client_id": tok["client_id"],
        "client_secret": tok["client_secret"],
        "refresh_token": tok["refresh_token"],
        "grant_type": "refresh_token",
    }).encode("utf-8")
    req = urllib.request.Request(tok.get("token_uri", "https://oauth2.googleapis.com/token"), data=form, method="POST")
    with urllib.request.urlopen(req, timeout=15) as resp:
        res = json.loads(resp.read().decode("utf-8"))
    tok["token"] = res["access_token"]
    tok["expiry"] = (datetime.now(timezone.utc) + timedelta(seconds=int(res.get("expires_in", 3600)))).isoformat()
    with open(token_path, "w", encoding="utf-8") as f:
        json.dump(tok, f)
    return tok["token"]


class YouTubeClient:
    def __init__(self, api_key="", oauth_token=""):
        self.api_key = api_key.strip()
        self.oauth_token = oauth_token.strip()
        if not self.api_key and not self.oauth_token:
            raise RuntimeError("Neither YOUTUBE_API_KEY nor local OAuth token is configured")
        self.quota_used = 0

    def get(self, endpoint, params, quota_cost):
        q = dict(params)
        headers = {}
        if self.api_key:
            q["key"] = self.api_key
        else:
            headers["Authorization"] = f"Bearer {self.oauth_token}"
        url = f"https://www.googleapis.com/youtube/v3/{endpoint}?{urllib.parse.urlencode(q)}"
        self.quota_used += quota_cost
        return http_json(url, headers=headers)


def classify_video(snip):
    title = snip.get("title") or ""
    desc = snip.get("description") or ""
    tags = " ".join(snip.get("tags") or [])
    blob = f"{title}\n{desc}\n{tags}".lower()
    title_low = title.lower()
    has_mc = any(k in blob for k in ("майнкрафт", "minecraft", "minecrafter", "#mc"))

    reasons = []
    guessed_project = None

    for mci_id, proj in MCI_ID_TO_PROJECT.items():
        if re.search(rf"minecraft-inside\.ru/[^\s]*\b{mci_id}\b", blob):
            reasons.append(f"mci:{mci_id}")
            if not guessed_project or guessed_project == "studio-general":
                guessed_project = proj

    for slug, proj in STRONG_SLUG_SIGNATURES.items():
        if slug in blob:
            reasons.append(f"slug:{slug}")
            if not guessed_project or guessed_project == "studio-general":
                guessed_project = proj

    if "x1miyastudio" in blob or "x1miya studio" in blob:
        reasons.append("brand:x1miyastudio")
    elif re.search(r"\bx1miya\b", blob):
        reasons.append("brand:x1miya")
    elif "химиястудио" in blob or "химия студио" in blob:
        reasons.append("brand:химстудио")

    if not guessed_project or guessed_project == "studio-general":
        is_part2 = bool(re.search(r"(?:часть\s*2|2\s*часть|\bч\.?\s*2\b|\b2ч\b|\bpart\s*2\b)", blob))
        is_part3 = bool(re.search(r"(?:часть\s*3|3\s*часть|\bч\.?\s*3\b|\b3ч\b|\bpart\s*3\b)", blob))
        has_guess = bool(re.search(r"\bугад\w*", blob))
        has_person = bool(re.search(r"майнкрафтер|ютубер|блогер|игрок|стример", blob))
        if has_guess and re.search(r"по\s+фот[ок]", blob) and has_mc and has_person:
            reasons.append("title:guess-photo")
            guessed_project = "guess-photo-2" if is_part2 else "guess-photo-1"
        elif has_guess and re.search(r"по\s+голос", blob) and has_mc and has_person:
            reasons.append("title:guess-voice")
            if is_part3:
                guessed_project = "guess-voice-3"
            elif is_part2:
                guessed_project = "guess-voice-2"
            else:
                guessed_project = "guess-voice-1"
        elif "secret hidden buttons" in blob and has_mc:
            reasons.append("title:shb")
            guessed_project = "secret-hidden-buttons"
        elif "salvationpoint" in blob and has_mc:
            reasons.append("title:salvationpoint")
            guessed_project = "salvation-point"
        elif "эффект манделы" in blob and has_mc and "карт" in blob:
            reasons.append("title:mandela-effect")
            guessed_project = "mandela-effect"
        elif re.search(r"симулятор\s+шахт[её]ра", blob) and has_mc and "карт" in blob:
            reasons.append("title:miner-simulator")
            guessed_project = "miner-simulator"
        elif re.search(r"симулятор\s+фл[еэ]ша", blob) and has_mc and "карт" in blob:
            reasons.append("title:flash-simulator")
            guessed_project = "flash-simulator"
        elif re.search(r"симулятор\s+лесоруба", blob) and has_mc and "карт" in blob:
            reasons.append("title:lumberjack-simulator")
            guessed_project = "lumberjack-simulator"
        elif re.search(r"симулятор\s+муравья", blob) and has_mc and "карт" in blob:
            reasons.append("title:ant-simulator")
            guessed_project = "ant-simulator"
        elif "комбинация" in title_low and has_mc and "карт" in blob:
            reasons.append("title:combination")
            guessed_project = "combination"
        elif "visual drops" in blob and has_mc and any(w in blob for w in ("cosmetic", "vdac", "datapack", "датапак", "modrinth")):
            reasons.append("title:vdac")
            guessed_project = "vdac"
        elif "better blast furnace" in blob and has_mc and any(w in blob for w in ("datapack", "датапак", "modrinth", "minecraft-inside")):
            reasons.append("title:better-blast-furnace")
            guessed_project = "better-blast-furnace"
        elif "explosion item" in blob and has_mc and any(w in blob for w in ("datapack", "датапак", "addon", "аддон", "modrinth", "bedrock")):
            reasons.append("title:explosion-item")
            guessed_project = "explosion-item"
        elif "lactose intolerance" in blob and has_mc and any(w in blob for w in ("datapack", "датапак", "addon", "аддон", "modrinth", "bedrock")):
            reasons.append("title:lactose")
            guessed_project = "lactose"
        elif ("artisan's sockets" in blob or "artisans sockets" in blob) and has_mc:
            reasons.append("title:artisans-sockets")
            guessed_project = "artisans-sockets"
        elif "quickstack+" in blob and has_mc:
            reasons.append("title:quickstack-plus")
            guessed_project = "quickstack-plus"

    if any(r.startswith(("mci:", "slug:", "brand:")) for r in reasons):
        confidence = "HIGH"
    elif reasons:
        confidence = "MEDIUM"
    else:
        confidence = "LOW"

    return confidence, guessed_project or "unknown", list(dict.fromkeys(reasons))


def check_my_comment(yt, video_id):
    try:
        resp = yt.get(
            "commentThreads",
            {
                "part": "snippet,replies",
                "videoId": video_id,
                "maxResults": 100,
                "textFormat": "plainText",
            },
            quota_cost=1,
        )
        for th in resp.get("items") or []:
            top = ((th.get("snippet") or {}).get("topLevelComment") or {}).get("snippet") or {}
            author_id = (top.get("authorChannelId") or {}).get("value") or ""
            if author_id in MY_CHANNELS:
                return MY_CHANNELS[author_id]
            for rep in (th.get("replies") or {}).get("comments") or []:
                rs = rep.get("snippet") or {}
                r_id = (rs.get("authorChannelId") or {}).get("value") or ""
                if r_id in MY_CHANNELS:
                    return MY_CHANNELS[r_id]
        return False
    except urllib.error.HTTPError as he:
        if he.code in (403, 404):
            return "disabled"
        return "error"
    except Exception:
        return "error"


def generate_comment_draft(gemini_key, model, video_info):
    if not gemini_key:
        return ""
    proj_id = video_info["projectId"]
    proj_meta = PROJECT_INFO.get(proj_id, {})
    proj_title = proj_meta.get("title") or proj_id
    proj_hint = proj_meta.get("hint") or ""

    prompt = (
        "Ты помогаешь автору Minecraft-студии X1miyaStudio написать короткий, живой комментарий под видео ютубера, "
        "который снял ролик по проекту студии.\n"
        "ПРАВИЛА:\n"
        "- Пиши на языке видео (русский для RU, английский для EN).\n"
        "- 2–3 коротких естественных предложения, от первого лица (разработчик/студия), без ИИ-штампов, "
        "без длинных тире `—`, без фраз «уникальный опыт», «невероятное приключение», «вышел на новый уровень».\n"
        "- НЕ выдумывай конкретные события из ролика, которых нет в заголовке или описании, "
        "и не утверждай, что игрок играл в старую версию, если это не ясно из описания.\n"
        "- Если упоминаешь версию Minecraft — пиши её строго как в справке (например, 1.21.11, не сокращай).\n"
        "- БЕЗ ссылок (чтобы YouTube не кинул в спам).\n\n"
        f"Проект: {proj_title} ({proj_id})\n"
        f"Справка по проекту: {proj_hint}\n"
        f"Канал автора видео: {video_info['channel']}\n"
        f"Название видео: {video_info['title']}\n"
        f"Описание видео (фрагмент):\n{video_info['description'][:700]}\n"
    )
    chain = []
    for m in [model, *GEMINI_FALLBACK_MODELS]:
        m = (m or "").strip()
        if m and m not in chain:
            chain.append(m)

    for candidate in chain:
        url = (
            f"https://generativelanguage.googleapis.com/v1beta/models/"
            f"{urllib.parse.quote(candidate)}:generateContent?key={urllib.parse.quote(gemini_key)}"
        )
        gen_cfg = {"temperature": 0.65, "maxOutputTokens": 2048}
        if "flash-lite" in candidate:
            gen_cfg["thinkingConfig"] = {"thinkingLevel": "minimal"}
        elif candidate.startswith(("gemini-4", "gemini-3")):
            gen_cfg["thinkingConfig"] = {"thinkingLevel": "low"}
        try:
            res = http_json(
                url,
                method="POST",
                payload={
                    "contents": [{"role": "user", "parts": [{"text": prompt}]}],
                    "generationConfig": gen_cfg,
                },
                timeout=20,
            )
            parts = (((res.get("candidates") or [{}])[0].get("content") or {}).get("parts") or [])
            text = "".join(p.get("text", "") for p in parts if not p.get("thought")).strip()
            if text:
                return text[:450]
            print(f"  [gemini] WARN empty output ({candidate}) for {video_info['videoId']}")
        except urllib.error.HTTPError as he:
            err_body = he.read().decode("utf-8", errors="ignore")[:160]
            print(f"  [gemini] WARN HTTP {he.code} ({candidate}) for {video_info['videoId']}: {err_body}")
        except Exception as exc:
            print(f"  [gemini] WARN ({candidate}) for {video_info['videoId']}: {exc}")
    return ""


def send_telegram_card(bot_token, chat_id, video_info):
    vid = video_info["videoId"]
    proj_id = video_info["projectId"]
    proj_title = (PROJECT_INFO.get(proj_id) or {}).get("title") or proj_id
    conf_label = "🟢 100% НАША (HIGH)" if video_info["confidence"] == "HIGH" else "🟡 ПОХОЖЕ НА НАШУ (MEDIUM)"
    commented = video_info["commented"]
    if commented is False:
        comment_str = "❌ Нет"
    elif commented in ("disabled", "error"):
        comment_str = "⚠️ Комменты отключены/недоступны"
    else:
        comment_str = f"✅ Уже есть ({commented})"

    lines = [
        f"📡 РАДАР YOUTUBE · {conf_label}",
        PREVIEW_DELIMITER,
        f"Проект: {proj_title} ({proj_id})",
        f"Канал: {video_info['channel']}",
        f"Видео: {video_info['title']}",
        f"Дата: {video_info['publishedAt']} · Просмотров: {video_info['viewCount']}",
        f"Коммент студии: {comment_str}",
        f"Совпадение: {', '.join(video_info['reasons'])}",
        f"Ссылка: https://www.youtube.com/watch?v={vid}",
    ]
    if video_info.get("draft"):
        lines.extend(["", "💬 Черновик коммента:", video_info["draft"]])

    row1 = []
    if proj_id != "unknown":
        row1.append({"text": "➕ На сайт", "callback_data": f"radar:add:{vid}"})
    if commented is False:
        row1.append({"text": "💬 В очередь комментов", "callback_data": f"radar:queue:{vid}"})
    keyboard = []
    if row1:
        keyboard.append(row1)
    keyboard.append([{"text": "⏭ Игнор навсегда", "callback_data": f"radar:ignore:{vid}"}])

    res = http_json(
        f"https://api.telegram.org/bot{bot_token}/sendMessage",
        method="POST",
        payload={
            "chat_id": int(chat_id),
            "text": "\n".join(lines),
            "disable_web_page_preview": False,
            "reply_markup": {"inline_keyboard": keyboard},
        },
        timeout=20,
    )
    if not res.get("ok"):
        raise RuntimeError(f"Telegram sendMessage failed: {res}")


def prune_comment_queue(yt, state, dry_run=False):
    """Re-checks queued videos and drops any that already have a studio comment."""
    queue = state.get("commentQueue") or []
    if not queue:
        return 0
    seen = state.setdefault("seen", {})
    kept = []
    pruned = 0
    for q in queue:
        vid = q.get("videoId")
        if not vid:
            continue
        status = check_my_comment(yt, vid)
        if status not in (False, "error"):
            pruned += 1
            print(f"  [queue-prune] {vid} ({q.get('channel')}) -> {status}")
            if not dry_run:
                entry = seen.setdefault(vid, {})
                if status == "disabled":
                    entry["status"] = "disabled"
                else:
                    entry["status"] = "commented"
                    entry["commented"] = True
                    entry["commentedBy"] = status
        else:
            kept.append(q)
    if not dry_run and pruned:
        state["commentQueue"] = kept
    return pruned


def load_json(path, default):
    if not path.exists():
        return default
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def compute_published_after(state, lookback_days_arg):
    now = datetime.now(timezone.utc)
    if lookback_days_arg is not None:
        dt = now - timedelta(days=max(1, int(lookback_days_arg)))
        return dt.strftime("%Y-%m-%dT%H:%M:%SZ")
    floor_dt = now - timedelta(days=MIN_LOOKBACK_DAYS)
    last_run = state.get("lastRunAt")
    if last_run:
        try:
            dt = datetime.fromisoformat(last_run.replace("Z", "+00:00")) - timedelta(hours=12)
            # Always scan at least MIN_LOOKBACK_DAYS back to catch delayed YouTube Search indexing
            dt = min(dt, floor_dt)
            return dt.strftime("%Y-%m-%dT%H:%M:%SZ")
        except Exception:
            pass
    dt = now - timedelta(days=14)
    return dt.strftime("%Y-%m-%dT%H:%M:%SZ")


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")

    parser = argparse.ArgumentParser(description="X1miyaStudio Cloud YouTube Radar")
    parser.add_argument("--lookback-days", type=int, default=None, help="Override lookback window in days")
    parser.add_argument("--max-notify", type=int, default=8, help="Max Telegram notifications per run")
    parser.add_argument("--dry-run", action="store_true", help="Do not send Telegram messages or write radar-state.json")
    parser.add_argument("--local-token", default="", help="Optional OAuth token JSON path for local runs without YOUTUBE_API_KEY")
    args = parser.parse_args()

    api_key = os.environ.get("YOUTUBE_API_KEY", "").strip()
    oauth_token = ""
    token_path = args.local_token or os.environ.get("YT_OAUTH_TOKEN_PATH", "").strip()
    if not api_key and token_path:
        oauth_token = get_oauth_access_token(token_path)

    yt = YouTubeClient(api_key=api_key, oauth_token=oauth_token)
    tg_token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
    tg_chat_id = os.environ.get("TELEGRAM_ADMIN_CHAT_ID", "1256337585").strip() or "1256337585"
    gemini_key = os.environ.get("GEMINI_API_KEY", "").strip()
    gemini_model = os.environ.get("GEMINI_MODEL", DEFAULT_GEMINI_MODEL).strip() or DEFAULT_GEMINI_MODEL

    community = load_json(COMMUNITY_JSON, {"playthroughs": []})
    known_community_ids = {p.get("videoId") for p in community.get("playthroughs", []) if p.get("videoId")}

    state = load_json(RADAR_STATE_JSON, {"version": 1, "lastRunAt": None, "seen": {}, "commentQueue": []})
    seen = state.setdefault("seen", {})

    pruned = prune_comment_queue(yt, state, dry_run=args.dry_run)
    if pruned:
        print(f"Pruned {pruned} already-commented video(s) from commentQueue.")

    published_after = compute_published_after(state, args.lookback_days)
    print(f"Radar scan window: publishedAfter={published_after} | known_community={len(known_community_ids)} | seen={len(seen)}")

    candidate_ids = []
    cand_set = set()
    for q in SEARCH_QUERIES:
        try:
            resp = yt.get(
                "search",
                {
                    "part": "snippet",
                    "type": "video",
                    "order": "date",
                    "maxResults": 25,
                    "publishedAfter": published_after,
                    "q": q,
                },
                quota_cost=100,
            )
            hits = resp.get("items") or []
            new_cnt = 0
            for it in hits:
                vid = (it.get("id") or {}).get("videoId")
                ch_id = (it.get("snippet") or {}).get("channelId") or ""
                if not vid or ch_id in MY_CHANNELS:
                    continue
                if vid in known_community_ids or vid in seen or vid in cand_set:
                    continue
                cand_set.add(vid)
                candidate_ids.append(vid)
                new_cnt += 1
            print(f"  [search] {q[:45]:45s} -> {len(hits):2d} hits, {new_cnt:2d} new")
        except Exception as exc:
            print(f"  [search] WARN '{q}': {exc}")

    print(f"Unique unseen candidates: {len(candidate_ids)}")

    matched = []
    for i in range(0, len(candidate_ids), 50):
        batch = candidate_ids[i : i + 50]
        resp = yt.get(
            "videos",
            {"part": "snippet,statistics", "id": ",".join(batch)},
            quota_cost=1,
        )
        for item in resp.get("items") or []:
            vid = item.get("id")
            snip = item.get("snippet") or {}
            stats = item.get("statistics") or {}
            ch_id = snip.get("channelId") or ""
            pub_date = (snip.get("publishedAt") or "")[:10]
            if not vid or ch_id in MY_CHANNELS or pub_date < STUDIO_FOUNDING_DATE:
                continue
            conf, proj, reasons = classify_video(snip)
            if conf in ("HIGH", "MEDIUM"):
                matched.append({
                    "videoId": vid,
                    "confidence": conf,
                    "projectId": proj,
                    "reasons": reasons,
                    "title": snip.get("title") or "",
                    "description": snip.get("description") or "",
                    "channel": snip.get("channelTitle") or "YouTube",
                    "channelId": ch_id,
                    "publishedAt": pub_date,
                    "viewCount": int(stats.get("viewCount") or 0),
                })

    # Prioritize HIGH first, newest first within each tier
    matched.sort(key=lambda x: x["publishedAt"], reverse=True)
    matched.sort(key=lambda x: 0 if x["confidence"] == "HIGH" else 1)

    print(f"Matched HIGH/MEDIUM: {len(matched)}")

    notified_count = 0
    now_iso = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    for m in matched:
        if notified_count >= args.max_notify:
            print(f"Reached --max-notify={args.max_notify}; remaining matches deferred to next run.")
            break

        m["commented"] = check_my_comment(yt, m["videoId"])
        if m["commented"] is False and gemini_key:
            m["draft"] = generate_comment_draft(gemini_key, gemini_model, m)
        else:
            m["draft"] = ""

        # Skip pure collab mentions if already commented or comments disabled
        if m["projectId"] == "unknown" and m["commented"] not in (False, "error"):
            print(f"  [skip-collab] {m['videoId']} | {m['channel']} | commented={m['commented']} | {m['title']}")
            if not args.dry_run:
                seen[m["videoId"]] = {
                    "status": "disabled_mention" if m["commented"] == "disabled" else "commented_mention",
                    "confidence": m["confidence"],
                    "projectId": m["projectId"],
                    "channel": m["channel"],
                    "title": m["title"][:110],
                    "publishedAt": m["publishedAt"],
                    "commented": m["commented"] != "disabled",
                    "foundAt": now_iso,
                }
            continue

        print(
            f"  [MATCH {m['confidence']}] {m['publishedAt']} | {m['projectId']} | "
            f"{m['channel']} | views={m['viewCount']} | commented={m['commented']} | "
            f"draft={bool(m['draft'])} | {m['title']}"
        )

        if not args.dry_run:
            if not tg_token:
                raise RuntimeError("TELEGRAM_BOT_TOKEN is required when not running with --dry-run")
            send_telegram_card(tg_token, tg_chat_id, m)
            seen[m["videoId"]] = {
                "status": "notified",
                "confidence": m["confidence"],
                "projectId": m["projectId"],
                "channel": m["channel"][:60],
                "title": m["title"][:110],
                "publishedAt": m["publishedAt"],
                "commented": bool(m["commented"] and m["commented"] not in ("disabled", "error")),
                "draft": m["draft"],
                "foundAt": now_iso,
            }
            notified_count += 1

    if not args.dry_run:
        state["lastRunAt"] = now_iso
        with open(RADAR_STATE_JSON, "w", encoding="utf-8") as f:
            json.dump(state, f, ensure_ascii=False, indent=2)
            f.write("\n")

    print(f"Done. Quota used: {yt.quota_used} | Pruned: {pruned} | Telegram cards sent: {notified_count}")


if __name__ == "__main__":
    main()
