#!/usr/bin/env python3
"""
X1miyaStudio Full Ecosystem Sync Script
Automatically syncs:
  1. GitHub Releases (all-time download sums, latest tag, changelog, direct .zip/.mcpack assets)
  2. Modrinth API (live download counts, followers, latest version, galleries)
  3. Minecraft Inside public pages (live per-file download sums + views)
  4. YouTube RSS feeds (@X1miyaStudio & @X1miya — zero API key, zero rate limits!)

Outputs data/live-releases.js so the website loads instantaneously locally and on GitHub Pages.
"""

import json
import os
import re
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CATALOG_JS = ROOT / "data" / "catalog.js"
LIVE_OUT = ROOT / "data" / "live-releases.js"
ROADMAP_OUT = ROOT / "data" / "roadmap-live.json"
MILESTONE_REPO = os.environ.get("ROADMAP_MILESTONE_REPO", "X1miyaStudio/X1miyaStudio.github.io").strip()

GH_TOKEN = os.environ.get("GITHUB_TOKEN", "").strip()
UA = "Mozilla/5.0 (compatible; X1miyaStudio-SiteSync/2.0; +https://x1miyastudio.github.io)"

YT_CHANNELS = {
    "studio": {
        "handle": "@X1miyaStudio",
        "channelId": "UCTiZmnExCmPvN1hgSzDN0gg",
        "limit": 12,
    },
    "main": {
        "handle": "@X1miya",
        "channelId": "UCs6BaQB3Su290GD9frFH3qg",
        "limit": 6,
    },
}

# Keyword rules for auto-matching newly uploaded @X1miyaStudio trailers to projects
TRAILER_MATCHERS = {
    "secret-hidden-buttons": ["secret hidden buttons", "find the button"],
    "combination": ["комбинация", "combination"],
    "guess-voice-1": ["по голосу — часть 1", "по голосу часть 1", "по голосу"],
    "guess-photo-1": ["по фото — часть 1", "по фото"],
    "mandela-effect": ["эффект манделы", "mandela effect"],
    "flash-simulator": ["симулятор флеша", "flash simulator"],
    "lumberjack-simulator": ["симулятор лесоруба", "lumberjack"],
    "miner-simulator": ["симулятор шахтёра", "симулятор шахтера", "miner simulator"],
    "ant-simulator": ["симулятор муравья", "ant simulator"],
    "vdac": ["visual drops", "vdac"],
    "lactose": ["lactose", "лактоз"],
    "acid-rain": ["acid rain", "кислотный дождь"],
    "explosion-item": ["explosion item"],
    "artisans-sockets": ["artisan", "sockets"],
    "quickstack-plus": ["quickstack"],
    "better-blast-furnace": ["better blast furnace"],
    "bedrock-furnaces-id": ["better furnaces"],
    "md2-realtime-clock": ["realtime clock"],
    "md2-sprint-momentum": ["sprint momentum"],
    "winter-event": ["winterevent", "3d-сани", "зима, метели"],
}

# CurseForge project IDs (Data Pack + Universal Mod / Bedrock / Plugin / Map / MD2)
# Synced cleanly without API keys via https://api.cfwidget.com/{id}
CURSEFORGE_IDS = {
    "winter-event": [1898996],
    "mandela-effect": [1900629],
    "secret-hidden-buttons": [1801088],
    "combination": [1801209],
    "guess-voice-1": [1819836],
    "vdac": [1627442, 1873597],
    "lactose": [1789850, 1873603],
    "acid-rain": [1807102, 1873622],
    "explosion-item": [1798238, 1873610],
    "artisans-sockets": [1807113, 1873625],
    "quickstack-plus": [1807118, 1873630],
    "better-blast-furnace": [1623274, 1873590],
    "bedrock-furnaces-id": [1807124],
    "bedrock-acid-rain": [1873575],
    "bedrock-quickstack": [1873581],
    "bedrock-artisans-sockets": [1875764],
    "bedrock-explosion-item": [1875781],
    "bedrock-lactose": [1875789],
    "md2-realtime-clock": [1813106],
    "md2-sprint-momentum": [1813091],
}


