#!/usr/bin/env python3
"""
X1miyaStudio Cloud YouTube Radar
Runs on GitHub Actions (and locally for dry-run testing) using YouTube Data API v3.

Pipeline:
  1. Searches YouTube via search.list (order=date, publishedAfter) across studio queries.
  2. Filters out videos already in data/community.json, data/radar-state.json,
     videos from studio's own channels, and pre-studio videos (< 2023-03-23).
  3. Fetches full snippets & statistics via videos.list (1 quota unit per 50 videos).
  4. Classifies HIGH (exact link/ID/brand match) vs MEDIUM (title match).
  5. Checks commentThreads.list (1 quota unit per video) to see if @X1miya /
     @X1miyaStudio / @ChaoticX1miya already commented.
  6. Optionally drafts a natural anti-AI-slop comment via Gemini API (if GEMINI_API_KEY is set).
  7. Sends Telegram moderation cards with inline buttons handled by X1miyaStudio-Site-Worker:
     - `radar:add`    -> adds video to data/community.json + marks added in radar-state.json
     - `radar:queue`  -> adds video + draft to radar-state.json commentQueue
     - `radar:ignore` -> marks video ignored in radar-state.json
"""

import argparse
import base64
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
META_OPEN = "<<<XS_META>>>"
META_CLOSE = "<<<END_XS_META>>>"
PREVIEW_DELIMITER = "────────────────────"

MY_CHANNELS = {
    "UCs6BaQB3Su290GD9frFH3qg": "@X1miya",
    "UCTiZmnExCmPvN1hgSzDN0gg": "@X1miyaStudio",
    "UCDlVdhc4affhwTngHNXIJIw": "@ChaoticX1miya",
}

# 9 targeted queries = 900 quota units per run (1,800/day at 2 runs/day out of 40,000)
SEARCH_QUERIES = [
    "X1miyaStudio OR ХимияСтудио",
    "X1miya майнкрафт",
    '"Угадай майнкрафтера по голосу"',
    '"Угадай майнкрафтера по фото"',
    '"Secret Hidden Buttons" minecraft',
    '"Симулятор шахтера" OR "Симулятор флеша" OR "Симулятор лесоруба" OR "Симулятор муравья" майнкрафт',
    '"Эффект Манделы" OR "SalvationPoint" OR "Комбинация" майнкрафт карта',
    '"Visual Drops" OR "Better Blast Furnace" OR "Explosion Item" OR "Lactose" minecraft',
    "165529 OR 169045 OR 168990 OR 166663 OR 166817 minecraft",
]

STRONG_URL_OR_ID_SIGNATURES = {
    "165529": "guess-voice-1",
    "166817": "guess-voice-2",
    "168990": "guess-voice-3",
    "169045": "guess-photo-1",
    "166663": "secret-hidden-buttons",
    "secret-hidden-buttons": "secret-hidden-buttons",
    "168088": "combination",
    "worlds/combination": "combination",
    "167340": "flash-simulator",
    "166697": "lumberjack-simulator",
    "165901": "miner-simulator",
    "166802": "ant-simulator",
    "171857": "mandela-effect",
    "172397": "salvation-point",
    "179066": "better-blast-furnace",
    "better-blast-furnace": "better-blast-furnace",
    "194873": "vdac",
    "visual-drops-and-cosmetics": "vdac",
    "explosion-item": "explosion-item",
    "lactose-intolerance": "lactose",
    "x1miyastudio.github.io": "studio-general",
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
        "hint": "Датапак на Modrinth и Minecraft Inside.",
    },
    "vdac": {
        "title": "Visual Drops & Cosmetics",
        "hint": "Датапак + ресурспак на Modrinth и Minecraft Inside.",
    },
    "explosion-item": {
        "title": "Explosion Item",
        "hint": "Датапак на Modrinth.",
    },
    "lactose": {
        "title": "Lactose Intolerance",
        "hint": "Датапак на Modrinth.",
    },
}


