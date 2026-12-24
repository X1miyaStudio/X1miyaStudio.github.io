#!/usr/bin/env python3
"""
Idempotent activation script for the Mandela Effect V2.0 website release.
Run automatically by .github/workflows/mandela-auto-release.yml at 2026-12-26 12:55 UTC (14:55 Kyiv).

Usage:
  python scripts/activate_mandela_release.py --dry-run
  python scripts/activate_mandela_release.py --apply
"""

import argparse
import json
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
INDEX_HTML = ROOT / "index.html"
APP_JS = ROOT / "app.js"
CATALOG_JS = ROOT / "data" / "catalog.js"

CF_PROJECT_ID = 1900629
CF_URL = "https://www.curseforge.com/minecraft/worlds/mandela-effect"
GH_URL = "https://github.com/X1miyaStudio/Mandela-Effect"
ZIP_URL = "https://github.com/X1miyaStudio/Mandela-Effect/releases/download/v2.0.0/Mandela-Effect-V2.0-MC1.21.11.zip"


def is_curseforge_approved(project_id: int = CF_PROJECT_ID) -> bool:
    """Return True if CurseForge project has at least 1 publicly approved file on cfwidget."""
    url = f"https://api.cfwidget.com/{project_id}"
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            "Accept": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        files = data.get("files") or []
        return len(files) > 0
    except Exception:
        return False


def replace_once_or_already(text: str, old: str, new: str, label: str) -> tuple[str, bool]:
    if new in text:
        return text, False
    if old not in text:
        raise RuntimeError(f"Expected anchor not found for {label}")
    return text.replace(old, new, 1), True


def patch_index_html(text: str) -> tuple[str, bool]:
    changed = False
    replacements = [
        (
            '<span class="announce-badge"><span class="announce-dot"></span><span data-i18n="announce.badge">СКОРО РЕЛИЗ</span></span>',
            '<span class="announce-badge"><span class="announce-dot"></span><span data-i18n="announce.badge">НОВЫЙ РЕЛИЗ</span></span>',
            "index.html badge",
        ),
        (
            '<strong data-i18n="announce.title">Эффект Манделы V2.0</strong> — <span data-i18n="announce.desc">12 комнат аномалий, 3D Хроно-Сканер и режим Reveal. Скоро открытие релиза и трейлера!</span>',
            '<strong data-i18n="announce.title">Эффект Манделы V2.0</strong> — <span data-i18n="announce.desc">12 комнат аномалий, 3D Хроно-Сканер, режим Reveal и встроенный ресурспак (без OptiFine).</span>',
            "index.html desc",
        ),
        (
            '<a href="#projects" class="announce-btn announce-btn--primary" data-i18n="announce.cta">Смотреть карточку →</a>',
            '<a href="#project/mandela-effect" data-open-project-banner="mandela-effect" class="announce-btn announce-btn--primary" data-i18n="announce.cta">Открыть карту →</a>',
            "index.html cta",
        ),
        (
            '<a href="https://t.me/X1miyaStudio" target="_blank" rel="noopener noreferrer" class="announce-btn announce-btn--ghost" data-i18n="announce.tg">Telegram ↗</a>',
            f'<a href="{ZIP_URL}" target="_blank" rel="noopener noreferrer" class="announce-btn announce-btn--ghost" data-i18n="announce.tg">Скачать .zip ↓</a>',
            "index.html download btn",
        ),
    ]
    for old, new, label in replacements:
        text, c = replace_once_or_already(text, old, new, label)
        changed = changed or c
    return text, changed


def patch_app_js(text: str) -> tuple[str, bool]:
    changed = False
    replacements = [
        (
            '      "announce.badge": "СКОРО РЕЛИЗ",\n      "announce.title": "Эффект Манделы V2.0",\n      "announce.desc": "12 комнат аномалий, 3D Хроно-Сканер и режим Reveal. Скоро открытие релиза и трейлера!",\n      "announce.cta": "Смотреть карточку →",\n      "announce.tg": "Telegram ↗",',
            '      "announce.badge": "НОВЫЙ РЕЛИЗ",\n      "announce.title": "Эффект Манделы V2.0",\n      "announce.desc": "12 комнат аномалий, 3D Хроно-Сканер, режим Reveal и встроенный ресурспак (без OptiFine).",\n      "announce.cta": "Открыть карту →",\n      "announce.tg": "Скачать .zip ↓",',
            "app.js RU i18n",
        ),
        (
            '      "announce.badge": "COMING SOON",\n      "announce.title": "Mandela Effect V2.0",\n      "announce.desc": "12 anomaly rooms, 3D Chrono-Scanner & Reveal mode. Full release and trailer dropping soon!",\n      "announce.cta": "View card →",\n      "announce.tg": "Telegram ↗",',
            '      "announce.badge": "NEW RELEASE",\n      "announce.title": "Mandela Effect V2.0",\n      "announce.desc": "12 anomaly rooms, 3D Chrono-Scanner, live Reveal mode & built-in resource pack (no OptiFine).",\n      "announce.cta": "Open map →",\n      "announce.tg": "Download .zip ↓",',
            "app.js EN i18n",
        ),
    ]
    for old, new, label in replacements:
        # Handle CRLF safely by normalizing in-memory only for search if needed
        if "\r\n" in text:
            old_crlf = old.replace("\n", "\r\n")
            new_crlf = new.replace("\n", "\r\n")
            text, c = replace_once_or_already(text, old_crlf, new_crlf, label)
        else:
            text, c = replace_once_or_already(text, old, new, label)
        changed = changed or c
    return text, changed