def fetch_bytes(url: str, gh: bool = False, timeout: int = 12) -> bytes:
    headers = {"User-Agent": UA}
    if gh:
        headers["Accept"] = "application/vnd.github+json"
        if GH_TOKEN:
            headers["Authorization"] = f"Bearer {GH_TOKEN}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def fetch_json(url: str, gh: bool = False):
    return json.loads(fetch_bytes(url, gh=gh).decode("utf-8"))


def parse_catalog_targets():
    """Extract project id, githubRepo, modrinthSlug, and mciUrl from data/catalog.js."""
    text = CATALOG_JS.read_text(encoding="utf-8")
    proj_section = text.split("projects: [", 1)[1]
    targets = []
    chunks = re.split(r'(?=\bid\s*:\s*")', proj_section)
    for ch in chunks:
        m_id = re.search(r'\bid\s*:\s*"([^"]+)"', ch)
        if not m_id:
            continue
        pid = m_id.group(1)
        m_gh = re.search(r'\bgithubRepo\s*:\s*"([^"]+)"', ch)
        m_mr = re.search(r'\bmodrinthSlug\s*:\s*"([^"]+)"', ch)
        m_mci = re.search(r'url\s*:\s*"(https://minecraft-inside\.ru/[^"]+)"', ch)
        targets.append({
            "id": pid,
            "githubRepo": m_gh.group(1) if m_gh else None,
            "modrinthSlug": m_mr.group(1) if m_mr else None,
            "mciUrl": m_mci.group(1) if m_mci else None,
        })
    return targets


def pick_best_asset(assets):
    if not assets:
        return None
    exts = (".zip", ".mcpack", ".pak", ".mrpack", ".jar")
    ranked = [a for a in assets if a.get("name", "").lower().endswith(exts)]
    chosen = ranked[0] if ranked else assets[0]
    return {
        "name": chosen.get("name", "release.zip"),
        "url": chosen.get("browser_download_url", ""),
        "size": chosen.get("size", 0),
        "downloads": chosen.get("download_count", 0),
    }


def trim_changelog_safely(text: str, max_len: int = 16000) -> str:
    """Keep full release notes; only trim at a clean line boundary if extremely long."""
    body = (text or "").strip()
    if len(body) <= max_len:
        return body
    cut = body.rfind("\n", 0, max_len)
    if cut < max_len // 2:
        cut = body.rfind(" ", 0, max_len)
    if cut <= 0:
        cut = max_len
    return body[:cut].rstrip() + "\n..."


def fetch_github_releases(repo: str):
    """Fetch ALL releases to sum total downloads + extract latest release metadata."""
    try:
        rels = fetch_json(f"https://api.github.com/repos/{repo}/releases?per_page=20", gh=True)
    except Exception:
        return None
    if not rels or not isinstance(rels, list):
        return None

    # Sum downloads across ALL releases
    total_dl = 0
    for r in rels:
        for a in (r.get("assets") or []):
            total_dl += int(a.get("download_count", 0) or 0)

    # Latest non-draft release
    latest = next((r for r in rels if not r.get("draft")), rels[0])
    assets = latest.get("assets", []) or []
    best = pick_best_asset(assets)
    body = trim_changelog_safely(latest.get("body") or "", 16000)

    return {
        "tag": latest.get("tag_name") or "",
        "name": latest.get("name") or latest.get("tag_name") or "",
        "publishedAt": (latest.get("published_at") or "")[:10],
        "htmlUrl": latest.get("html_url") or f"https://github.com/{repo}/releases",
        "changelog": body,
        "downloads": total_dl,
        "releaseCount": len(rels),
        "directAsset": best,
        "assets": [
            {
                "name": a.get("name", ""),
                "url": a.get("browser_download_url", ""),
                "size": a.get("size", 0),
                "downloads": a.get("download_count", 0),
            }
            for a in assets[:6]
        ],
    }


