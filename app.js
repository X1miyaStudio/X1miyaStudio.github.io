(() => {
  const catalog = window.X1MIYA_CATALOG;
  if (!catalog) return;
  const liveRoot = window.X1MIYA_LIVE || { syncedAt: "", totals: {}, youtube: { studio: [], main: [] }, projects: {} };

  const I18N = {
    ru: {
      "nav.projects": "Проекты",
      "nav.videos": "Трейлеры",
      "nav.roadmap": "В разработке",
      "nav.divisions": "Студия",
      "nav.platforms": "Площадки",
      "nav.socials": "Соцсети",
      "hero.badge": "ЖИВОЙ КАТАЛОГ · JAVA · BEDROCK · DUNGEONS II",
      "hero.subtitle":
        "Независимая авторская студия и креативная лаборатория Minecraft. Все актуальные карты, датапаки, ресурспаки, Bedrock-аддоны и моды Dungeons II — с живыми релизами, трейлерами, скриншотами и скачиванием в один клик.",
      "hero.ctaProjects": "Открыть проекты",
      "hero.ctaSocials": "Соцсети и ссылки",
      "stats.downloads": "Скачиваний",
      "stats.projects": "Релизов",
      "stats.divisions": "Отдела студии",
      "spotlight.label": "ФЛАГМАН СТУДИИ",
      "projects.kicker": "ВЫШЕДШИЕ РЕЛИЗЫ",
      "projects.title": "Каталог проектов",
      "projects.searchPlaceholder": "Поиск проекта, версии...",
      "projects.featuredOnly": "Флагманы ★",
      "projects.empty": "По этому фильтру ничего не найдено.",
      "projects.reset": "Сбросить фильтры",
      "projects.more": "Подробнее →",
      "videos.kicker": "YOUTUBE · @X1MIYASTUDIO",
      "videos.title": "Трейлеры и видео студии",
      "videos.all": "Все видео на YouTube ↗",
      "roadmap.kicker": "ДОРОЖНАЯ КАРТА · СКОРО",
      "roadmap.title": "В разработке",
      "roadmap.follow": "Дневники разработки в Telegram ↗",
      "roadmap.progress": "Готовность",
      "roadmap.watchTrailer": "▶ Смотреть трейлер",
      "divisions.kicker": "ПРОИЗВОДСТВЕННАЯ СИСТЕМА",
      "divisions.title": "Как устроена X1miyaStudio",
      "platforms.kicker": "ОФИЦИАЛЬНЫЕ ПЛОЩАДКИ",
      "platforms.title": "Где скачать и следить за кодом",
      "socials.kicker": "МЕДИА И СООБЩЕСТВО",
      "socials.title": "Все социальные сети",
      "contact.label": "Сотрудничество и предложения:",
      "contact.copy": "Скопировать Email",
      "contact.copied": "Скопировано ✓",
      "footer.since": "Основана 23.03.2023",
      "footer.license":
        "Лицензия Custom ARR: разрешено личное использование, серверы, бесплатные модпаки и видео/стримы с указанием X1miyaStudio. Перезалив и продажа запрещены.",
      "footer.synced": "Синхронизация релизов:",
      "detail.back": "Назад в каталог",
      "detail.copyLink": "Скопировать ссылку",
      "detail.linkCopied": "Ссылка скопирована ✓",
      "detail.allLinks": "Все площадки и страницы проекта",
      "detail.aboutKicker": "ПОДРОБНО О ПРОЕКТЕ",
      "detail.trailerKicker": "ТРЕЙЛЕР / ОБЗОР",
      "detail.specsKicker": "ХАРАКТЕРИСТИКИ И УСТАНОВКА",
      "detail.changelogKicker": "ПОСЛЕДНИЙ РЕЛИЗ",
      "detail.refresh": "Обновить ↻",
      "detail.refreshing": "Загрузка...",
      "detail.supportSub": "Официальная площадка · поддержка студии",
      "detail.directTitle": "Прямое скачивание (GitHub)",
      "detail.otherFiles": "Другие файлы релиза:",
      "detail.downloadOn": "Скачать на",
      "detail.liveDownloads": "загрузок",
      "detail.cfNote": "Загрузки на CurseForge и PMC считаются напрямую на самих площадках (монетизация засчитывается при переходе по главной кнопке).",
      "detail.specVersion": "Версия игры",
      "detail.specRelease": "Релиз",
      "detail.specPlayers": "Формат / игроки",
      "detail.specReq": "Требования",
      "detail.installTitle": "Как установить:"
    },
    en: {
      "nav.projects": "Projects",
      "nav.videos": "Trailers",
      "nav.roadmap": "In Dev",
      "nav.divisions": "Studio",
      "nav.platforms": "Platforms",
      "nav.socials": "Socials",
      "hero.badge": "LIVE CATALOG · JAVA · BEDROCK · DUNGEONS II",
      "hero.subtitle":
        "Independent creative studio & Minecraft engineering lab. Every live map, data pack, resource pack, Bedrock add-on, and Dungeons II mod — with live releases, trailers, galleries & 1-click downloads.",
      "hero.ctaProjects": "Explore Projects",
      "hero.ctaSocials": "Socials & Links",
      "stats.downloads": "Downloads",
      "stats.projects": "Releases",
      "stats.divisions": "Studio Units",
      "spotlight.label": "STUDIO FLAGSHIP",
      "projects.kicker": "PUBLISHED RELEASES",
      "projects.title": "Project Catalog",
      "projects.searchPlaceholder": "Search title, version...",
      "projects.featuredOnly": "Featured ★",
      "projects.empty": "No projects match this filter.",
      "projects.reset": "Reset filters",
      "projects.more": "Details →",
      "videos.kicker": "YOUTUBE · @X1MIYASTUDIO",
      "videos.title": "Studio Trailers & Videos",
      "videos.all": "All videos on YouTube ↗",
      "roadmap.kicker": "ROADMAP · COMING SOON",
      "roadmap.title": "In Development",
      "roadmap.follow": "Devlogs on Telegram ↗",
      "roadmap.progress": "Progress",
      "roadmap.watchTrailer": "▶ Watch Trailer",
      "divisions.kicker": "PRODUCTION SYSTEM",
      "divisions.title": "Inside X1miyaStudio",
      "platforms.kicker": "OFFICIAL PROFILES",
      "platforms.title": "Download & Source Hubs",
      "socials.kicker": "MEDIA & COMMUNITY",
      "socials.title": "All Social Channels",
      "contact.label": "Business & studio inquiries:",
      "contact.copy": "Copy Email",
      "contact.copied": "Copied ✓",
      "footer.since": "Founded Mar 23, 2023",
      "footer.license":
        "Custom ARR License: personal play, servers, free modpacks, and videos/streams are allowed with credit to X1miyaStudio. Reuploads and resale are prohibited.",
      "footer.synced": "Releases synced:",
      "detail.back": "Back to catalog",
      "detail.copyLink": "Copy link",
      "detail.linkCopied": "Link copied ✓",
      "detail.allLinks": "All official links & mirrors",
      "detail.aboutKicker": "ABOUT THIS PROJECT",
      "detail.trailerKicker": "TRAILER / SHOWCASE",
      "detail.specsKicker": "SPECS & INSTALLATION",
      "detail.changelogKicker": "LATEST RELEASE",
      "detail.refresh": "Refresh ↻",
      "detail.refreshing": "Loading...",
      "detail.supportSub": "Official platform · supports the studio",
      "detail.directTitle": "Direct Download (GitHub)",
      "detail.otherFiles": "Other release files:",
      "detail.downloadOn": "Download on",
      "detail.liveDownloads": "downloads",
      "detail.cfNote": "CurseForge & PMC downloads are counted directly on those platforms (creator revenue applies via the primary platform button).",
      "detail.specVersion": "Game Version",
      "detail.specRelease": "Release",
      "detail.specPlayers": "Mode / Players",
      "detail.specReq": "Requirements",
      "detail.installTitle": "How to install:"
    }
  };

  const INSTALL_STEPS = {
    maps: {
      ru: [
        "Скачай архив карты (.zip) и распакуй папку мира.",
        "Перемести папку в .minecraft/saves/ (для сервера — в корень мира).",
        "Запусти нужную версию Minecraft Java и выбери мир в одиночной игре."
      ],
      en: [
        "Download the map archive (.zip) and extract the world folder.",
        "Move the extracted folder into .minecraft/saves/.",
        "Launch the matching Minecraft Java version and open the world."
      ]
    },
    datapacks: {
      ru: [
        "Скачай архив датапака (.zip) — распаковывать не нужно.",
        "Помести .zip в папку .minecraft/saves/<твой_мир>/datapacks/.",
        "Зайди в мир и введи /reload (при первом запуске появится приветствие X1miyaStudio)."
      ],
      en: [
        "Download the data pack (.zip) — keep it zipped.",
        "Place the .zip file into .minecraft/saves/<your_world>/datapacks/.",
        "Enter the world and run /reload to initialize the pack."
      ]
    },
    resourcepacks: {
      ru: [
        "Скачай архив ресурспака (.zip).",
        "Помести файл в папку .minecraft/resourcepacks/.",
        "Включи его в меню «Настройки → Пакеты ресурсов»."
      ],
      en: [
        "Download the resource pack (.zip).",
        "Drop it into .minecraft/resourcepacks/.",
        "Enable it under Options → Resource Packs in-game."
      ]
    },
    bedrock: {
      ru: [
        "Скачай файл .mcpack и просто дважды кликни по нему (откроется Minecraft Bedrock).",
        "В настройках мира активируй Behavior Pack «Better Furnaces».",
        "Заходи в мир — все 190 рецептов работают сразу без экспериментов."
      ],
      en: [
        "Download the .mcpack file and double-click it to import into Minecraft Bedrock.",
        "Enable the Behavior Pack in your world settings.",
        "Load the world — all 190 recipes work immediately."
      ]
    },
    md2: {
      ru: [
        "Убедись, что установлен Blueprint Loader 2.0+ для Minecraft Dungeons II (UE 5.6).",
        "Распакуй .pak/.ucas/.utoc из архива в папку ~mods игры.",
        "Запусти Minecraft Dungeons II — мод активируется автоматически."
      ],
      en: [
        "Ensure Blueprint Loader 2.0+ is installed for Minecraft Dungeons II (UE 5.6).",
        "Extract the mod files into your game's ~mods directory.",
        "Launch Minecraft Dungeons II — the mod loads automatically."
      ]
    }
  };

  const CATEGORIES = [
    { id: "all", label: { ru: "Все", en: "All" } },
    { id: "maps", label: { ru: "Карты Java", en: "Java Maps" } },
    { id: "datapacks", label: { ru: "Датапаки", en: "Data Packs" } },
    { id: "resourcepacks", label: { ru: "Ресурспаки", en: "Resource Packs" } },
    { id: "bedrock", label: { ru: "Bedrock", en: "Bedrock" } },
    { id: "md2", label: { ru: "Dungeons II", en: "Dungeons II" } }
  ];

  const CAT_SHORT = {
    maps: { ru: "КАРТА", en: "MAP" },
    datapacks: { ru: "ДАТАПАК", en: "DATA PACK" },
    resourcepacks: { ru: "РЕСУРСПАК", en: "RESOURCE PACK" },
    bedrock: { ru: "BEDROCK", en: "BEDROCK" },
    md2: { ru: "DUNGEONS II", en: "DUNGEONS II" }
  };

  const BRAND_ICONS = {
    youtube: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>`,
    telegram: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.2 18.6 19.8c-.25 1.1-.9 1.38-1.82.86l-5.04-3.72-2.43 2.34c-.27.27-.5.5-1.02.5l.36-5.14 9.36-8.46c.4-.36-.09-.56-.63-.2L5.8 13.47.82 11.9c-1.08-.34-1.1-1.08.23-1.6L20.5 2.8c.9-.33 1.69.2 1.4 1.4Z"/></svg>`,
    discord: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3c-.2.4-.4.9-.6 1.3a18.3 18.3 0 0 0-5.6 0C9 3.9 8.8 3.4 8.6 3a19.8 19.8 0 0 0-4.9 1.4C.6 9-.3 13.5.2 18a19.9 19.9 0 0 0 6 3c.5-.7.9-1.4 1.3-2.1-.7-.3-1.4-.6-2-.9l.5-.4c3.9 1.8 8.2 1.8 12 0l.5.4c-.6.3-1.3.6-2 .9.4.7.8 1.4 1.3 2.1a19.9 19.9 0 0 0 6-3c.5-5.2-.9-9.7-3.5-13.6ZM8.2 15.2c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4c1.2 0 2.1 1.1 2.1 2.4s-.9 2.4-2.1 2.4Zm7.6 0c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4c1.2 0 2.1 1.1 2.1 2.4s-.9 2.4-2.1 2.4Z"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.6 6.7a4.9 4.9 0 0 1-3.9-4.7h-3.4v13.2a2.9 2.9 0 1 1-2-2.8V8.9a6.4 6.4 0 1 0 5.4 6.3V8.7a8.2 8.2 0 0 0 4.8 1.5V6.8c-.3 0-.6 0-.9-.1Z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17 5.2 18 5.5 18 5.5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z"/></svg>`,
    modrinth: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/><path d="M8 14v-4l4 3 4-3v4"/></svg>`,
    curseforge: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.9 9.1c0-.3.2-.5.5-.6l2.4-.5c.4-.1.7-.4.7-.8V5.5c0-.4-.3-.7-.7-.7H4.2c-.5 0-.8.4-.7.9l.8 2.5c.1.3.4.5.7.5h1.8c.4 0 .7.3.7.7v.8c0 2.3 1.5 4.2 3.6 4.9L9.8 18c-.2.5.1 1 .7 1h6.1c.6 0 .9-.6.7-1.1l-1.2-2.7c1.1-.9 1.8-2.3 1.8-3.8V9.1Z"/></svg>`,
    pmc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/></svg>`,
    mcinside: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z"/><path d="M3 7l9 5 9-5M12 12v10"/></svg>`
  };

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const p = params.get("lang");
    if (p === "ru" || p === "en") return p;
    const saved = localStorage.getItem("x1miya_lang");
    if (saved === "ru" || saved === "en") return saved;
    const nav = (navigator.language || "ru").toLowerCase();
    return nav.startsWith("ru") || nav.startsWith("uk") || nav.startsWith("be") ? "ru" : "en";
  }

  function detectInitialCategory() {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    if (CATEGORIES.some((c) => c.id === hash)) return hash;
    return "all";
  }

  function detectInitialProject() {
    const params = new URLSearchParams(window.location.search);
    const pid = params.get("project");
    if (pid && catalog.projects.some((p) => p.id === pid)) return pid;
    const m = window.location.hash.match(/^#project\/([a-z0-9_-]+)$/i);
    if (m && catalog.projects.some((p) => p.id === m[1])) return m[1];
    return null;
  }

  const spotlightItems = (catalog.spotlightIds || [])
    .map((id) => catalog.projects.find((p) => p.id === id))
    .filter(Boolean);

  function buildInitialLiveCache() {
    const merged = { ...(liveRoot.projects || {}) };
    const TTL = 6 * 60 * 60 * 1000; // keep user-refreshed release data for 6h across reloads
    const staticSyncTs = liveRoot.syncedAt ? Date.parse(liveRoot.syncedAt) : 0;
    for (const p of catalog.projects) {
      try {
        const cached = JSON.parse(localStorage.getItem(`x1miya_live_${p.id}`) || "null");
        if (cached && cached.data && Date.now() - cached.ts < TTL && cached.ts >= staticSyncTs) {
          merged[p.id] = { ...(merged[p.id] || {}), ...cached.data };
        }
      } catch {}
    }
    return merged;
  }

  const state = {
    lang: detectInitialLang(),
    category: detectInitialCategory(),
    search: "",
    featuredOnly: false,
    spotIndex: 0,
    activeProjectId: detectInitialProject(),
    liveCache: buildInitialLiveCache()
  };

  const els = {
    langBtns: document.querySelectorAll(".lang-btn"),
    tabs: document.getElementById("category-tabs"),
    grid: document.getElementById("projects-grid"),
    empty: document.getElementById("empty-state"),
    search: document.getElementById("project-search"),
    featuredOnly: document.getElementById("featured-only"),
    resetBtn: document.getElementById("reset-filters"),
    videosGrid: document.getElementById("videos-grid"),
    roadmapGrid: document.getElementById("roadmap-grid"),
    divisionsGrid: document.getElementById("divisions-grid"),
    platformsGrid: document.getElementById("platforms-grid"),
    socialsGrid: document.getElementById("socials-grid"),
    copyEmailBtn: document.getElementById("copy-email"),
    studioEmail: document.getElementById("studio-email"),
    statDownloads: document.getElementById("stat-downloads"),
    statProjects: document.getElementById("stat-projects"),
    metaUpdated: document.getElementById("meta-updated"),
    spotFrame: document.getElementById("spotlight-frame"),
    spotMedia: document.getElementById("spotlight-media"),
    spotMeta: document.getElementById("spotlight-meta"),
    spotTitle: document.getElementById("spotlight-title"),
    spotDesc: document.getElementById("spotlight-desc"),
    spotLinks: document.getElementById("spotlight-links"),
    spotCounter: document.getElementById("spot-counter"),
    spotDots: document.getElementById("spotlight-dots"),
    spotPrev: document.getElementById("spot-prev"),
    spotNext: document.getElementById("spot-next"),
    overlay: document.getElementById("project-overlay"),
    pdBack: document.getElementById("pd-back"),
    pdClose: document.getElementById("pd-close"),
    pdShare: document.getElementById("pd-share"),
    pdStage: document.getElementById("pd-main-stage"),
    pdThumbs: document.getElementById("pd-thumbs"),
    pdBadges: document.getElementById("pd-badges"),
    pdTitle: document.getElementById("pd-title"),
    pdDesc: document.getElementById("pd-desc"),
    pdLongDesc: document.getElementById("pd-longdesc"),
    pdHighlights: document.getElementById("pd-highlights"),
    pdDownloadDeck: document.getElementById("pd-download-deck"),
    pdStatsStrip: document.getElementById("pd-stats-strip"),
    pdLinksRow: document.getElementById("pd-links-row"),
    pdTrailerPanel: document.getElementById("pd-trailer-panel"),
    pdTrailerBox: document.getElementById("pd-trailer-box"),
    pdSpecsList: document.getElementById("pd-specs-list"),
    pdInstallBox: document.getElementById("pd-install-box"),
    pdChangelogSection: document.getElementById("pd-changelog-section"),
    pdChangelogTitle: document.getElementById("pd-changelog-title"),
    pdChangelogBody: document.getElementById("pd-changelog-body"),
    pdRefresh: document.getElementById("pd-refresh"),
    videoModal: document.getElementById("video-modal"),
    videoModalTitle: document.getElementById("video-modal-title"),
    videoModalFrame: document.getElementById("video-modal-frame"),
    videoModalClose: document.getElementById("video-modal-close"),
    lightbox: document.getElementById("lightbox"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    lightboxClose: document.getElementById("lightbox-close")
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function formatCompact(n) {
    if (!n || n <= 0) return "";
    if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 1 : 1).replace(/\.0$/, "")}K`;
    return String(n);
  }

  function getCover(p) {
    if (!p.cover) return null;
    return p.cover[state.lang] || p.cover.ru || p.cover.en || null;
  }

  function getLive(pid) {
    return state.liveCache[pid] || null;
  }

  function getTotalDownloads(pid) {
    const live = getLive(pid);
    if (!live) return 0;
    return (live.mci?.downloads || 0) + (live.modrinth?.downloads || 0) + (live.github?.downloads || 0);
  }

  function getEffectiveVersion(p) {
    const live = getLive(p.id);
    return live?.github?.tag || live?.modrinth?.latest?.version || p.version;
  }

  function getTrailerId(p) {
    if (p.trailer) return p.trailer;
    const live = getLive(p.id);
    return live?.autoTrailer?.id || null;
  }

  function pickLocalizedAsset(p) {
    const live = getLive(p.id);
    const assets = live?.github?.assets || [];
    if (assets.length) {
      const langTag = state.lang === "ru" ? "_ru" : "_en";
      const match = assets.find((a) => a.name.toLowerCase().includes(langTag));
      if (match) return match;
      return live.github.directAsset || assets[0];
    }
    if (live?.github?.directAsset) return live.github.directAsset;
    if (live?.modrinth?.latest?.file) return live.modrinth.latest.file;
    return null;
  }

  function pickPrimaryMonetizedLink(p) {
    const priority = ["curseforge", "modrinth", "mcinside", "pmc", "github"];
    for (const plat of priority) {
      const found = (p.links || []).find((l) => l.platform === plat);
      if (found) return found;
    }
    return (p.links || [])[0] || null;
  }

  function renderSimpleMarkdown(md) {
    if (!md) return "";
    const cleaned = md
      .replace(/\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)/g, "")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/<[^>]+>/g, "")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, "$1");
    const lines = cleaned.split(/\r?\n/);
    let html = "";
    let inList = false;
    for (const raw of lines) {
      const line = raw.trim();
      if (!line || /^[-*_]{3,}$/.test(line)) {
        if (inList) { html += "</ul>"; inList = false; }
        continue;
      }
      if (/^#{1,4}\s+/.test(line)) {
        if (inList) { html += "</ul>"; inList = false; }
        html += `<h4>${esc(line.replace(/^#{1,4}\s+/, ""))}</h4>`;
      } else if (/^[-*•]\s+/.test(line)) {
        if (!inList) { html += "<ul>"; inList = true; }
        const body = esc(line.replace(/^[-*•]\s+/, ""))
          .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
          .replace(/`([^`]+)`/g, "<code>$1</code>");
        html += `<li>${body}</li>`;
      } else {
        if (inList) { html += "</ul>"; inList = false; }
        const body = esc(line)
          .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
          .replace(/`([^`]+)`/g, "<code>$1</code>");
        html += `<p style="margin:4px 0">${body}</p>`;
      }
    }
    if (inList) html += "</ul>";
    return html;
  }

  async function lazyRefreshProject(p, force = false) {
    if (!p.githubRepo && !p.modrinthSlug) return;
    const cacheKey = `x1miya_live_${p.id}`;
    if (!force) {
      try {
        const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
        if (cached && Date.now() - cached.ts < 30 * 60 * 1000) {
          state.liveCache[p.id] = { ...(state.liveCache[p.id] || {}), ...cached.data };
          return;
        }
      } catch {}
    }

    const updated = { ...(state.liveCache[p.id] || {}) };
    const tasks = [];

    if (p.githubRepo) {
      tasks.push(
        fetch(`https://api.github.com/repos/${p.githubRepo}/releases?per_page=10`, {
          headers: { Accept: "application/vnd.github+json" }
        })
          .then((r) => (r.ok ? r.json() : null))
          .then((rels) => {
            if (!Array.isArray(rels) || !rels.length) return;
            const totalDl = rels.reduce(
              (sum, r) => sum + (r.assets || []).reduce((a, x) => a + (x.download_count || 0), 0),
              0
            );
            const rel = rels.find((r) => !r.draft) || rels[0];
            const assets = (rel.assets || []).map((a) => ({
              name: a.name,
              url: a.browser_download_url,
              size: a.size,
              downloads: a.download_count || 0
            }));
            updated.github = {
              tag: rel.tag_name || "",
              name: rel.name || rel.tag_name || "",
              publishedAt: (rel.published_at || "").slice(0, 10),
              htmlUrl: rel.html_url || `https://github.com/${p.githubRepo}/releases`,
              changelog: (rel.body || "").slice(0, 2400),
              downloads: totalDl,
              directAsset: assets[0] || null,
              assets: assets.slice(0, 6)
            };
          })
          .catch(() => {})
      );
    }

    if (p.modrinthSlug) {
      tasks.push(
        fetch(`https://api.modrinth.com/v2/project/${p.modrinthSlug}`)
          .then((r) => (r.ok ? r.json() : null))
          .then((proj) => {
            if (!proj) return;
            updated.modrinth = {
              ...(updated.modrinth || {}),
              downloads: proj.downloads || 0,
              followers: proj.followers || 0,
              gallery: (proj.gallery || []).slice(0, 6).map((g) => ({
                url: g.url,
                title: g.title || ""
              }))
            };
          })
          .catch(() => {})
      );
    }

    await Promise.all(tasks);
    state.liveCache[p.id] = updated;
    try {
      localStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), data: updated }));
    } catch {}
  }

  const IS_FILE_PROTOCOL = window.location.protocol === "file:";

  function makeYtIframe(videoId) {
    return `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
  }

  function openVideoModal(videoId, title) {
    // YouTube blocks iframe playback with Error 153 on file:// (no HTTP Referer header).
    // Locally open directly on YouTube; on HTTPS (GitHub Pages) play inside the modal!
    if (IS_FILE_PROTOCOL) {
      window.open(`https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`, "_blank", "noopener,noreferrer");
      return;
    }
    els.videoModalTitle.textContent = title || "X1miyaStudio Trailer";
    els.videoModalFrame.innerHTML = makeYtIframe(videoId);
    els.videoModal.classList.remove("hidden");
  }

  function closeVideoModal() {
    els.videoModal.classList.add("hidden");
    els.videoModalFrame.innerHTML = "";
  }

  function openLightbox(src, caption) {
    els.lightboxImg.src = src;
    els.lightboxImg.alt = caption;
    els.lightboxCaption.textContent = caption;
    els.lightbox.classList.remove("hidden");
  }

  function closeLightbox() {
    els.lightbox.classList.add("hidden");
  }

  function syncUrlProject(pid) {
    try {
      const url = new URL(window.location.href);
      if (pid) url.searchParams.set("project", pid);
      else url.searchParams.delete("project");
      window.history.replaceState({}, "", url.toString());
    } catch {}
  }

  function openProject(pid, pushUrl = true) {
    const p = catalog.projects.find((item) => item.id === pid);
    if (!p) return;
    state.activeProjectId = pid;
    if (pushUrl) syncUrlProject(pid);
    renderProjectOverlay(p);
    els.overlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    // Quietly check GitHub/Modrinth (uses 30-min localStorage cache) so newly published releases appear automatically
    if (p.githubRepo || p.modrinthSlug) {
      lazyRefreshProject(p, false).then(() => {
        if (state.activeProjectId === pid) renderProjectOverlay(p);
        renderProjects();
      });
    }
  }

  function closeProject() {
    state.activeProjectId = null;
    els.pdTrailerBox.innerHTML = "";
    els.overlay.classList.add("hidden");
    document.body.style.overflow = "";
    syncUrlProject(null);
  }

  function renderProjectOverlay(p) {
    const dict = I18N[state.lang];
    const live = getLive(p.id);
    const ver = getEffectiveVersion(p);
    const catLabel = CAT_SHORT[p.category]?.[state.lang] || p.category;
    const cov = getCover(p);

    // Media gallery (cover + local screenshots/infographics + Modrinth gallery)
    const mediaItems = [];
    const seenUrls = new Set();
    const pushMedia = (src, title) => {
      if (!src || seenUrls.has(src)) return;
      seenUrls.add(src);
      mediaItems.push({ src, title: title || p.title[state.lang] });
    };
    if (cov) pushMedia(cov, `${p.title[state.lang]} (${ver})`);
    const localGallery = p.gallery || [];
    localGallery.forEach((g, idx) => pushMedia(g, `${p.title[state.lang]} · #${idx + 1}`));
    // Only fall back to Modrinth CDN gallery when no curated local gallery exists (prevents duplicates!)
    if (!localGallery.length) {
      (live?.modrinth?.gallery || []).forEach((g) => pushMedia(g.url, g.title || p.title[state.lang]));
    }

    const renderMainStage = (idx) => {
      const m = mediaItems[idx] || mediaItems[0];
      if (!m) return;
      els.pdStage.innerHTML = `<img src="${esc(m.src)}" alt="${esc(m.title)}" class="pd-stage-cover" />`;
      els.pdStage.onclick = () => openLightbox(m.src, m.title);
      els.pdThumbs.querySelectorAll(".pd-thumb").forEach((t, i) => {
        t.classList.toggle("active", i === idx);
      });
    };

    if (mediaItems.length > 1) {
      els.pdThumbs.innerHTML = mediaItems
        .map(
          (m, idx) => `
            <button type="button" class="pd-thumb${idx === 0 ? " active" : ""}" data-idx="${idx}">
              <img src="${esc(m.src)}" alt="${esc(m.title)}" loading="lazy" />
            </button>
          `
        )
        .join("");
      els.pdThumbs.querySelectorAll(".pd-thumb").forEach((btn) => {
        btn.addEventListener("click", () => renderMainStage(Number(btn.dataset.idx)));
      });
    } else {
      els.pdThumbs.innerHTML = "";
    }
    renderMainStage(0);

    // Badges
    const totalDl = getTotalDownloads(p.id);
    const pubDate = live?.github?.publishedAt || live?.modrinth?.latest?.publishedAt || "";
    els.pdBadges.innerHTML = `
      <span class="vbadge vbadge--cat">${esc(catLabel)}</span>
      <span class="pill pill--game">${esc(p.gameVersion)}</span>
      <span class="pill">${live?.github ? '<span class="live-dot"></span>' : ""}${esc(ver)}</span>
      ${pubDate ? `<span class="pill">${esc(pubDate)}</span>` : ""}
      ${totalDl > 0 ? `<span class="card-dl-pill">↓ ${esc(totalDl.toLocaleString())} ${esc(dict["detail.liveDownloads"])}</span>` : ""}
    `;

    els.pdTitle.textContent = p.title[state.lang];
    els.pdDesc.textContent = p.desc[state.lang];

    // Hybrid Download Deck
    const primaryLink = pickPrimaryMonetizedLink(p);
    const directAsset = pickLocalizedAsset(p);
    const allAssets = live?.github?.assets || [];
    const extraAssets = allAssets.filter((a) => !directAsset || a.url !== directAsset.url);

    let deckHtml = `<div class="pd-dl-row">`;
    if (primaryLink) {
      deckHtml += `
        <a class="pd-dl-primary pd-dl-primary--${esc(primaryLink.platform)}" href="${esc(primaryLink.url)}" target="_blank" rel="noopener noreferrer">
          <span class="pd-dl-primary__main">${esc(dict["detail.downloadOn"])} ${esc(primaryLink.label)} ↗</span>
          <span class="pd-dl-primary__sub">${esc(dict["detail.supportSub"])}</span>
        </a>
      `;
    }
    if (directAsset && directAsset.url) {
      const sz = formatBytes(directAsset.size);
      deckHtml += `
        <a class="pd-dl-direct" href="${esc(directAsset.url)}" download>
          <span class="pd-dl-direct__main">↓ ${esc(dict["detail.directTitle"])}</span>
          <span class="pd-dl-direct__sub">${esc(directAsset.name)}${sz ? ` · ${sz}` : ""}</span>
        </a>
      `;
    }
    deckHtml += `</div>`;

    if (extraAssets.length) {
      deckHtml += `
        <div class="pd-extra-assets">
          <span>${esc(dict["detail.otherFiles"])}</span>
          ${extraAssets
            .map(
              (a) =>
                `<a class="pd-asset-chip" href="${esc(a.url)}" download>↓ ${esc(a.name)}${
                  a.size ? ` (${formatBytes(a.size)})` : ""
                }</a>`
            )
            .join("")}
        </div>
      `;
    }
    els.pdDownloadDeck.innerHTML = deckHtml;

    // Multi-Platform Live Download Breakdown
    const chips = [];
    if (live?.mci?.downloads > 0) {
      chips.push(`<span class="pd-stat-chip">MC Inside: <strong>${live.mci.downloads.toLocaleString()}</strong></span>`);
    }
    if (live?.modrinth?.downloads > 0) {
      chips.push(`<span class="pd-stat-chip">Modrinth: <strong>${live.modrinth.downloads.toLocaleString()}</strong></span>`);
    }
    if (live?.github) {
      chips.push(`<span class="pd-stat-chip">GitHub Releases: <strong>${(live.github.downloads || 0).toLocaleString()}</strong></span>`);
    }
    if (live?.mci?.views > 0) {
      chips.push(`<span class="pd-stat-chip">Views (MCI): <strong>${live.mci.views.toLocaleString()}</strong></span>`);
    }
    if (chips.length) {
      els.pdStatsStrip.classList.remove("hidden");
      els.pdStatsStrip.innerHTML = `${chips.join("")}<span class="pd-stat-note">${esc(dict["detail.cfNote"])}</span>`;
    } else {
      els.pdStatsStrip.classList.add("hidden");
    }

    // All Links
    els.pdLinksRow.innerHTML = (p.links || [])
      .map(
        (l) => `
          <a class="plink plink--${esc(l.platform)}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
            ${esc(l.label)} ↗
          </a>
        `
      )
      .join("");

    // Detailed About + Highlights
    const longText = p.longDesc?.[state.lang] || p.desc[state.lang];
    els.pdLongDesc.innerHTML = longText
      .split(/\n\n+/)
      .map((para) => `<p>${esc(para)}</p>`)
      .join("");

    const hl = p.highlights?.[state.lang] || [];
    els.pdHighlights.innerHTML = hl.map((item) => `<li>${esc(item)}</li>`).join("");
    els.pdHighlights.classList.toggle("hidden", hl.length === 0);

    // Embedded YouTube Trailer (real 16:9 only; opens on YouTube over file:// to avoid Error 153)
    const trailerId = getTrailerId(p);
    if (trailerId) {
      els.pdTrailerPanel.classList.remove("hidden");
      const thumbUrl = live?.autoTrailer?.id === trailerId && live.autoTrailer.thumbnail
        ? live.autoTrailer.thumbnail
        : `https://i.ytimg.com/vi/${esc(trailerId)}/maxresdefault.jpg`;
      els.pdTrailerBox.innerHTML = `
        <button type="button" class="pd-trailer-poster" id="pd-play-trailer" aria-label="Play trailer">
          <img src="${esc(thumbUrl)}" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${esc(trailerId)}/hqdefault.jpg'" alt="${esc(p.title[state.lang])} Trailer" loading="lazy" />
          <span class="video-play-btn">▶</span>
          ${IS_FILE_PROTOCOL ? '<span class="video-date">YouTube ↗</span>' : ""}
        </button>
      `;
      document.getElementById("pd-play-trailer")?.addEventListener("click", () => {
        if (IS_FILE_PROTOCOL) {
          window.open(`https://www.youtube.com/watch?v=${encodeURIComponent(trailerId)}`, "_blank", "noopener,noreferrer");
        } else {
          els.pdTrailerBox.innerHTML = makeYtIframe(trailerId);
        }
      });
    } else {
      els.pdTrailerPanel.classList.add("hidden");
      els.pdTrailerBox.innerHTML = "";
    }

    // Specs + Install Guide
    els.pdSpecsList.innerHTML = `
      <div class="pd-spec-item"><span class="pd-spec-k">${esc(dict["detail.specVersion"])}</span><span class="pd-spec-v">${esc(p.gameVersion)}</span></div>
      <div class="pd-spec-item"><span class="pd-spec-k">${esc(dict["detail.specRelease"])}</span><span class="pd-spec-v">${esc(ver)} (${esc((p.languages || []).join(" / "))})</span></div>
      <div class="pd-spec-item"><span class="pd-spec-k">${esc(dict["detail.specPlayers"])}</span><span class="pd-spec-v">${esc(p.players?.[state.lang] || "Singleplayer / MP")}</span></div>
      <div class="pd-spec-item"><span class="pd-spec-k">${esc(dict["detail.specReq"])}</span><span class="pd-spec-v">${esc(p.requirements?.[state.lang] || "Vanilla")}</span></div>
    `;

    const steps = INSTALL_STEPS[p.category]?.[state.lang] || [];
    els.pdInstallBox.innerHTML = `
      <strong>${esc(dict["detail.installTitle"])}</strong>
      <ol>${steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
    `;

    // Changelog
    const changelog = live?.github?.changelog || live?.modrinth?.latest?.changelog || "";
    if (changelog) {
      els.pdChangelogSection.classList.remove("hidden");
      els.pdChangelogTitle.textContent = `${live?.github?.name || ver}`;
      els.pdChangelogBody.innerHTML = renderSimpleMarkdown(changelog);
    } else if (p.githubRepo) {
      els.pdChangelogSection.classList.remove("hidden");
      els.pdChangelogTitle.textContent = ver;
      els.pdChangelogBody.innerHTML = `<p style="margin:0;color:var(--muted)">GitHub: <a href="https://github.com/${esc(p.githubRepo)}" target="_blank" rel="noopener noreferrer" style="color:var(--emerald)">github.com/${esc(p.githubRepo)} ↗</a></p>`;
    } else {
      els.pdChangelogSection.classList.add("hidden");
    }

    els.pdRefresh.classList.toggle("hidden", !p.githubRepo && !p.modrinthSlug);
  }

  function applyStaticI18n() {
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });
    els.langBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
  }

  function renderStats() {
    els.statDownloads.textContent = catalog.meta.stats.downloads;
    els.statProjects.textContent = String(catalog.projects.length);
    const syncDate = liveRoot.syncedAt ? liveRoot.syncedAt.slice(0, 10) : catalog.meta.updated;
    els.metaUpdated.textContent = syncDate;
  }

  function renderSpotlight() {
    if (!spotlightItems.length) return;
    const item = spotlightItems[state.spotIndex % spotlightItems.length];
    const cov = getCover(item);
    const ver = getEffectiveVersion(item);
    const catLabel = CAT_SHORT[item.category]?.[state.lang] || item.category;
    const primary = pickPrimaryMonetizedLink(item);
    const direct = pickLocalizedAsset(item);

    els.spotCounter.textContent =
      `${String(state.spotIndex + 1).padStart(2, "0")} / ${String(spotlightItems.length).padStart(2, "0")}`;

    if (cov) {
      els.spotMedia.innerHTML = `<img src="${esc(cov)}" alt="${esc(item.title[state.lang])}" />`;
      els.spotMedia.onclick = () => openProject(item.id);
    }

    els.spotMeta.innerHTML = `
      <span class="pill pill--game">${esc(catLabel)}</span>
      <span class="pill">${esc(item.gameVersion)}</span>
      <span class="pill">${esc(ver)}</span>
    `;
    els.spotTitle.textContent = item.title[state.lang];
    els.spotDesc.textContent = item.desc[state.lang];

    let linksHtml = "";
    if (primary) {
      linksHtml += `<a class="plink plink--${esc(primary.platform)}" href="${esc(primary.url)}" target="_blank" rel="noopener noreferrer">${esc(primary.label)} ↗</a>`;
    }
    if (direct?.url) {
      linksHtml += `<a class="plink plink--direct" href="${esc(direct.url)}" download>↓ .zip</a>`;
    }
    linksHtml += `<button type="button" class="plink plink--more" data-open-proj="${esc(item.id)}">${esc(I18N[state.lang]["projects.more"])}</button>`;
    els.spotLinks.innerHTML = linksHtml;

    els.spotLinks.querySelector("[data-open-proj]")?.addEventListener("click", () => openProject(item.id));

    els.spotDots.innerHTML = spotlightItems
      .map(
        (_, i) => `
          <button type="button" class="spot-dot${i === state.spotIndex ? " active" : ""}" data-idx="${i}" aria-label="Slide ${i + 1}"></button>
        `
      )
      .join("");

    els.spotDots.querySelectorAll(".spot-dot").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.spotIndex = Number(btn.dataset.idx);
        renderSpotlight();
      });
    });
  }

  function renderTabs() {
    const counts = { all: catalog.projects.length };
    catalog.projects.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });

    els.tabs.innerHTML = CATEGORIES.map((cat) => {
      const active = state.category === cat.id ? " active" : "";
      return `
        <button type="button" role="tab" aria-selected="${state.category === cat.id}"
          class="tab-btn${active}" data-cat="${cat.id}">
          <span>${esc(cat.label[state.lang])}</span>
          <span class="tab-count">${counts[cat.id] || 0}</span>
        </button>
      `;
    }).join("");

    els.tabs.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        renderTabs();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const q = state.search.trim().toLowerCase();
    const filtered = catalog.projects.filter((p) => {
      if (state.category !== "all" && p.category !== state.category) return false;
      if (state.featuredOnly && !p.featured) return false;
      if (!q) return true;
      const hay = [
        p.title.ru,
        p.title.en,
        p.desc.ru,
        p.desc.en,
        getEffectiveVersion(p),
        p.gameVersion,
        p.category
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      els.grid.innerHTML = "";
      els.empty.classList.remove("hidden");
      return;
    }

    els.empty.classList.add("hidden");
    els.grid.innerHTML = filtered
      .map((p) => {
        const cov = getCover(p);
        const catLabel = CAT_SHORT[p.category]?.[state.lang] || p.category;
        const ver = getEffectiveVersion(p);
        const primary = pickPrimaryMonetizedLink(p);
        const direct = pickLocalizedAsset(p);
        const extLabel = direct?.name?.toLowerCase().endsWith(".mcpack") ? ".mcpack" : ".zip";
        const totalDl = getTotalDownloads(p.id);
        const langPills = (p.languages || [])
          .map((l) => `<span class="pill">${esc(l)}</span>`)
          .join("");

        let actions = "";
        if (primary) {
          actions += `<a class="plink plink--${esc(primary.platform)}" href="${esc(primary.url)}" target="_blank" rel="noopener noreferrer">${esc(primary.label)} ↗</a>`;
        }
        if (direct?.url) {
          actions += `<a class="plink plink--direct" href="${esc(direct.url)}" download title="${esc(direct.name)}">↓ ${extLabel}</a>`;
        }
        actions += `<button type="button" class="plink plink--more" data-open-proj="${esc(p.id)}">${esc(I18N[state.lang]["projects.more"])}</button>`;

        return `
          <article class="project-card" data-cat="${esc(p.category)}">
            <div class="card-visual card-visual--cover" data-open-proj="${esc(p.id)}">
              <img src="${esc(cov)}" alt="${esc(p.title[state.lang])}" loading="lazy" />
            </div>
            <div class="card-body">
              <div class="card-kicker-row">
                <span class="vbadge vbadge--cat">${esc(catLabel)}</span>
                <div class="card-kicker-right">
                  ${p.featured ? '<span class="vbadge vbadge--star">★</span>' : ""}
                  <span class="card-ver">${direct ? '<span class="live-dot" title="Direct release synced"></span>' : ""}${esc(ver)}</span>
                </div>
              </div>
              <h3 class="card-title">
                <button type="button" class="card-title-btn" data-open-proj="${esc(p.id)}">${esc(p.title[state.lang])}</button>
              </h3>
              <div class="card-pills">
                <span class="pill pill--game">${esc(p.gameVersion)}</span>
                ${langPills}
                ${totalDl > 0 ? `<span class="card-dl-pill">↓ ${esc(formatCompact(totalDl))}</span>` : ""}
              </div>
              <p class="card-desc">${esc(p.desc[state.lang])}</p>
              <div class="card-links">${actions}</div>
            </div>
          </article>
        `;
      })
      .join("");

    els.grid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });

    els.grid.querySelectorAll("[data-open-proj]").forEach((el) => {
      el.addEventListener("click", () => openProject(el.getAttribute("data-open-proj")));
    });
  }

  function renderVideos() {
    const vids = (liveRoot.youtube?.studio || []).filter((v) => !v.isShort).slice(0, 6);
    if (!vids.length) {
      els.videosGrid.innerHTML = "";
      return;
    }
    els.videosGrid.innerHTML = vids
      .map(
        (v) => `
          <button type="button" class="video-card" data-vid="${esc(v.id)}" data-vtitle="${esc(v.title)}">
            <div class="video-thumb">
              <img src="${esc(v.thumbnail)}" alt="${esc(v.title)}" loading="lazy" />
              <span class="video-play-btn">▶</span>
              <span class="video-date">${esc(v.publishedAt)}</span>
            </div>
            <div class="video-info">
              <span class="video-channel">${esc(v.channel)}</span>
              <h3 class="video-title">${esc(v.title)}</h3>
            </div>
          </button>
        `
      )
      .join("");

    els.videosGrid.querySelectorAll(".video-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        openVideoModal(btn.getAttribute("data-vid"), btn.getAttribute("data-vtitle"));
      });
    });
  }

  function renderRoadmap() {
    els.roadmapGrid.innerHTML = (catalog.roadmap || [])
      .map((r) => {
        const iconHtml = r.icon
          ? `<img src="${esc(r.icon)}" alt="${esc(r.title[state.lang])}" class="roadmap-icon" loading="lazy" />`
          : `<div class="roadmap-icon roadmap-icon--glyph">⚡</div>`;
        const coverHtml = r.cover
          ? `<div class="roadmap-cover"><img src="${esc(r.cover)}" alt="${esc(r.title[state.lang])}" loading="lazy" /></div>`
          : "";
        const trailerBtn = r.trailer
          ? `<button type="button" class="roadmap-trailer-btn" data-vid="${esc(r.trailer)}" data-vtitle="${esc(r.title[state.lang])}">${esc(I18N[state.lang]["roadmap.watchTrailer"])}</button>`
          : "";

        return `
          <article class="roadmap-card" style="--rm-color: ${esc(r.color)}">
            ${coverHtml}
            <div class="roadmap-head">
              ${iconHtml}
              <div>
                <h3 class="roadmap-title">${esc(r.title[state.lang])}</h3>
                <div class="roadmap-meta">
                  <span>${esc(r.target)}</span>
                  <span>·</span>
                  <span>${esc(r.status[state.lang])}</span>
                </div>
              </div>
            </div>
            <p class="roadmap-desc">${esc(r.desc[state.lang])}</p>
            ${trailerBtn}
            <div class="roadmap-progress-wrap">
              <div class="roadmap-progress-top">
                <span>${esc(I18N[state.lang]["roadmap.progress"])}</span>
                <span>${esc(r.progress)}%</span>
              </div>
              <div class="roadmap-bar">
                <div class="roadmap-bar-fill" style="width:${esc(r.progress)}%"></div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    els.roadmapGrid.querySelectorAll("[data-vid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openVideoModal(btn.getAttribute("data-vid"), btn.getAttribute("data-vtitle"));
      });
    });
  }

  function renderDivisions() {
    els.divisionsGrid.innerHTML = (catalog.divisions || [])
      .map(
        (d) => `
          <div class="division-card" style="--div-color: ${esc(d.color)}">
            <div class="division-head">
              <span class="division-code">UNIT // ${esc(d.code)}</span>
              <span style="color:${esc(d.color)}">✦</span>
            </div>
            <h3 class="division-name">${esc(d.name)}</h3>
            <p class="division-role">${esc(d.role[state.lang])}</p>
          </div>
        `
      )
      .join("");
  }

  function renderPlatforms() {
    els.platformsGrid.innerHTML = catalog.platforms
      .map(
        (pl) => `
          <a class="hub-card accent-${esc(pl.accent)}" href="${esc(pl.url)}" target="_blank" rel="noopener noreferrer">
            <div class="hub-icon">${BRAND_ICONS[pl.icon] || "✦"}</div>
            <div class="hub-content">
              <div class="hub-top">
                <span class="hub-tag">${esc(pl.tag)}</span>
                <span class="hub-arrow">↗</span>
              </div>
              <div class="hub-title">${esc(pl.name)}</div>
              <div class="hub-desc">${esc(pl.desc[state.lang])}</div>
            </div>
          </a>
        `
      )
      .join("");
  }

  function renderSocials() {
    els.socialsGrid.innerHTML = catalog.socials
      .map(
        (s) => `
          <a class="hub-card accent-${esc(s.accent)}" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">
            <div class="hub-icon">${BRAND_ICONS[s.icon] || "✦"}</div>
            <div class="hub-content">
              <div class="hub-top">
                <span class="hub-tag">${esc(s.badge)}</span>
                <span class="hub-arrow">↗</span>
              </div>
              <div class="hub-title">${esc(s.label[state.lang])}</div>
              <div class="hub-desc">${esc(s.sub[state.lang])}</div>
            </div>
          </a>
        `
      )
      .join("");
  }

  function renderAll() {
    applyStaticI18n();
    renderStats();
    renderSpotlight();
    renderTabs();
    renderProjects();
    renderVideos();
    renderRoadmap();
    renderDivisions();
    renderPlatforms();
    renderSocials();
    if (state.activeProjectId) {
      const p = catalog.projects.find((item) => item.id === state.activeProjectId);
      if (p) renderProjectOverlay(p);
    }
  }

  // Pixel Sparks Canvas
  function initPixelSparks() {
    const canvas = document.getElementById("pixel-sparks");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const COLORS = ["#00FF88", "#22D3EE", "#FFD700", "#C084FC", "#4ADE80"];
    let w = 0, h = 0;
    const sparks = [];
    const mouse = { x: -999, y: -999 };

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    const count = Math.min(48, Math.max(22, Math.floor(window.innerWidth / 32)));
    for (let i = 0; i < count; i++) {
      sparks.push({
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() < 0.65 ? 3 : 5,
        vy: -(0.18 + Math.random() * 0.42),
        vx: (Math.random() - 0.5) * 0.22,
        alpha: 0.2 + Math.random() * 0.55,
        color: COLORS[Math.floor(Math.random() * COLORS.length)]
      });
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const s of sparks) {
        const dx = s.x - mouse.x;
        const dy = s.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 0) {
          s.x += (dx / dist) * 0.85;
          s.y += (dy / dist) * 0.85;
        }
        s.x += s.vx;
        s.y += s.vy;
        if (s.y < -10) { s.y = h + 10; s.x = Math.random() * w; }
        if (s.x < -10) s.x = w + 10;
        if (s.x > w + 10) s.x = -10;

        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  // Spotlight tilt & auto-advance
  let spotHover = false;
  if (els.spotFrame) {
    els.spotFrame.addEventListener("mousemove", (e) => {
      const r = els.spotFrame.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      els.spotFrame.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
    });
    els.spotFrame.addEventListener("mouseleave", () => {
      els.spotFrame.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    });
    els.spotFrame.addEventListener("mouseenter", () => (spotHover = true));
    els.spotFrame.addEventListener("mouseleave", () => (spotHover = false));
  }
  setInterval(() => {
    if (!spotHover && !state.activeProjectId && spotlightItems.length > 1) {
      state.spotIndex = (state.spotIndex + 1) % spotlightItems.length;
      renderSpotlight();
    }
  }, 7000);

  els.spotPrev?.addEventListener("click", () => {
    state.spotIndex = (state.spotIndex - 1 + spotlightItems.length) % spotlightItems.length;
    renderSpotlight();
  });
  els.spotNext?.addEventListener("click", () => {
    state.spotIndex = (state.spotIndex + 1) % spotlightItems.length;
    renderSpotlight();
  });

  // UI Events
  els.langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      localStorage.setItem("x1miya_lang", state.lang);
      renderAll();
    });
  });

  els.search.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProjects();
  });

  els.featuredOnly.addEventListener("change", (e) => {
    state.featuredOnly = e.target.checked;
    renderProjects();
  });

  els.resetBtn.addEventListener("click", () => {
    state.category = "all";
    state.search = "";
    state.featuredOnly = false;
    els.search.value = "";
    els.featuredOnly.checked = false;
    renderTabs();
    renderProjects();
  });

  els.copyEmailBtn.addEventListener("click", async () => {
    const email = els.studioEmail.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      els.copyEmailBtn.textContent = I18N[state.lang]["contact.copied"];
      setTimeout(() => {
        els.copyEmailBtn.textContent = I18N[state.lang]["contact.copy"];
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });

  // Overlay & Modals Events
  els.pdBack.addEventListener("click", closeProject);
  els.pdClose.addEventListener("click", closeProject);
  els.overlay.addEventListener("click", (e) => {
    if (e.target === els.overlay) closeProject();
  });

  els.pdShare.addEventListener("click", async () => {
    const pid = state.activeProjectId;
    if (!pid) return;
    const shareUrl = `${catalog.meta.siteUrl}/?project=${encodeURIComponent(pid)}&lang=${state.lang}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      els.pdShare.textContent = I18N[state.lang]["detail.linkCopied"];
      setTimeout(() => {
        els.pdShare.textContent = I18N[state.lang]["detail.copyLink"];
      }, 1800);
    } catch {}
  });

  els.pdRefresh.addEventListener("click", async () => {
    const p = catalog.projects.find((item) => item.id === state.activeProjectId);
    if (!p) return;
    els.pdRefresh.textContent = I18N[state.lang]["detail.refreshing"];
    await lazyRefreshProject(p, true);
    els.pdRefresh.textContent = I18N[state.lang]["detail.refresh"];
    if (state.activeProjectId === p.id) {
      renderProjectOverlay(p);
      renderProjects();
    }
  });

  els.videoModalClose.addEventListener("click", closeVideoModal);
  els.videoModal.addEventListener("click", (e) => {
    if (e.target === els.videoModal) closeVideoModal();
  });

  els.lightboxClose.addEventListener("click", closeLightbox);
  els.lightbox.addEventListener("click", (e) => {
    if (e.target === els.lightbox) closeLightbox();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!els.lightbox.classList.contains("hidden")) closeLightbox();
      else if (!els.videoModal.classList.contains("hidden")) closeVideoModal();
      else if (state.activeProjectId) closeProject();
    }
  });

  renderAll();
  if (state.activeProjectId) {
    openProject(state.activeProjectId, false);
  }
  initPixelSparks();
})();