def patch_catalog_js(text: str, cf_live: bool) -> tuple[str, bool]:
    changed = False
    nl = "\r\n" if "\r\n" in text else "\n"

    # 1. Add mandela-effect into spotlightIds right at #1
    old_spot = f'  spotlightIds: [{nl}    "winter-event",'
    new_spot = f'  spotlightIds: [{nl}    "mandela-effect",{nl}    "winter-event",'
    if '"mandela-effect"' not in text.split("spotlightIds:", 1)[1].split("]", 1)[0]:
        text, c = replace_once_or_already(text, old_spot, new_spot, "catalog.js spotlightIds")
        changed = changed or c

    # 2. Add githubRepo and update trailer ID on mandela-effect
    old_hdr = (
        f'    {{{nl}'
        f'      id: "mandela-effect",{nl}'
        f'      category: "maps",{nl}'
        f'      featured: true,{nl}'
        f'      version: "v2.0.0",{nl}'
        f'      gameVersion: "Java 1.21.11",{nl}'
        f'      languages: ["RU", "EN"],{nl}'
        f'      players: {{ ru: "1+ игрок · 3 режима", en: "1+ Player · 3 modes" }},{nl}'
        f'      requirements: {{ ru: "Без модов и OptiFine · ресурспак встроен", en: "Vanilla, no OptiFine · built-in RP" }},{nl}'
        f'      trailer: "qGWTtfqGWNc",'
    )
    new_hdr = (
        f'    {{{nl}'
        f'      id: "mandela-effect",{nl}'
        f'      category: "maps",{nl}'
        f'      featured: true,{nl}'
        f'      version: "v2.0.0",{nl}'
        f'      gameVersion: "Java 1.21.11",{nl}'
        f'      githubRepo: "X1miyaStudio/Mandela-Effect",{nl}'
        f'      languages: ["RU", "EN"],{nl}'
        f'      players: {{ ru: "1+ игрок · 3 режима", en: "1+ Player · 3 modes" }},{nl}'
        f'      requirements: {{ ru: "Без модов и OptiFine · ресурспак встроен", en: "Vanilla, no OptiFine · built-in RP" }},{nl}'
        f'      trailer: "6Zd5FeFh0ks",'
    )
    text, c = replace_once_or_already(text, old_hdr, new_hdr, "catalog.js mandela-effect header/trailer")
    changed = changed or c

    # 3. Update links (GitHub + MC Inside + CurseForge if live)
    old_links = (
        f'      links: [{nl}'
        f'        {{ platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/maps/171857-effekt-mandely.html" }}{nl}'
        f'      ]{nl}'
        f'    }},{nl}'
        f'    {{{nl}'
        f'      id: "salvation-point",'
    )
    link_entries = [
        f'        {{ platform: "github", label: "GitHub", url: "{GH_URL}" }},',
        f'        {{ platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/maps/171857-effekt-mandely.html" }}' + ("," if cf_live else ""),
    ]
    if cf_live:
        link_entries.append(f'        {{ platform: "curseforge", label: "CurseForge", url: "{CF_URL}" }}')
    new_links = (
        f'      links: [{nl}'
        + nl.join(link_entries)
        + f'{nl}      ]{nl}'
        f'    }},{nl}'
        f'    {{{nl}'
        f'      id: "salvation-point",'
    )
    if GH_URL not in text:
        text, c = replace_once_or_already(text, old_links, new_links, "catalog.js mandela-effect links")
        changed = changed or c
    elif cf_live and CF_URL not in text:
        old_no_cf = (
            f'        {{ platform: "github", label: "GitHub", url: "{GH_URL}" }},{nl}'
            f'        {{ platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/maps/171857-effekt-mandely.html" }}{nl}'
            f'      ]'
        )
        new_with_cf = (
            f'        {{ platform: "github", label: "GitHub", url: "{GH_URL}" }},{nl}'
            f'        {{ platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/maps/171857-effekt-mandely.html" }},{nl}'
            f'        {{ platform: "curseforge", label: "CurseForge", url: "{CF_URL}" }}{nl}'
            f'      ]'
        )
        text, c = replace_once_or_already(text, old_no_cf, new_with_cf, "catalog.js add live CF link")
        changed = changed or c

    return text, changed


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--apply", action="store_true", help="Write changes to disk")
    parser.add_argument("--dry-run", action="store_true", help="Validate patches without writing")
    args = parser.parse_args()

    cf_live = is_curseforge_approved()
    print(f"[mandela-activate] CurseForge 1900629 approved={cf_live}")

    idx_new, idx_changed = patch_index_html(INDEX_HTML.read_text(encoding="utf-8"))
    app_new, app_changed = patch_app_js(APP_JS.read_text(encoding="utf-8"))
    cat_new, cat_changed = patch_catalog_js(CATALOG_JS.read_text(encoding="utf-8"), cf_live)

    print(
        f"[mandela-activate] Changes: index.html={idx_changed}, app.js={app_changed}, data/catalog.js={cat_changed}"
    )

    if args.apply and not args.dry_run:
        if idx_changed:
            INDEX_HTML.write_text(idx_new, encoding="utf-8")
        if app_changed:
            APP_JS.write_text(app_new, encoding="utf-8")
        if cat_changed:
            CATALOG_JS.write_text(cat_new, encoding="utf-8")
        print("[mandela-activate] Applied successfully.")
    else:
        print("[mandela-activate] Dry-run passed with 0 errors.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