def fetch_modrinth_project(slug: str):
    try:
        proj = fetch_json(f"https://api.modrinth.com/v2/project/{slug}")
    except Exception:
        return None

    gallery = [
        {"url": g["url"], "title": g.get("title") or ""}
        for g in (proj.get("gallery") or [])[:6]
        if g.get("url")
    ]

    latest_ver = None
    try:
        vers = fetch_json(f"https://api.modrinth.com/v2/project/{slug}/version")
        if vers:
            v0 = vers[0]
            files = v0.get("files") or []
            primary = next((f for f in files if f.get("primary")), files[0] if files else None)
            latest_ver = {
                "version": v0.get("version_number") or "",
                "publishedAt": (v0.get("date_published") or "")[:10],
                "changelog": trim_changelog_safely(v0.get("changelog") or "", 16000),
                "file": {
                    "name": primary.get("filename", ""),
                    "url": primary.get("url", ""),
                    "size": primary.get("size", 0),
                } if primary else None,
            }
    except Exception:
        pass

    ptype = proj.get("project_type") or "project"
    pslug = proj.get("slug") or slug
    return {
        "downloads": int(proj.get("downloads", 0) or 0),
        "followers": int(proj.get("followers", 0) or 0),
        "url": f"https://modrinth.com/{ptype}/{pslug}",
        "iconUrl": proj.get("icon_url") or "",
        "gallery": gallery,
        "latest": latest_ver,
    }


def fetch_curseforge_stats(cf_ids):
    """Fetch live CurseForge total download count and canonical URL across one or more project IDs."""
    if not cf_ids:
        return None
    cf_headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "Accept": "application/json",
    }
    cf_api_key = os.environ.get("CURSEFORGE_API_KEY", "").strip()
    total_dl = 0
    found = 0
    primary_url = ""
    urls = []
    for cid in cf_ids:
        dl = None
        proj_url = ""
        try:
            req = urllib.request.Request(f"https://api.cfwidget.com/{cid}", headers=cf_headers)
            with urllib.request.urlopen(req, timeout=12) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            dl = int(((data.get("downloads") or {}).get("total")) or 0)
            proj_url = ((data.get("urls") or {}).get("curseforge") or "").strip()
        except Exception:
            if cf_api_key:
                try:
                    api_headers = {
                        "x-api-key": cf_api_key,
                        "Accept": "application/json",
                        "User-Agent": "X1miyaStudio-SiteSync/1.0",
                    }
                    req = urllib.request.Request(f"https://api.curseforge.com/v1/mods/{cid}", headers=api_headers)
                    with urllib.request.urlopen(req, timeout=12) as resp:
                        payload = json.loads(resp.read().decode("utf-8")).get("data") or {}
                    dl = int(payload.get("downloadCount") or 0)
                    proj_url = ((payload.get("links") or {}).get("websiteUrl") or "").strip()
                except Exception:
                    pass
        if dl is None:
            continue
        total_dl += dl
        found += 1
        if proj_url:
            if not primary_url:
                primary_url = proj_url
            if proj_url not in urls:
                urls.append(proj_url)
    if found == 0:
        return None
    out = {"downloads": total_dl, "ids": list(cf_ids)}
    if primary_url:
        out["url"] = primary_url
    if urls:
        out["urls"] = urls
    return out


def fetch_mci_stats(url: str):
    """Parse public download counts (sum across all file links) and views from Minecraft Inside."""
    try:
        html = fetch_bytes(url, timeout=10).decode("utf-8", errors="ignore")
    except Exception:
        return None

    dl_matches = re.findall(r'title="Скачиваний:\s*([\d\s\u00a0]+)"', html)
    downloads = 0
    for m in dl_matches:
        digits = re.sub(r"\D", "", m)
        if digits:
            downloads += int(digits)

    views = 0
    vm = re.search(r'title="Просмотров:\s*([\d\s\u00a0]+)"', html)
    if vm:
        digits = re.sub(r"\D", "", vm.group(1))
        if digits:
            views = int(digits)

    if downloads == 0 and views == 0:
        return None

    return {"downloads": downloads, "views": views}


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


_NO_REDIR_OPENER = urllib.request.build_opener(_NoRedirect)