def http_json(url, method="GET", headers=None, payload=None, timeout=20):
    hdrs = {"User-Agent": "X1miyaStudio-YTRadar/1.0", **(headers or {})}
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

    reasons = []
    guessed_project = None

    for sig, proj in STRONG_URL_OR_ID_SIGNATURES.items():
        if sig in blob:
            reasons.append(f"url/id:{sig}")
            if not guessed_project or guessed_project == "studio-general":
                guessed_project = proj

    if "x1miyastudio" in blob or "x1miya studio" in blob:
        reasons.append("brand:x1miyastudio")
    elif re.search(r"\bx1miya\b", blob):
        reasons.append("brand:x1miya")
    elif "химиястудио" in blob or "химия студио" in blob:
        reasons.append("brand:химстудио")

    if not guessed_project or guessed_project == "studio-general":
        if "угадай майнкрафтера по фото" in blob:
            reasons.append("title:guess-photo")
            guessed_project = "guess-photo-2" if ("часть 2" in blob or "2 часть" in blob) else "guess-photo-1"
        elif "угадай майнкрафтера по голосу" in blob:
            reasons.append("title:guess-voice")
            if "часть 3" in blob or "3 часть" in blob:
                guessed_project = "guess-voice-3"
            elif "часть 2" in blob or "2 часть" in blob:
                guessed_project = "guess-voice-2"
            else:
                guessed_project = "guess-voice-1"
        elif "secret hidden buttons" in blob and "minecraft" in blob:
            reasons.append("title:shb")
            guessed_project = "secret-hidden-buttons"
        elif "salvationpoint" in blob and "minecraft" in blob:
            reasons.append("title:salvationpoint")
            guessed_project = "salvation-point"
        elif "эффект манделы" in blob and "майнкрафт" in blob and "карта" in blob:
            reasons.append("title:mandela-effect")
            guessed_project = "mandela-effect"

    if any(r.startswith("url/id:") or r.startswith("brand:") for r in reasons):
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
        # 403 commentsDisabled or 404 videoNotFound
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
        "- 2–4 коротких естественных предложения, от первого лица (разработчик/студия), без ИИ-штампов, "
        "без длинных тире `—`, без фраз «уникальный опыт», «невероятное приключение», «вышел на новый уровень».\n"
        "- НЕ выдумывай конкретные события из ролика, которых нет в заголовке или описании! "
        "Опирайся только на заголовок, описание и факт обновления карты, если он уместен.\n"
        "- БЕЗ ссылок (чтобы YouTube не кинул в спам).\n\n"
        f"Проект: {proj_title} ({proj_id})\n"
        f"Справка по проекту: {proj_hint}\n"
        f"Канал автора видео: {video_info['channel']}\n"
        f"Название видео: {video_info['title']}\n"
        f"Описание видео (фрагмент):\n{video_info['description'][:700]}\n"
    )
    url = (
        f"https://generativelanguage.googleapis.com/v1beta/models/"
        f"{urllib.parse.quote(model)}:generateContent?key={urllib.parse.quote(gemini_key)}"
    )
    try:
        res = http_json(
            url,
            method="POST",
            payload={
                "contents": [{"role": "user", "parts": [{"text": prompt}]}],
                "generationConfig": {"temperature": 0.65, "maxOutputTokens": 260},
            },
            timeout=20,
        )
        parts = (((res.get("candidates") or [{}])[0].get("content") or {}).get("parts") or [])
        text = "".join(p.get("text", "") for p in parts).strip()
        return text[:450]
    except Exception:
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

    meta_payload = {
        "source": "yt_radar",
        "id": f"pt_rad_{vid[:6]}",
        "projectId": proj_id,
        "projectTitle": proj_title,
        "videoId": vid,
        "title": video_info["title"][:110],
        "channel": video_info["channel"][:60],
        "createdAt": video_info["publishedAt"],
        "confidence": video_info["confidence"],
        "commented": bool(commented and commented not in ("disabled", "error")),
        "draft": video_info.get("draft", ""),
    }
    encoded_meta = base64.b64encode(json.dumps(meta_payload, ensure_ascii=False).encode("utf-8")).decode("ascii")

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
    lines.extend(["", f"{META_OPEN}{encoded_meta}{META_CLOSE}"])

    row1 = []
    if proj_id != "unknown":
        row1.append({"text": "➕ На сайт", "callback_data": "radar:add"})
    if commented is False:
        row1.append({"text": "💬 В очередь комментов", "callback_data": "radar:queue"})
    keyboard = []
    if row1:
        keyboard.append(row1)
    keyboard.append([{"text": "⏭ Игнор навсегда", "callback_data": "radar:ignore"}])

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
    last_run = state.get("lastRunAt")
    if last_run:
        try:
            dt = datetime.fromisoformat(last_run.replace("Z", "+00:00")) - timedelta(hours=12)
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
    gemini_model = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash").strip() or "gemini-2.5-flash"

    community = load_json(COMMUNITY_JSON, {"playthroughs": []})
    known_community_ids = {p.get("videoId") for p in community.get("playthroughs", []) if p.get("videoId")}

    state = load_json(RADAR_STATE_JSON, {"version": 1, "lastRunAt": None, "seen": {}, "commentQueue": []})
    seen = state.setdefault("seen", {})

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

    matched.sort(key=lambda x: (0 if x["confidence"] == "HIGH" else 1, x["publishedAt"]), reverse=False)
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

        # Skip pure collab mentions if already commented
        if m["projectId"] == "unknown" and m["commented"] not in (False,):
            print(f"  [skip-collab-commented] {m['videoId']} | {m['channel']} | {m['title']}")
            if not args.dry_run:
                seen[m["videoId"]] = {
                    "status": "commented_mention",
                    "confidence": m["confidence"],
                    "projectId": m["projectId"],
                    "channel": m["channel"],
                    "title": m["title"][:110],
                    "publishedAt": m["publishedAt"],
                    "foundAt": now_iso,
                }
            continue

        print(
            f"  [MATCH {m['confidence']}] {m['publishedAt']} | {m['projectId']} | "
            f"{m['channel']} | views={m['viewCount']} | commented={m['commented']} | {m['title']}"
        )

        if not args.dry_run:
            if not tg_token:
                raise RuntimeError("TELEGRAM_BOT_TOKEN is required when not running with --dry-run")
            send_telegram_card(tg_token, tg_chat_id, m)
            seen[m["videoId"]] = {
                "status": "notified",
                "confidence": m["confidence"],
                "projectId": m["projectId"],
                "channel": m["channel"],
                "title": m["title"][:110],
                "publishedAt": m["publishedAt"],
                "commented": bool(m["commented"] and m["commented"] not in ("disabled", "error")),
                "foundAt": now_iso,
            }
            notified_count += 1

    if not args.dry_run:
        state["lastRunAt"] = now_iso
        with open(RADAR_STATE_JSON, "w", encoding="utf-8") as f:
            json.dump(state, f, ensure_ascii=False, indent=2)
            f.write("\n")

    print(f"Done. Quota used: {yt.quota_used} | Telegram cards sent: {notified_count}")


if __name__ == "__main__":
    main()