def is_youtube_short(vid: str, title: str = "") -> bool:
    if "#shorts" in title.lower() or "shorts" in title.lower():
        return True
    try:
        req = urllib.request.Request(
            f"https://www.youtube.com/shorts/{vid}",
            method="HEAD",
            headers={"User-Agent": UA},
        )
        resp = _NO_REDIR_OPENER.open(req, timeout=6)
        return resp.status == 200
    except urllib.error.HTTPError as he:
        # 303 redirect to /watch?v=... means real horizontal 16:9 video!
        return he.code == 200
    except Exception:
        return False


def best_yt_thumbnail(vid: str) -> str:
    for q in ("maxresdefault.jpg", "sddefault.jpg", "hqdefault.jpg"):
        u = f"https://i.ytimg.com/vi/{vid}/{q}"
        try:
            req = urllib.request.Request(u, method="HEAD", headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=5) as r:
                if r.status == 200:
                    return u
        except Exception:
            continue
    return f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg"


def fetch_youtube_feed(channel_id: str, handle: str, limit: int = 12):
    url = f"https://www.youtube.com/feeds/videos.xml?channel_id={channel_id}"
    try:
        raw = fetch_bytes(url, timeout=10)
        root = ET.fromstring(raw)
    except Exception:
        return []

    ns = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}
    items = []
    for e in root.findall("a:entry", ns)[:15]:
        vid = e.findtext("yt:videoId", "", ns)
        title = (e.findtext("a:title", "", ns) or "").strip()
        pub = (e.findtext("a:published", "", ns) or "")[:10]
        if not vid:
            continue
        short = is_youtube_short(vid, title)
        if short:
            continue
        items.append({
            "id": vid,
            "title": title,
            "publishedAt": pub,
            "channel": handle,
            "isShort": False,
            "thumbnail": best_yt_thumbnail(vid),
            "url": f"https://www.youtube.com/watch?v={vid}",
        })
        if len(items) >= limit:
            break
    return items


def main():
    targets = parse_catalog_targets()
    print(f"Syncing {len(targets)} catalog projects + YouTube feeds...")

    yt_studio = fetch_youtube_feed(
        YT_CHANNELS["studio"]["channelId"],
        YT_CHANNELS["studio"]["handle"],
        YT_CHANNELS["studio"]["limit"],
    )
    yt_main = fetch_youtube_feed(
        YT_CHANNELS["main"]["channelId"],
        YT_CHANNELS["main"]["handle"],
        YT_CHANNELS["main"]["limit"],
    )
    print(f"  [YT] @X1miyaStudio: {len(yt_studio)} videos | @X1miya: {len(yt_main)} videos")

    out = {
        "syncedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "totals": {
            "githubDownloads": 0,
            "modrinthDownloads": 0,
            "curseforgeDownloads": 0,
            "mciDownloads": 0,
            "mciViews": 0,
            "combinedDownloads": 0,
        },
        "youtube": {
            "studio": yt_studio,
            "main": yt_main,
        },
        "projects": {},
    }

    for t in targets:
        pid = t["id"]
        entry = {}

        if t["githubRepo"]:
            gh = fetch_github_releases(t["githubRepo"])
            if gh:
                entry["github"] = gh
                out["totals"]["githubDownloads"] += gh["downloads"]
                print(f"  [GH] {pid}: {gh['tag']} | {gh['downloads']} dl")

        if t["modrinthSlug"]:
            mr = fetch_modrinth_project(t["modrinthSlug"])
            if mr:
                entry["modrinth"] = mr
                out["totals"]["modrinthDownloads"] += mr["downloads"]
                print(f"  [MR] {pid}: {mr['downloads']} dl")

        cf_ids = CURSEFORGE_IDS.get(pid)
        if cf_ids:
            cf = fetch_curseforge_stats(cf_ids)
            if cf:
                entry["curseforge"] = cf
                out["totals"]["curseforgeDownloads"] += cf["downloads"]
                print(f"  [CF] {pid}: {cf['downloads']} dl")

        if t["mciUrl"]:
            mci = fetch_mci_stats(t["mciUrl"])
            if mci:
                entry["mci"] = mci
                out["totals"]["mciDownloads"] += mci["downloads"]
                out["totals"]["mciViews"] += mci["views"]
                print(f"  [MCI] {pid}: {mci['downloads']} dl ({mci['views']} views)")

        # Auto-match latest real 16:9 trailer (never Shorts or multi-map compilations!)
        kws = TRAILER_MATCHERS.get(pid, [])
        if kws:
            for v in yt_studio:
                tl = v["title"].lower()
                if v.get("isShort") or "сборник" in tl or "все проекты" in tl or "studionews" in tl:
                    continue
                if any(k in tl for k in kws):
                    entry["autoTrailer"] = v
                    break

        if entry:
            out["projects"][pid] = entry

    out["totals"]["combinedDownloads"] = (
        out["totals"]["githubDownloads"]
        + out["totals"]["modrinthDownloads"]
        + out["totals"]["curseforgeDownloads"]
        + out["totals"]["mciDownloads"]
    )

    js_content = (
        "// Auto-generated by scripts/sync_releases.py (and GitHub Actions every 6h).\n"
        "// Live releases, multi-platform download counts (GitHub + Modrinth + CurseForge + MC Inside), and YouTube trailers.\n"
        f"window.X1MIYA_LIVE = {json.dumps(out, ensure_ascii=False, indent=2)};\n"
    )
    LIVE_OUT.write_text(js_content, encoding="utf-8")
    print(f"\nWrote {LIVE_OUT}")
    print("Live totals:", out["totals"])

    # Sync GitHub Milestones -> data/roadmap-live.json (respecting manual Telegram /roadmap overrides)
    sync_roadmap_milestones()

    # Auto-generate sitemap.xml for Google / Yandex / Bing SEO
    write_sitemap(targets)


def parse_catalog_roadmap():
    """Extract roadmap items (id, slug, progress, status, title) from data/catalog.js."""
    text = CATALOG_JS.read_text(encoding="utf-8")
    if "roadmap: [" not in text or "projects: [" not in text:
        return []
    rm_section = text.split("roadmap: [", 1)[1].split("projects: [", 1)[0]
    items = []
    chunks = re.split(r'(?=\bid\s*:\s*")', rm_section)
    for ch in chunks:
        m_id = re.search(r'\bid\s*:\s*"([^"]+)"', ch)
        if not m_id:
            continue
        rid = m_id.group(1)
        m_slug = re.search(r'\bslug\s*:\s*"([^"]+)"', ch)
        m_prog = re.search(r'\bprogress\s*:\s*(\d+)', ch)
        m_tru = re.search(r'title\s*:\s*\{[^}]*ru\s*:\s*"([^"]+)"', ch)
        m_ten = re.search(r'title\s*:\s*\{[^}]*en\s*:\s*"([^"]+)"', ch)
        m_sru = re.search(r'status\s*:\s*\{[^}]*ru\s*:\s*"([^"]+)"', ch)
        m_sen = re.search(r'status\s*:\s*\{[^}]*en\s*:\s*"([^"]+)"', ch)
        items.append({
            "id": rid,
            "slug": m_slug.group(1) if m_slug else rid.replace("wip-", ""),
            "progress": int(m_prog.group(1)) if m_prog else 0,
            "title": {
                "ru": m_tru.group(1) if m_tru else rid,
                "en": m_ten.group(1) if m_ten else rid,
            },
            "status": {
                "ru": m_sru.group(1) if m_sru else "В разработке",
                "en": m_sen.group(1) if m_sen else "In development",
            },
        })
    return items


def match_milestone(item, milestones):
    """Match a GitHub Milestone by [slug], [id], or title substring."""
    slug = item["slug"].lower()
    rid = item["id"].lower()
    t_ru = item["title"]["ru"].lower()
    t_en = item["title"]["en"].lower()
    for ms in milestones:
        title = (ms.get("title") or "").lower()
        desc = (ms.get("description") or "").lower()
        hay = f"{title}\n{desc}"
        if f"[{slug}]" in hay or f"[{rid}]" in hay or slug == title.strip():
            return ms
        if (t_ru and t_ru in title) or (t_en and t_en in title):
            return ms
    return None


def sync_roadmap_milestones():
    """Auto-calculate roadmap percentages from GitHub Milestones while preserving manual /roadmap overrides."""
    rm_items = parse_catalog_roadmap()
    if not rm_items:
        return

    existing = {"items": {}}
    if ROADMAP_OUT.exists():
        try:
            existing = json.loads(ROADMAP_OUT.read_text(encoding="utf-8"))
        except Exception:
            existing = {"items": {}}
    prev_items = existing.get("items") if isinstance(existing.get("items"), dict) else {}

    milestones = []
    try:
        ms_data = fetch_json(
            f"https://api.github.com/repos/{MILESTONE_REPO}/milestones?state=all&per_page=50",
            gh=True,
        )
        if isinstance(ms_data, list):
            milestones = ms_data
            print(f"  [ROADMAP] Loaded {len(milestones)} GitHub Milestones from {MILESTONE_REPO}")
    except Exception as e:
        print(f"  [ROADMAP] Milestone fetch skipped ({e})")

    now_iso = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    merged_items = {}
    for item in rm_items:
        rid = item["id"]
        prev = prev_items.get(rid) or {}
        mode = prev.get("mode", "auto")

        # Keep manual Telegram /roadmap override intact until switched back to "auto"
        if mode == "manual":
            merged_items[rid] = {
                "slug": item["slug"],
                "progress": int(prev.get("progress", item["progress"])),
                "status": prev.get("status") or item["status"],
                "mode": "manual",
                "source": prev.get("source", "telegram"),
                "tasksDone": prev.get("tasksDone"),
                "tasksTotal": prev.get("tasksTotal"),
                "milestoneUrl": prev.get("milestoneUrl"),
                "updatedAt": prev.get("updatedAt") or now_iso,
            }
            continue

        ms = match_milestone(item, milestones)
        if ms:
            open_cnt = int(ms.get("open_issues", 0) or 0)
            closed_cnt = int(ms.get("closed_issues", 0) or 0)
            total = open_cnt + closed_cnt
            pct = round((closed_cnt / total) * 100) if total > 0 else item["progress"]

            status_obj = dict(item["status"])
            desc = ms.get("description") or ""
            m_ru = re.search(r"status_ru\s*:\s*(.+)", desc)
            m_en = re.search(r"status_en\s*:\s*(.+)", desc)
            if m_ru:
                status_obj["ru"] = m_ru.group(1).strip()
            if m_en:
                status_obj["en"] = m_en.group(1).strip()

            merged_items[rid] = {
                "slug": item["slug"],
                "progress": pct,
                "status": status_obj,
                "mode": "auto",
                "source": "github-milestone",
                "tasksDone": closed_cnt,
                "tasksTotal": total,
                "milestoneUrl": ms.get("html_url"),
                "updatedAt": (ms.get("updated_at") or now_iso),
            }
            print(f"  [ROADMAP] {rid} ({item['slug']}): {pct}% ({closed_cnt}/{total} tasks via Milestone)")
        else:
            merged_items[rid] = {
                "slug": item["slug"],
                "progress": item["progress"],
                "status": item["status"],
                "mode": "auto",
                "source": "catalog",
                "tasksDone": None,
                "tasksTotal": None,
                "milestoneUrl": None,
                "updatedAt": prev.get("updatedAt") or now_iso,
            }

    payload = {
        "updatedAt": now_iso,
        "milestoneRepo": MILESTONE_REPO,
        "items": merged_items,
    }
    ROADMAP_OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {ROADMAP_OUT} ({len(merged_items)} roadmap items)")


def write_sitemap(targets):
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    urls = [
        ("https://x1miyastudio.github.io/", "weekly", "1.0"),
        ("https://x1miyastudio.github.io/?lang=en", "weekly", "0.9"),
    ]
    for t in targets:
        urls.append((f"https://x1miyastudio.github.io/?project={t['id']}", "monthly", "0.8"))
    lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for loc, freq, prio in urls:
        lines.append("  <url>")
        lines.append(f"    <loc>{loc}</loc>")
        lines.append(f"    <lastmod>{today}</lastmod>")
        lines.append(f"    <changefreq>{freq}</changefreq>")
        lines.append(f"    <priority>{prio}</priority>")
        lines.append("  </url>")
    lines.append("</urlset>\n")
    sitemap_path = ROOT / "sitemap.xml"
    sitemap_path.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {sitemap_path} ({len(urls)} URLs)")


if __name__ == "__main__":
    main()
