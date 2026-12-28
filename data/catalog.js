// X1miyaStudio — Single Source of Truth for Website Projects, Roadmap, Trailers, Galleries & Links
// Every released Minecraft map links to https://x1miyastudio.github.io
// Run scripts/sync_releases.py (or GitHub Actions) to refresh live releases, downloads & YouTube RSS.

window.X1MIYA_CATALOG = {
  meta: {
    studioName: "X1miyaStudio",
    founded: "2023-03-23",
    updated: "2026-12-24",
    siteUrl: "https://x1miyastudio.github.io",
    // Cloudflare Worker endpoint for reviews, playthroughs, contact form & Telegram moderation
    apiBaseUrl: "https://x1miya-site-api.x1miyastudio.workers.dev",
    stats: {
      downloads: "135K+",
      projects: "30",
      editions: "Java · Bedrock · MD2"
    }
  },

  divisions: [
    {
      id: "devcore",
      code: "01",
      name: "DevCore",
      color: "#00FF88",
      role: { ru: "Код, датапаки, скорборд-математика, UE 5.6 и QA", en: "Code, data packs, scoreboard math, UE 5.6 & QA" },
      leadRole: { ru: "Кодеры · Инженеры механик · QA-тестеры", en: "Coders · Systems Engineers · QA Testers" },
      summary: {
        ru: "Инженерное ядро студии. Отвечает за то, чтобы каждая механика работала стабильно, без лагов и костылей: от скорборд-логики внутри карт до мультиверсионных датапаков, Bedrock-аддонов и модов для Minecraft Dungeons II.",
        en: "The engineering core of the studio. Builds clean, lag-free game systems across the whole pipeline: map scoreboard logic, multi-version data packs, native Bedrock add-ons, and Unreal Engine 5.6 mods for Minecraft Dungeons II."
      },
      responsibilities: {
        ru: [
          "Проектирование игровой логики карт на скорбордах, предикатах и NBT/компонентах Java 1.21+",
          "Разработка мультиверсионных датапаков и универсальных JAR-модов (1.16.5–26.4+)",
          "Нативные аддоны для Minecraft Bedrock (.mcpack / .mcaddon, Script API без экспериментов)",
          "Моды для Minecraft Dungeons II на UE 5.6 (C# → NeoRune, Blueprint Loader) и полный QA-прогон"
        ],
        en: [
          "Map gameplay logic powered by scoreboards, predicates & Java 1.21+ item components",
          "Multi-version data packs & universal JAR mods spanning 1.16.5 through 26.4+",
          "Native Minecraft Bedrock add-ons (.mcpack / .mcaddon, Script API, zero experiments)",
          "Minecraft Dungeons II mods on UE 5.6 (C# → NeoRune, Blueprint Loader) & pre-release QA"
        ]
      },
      stack: ["mcfunction", "Scoreboards & NBT", "Datapacks / JAR", "Bedrock Script API", "UE 5.6 / NeoRune", "QA & Profiling"],
      standards: {
        ru: [
          "Ноль лишних тиков: чистая математика и оптимизированные циклы без просадок TPS",
          "Двуязычность (RU + EN) и честная совместимость со всеми заявленными версиями",
          "Обязательный предрелизный тест: одиночка, мультиплеер, сброс состояния и достижения"
        ],
        en: [
          "Zero wasted ticks: clean math and optimized loops with no TPS drops",
          "Bilingual RU + EN support and verified compatibility across every listed version",
          "Mandatory pre-release checklist covering solo, multiplayer, state resets & advancements"
        ]
      },
      showcaseIds: ["vdac", "lactose", "bedrock-acid-rain", "md2-realtime-clock"]
    },
    {
      id: "worldforge",
      code: "02",
      name: "WorldForge",
      color: "#FFD700",
      role: { ru: "Архитектура, симметрия, арены и атмосфера карт", en: "Architecture, symmetry, arenas & map worlds" },
      leadRole: { ru: "Билдеры · Левел-дизайнеры · Архитекторы", en: "Builders · Level Designers · Architects" },
      summary: {
        ru: "Архитектурный отдел, в котором рождаются миры, лобби, головоломки и босс-арены. Каждый блок здесь работает на читаемую навигацию, масштаб и настроение игрока.",
        en: "The architectural division behind every lobby, puzzle chamber, and boss arena. Every block serves clear player navigation, strong silhouettes, and atmosphere."
      },
      responsibilities: {
        ru: [
          "Строительство лобби, игровых комнат, тематических биомов и многофазных арен",
          "Левел-дизайн: маршруты прохождения, тайники, секретные кнопки и ритм уровней",
          "Светодизайн, детализация интерьеров и выразительная композиция без визуального шума",
          "Точная стыковка геометрии с триггерами DevCore, NPC и постановочными кат-сценами"
        ],
        en: [
          "Building lobbies, puzzle rooms, themed biomes, and multi-phase boss arenas",
          "Level design: pacing, sightlines, hidden buttons, easter eggs & secret paths",
          "Lighting, interior detailing, and clean architectural composition without visual clutter",
          "Tight geometry integration with DevCore triggers, NPCs, and staged cutscenes"
        ]
      },
      stack: ["WorldEdit", "Axiom", "Odd-Grid Symmetry", "Level Design", "Boss Arenas", "Lighting & Mood"],
      standards: {
        ru: [
          "Строгая нечётная симметрия и выверенные пропорции во всех ключевых локациях",
          "Интуитивная навигация: игрок сразу видит цель и путь без стен текста",
          "Защита от софтлоков, выхода за границы карты и багов коллизии"
        ],
        en: [
          "Strict odd-grid symmetry and balanced proportions across every centerpiece build",
          "Intuitive visual guidance so players always read the route without walls of text",
          "Softlock prevention, clean world boundaries, and collision-tested playspaces"
        ]
      },
      showcaseIds: ["secret-hidden-buttons", "combination", "mandela-effect", "salvation-point"]
    },
    {
      id: "visuallab",
      code: "03",
      name: "VisualLab",
      color: "#38BDF8",
      role: { ru: "3D-модели без OptiFine, Animated Java и пиксель-арт", en: "No-OptiFine 3D models, Animated Java & pixel art" },
      leadRole: { ru: "3D-моделлеры · Пиксель-арт художники · Дизайнеры", en: "3D Modelers · Pixel Artists · UI/Media Designers" },
      summary: {
        ru: "Визуальная лаборатория, формирующая фирменный стиль X1miyaStudio: от кастомных 3D-пропов и анимированных боссов на чистой ванилле до ресурспаков, иконок и релизных обложек.",
        en: "The visual lab shaping X1miyaStudio's signature look: vanilla-compatible 3D props, Animated Java bosses, custom resource packs, pixel art icons, and release artwork."
      },
      responsibilities: {
        ru: [
          "Кастомные 3D-модели в Blockbench (3D-радио, голокарточки, броня, пропы) без OptiFine",
          "Риггинг и сложные анимации через Animated Java, Item Display и системы частиц",
          "Ручной пиксель-арт: иконки 16×16, текстуры, PvP-ресурспаки и элементы интерфейса",
          "Единый медиа-пакет релиза: RU/EN обложки, инфографика крафтов и живые скриншоты"
        ],
        en: [
          "Custom Blockbench 3D models (3D radios, holocards, armor, props) with zero OptiFine required",
          "Rigging and complex animations via Animated Java, Item Displays & particle choreography",
          "Handcrafted pixel art: 16×16 icons, block/item textures, PvP packs & custom UI",
          "Complete release media kits: RU/EN covers, crafting infographics & in-game galleries"
        ]
      },
      stack: ["Blockbench", "Animated Java", "Item Display", "Pixel Art 16×16", "Resource Packs", "Mine-imator"],
      standards: {
        ru: [
          "Только ручной пиксель-арт и рендеры: никакого ИИ-арта на обложках, иконках и инфографиках",
          "Ванильная совместимость: 3D-модели и текстуры работают из коробки без OptiFine",
          "Единый визуальный стандарт для Modrinth, CurseForge, Minecraft Inside и GitHub"
        ],
        en: [
          "100% handcrafted pixel art and renders: no AI-generated art on covers, icons, or graphics",
          "Vanilla-first compatibility: all 3D models and textures work out of the box without OptiFine",
          "Consistent visual identity across Modrinth, CurseForge, Minecraft Inside & GitHub"
        ]
      },
      showcaseIds: ["guess-photo-1", "secret-hidden-buttons", "pvp-colors-64", "warden-to-lukas"]
    },
    {
      id: "soundcell",
      code: "04",
      name: "SoundCell",
      color: "#C084FC",
      role: { ru: "Озвучка персонажей, OST, микс и живой SFX-дизайн", en: "Voice acting, OST, mixing & reactive SFX design" },
      leadRole: { ru: "Звукодизайнеры · Композиторы · Актёры озвучки", en: "Sound Designers · Composers · Voice Actors" },
      summary: {
        ru: "Звуковой отдел, который оживляет карты и трейлеры. Делает так, чтобы каждая кнопка, кат-сцена, фаза босса и реплика персонажа звучали чисто, объёмно и точно в тайминг.",
        en: "The audio division bringing maps and trailers to life. Makes every button click, cutscene, boss phase, and voice line punch cleanly and land right on beat."
      },
      responsibilities: {
        ru: [
          "Запись, шумоподавление и сведение озвучки персонажей, NPC и голосовых уровней",
          "Авторские саундтреки (OST), атмосферный эмбиент и динамичные темы боссфайтов",
          "Реактивный SFX-дизайн для интерфейсов, механик, триггеров и событий окружения",
          "Сборка аудиопаков в OGG под sounds.json с настройкой громкости, питча и дистанции"
        ],
        en: [
          "Recording, cleanup, and mixing for character voiceovers, NPC dialogue & voice levels",
          "Original soundtracks (OST), ambient soundscapes, and high-energy bossfight themes",
          "Reactive SFX design for UI feedback, custom mechanics, triggers & world events",
          "OGG audio packaging via sounds.json with balanced gain, pitch variance & falloff"
        ]
      },
      stack: ["Voice Acting", "OST & Ambient", "SFX Design", "OGG / sounds.json", "Mixing & Mastering", "Trailer Audio"],
      standards: {
        ru: [
          "Чёткая разборчивость речи поверх музыки и внутриигровых эффектов",
          "Выровненный баланс громкости: без клиппинга, перегрузов и «звука из бочки»",
          "Оптимизированный размер аудиопака для быстрой загрузки на любом ПК и сервере"
        ],
        en: [
          "Crystal-clear voice intelligibility sitting cleanly above music and gameplay SFX",
          "Consistent loudness balance with zero clipping, distortion, or muddy frequencies",
          "Compact OGG compression so resource packs load fast on any PC or multiplayer server"
        ]
      },
      showcaseIds: ["guess-voice-1", "guess-voice-2", "guess-voice-3", "mandela-effect"]
    }
  ],

  spotlightIds: [
    "mandela-effect",
    "winter-event",
    "vdac",
    "secret-hidden-buttons",
    "guess-voice-1",
    "lactose",
    "bedrock-furnaces-id"
  ],

  socials: [
    {
      id: "yt-main",
      icon: "youtube",
      badge: "YouTube",
      label: { ru: "@X1miya", en: "@X1miya" },
      sub: { ru: "Основной канал · с 2017", en: "Founder's main channel · since 2017" },
      url: "https://www.youtube.com/@X1miya",
      accent: "yt"
    },
    {
      id: "yt-studio",
      icon: "youtube",
      badge: "YouTube",
      label: { ru: "@X1miyaStudio", en: "@X1miyaStudio" },
      sub: { ru: "Трейлеры, StudioNews и сборники", en: "Trailers, StudioNews & showcases" },
      url: "https://www.youtube.com/@X1miyaStudio",
      accent: "yt"
    },
    {
      id: "yt-chaotic",
      icon: "youtube",
      badge: "YouTube",
      label: { ru: "@ChaoticX1miya", en: "@ChaoticX1miya" },
      sub: { ru: "Экспериментальный и хаотичный контент", en: "Experimental & chaotic videos" },
      url: "https://www.youtube.com/@ChaoticX1miya",
      accent: "yt"
    },
    {
      id: "tg-studio",
      icon: "telegram",
      badge: "Telegram",
      label: { ru: "@X1miyaStudio", en: "@X1miyaStudio" },
      sub: { ru: "Новости, дневники разработки и релизы", en: "Devlogs, announcements & releases" },
      url: "https://t.me/X1miyaStudio",
      accent: "tg"
    },
    {
      id: "tg-lab",
      icon: "telegram",
      badge: "Telegram",
      label: { ru: "@Chemistry_LaboratoryX", en: "@Chemistry_LaboratoryX" },
      sub: { ru: "Личная лаборатория автора и закулисье", en: "Founder's personal lab & backstage" },
      url: "https://t.me/Chemistry_LaboratoryX",
      accent: "tg"
    },
    {
      id: "discord",
      icon: "discord",
      badge: "Discord",
      label: { ru: "Сервер X1miyaStudio", en: "X1miyaStudio Server" },
      sub: { ru: "Сообщество, команда и баг-репорты", en: "Community hub, team & bug reports" },
      url: "https://discord.gg/pwk6X8ecNJ",
      accent: "discord"
    },
    {
      id: "tiktok",
      icon: "tiktok",
      badge: "TikTok",
      label: { ru: "@x1miyax", en: "@x1miyax" },
      sub: { ru: "Короткие ролики, механики и тизеры", en: "Short clips, mechanics & teasers" },
      url: "https://www.tiktok.com/@x1miyax",
      accent: "tiktok"
    }
  ],

  platforms: [
    {
      id: "modrinth",
      icon: "modrinth",
      name: "Modrinth",
      tag: "DATA PACKS",
      desc: { ru: "Официальная организация и все датапаки", en: "Official organization & all data packs" },
      url: "https://modrinth.com/organization/x1miyastudio",
      accent: "modrinth"
    },
    {
      id: "curseforge",
      icon: "curseforge",
      name: "CurseForge",
      tag: "WORLDS · PACKS · BEDROCK",
      desc: { ru: "Карты, датапаки, Bedrock-аддоны и MD2", en: "Worlds, data packs, Bedrock & MD2" },
      url: "https://curseforge.com/members/x1miyastudio/projects",
      accent: "curseforge"
    },
    {
      id: "pmc",
      icon: "pmc",
      name: "Planet Minecraft",
      tag: "GLOBAL RELEASES",
      desc: { ru: "Международная витрина карт и паков", en: "International showcase of maps & packs" },
      url: "https://www.planetminecraft.com/member/x1miyastudio/",
      accent: "pmc"
    },
    {
      id: "mcinside",
      icon: "mcinside",
      name: "Minecraft Inside",
      tag: "RU CATALOG · 135K+",
      desc: { ru: "Все RU-карты, ресурспаки и датапаки", en: "All RU maps, resource & data packs" },
      url: "https://minecraft-inside.ru/user/X1miyaStudio/",
      accent: "mcinside"
    },
    {
      id: "gh-studio",
      icon: "github",
      name: "GitHub · X1miyaStudio",
      tag: "OPEN SOURCE & RELEASES",
      desc: { ru: "Организация студии, сборки и релизы MD2", en: "Studio organization, builds & MD2 releases" },
      url: "https://github.com/X1miyaStudio",
      accent: "github"
    },
    {
      id: "gh-x1miya",
      icon: "github",
      name: "GitHub · X1miya",
      tag: "AUTHOR REPOS",
      desc: { ru: "Личные проекты и архив исходников карт", en: "Personal projects & map source archive" },
      url: "https://github.com/X1miya",
      accent: "github"
    }
  ],

  // ==================== IN DEVELOPMENT (HONEST ROADMAP) ====================
  roadmap: [
    {
      id: "wip-twin-trials",
      slug: "twin-trials",
      title: { ru: "Twin Trials: Гонка Испытаний", en: "Twin Trials: Trial Race" },
      target: "Java 1.21.11",
      progress: 95,
      color: "#00FF88",
      cover: "assets/covers/twin-trials.jpg",
      trailer: "yQ7F1EfObjA",
      players: { ru: "2 игрока (дуэль)", en: "2 Players (Duel)" },
      requirements: { ru: "Ванилла Java 1.21.11 · без модов", en: "Vanilla Java 1.21.11 · no mods" },
      status: { ru: "Финальное тестирование", en: "Final playtesting" },
      desc: {
        ru: "Соревновательная дуэльная карта-испытание на двоих игроков. Геометрия уровней и механики готовы.",
        en: "Competitive 2-player duel trial map. Level geometry and core mechanics are complete."
      },
      longDesc: {
        ru: "Twin Trials: Гонка Испытаний — напряжённая дуэльная карта для двоих игроков. Участники параллельно проходят серию динамичных испытаний на скорость, паркур, реакцию и смекалку — побеждает тот, кто первым дойдёт до финиша.\n\nВся геометрия локаций и датапак-логика уже завершены; сейчас команда проводит финальные парные плейтесты и балансировку этапов перед релизом.",
        en: "Twin Trials: Trial Race is a head-to-head competitive duel map for 2 players. Both challengers race through parallel skill stages combining parkour, reaction, and puzzle trials — first to the finish wins.\n\nLevel geometry and core data pack systems are complete; final 2-player playtesting and pacing polish are underway before release."
      },
      highlights: {
        ru: [
          "Параллельные зеркальные трассы для честной дуэли 1 на 1",
          "Собственный датапак на чистой ванилле Java 1.21.11 без модов",
          "Таймеры забега, система этапов и визуальная обратная связь"
        ],
        en: [
          "Parallel mirrored tracks designed for fair 1v1 races",
          "Pure vanilla Java 1.21.11 data pack with zero mod requirements",
          "Live race timers, stage checkpoints & crisp visual cues"
        ]
      }
    },
    {
      id: "wip-flash-v2",
      slug: "flash",
      title: { ru: "Симулятор Флеша V2.0", en: "Flash Simulator V2.0" },
      target: "Java 1.21.11",
      progress: 95,
      color: "#FFD700",
      icon: "assets/icons/flash.png",
      cover: "assets/covers/flash-sim.jpg",
      players: { ru: "Соло / Гонка / Кооп", en: "Solo / Race / Co-op" },
      requirements: { ru: "Ванилла Java 1.21.11 · без модов", en: "Vanilla Java 1.21.11 · no mods" },
      status: { ru: "Полировка и QA", en: "Polish & QA" },
      desc: {
        ru: "Полный перезапуск с суперскоростью, прокачкой, уровнями и обновлённой графикой. Идут финальные тесты.",
        en: "Full reboot with super-speed abilities, upgrades, progression, and modernized visuals. In final testing."
      },
      longDesc: {
        ru: "Симулятор Флеша V2.0 — масштабный перезапуск классической карты серии «Симуляторы» для современного Minecraft Java 1.21.11. Игрок накапливает кинетическую энергию, прокачивает ступени суперскорости, открывает новые локации и проходит скоростные испытания.\n\nСобран тестовый билд и записан тизер — сейчас идёт финальная полировка баланса и QA-проверка перед публикацией.",
        en: "Flash Simulator V2.0 is a complete modernization of X1miyaStudio's speed simulator for Java 1.21.11. Build kinetic energy, unlock higher velocity tiers, progress across rebuilt zones, and challenge high-speed tracks.\n\nTest builds are already being playtested; final balance polish and QA are wrapping up ahead of launch."
      },
      highlights: {
        ru: [
          "Полностью переписанная на датапаке механика суперскорости и прокачки",
          "Поддержка одиночной игры, гонок и кооператива без модов",
          "Обновлённая архитектура локаций и эффектов под Java 1.21.11"
        ],
        en: [
          "Rebuilt pure data pack super-speed progression & upgrade loop",
          "Supports Solo, Race, and Co-op play without any mods",
          "Modernized tracks, visual effects & HUD for Java 1.21.11"
        ]
      }
    },
    {
      id: "wip-guess-photo-v3",
      slug: "guess-photo-v3",
      title: { ru: "Угадай по фото · Ч.1 (V3.0)", en: "Guess by Photo · Pt.1 (V3.0)" },
      target: "Java 1.21.11",
      progress: 90,
      color: "#F472B6",
      icon: "assets/icons/guess-photo.png",
      cover: "assets/covers/guess-photo-1.jpg",
      players: { ru: "1+ игрок · сюжет и секреты", en: "1+ Player · story & secrets" },
      requirements: { ru: "Без OptiFine · встроенный RP + озвучка", en: "No OptiFine · built-in RP & voice" },
      status: { ru: "Финальная полировка (без OptiFine)", en: "Final polish (no OptiFine)" },
      desc: {
        ru: "Ремастер 30 уровней без OptiFine: новые лобби с 3D-декором, манекены авторов, 5 пасхалок с озвучкой, босс и 27 достижений.",
        en: "30-level remaster without OptiFine: rebuilt 3D lobbies, native mannequins, 5 voiced Easter eggs, boss fight & 27 advancements."
      },
      longDesc: {
        ru: "Готовится масштабный ремастер V3.0 викторины «Угадай Майнкрафтера по фото — Часть 1» для Java 1.21.11 (сейчас на сайте доступна классическая версия v2.0 для 1.20.4).\n\nВ V3.0 полностью убрана зависимость от OptiFine, расширен пул до 30 уровней, с нуля перестроены Стартовое и Финальное лобби с кастомным 3D-декором и нативными манекенами X1miya и GALaX007, а также добавлены 5 сюжетных пасхалок с озвучкой, купольная арена с многофазным боссфайтом, телеметрия забега (/trigger stats) и 27 достижений.",
        en: "A ground-up V3.0 remaster of Guess Minecrafter by Photo (Part 1) is nearing release for Java 1.21.11 (the classic 1.20.4 v2.0 edition remains available in the catalog).\n\nV3.0 drops OptiFine completely, expands to 30 levels, rebuilds Start & Final lobbies with custom 3D decor and native mannequins of X1miya & GALaX007, and adds 5 voiced narrative Easter eggs, a domed multi-phase boss arena, run stats (/trigger stats), and 27 advancements."
      },
      highlights: {
        ru: [
          "30 уровней и полная работа на Java 1.21.11 без OptiFine",
          "Перестроенные с нуля Стартовое и Финальное лобби с 3D-терминалами и манекенами",
          "5 секретных пасхалок с озвученной сюжеткой и многофазным боссом",
          "Статистика забега (/trigger stats), рейтинг (/trigger rate) и 27 достижений"
        ],
        en: [
          "30 levels running natively on Java 1.21.11 with zero OptiFine needed",
          "Rebuilt Start & Final lobbies with 3D terminals & native mannequins",
          "5 hidden Easter eggs unlocking a voiced storyline & multi-phase boss",
          "Run telemetry (/trigger stats), rating system & 27 custom advancements"
        ]
      }
    },
    {
      id: "wip-ctf",
      slug: "ctf",
      title: { ru: "Захват Флага (CTF)", en: "Capture The Flag" },
      target: "Java 1.21.11",
      progress: 80,
      color: "#38BDF8",
      icon: "assets/icons/ctf.png",
      players: { ru: "Командный PvP (2–16 игроков)", en: "Team PvP (2–16 Players)" },
      requirements: { ru: "Ванилла Java 1.21.11 · self-reset", en: "Vanilla Java 1.21.11 · self-reset" },
      status: { ru: "v0.11.0 · Доводка к релизу", en: "v0.11.0 · Pre-release polish" },
      desc: {
        ru: "8 уникальных арен со спецсобытиями, 10 классов (+ Рандом), полигон классов, 5 модификаторов матча и self-reset.",
        en: "8 unique arenas with dynamic events, 10 classes (+ Random), playable Class Testing Range, 5 match modifiers & self-reset."
      },
      longDesc: {
        ru: "Захват Флага (Capture The Flag) — динамичная командная PvP-карта для игры с друзьями и на серверах под Java 1.21.11. Включает 8 уникальных арен со спецсобытиями, 10 игровых классов (+ Рандом) с ребалансом 1v1, играбельный полигон классов с живыми превью способностей и 5 модификаторов матча.\n\nРеализована система автоматического полного сброса (self-reset) и кнопка «Играть снова», живые счётчики команд в лобби и кастомный ресурспак.",
        en: "Capture The Flag is a fast-paced team PvP map for friends and servers on Java 1.21.11. Choose from 8 unique arenas with dynamic mid-match events, 10 tactical classes (+ Random) with 1v1 rebalance, a playable Class Testing Range with live previews, and 5 match modifiers.\n\nBuilt with full automated self-reset, instant Play Again flow, live Team Room player counters, and a clean built-in resource pack."
      },
      highlights: {
        ru: [
          "8 уникальных PvP-арен со спецсобытиями во время раунда",
          "10 сбалансированных классов (+ Рандом), 5 модификаторов и играбельный полигон классов",
          "Автоматический сброс карты (self-reset), кнопка Play Again и live-счётчики команд"
        ],
        en: [
          "8 unique PvP arenas featuring dynamic mid-match events",
          "10 tactical classes (+ Random), 5 match modifiers & playable Class Testing Range",
          "Automated map self-reset, Play Again loop & live team counters"
        ]
      }
    },
    {
      id: "wip-lumberjack-v2",
      slug: "lumberjack",
      title: { ru: "Симулятор лесоруба V2.0", en: "Lumberjack Simulator V2.0" },
      target: "Java 1.21+",
      progress: 80,
      color: "#4ADE80",
      cover: "assets/covers/lumberjack-v1.jpg",
      players: { ru: "1+ игрок", en: "1+ Player" },
      requirements: { ru: "Ванилла Java 1.21+ · без модов", en: "Vanilla Java 1.21+ · no mods" },
      status: { ru: "Перестройка и механики", en: "Rebuild & mechanics" },
      desc: {
        ru: "Обновлённая карта, экономика и прокачка топоров на современной версии Minecraft.",
        en: "Rebuilt map, expanded economy, and axe progression ported to modern Minecraft."
      },
      longDesc: {
        ru: "Симулятор лесоруба V2.0 переносит один из самых популярных симуляторов студии на современную версию Minecraft Java 1.21+. Карта проходит глубокую перестройку локаций, обновление координат и расширение механик добычи и экономики.\n\nИгроков ждут обновлённые лесные зоны, переработанная линейка топоров вплоть до легендарных и чистая датапак-логика без лагов.",
        en: "Lumberjack Simulator V2.0 brings one of X1miyaStudio's most popular simulator maps to modern Java 1.21+. The world is undergoing a major map rebuild alongside expanded woodcutting economy and axe upgrade tiers.\n\nExpect redesigned forest zones, smoother progression up to legendary axes, and lag-free data pack execution."
      },
      highlights: {
        ru: [
          "Перестроенная архитектура лесных зон под современный Minecraft 1.21+",
          "Расширенная экономика, удача и линейка прокачки топоров",
          "Обновлённый датапак без сторонних модов"
        ],
        en: [
          "Rebuilt forest zones modernized for Java 1.21+",
          "Expanded economy, fortune upgrades & full axe progression tree",
          "Updated pure vanilla data pack with zero mods needed"
        ]
      }
    },
    {
      id: "wip-ant-v2",
      slug: "ant",
      title: { ru: "Симулятор муравья V2.0", en: "Ant Simulator V2.0" },
      target: "Java 1.21.11",
      progress: 0,
      color: "#FB923C",
      cover: "assets/covers/ant-v2.jpg",
      players: { ru: "1+ игрок", en: "1+ Player" },
      requirements: { ru: "Ванилла Java 1.21.11 · без модов", en: "Vanilla Java 1.21.11 · no mods" },
      status: { ru: "В разработке", en: "In development" },
      desc: {
        ru: "Перезапуск почти с нуля под 1.21.11: 6 уникальных локаций, роли муравьёв, рейды и полноценная эволюция колонии.",
        en: "Ground-up reboot for 1.21.11: 6 unique locations, ant roles, raids, and full colony evolution."
      },
      longDesc: {
        ru: "Симулятор муравья V2.0 создаётся практически с нуля под Minecraft Java 1.21.11, чтобы полностью уйти от сходства с «Симулятором шахтёра» и отказаться от необходимости установки Forge-модов.\n\nПо утверждённой концепции игрока ждут 6 уникальных локаций (Луг жизни, Корни Земли, Река света, Тёмный лес, Город людей, Вершина колонии), роли муравьёв, динамические рейды и полноценная эволюция муравейника.",
        en: "Ant Simulator V2.0 is a ground-up reboot for Java 1.21.11 designed to stand completely apart from Miner Simulator while eliminating all Forge mod requirements.\n\nPlanned features include 6 distinct biomes (Meadow of Life, Earth Roots, River of Light, Dark Forest, Human City, Colony Summit), specialized ant roles, raids, and full colony evolution."
      },
      highlights: {
        ru: [
          "6 уникальных локаций: от Луга жизни и Корней Земли до Города людей и Вершины колонии",
          "Система ролей муравьёв, защита колонии и рейды",
          "Полный отказ от модов Forge — чистый датапак для Java 1.21.11"
        ],
        en: [
          "6 unique locations from Meadow of Life to Human City & Colony Summit",
          "Ant colony roles, raids & colony evolution progression",
          "Pure Java 1.21.11 data pack — zero Forge mods required"
        ]
      }
    }
  ],

  // ==================== RELEASED PROJECTS (ONLY LIVE RELEASES) ====================
  projects: [
    // ---------- SERVER PLUGINS ----------
    {
      id: "winter-event",
      category: "plugins",
      featured: true,
      version: "v1.0.0",
      gameVersion: "Paper 1.21+",
      languages: ["RU", "EN"],
      players: { ru: "Сервер (Java & Bedrock)", en: "Server (Java & Bedrock)" },
      requirements: { ru: "Paper / Spigot / Purpur 1.21+ · без модов", en: "Paper / Spigot / Purpur 1.21+ · zero mods" },
      githubRepo: "X1miyaStudio/WinterEvent",
      modrinthSlug: "winterevent",
      trailer: "PdjNDVZCEjs",
      cover: {
        ru: "assets/covers/winter-event-ru.jpg",
        en: "assets/covers/winter-event-en.jpg"
      },
      gallery: [
        "assets/gallery/winter-event/01.jpg",
        "assets/gallery/winter-event/02.jpg",
        "assets/gallery/winter-event/03.jpg",
        "assets/gallery/winter-event/04.jpg",
        "assets/gallery/winter-event/05.jpg"
      ],
      title: {
        ru: "WinterEvent",
        en: "WinterEvent"
      },
      desc: {
        ru: "Серверный новогодний плагин без модов: обратимый снегопад, бури, сугробы, снежки и 3D-сани Санты с доставкой подарков.",
        en: "Zero-mod server winter plugin: reversible snowfall, blizzards, snowdrifts, snowball combat, and animated 3D Santa sleigh deliveries."
      },
      longDesc: {
        ru: "WinterEvent v1.0.0 превращает любой сервер Paper / Spigot / Purpur 1.21+ (включая игроков с Bedrock через Geyser) в настоящий зимний ивент без клиентских модов и ресурспаков.\n\nПо команде /winter on поверхностные биомы загруженных чанков переводятся в зимний снегопад с атомарным бэкапом — после праздников /winter restore и /winter thaw полностью возвращают исходные биомы, убирают сугробы и растапливают лёд обратно в воду. Внутри есть автоцикл погоды, шквалистые бури (/winter blizzard), мороз и пар изо рта, боевые снежки с тушением огня и 28-элементные 3D-сани Деда Мороза с двумя оленями, которые прилетают ночью по письмам в сундуках или /wish (с опциональным ИИ-куратором подарков).",
        en: "WinterEvent v1.0.0 turns any Paper / Spigot / Purpur 1.21+ server (including Bedrock players via Geyser) into a full winter event with zero client mods or resource packs.\n\nRunning /winter on converts Overworld surface biomes to real vanilla snowfall with atomic chunk backups — after the holidays, /winter restore and /winter thaw cleanly restore original biomes and melt snowdrifts and surface ice back into water. Includes automatic weather cycles, howling blizzards (/winter blizzard), frost vignette & cold breath, snowball combat with fire extinguishing, and a 28-part BlockDisplay 3D Santa sleigh with 2 flying reindeer delivering gifts from chest letters or /wish (with optional AI gift curation)."
      },
      highlights: {
        ru: [
          "100% обратимый снегопад (/winter on / restore / thaw) с атомарным бэкапом биомов",
          "Бури (/winter blizzard), многослойные сугробы, лёд, иней и пар изо рта",
          "3D-сани Деда Мороза с 2 оленями, письмами в сундуках (/wish) и опциональным ИИ",
          "Боевые снежки с тушением огня, снеговики, Java + Bedrock (Geyser) и локализация RU / EN"
        ],
        en: [
          "100% reversible vanilla snowfall (/winter on / restore / thaw) with atomic biome backup",
          "Blizzards (/winter blizzard), multi-layer snowdrifts, water freezing, frost & cold breath",
          "28-part 3D Santa sleigh with 2 flying reindeer, chest wish letters (/wish) & optional AI",
          "Snowball combat with fire extinguishing, Snow Golems, Java + Bedrock (Geyser) & EN / RU"
        ]
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft/bukkit-plugins/winterevent" },
        { platform: "github", label: "GitHub", url: "https://github.com/X1miyaStudio/WinterEvent/releases/tag/v1.0.0" }
      ]
    },

    // ---------- JAVA MAPS ----------
    {
      id: "secret-hidden-buttons",
      category: "maps",
      featured: true,
      version: "v2.2.1",
      gameVersion: "Java 1.21.11",
      languages: ["RU", "EN"],
      players: { ru: "1–4 игрока", en: "1–4 Players" },
      requirements: { ru: "Без модов · ресурспак встроен", en: "Vanilla · built-in resource pack" },
      githubRepo: "X1miyaStudio/Secret-Hidden-Buttons",
      trailer: "RQAVWrLbym0",
      cover: {
        ru: "assets/covers/shb.jpg",
        en: "assets/covers/shb.jpg"
      },
      gallery: [
        "assets/gallery/secret-hidden-buttons/01.jpg",
        "assets/gallery/secret-hidden-buttons/02.jpg",
        "assets/gallery/secret-hidden-buttons/03.jpg",
        "assets/gallery/secret-hidden-buttons/04.jpg"
      ],
      title: {
        ru: "Secret Hidden Buttons",
        en: "Secret Hidden Buttons"
      },
      desc: {
        ru: "Флагманская карта поиска скрытых кнопок: 5 паков Animated Java, механика зрительной трубы и интерактивные NPC.",
        en: "Flagship Find-the-Button adventure featuring 5 Animated Java packs, Spyglass mechanics, and interactive NPC dialogues."
      },
      longDesc: {
        ru: "Secret Hidden Buttons v2.2.1 — одна из самых проработанных карт X1miyaStudio в жанре «Найди кнопку». Каждая локация построена с вниманием к деталям, а поиск дополнен фирменной механикой зрительной трубы (Spyglass), с помощью которой нужно высматривать хитро спрятанные цели.\n\nВнутри карты работают сразу 5 кастомных 3D-паков анимаций Animated Java с живыми персонажами команды студии (X1miya, GALaX007 и др.), интерактивные диалоги, звуковое оформление и полная поддержка русского и английского языков.",
        en: "Secret Hidden Buttons v2.2.1 is X1miyaStudio's flagship Find-the-Button adventure for Minecraft Java 1.21.11. Every arena blends handcrafted architecture with a unique Spyglass discovery mechanic that rewards sharp eyes and exploration.\n\nThe world ships with 5 custom Animated Java 3D character packs, interactive NPC dialogues, custom audio cues, and full bilingual EN + RU builds ready to play without mods."
      },
      highlights: {
        ru: [
          "5 отдельных паков 3D-анимаций и риггинга Animated Java",
          "Уникальная механика поиска со зрительной трубой (Spyglass)",
          "Интерактивные диалоги с NPC и полная поддержка RU + EN",
          "Работает в одиночной игре и кооперативе без модов и OptiFine"
        ],
        en: [
          "5 custom Animated Java rigging & 3D animation packs",
          "Custom Spyglass discovery mechanic across handcrafted zones",
          "Interactive NPC dialogues with full English & Russian support",
          "Singleplayer & co-op ready with zero mods or OptiFine required"
        ]
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft/worlds/secret-hidden-buttons" },
        { platform: "pmc", label: "PMC", url: "https://www.planetminecraft.com/project/secret-hidden-buttons-1-20-4/" },
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/maps/166663-find-the-button.html" },
        { platform: "github", label: "GitHub", url: "https://github.com/X1miyaStudio/Secret-Hidden-Buttons" }
      ]
    },
    {
      id: "combination",
      category: "maps",
      featured: true,
      version: "v1.2.2",
      gameVersion: "Java 1.21.11",
      languages: ["RU", "EN"],
      players: { ru: "1+ игрок", en: "1+ Player" },
      requirements: { ru: "Чистая ванилла 1.21.11", en: "Pure Vanilla 1.21.11" },
      githubRepo: "X1miyaStudio/combination",
      trailer: "5bh5HtW4fVM",
      cover: {
        ru: "assets/covers/combination.jpg",
        en: "assets/covers/combination.jpg"
      },
      gallery: [
        "assets/gallery/combination/01.jpg",
        "assets/gallery/combination/02.jpg",
        "assets/gallery/combination/03.jpg",
        "assets/gallery/combination/04.jpg"
      ],
      title: {
        ru: "Комбинация",
        en: "Combination"
      },
      desc: {
        ru: "Логическая мини-игра на запоминание последовательностей с чистой скорборд-математикой, анимациями и достижениями.",
        en: "Logic & memory sequence puzzle powered by clean scoreboard math, smooth animations, scoring, and custom advancements."
      },
      longDesc: {
        ru: "«Комбинация» — динамичная головоломка на память и скорость реакции. Перед тобой панель из 9 кнопок: с каждым раундом карта генерирует новую комбинацию и усложняет последовательность, которую нужно безошибочно повторить.\n\nВся игровая логика построена на чистой скорборд-математике DevCore без сторонних модов. В обновлении v1.2.2 карта перенесена на 1.21.11, получила обновлённый дизайн, систему рекордов и кастомные достижения.",
        en: "Combination is a fast-paced memory and sequence puzzle map. Facing a 3×3 tactile button board, you must memorize and repeat increasingly demanding sequences without a single mistake.\n\nBuilt on pure DevCore scoreboard engineering, version v1.2.2 brings a refreshed design for Java 1.21.11, crisp audio-visual feedback, high-score tracking, and custom advancement branches in both EN and RU."
      },
      highlights: {
        ru: [
          "Чистая математика на скорбордах без единого стороннего мода",
          "Плавные визуальные и звуковые подсказки последовательностей",
          "Система очков, рекордов и ветки кастомных достижений (RU + EN)"
        ],
        en: [
          "Pure vanilla scoreboard math with zero external mods required",
          "Crisp visual & audio cues for sequence memorization",
          "Scoring system, personal bests & custom advancements (EN + RU)"
        ]
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft/worlds/combination" },
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/maps/168088-kombinaciya.html" },
        { platform: "github", label: "GitHub", url: "https://github.com/X1miyaStudio/combination" }
      ]
    },
    {
      id: "guess-voice-1",
      category: "maps",
      featured: true,
      version: "v3.0.1",
      gameVersion: "Java 1.21.11",
      languages: ["RU"],
      players: { ru: "1+ игрок · идеально для видео", en: "1+ Player · great for videos" },
      requirements: { ru: "Без OptiFine · ресурспак встроен", en: "No OptiFine · built-in RP" },
      githubRepo: "X1miyaStudio/Guess-Minecraft-By-Voice-Part-1",
      trailer: "ruL_VBGQFyA",
      cover: {
        ru: "assets/covers/guess-voice-ru.jpg",
        en: "assets/covers/guess-voice-en.jpg"
      },
      gallery: [
        "assets/gallery/guess-voice-1/01.jpg",
        "assets/gallery/guess-voice-1/02.jpg",
        "assets/gallery/guess-voice-1/03.jpg"
      ],
      title: {
        ru: "Угадай Майнкрафтера по голосу · Ч.1",
        en: "Guess Minecrafter by Voice · Pt.1"
      },
      desc: {
        ru: "Полный ремастер без OptiFine: 30 уровней, 90 русскоязычных ютуберов, 3D ретро-радио и 17 достижений.",
        en: "Full no-OptiFine remaster with 30 levels, 90 Russian YouTubers, custom 3D retro radio player, and 17 advancements."
      },
      longDesc: {
        ru: "Полностью пересобранный ремастер V3.0 культовой викторины «Угадай Майнкрафтера по голосу». Включает 30 проработанных уровней и 90 узнаваемых голосов русскоязычных майнкрафт-ютуберов.\n\nКарта работает на Minecraft 1.21.11 полностью без OptiFine благодаря кастомному 3D-проигрывателю ретро-радио на Item Display, обновлённому интерфейсу, системе статистики и 17 авторским достижениям.",
        en: "A ground-up V3.0 remaster of the hit Minecraft YouTuber voice quiz. Features 30 redesigned levels and 90 recognizable Russian Minecraft creators.\n\nRuns natively on Java 1.21.11 without OptiFine, featuring a custom 3D retro radio player, modernized UI, run statistics, and 17 custom advancements."
      },
      highlights: {
        ru: [
          "30 уровней и 90 узнаваемых русскоязычных майнкрафт-ютуберов",
          "Кастомный 3D-проигрыватель ретро-радио без OptiFine",
          "17 достижений, обновлённые лобби и полная совместимость с 1.21.11"
        ],
        en: [
          "30 handcrafted levels featuring 90 Russian Minecraft YouTubers",
          "Custom 3D retro radio player working natively without OptiFine",
          "17 custom advancements & modernized lobbies for Java 1.21.11"
        ]
      },
      links: [
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/maps/165529-ugadayu-maynkraftera-po-golosu.html" },
        { platform: "pmc", label: "PMC", url: "https://www.planetminecraft.com/project/1-1-16-5-6166958/" },
        { platform: "github", label: "GitHub", url: "https://github.com/X1miyaStudio/Guess-Minecraft-By-Voice-Part-1" }
      ]
    },
    {
      id: "guess-photo-1",
      category: "maps",
      featured: true,
      version: "v2.0",
      gameVersion: "Java 1.20.4",
      languages: ["RU"],
      players: { ru: "1 игрок · идеально для видео", en: "1 Player · great for videos" },
      requirements: { ru: "Ванилла Java 1.20.4 · ресурспак встроен", en: "Vanilla Java 1.20.4 · built-in RP" },
      trailer: "wIWXpFbdgL0",
      cover: {
        ru: "assets/covers/guess-photo-1.jpg",
        en: "assets/covers/guess-photo-1.jpg"
      },
      gallery: [
        "assets/gallery/guess-photo-1/01.jpg",
        "assets/gallery/guess-photo-1/02.jpg",
        "assets/gallery/guess-photo-1/03.jpg",
        "assets/gallery/guess-photo-1/04.jpg"
      ],
      icon: "assets/icons/guess-photo.png",
      title: {
        ru: "Угадай Майнкрафтера по фото · Ч.1",
        en: "Guess Minecrafter by Photo · Pt.1"
      },
      desc: {
        ru: "Викторина по фото и аватаркам майнкрафт-ютуберов: 25 уровней и более 100 известных авторов.",
        en: "Minecraft creator photo quiz featuring 25 handcrafted levels and over 100 recognizable YouTubers."
      },
      longDesc: {
        ru: "Популярная викторина «Угадай Майнкрафтера по фото — Часть 1» для Minecraft Java 1.20.4. Тебя ждут 25 разнообразных уровней и более 100 узнаваемых русскоязычных майнкрафт-ютуберов — проверь, насколько хорошо ты знаешь сообщество!\n\nКарта предназначена для одиночного прохождения и отлично подходит для записи видео. Сейчас студия также готовит масштабный ремастер V3.0 для Java 1.21.11 без OptiFine (подробности — в блоке «В разработке»).",
        en: "Guess Minecrafter by Photo (Part 1) for Minecraft Java 1.20.4 challenges you across 25 themed levels featuring over 100 recognizable Russian Minecraft YouTubers.\n\nBuilt for singleplayer runs and YouTube challenges. A major V3.0 no-OptiFine remaster for Java 1.21.11 is currently in development (see Roadmap)."
      },
      highlights: {
        ru: [
          "25 проработанных уровней и более 100 популярных майнкрафт-ютуберов",
          "Встроенный ресурспак с качественными портретами и оформлением",
          "Крупный ремастер V3.0 (1.21.11, без OptiFine) уже на финальной полировке"
        ],
        en: [
          "25 handcrafted levels with over 100 recognizable Minecraft creators",
          "Built-in resource pack with crisp creator portraits & room styling",
          "Major V3.0 remaster (Java 1.21.11, no OptiFine) currently in final polish"
        ]
      },
      links: [
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/maps/169045-ugaday-maynkraftera-po-foto-chast-1.html" }
      ]
    },
    {
      id: "mandela-effect",
      category: "maps",
      featured: true,
      version: "v2.0.0",
      gameVersion: "Java 1.21.11",
      githubRepo: "X1miyaStudio/Mandela-Effect",
      languages: ["RU", "EN"],
      players: { ru: "1+ игрок · 3 режима", en: "1+ Player · 3 modes" },
      requirements: { ru: "Без модов и OptiFine · ресурспак встроен", en: "Vanilla, no OptiFine · built-in RP" },
      trailer: "6Zd5FeFh0ks",
      cover: {
        ru: "assets/covers/mandela-v2-ru.jpg",
        en: "assets/covers/mandela-v2-en.jpg"
      },
      gallery: [
        "assets/gallery/mandela-effect/01.jpg",
        "assets/gallery/mandela-effect/02.jpg",
        "assets/gallery/mandela-effect/03.jpg",
        "assets/gallery/mandela-effect/04.jpg",
        "assets/gallery/mandela-effect/05.jpg",
        "assets/gallery/mandela-effect/06.jpg",
        "assets/gallery/mandela-effect/07.jpg",
        "assets/gallery/mandela-effect/08.jpg"
      ],
      title: {
        ru: "Эффект Манделы V2.0",
        en: "Mandela Effect V2.0"
      },
      desc: {
        ru: "12 комнат в 3 актах (78 сценариев аномалий), оммаж The Exit 8, 3D Хроно-Сканер, фаза разбора Reveal, 27 достижений и RU/EN без OptiFine.",
        en: "12 rooms across 3 acts (78 anomaly scenarios), The Exit 8 homage, 3D Chrono-Scanner, live Reveal mode, 27 advancements, and live EN/RU."
      },
      longDesc: {
        ru: "Полный ремастер карты «Эффект Манделы» (V2.0) для Minecraft Java 1.21.11. Вся логика переписана с нуля на чистый датапак без командных блоков и OptiFine, а языки RU и EN переключаются прямо в Стартовом лобби.\n\nИгрока ждут 12 архитектурных комнат в 3 актах + обучение (включая оммаж The Exit 8, Зеркальную комнату, Перевёрнутое святилище и Ядро Манделы), 6 исходов в каждой комнате (5 сдвигов + «Ничего не изменилось»), 3D Хроно-Сканер (подзорная труба с защитой от мисклика), фаза наглядного разбора Reveal, 3 режима (Классика / Хардкор / Бесконечный), 27 достижений и мультиплеер без прав OP.",
        en: "Full V2.0 remaster of Mandela Effect for Minecraft Java 1.21.11. Rebuilt from scratch as a pure data pack with zero command blocks and no OptiFine required — featuring live EN/RU switching right in the Start Lobby.\n\nIncludes 12 handcrafted rooms across 3 acts + tutorial (including The Exit 8 homage, 1:1 Mirror Chamber, Inverted Shrine, and Mandela Core), 6 outcomes per room (5 shifts + 'Nothing changed'), zoom-safe 3D Chrono-Scanner spyglass, live Reveal phase, 3 modes (Classic / Hardcore / Endless), 27 advancements, and no-OP LAN/server co-op."
      },
      highlights: {
        ru: [
          "12 комнат в 3 актах + обучение (78 сценариев сдвигов и исход «Ничего не изменилось»)",
          "3D Хроно-Сканер (ПКМ зум, ЛКМ ответ) и фаза наглядного разбора Reveal в 3D",
          "Встроенный ресурспак 1.21.11 без OptiFine (12 3D-моделей, HUD-прицел, 7 звуков)",
          "3 режима (Классика / Хардкор / Бесконечный), 27 достижений и игра по LAN/серверу без OP"
        ],
        en: [
          "12 rooms in 3 acts + tutorial (78 shift scenarios & true 'Nothing changed' outcome)",
          "Zoom-safe 3D Chrono-Scanner & live in-room 3D Reveal phase",
          "Bundled 1.21.11 resource pack (no OptiFine: 12 3D models, reticle HUD, 7 SFX)",
          "3 modes (Classic / Hardcore / Endless), 27 advancements & no-OP LAN/server co-op"
        ]
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft/worlds/mandela-effect" },
        { platform: "pmc", label: "Planet Minecraft", url: "https://www.planetminecraft.com/project/mandela-effect-v2-0-remaster-anomaly-amp-memory-map/" },
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/maps/171857-effekt-mandely.html" },
        { platform: "github", label: "GitHub", url: "https://github.com/X1miyaStudio/Mandela-Effect" }
      ]
    },
    {
      id: "salvation-point",
      category: "maps",
      featured: false,
      version: "v1.0",
      gameVersion: "Java 1.20.1",
      languages: ["RU"],
      players: { ru: "2+ игрока (мультиплеер)", en: "2+ Players (Multiplayer)" },
      requirements: { ru: "Java 1.20.1 · ресурспак в архиве", en: "Java 1.20.1 · resource pack included" },
      cover: {
        ru: "assets/covers/salvation-point.jpg",
        en: "assets/covers/salvation-point.jpg"
      },
      gallery: [
        "assets/gallery/salvation-point/01.jpg",
        "assets/gallery/salvation-point/02.jpg",
        "assets/gallery/salvation-point/03.jpg",
        "assets/gallery/salvation-point/04.jpg"
      ],
      title: {
        ru: "SalvationPoint",
        en: "SalvationPoint"
      },
      desc: {
        ru: "Мультиплеерная мини-игра с двумя ролями: Охотник перехватывает путь, а Жертва пытается добраться до раздатчика.",
        en: "Multiplayer cat-and-mouse mini-game with two roles: Hunter intercepts while Victim races to reach the dispenser."
      },
      longDesc: {
        ru: "SalvationPoint — динамичная мультиплеерная мини-игра с двумя ролями: Охотник должен поймать Жертву и не подпустить её к раздатчику, а Жертва — прорваться к цели и не попасться.\n\nАвторы карты: VanOne, Хімія, lor_odik, sht_gerik. В архив входит собственный текстурпак для Java 1.20.1.",
        en: "SalvationPoint is a tense multiplayer mini-game featuring two opposing roles: the Hunter must catch the Victim and guard the dispenser, while the Victim must outsmart the Hunter and reach the goal.\n\nCreated by VanOne, X1miya, lor_odik & sht_gerik for Java 1.20.1 with an included resource pack."
      },
      links: [
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/maps/172397-salvationpoint.html" }
      ]
    },
    {
      id: "flash-simulator",
      category: "maps",
      featured: false,
      version: "v1.0",
      gameVersion: "Java 1.16.5",
      languages: ["RU"],
      players: { ru: "1+ игрок", en: "1+ Player" },
      requirements: { ru: "Ванилла Java 1.16.5", en: "Vanilla Java 1.16.5" },
      trailer: "Uf1FoA-wb9o",
      cover: {
        ru: "assets/covers/flash-v1.jpg",
        en: "assets/covers/flash-v1.jpg"
      },
      gallery: [
        "assets/gallery/flash-simulator/01.jpg",
        "assets/gallery/flash-simulator/02.jpg",
        "assets/gallery/flash-simulator/03.jpg",
        "assets/gallery/flash-simulator/04.jpg"
      ],
      title: {
        ru: "Симулятор Флеша",
        en: "Flash Simulator"
      },
      desc: {
        ru: "Классический симулятор суперскорости из серии «Симуляторы» с прокачкой и уровнями.",
        en: "Classic super-speed progression map from the X1miyaStudio Simulator Series."
      },
      longDesc: {
        ru: "Классический выпуск серии «Симуляторы»: разгоняйся, набирай энергию, открывай новые ступени скорости и проходи трассы на пределе возможностей. Ремастер V2.0 уже на финишной прямой.",
        en: "Classic entry in the Simulator Series: build up kinetic speed, unlock faster tiers, and push your velocity to the limit. A full V2.0 reboot is nearing release."
      },
      links: [
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/maps/167340-simulyator-flesha.html" }
      ]
    },
    {
      id: "lumberjack-simulator",
      category: "maps",
      featured: false,
      version: "v1.5",
      gameVersion: "Java 1.20.4",
      languages: ["RU"],
      players: { ru: "1+ игрок", en: "1+ Player" },
      requirements: { ru: "Ванилла Java 1.20.4", en: "Vanilla Java 1.20.4" },
      trailer: "AwKmbIXEE38",
      cover: {
        ru: "assets/covers/lumberjack-v1.jpg",
        en: "assets/covers/lumberjack-v1.jpg"
      },
      gallery: [
        "assets/gallery/lumberjack-simulator/01.jpg",
        "assets/gallery/lumberjack-simulator/02.jpg",
        "assets/gallery/lumberjack-simulator/03.jpg",
        "assets/gallery/lumberjack-simulator/04.jpg"
      ],
      title: {
        ru: "Симулятор лесоруба",
        en: "Lumberjack Simulator"
      },
      desc: {
        ru: "Экономический симулятор рубки леса с прокачкой топоров, локациями и развитием.",
        en: "Woodcutting economy simulator featuring axe upgrades, progression, and custom areas."
      },
      longDesc: {
        ru: "Добывай древесину, продавай ресурсы, прокачивай линейку топоров и открывай новые лесные зоны. Одна из самых популярных карт серии «Симуляторы» (более 5 800 скачиваний на Minecraft Inside).",
        en: "Chop timber, sell logs, upgrade through axe tiers, and unlock new forest zones. One of the most downloaded titles in the Simulator Series."
      },
      links: [
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/maps/166697-simulyator-lesoruba.html" }
      ]
    },
    {
      id: "miner-simulator",
      category: "maps",
      featured: false,
      version: "v3.0",
      gameVersion: "Java 1.20.4",
      languages: ["RU"],
      players: { ru: "1+ игрок", en: "1+ Player" },
      requirements: { ru: "Ванилла Java 1.20.4", en: "Vanilla Java 1.20.4" },
      trailer: "1p8WbffUH9k",
      cover: {
        ru: "assets/covers/miner-v1.jpg",
        en: "assets/covers/miner-v1.jpg"
      },
      gallery: [
        "assets/gallery/miner-simulator/01.jpg",
        "assets/gallery/miner-simulator/02.jpg",
        "assets/gallery/miner-simulator/03.jpg",
        "assets/gallery/miner-simulator/04.jpg"
      ],
      title: {
        ru: "Симулятор шахтёра",
        en: "Miner Simulator"
      },
      desc: {
        ru: "Классический симулятор добычи руд, прокачки кирок и экономики из серии «Симуляторы».",
        en: "Classic ore-mining, pickaxe upgrade, and economy map from the Simulator Series."
      },
      longDesc: {
        ru: "Хит серии «Симуляторы» с более чем 16 700 скачиваниями и 150 000+ просмотрами на Minecraft Inside! Копай обновляемые шахты, продавай руды, покупай всё более мощные кирки и доберись до самых редких слоёв.",
        en: "The breakout hit of the Simulator Series with over 16,700 downloads! Mine regenerating ore shafts, trade resources, upgrade pickaxes, and unlock deeper tiers."
      },
      links: [
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/maps/165901-simulyator-shahtera.html" }
      ]
    },
    {
      id: "ant-simulator",
      category: "maps",
      featured: false,
      version: "v1.0",
      gameVersion: "Java 1.16.5",
      languages: ["RU"],
      players: { ru: "1+ игрок", en: "1+ Player" },
      requirements: { ru: "Java 1.16.5 Forge · моды в архиве", en: "Java 1.16.5 Forge · mods included" },
      cover: {
        ru: "assets/covers/ant-v1.jpg",
        en: "assets/covers/ant-v1.jpg"
      },
      gallery: [
        "assets/gallery/ant-simulator/01.jpg",
        "assets/gallery/ant-simulator/02.jpg",
        "assets/gallery/ant-simulator/03.jpg"
      ],
      title: {
        ru: "Симулятор муравья",
        en: "Ant Simulator"
      },
      desc: {
        ru: "Раскапывай муравейник в 5 локациях, закупай оружие и броню и защищай свою колонию от чужаков.",
        en: "Dig out your anthill across 5 locations, buy gear and armor, and defend your colony from intruders."
      },
      longDesc: {
        ru: "Оригинальный выпуск «Симулятора муравья» для Java 1.16.5 (Forge, моды входят в архив): стань настоящим муравьём, раскапывай муравейник через 5 разных локаций и в конце каждой зоны закупай оружие и броню для защиты колонии от чужаков.\n\nСейчас студия готовит перезапуск V2.0 с нуля под ванильный 1.21.11 без модов (см. «В разработке»).",
        en: "Original Java 1.16.5 Ant Simulator release (Forge, mods bundled in archive): dig your anthill across 5 distinct locations and gear up with weapons & armor at the end of each zone to defend your colony from intruders.\n\nA ground-up vanilla 1.21.11 V2.0 reboot without mods is currently in development (see Roadmap)."
      },
      links: [
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/maps/166802-simulyator-muravya.html" }
      ]
    },
    {
      id: "guess-voice-2",
      category: "maps",
      featured: false,
      version: "v1.0",
      gameVersion: "Java 1.16.5",
      languages: ["RU"],
      players: { ru: "1+ игрок", en: "1+ Player" },
      requirements: { ru: "Ванилла 1.16.5 · ресурспак встроен", en: "Vanilla 1.16.5 · built-in RP" },
      trailer: "f0bM6_e_EDY",
      cover: {
        ru: "assets/covers/guess-voice-2.jpg",
        en: "assets/covers/guess-voice-2.jpg"
      },
      gallery: [
        "assets/gallery/guess-voice-2/01.jpg",
        "assets/gallery/guess-voice-2/02.jpg",
        "assets/gallery/guess-voice-2/03.jpg",
        "assets/gallery/guess-voice-2/04.jpg"
      ],
      title: {
        ru: "Угадай Майнкрафтера по голосу · Ч.2",
        en: "Guess Minecrafter by Voice · Pt.2"
      },
      desc: {
        ru: "Вторая часть голосовой викторины по русскоязычным майнкрафт-ютуберам.",
        en: "Second installment of the Minecraft YouTuber voice quiz series."
      },
      longDesc: {
        ru: "Продолжение голосовой викторины с новой подборкой популярных майнкрафт-ютуберов и свежими раундами (более 5 800 скачиваний на Minecraft Inside).",
        en: "Second chapter of the Minecraft YouTuber voice quiz series with a brand-new lineup of creators and rounds."
      },
      links: [
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/maps/166817-ugaday-maynkraftera-po-golosu.-chast-2.html" }
      ]
    },
    {
      id: "guess-voice-3",
      category: "maps",
      featured: false,
      version: "v1.0",
      gameVersion: "Java 1.19.2",
      languages: ["RU"],
      players: { ru: "1+ игрок", en: "1+ Player" },
      requirements: { ru: "Ванилла 1.19.2 · ресурспак встроен", en: "Vanilla 1.19.2 · built-in RP" },
      trailer: "pNMUrvi918k",
      cover: {
        ru: "assets/covers/guess-voice-3.jpg",
        en: "assets/covers/guess-voice-3.jpg"
      },
      gallery: [
        "assets/gallery/guess-voice-3/01.jpg",
        "assets/gallery/guess-voice-3/02.jpg",
        "assets/gallery/guess-voice-3/03.jpg",
        "assets/gallery/guess-voice-3/04.jpg"
      ],
      title: {
        ru: "Угадай Майнкрафтера по голосу · Ч.3",
        en: "Guess Minecrafter by Voice · Pt.3"
      },
      desc: {
        ru: "Третья часть викторины с расширенным пулом ютуберов и финальной босс-ареной.",
        en: "Third chapter of the voice quiz series with an expanded roster and boss arena."
      },
      longDesc: {
        ru: "Третья часть «Вселенной Угадай» для Java 1.19.2: ещё больше голосов, обновлённые испытания и финальная босс-арена в конце прохождения.",
        en: "Third installment of the Guess Universe for Java 1.19.2 featuring an expanded creator roster and a climactic boss arena."
      },
      links: [
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/maps/168990-ugaday-maynkraftera-po-golosu-chast-3.html" }
      ]
    },

    // ---------- DATA PACKS ----------
    {
      id: "vdac",
      category: "datapacks",
      featured: true,
      version: "v2.0.2",
      gameVersion: "1.20.5–26.4+",
      languages: ["RU", "EN"],
      players: { ru: "Одиночка и серверы", en: "Singleplayer & Servers" },
      requirements: { ru: "Датапак (.zip) и Мод (.jar · Fabric/NeoForge/Forge/Quilt)", en: "Datapack (.zip) & Mod (.jar · Fabric/NeoForge/Forge/Quilt)" },
      githubRepo: "X1miyaStudio/Visual-Drops-and-Cosmetics",
      modrinthSlug: "visual-drops-and-cosmetics",
      cover: {
        ru: "assets/covers/vdac-ru.jpg",
        en: "assets/covers/vdac-en.jpg"
      },
      gallery: [
        "assets/gallery/vdac/01.jpg",
        "assets/gallery/vdac/02.jpg",
        "assets/gallery/vdac/03.jpg"
      ],
      title: {
        ru: "Visual Drops & Cosmetics (VDAC)",
        en: "Visual Drops & Cosmetics (VDAC)"
      },
      desc: {
        ru: "Объёмный 3D-дроп на Item Display с физикой падения, защитой от деспавна и ключом блокировки XS Lock Key.",
        en: "Replaces vanilla item drops with 3D Item Displays featuring drop physics, anti-despawn protection, and XS Lock Key."
      },
      longDesc: {
        ru: "Visual Drops & Cosmetics (VDAC) полностью преображает выброшенные предметы в ванильном Minecraft без модов. Вместо вращающихся плоских иконок предметы реалистично ложатся на блоки в виде 3D Item Display с сохранением всех зачарований, имён и NBT-компонентов.\n\nПоддерживает частичный подбор предметов, защиту ценного лута от деспавна и специальный ключ блокировки XS Lock Key, чтобы красиво выставлять оружие и артефакты как декор. Работает на всех версиях от 1.20.5 до 26.3+ за счёт нативных pack overlays.",
        en: "Visual Drops & Cosmetics (VDAC) transforms vanilla item drops without requiring a single mod. Dropped gear rests realistically on surfaces as 3D Item Displays while preserving every enchantment, custom name, and item component.\n\nIncludes partial stack pickup, anti-despawn protection, and the XS Lock Key for turning weapons and relics into permanent display pieces. Ships as a single multi-version archive covering 1.20.5–26.3+ via native overlays."
      },
      highlights: {
        ru: [
          "Реалистичный 3D-дроп предметов с сохранением всех чар и NBT",
          "Частичный подбор, физика падения и ключ защиты от деспавна (XS Lock)",
          "Мультиверсионная поддержка 1.20.5–26.3+ через нативные overlays",
          "Оптимизированная логика для выживания и многопользовательских серверов"
        ],
        en: [
          "3D Item Display drops preserving full enchantments & item components",
          "Drop physics, partial pickup & anti-despawn XS Lock Key",
          "Multi-version support for 1.20.5–26.3+ via native pack overlays",
          "Server-friendly performance built for survival worlds"
        ]
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft/data-packs/visual-drops-cosmetics" },
        { platform: "curseforge", label: "CF Mod (.jar)", url: "https://www.curseforge.com/minecraft/mc-mods/visual-drops-cosmetics-vdac" },
        { platform: "modrinth", label: "Modrinth", url: "https://modrinth.com/datapack/visual-drops-and-cosmetics" },
        { platform: "pmc", label: "PMC", url: "https://www.planetminecraft.com/data-pack/visual-drops-amp-cosmetics-1-21-11/" },
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/data-packs/194873-visual-drops-cosmetics.html" },
        { platform: "github", label: "GitHub", url: "https://github.com/X1miyaStudio/Visual-Drops-and-Cosmetics" }
      ]
    },
    {
      id: "lactose",
      category: "datapacks",
      featured: true,
      version: "v2.0.3",
      gameVersion: "1.16.5–26.4+",
      languages: ["RU", "EN"],
      players: { ru: "Одиночка и серверы", en: "Singleplayer & Servers" },
      requirements: { ru: "Датапак (.zip) + Мод (.jar · Fabric/NeoForge/Forge/Quilt) · Legacy 1.16.5+", en: "Datapack (.zip) + Mod (.jar · Fabric/NeoForge/Forge/Quilt) · Legacy 1.16.5+" },
      githubRepo: "X1miyaStudio/Lactose",
      modrinthSlug: "lactose-intolerance",
      cover: {
        ru: "assets/covers/lactose-ru.jpg",
        en: "assets/covers/lactose-en.jpg"
      },
      gallery: [
        "assets/gallery/lactose/01.jpg",
        "assets/gallery/lactose/02.jpg",
        "assets/gallery/lactose/03.jpg"
      ],
      title: {
        ru: "Lactose (Непереносимость лактозы)",
        en: "Lactose Intolerance"
      },
      desc: {
        ru: "Биохимическая механика реакции на молоко, толерантность, безлактозные рецепты и достижения (ориг. Senior_Mixsily).",
        en: "Biochemical milk digestion mechanics, tolerance progression, lactose-free recipes & advancements (orig. Senior_Mixsily)."
      },
      longDesc: {
        ru: "Датапак добавляет в выживание биохимическую систему усвоения молока и молочных продуктов. У персонажа появляется динамический уровень толерантности, реакции организма на переизбыток лактозы, а также альтернативные безлактозные рецепты молока и тортов.\n\nОригинальный автор идеи — Senior_Mixsily; обновлён, расширен и поддерживается X1miyaStudio с официального разрешения автора для всех современных и legacy-версий Minecraft.",
        en: "Introduces biochemical milk digestion mechanics into vanilla survival. Track your character's dynamic lactose tolerance, manage reactions from dairy overconsumption, and craft lactose-free milk and cakes.\n\nOriginal concept by Senior_Mixsily; modernized, expanded, and maintained by X1miyaStudio with author permission across both modern (1.20.5–26.3+) and legacy (1.16.5–1.20.4) builds."
      },
      highlights: {
        ru: [
          "Система толерантности организма и биохимических реакций на молоко",
          "Безлактозные рецепты, торт, уникальные события и ветка достижений",
          "Поддержка от 1.16.5 до 26.3+ (ориг. Senior_Mixsily · поддержка X1miyaStudio)"
        ],
        en: [
          "Tolerance progression & biochemical reactions to milk products",
          "Craftable lactose-free milk, cakes, custom events & advancements",
          "Broad version support 1.16.5–26.3+ (orig. Senior_Mixsily · maintained by X1miyaStudio)"
        ]
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft/data-packs/lactose-digestion-milk-survival-mechanics" },
        { platform: "curseforge", label: "CF Mod (.jar)", url: "https://www.curseforge.com/minecraft/mc-mods/lactose-intolerance-mod" },
        { platform: "modrinth", label: "Modrinth", url: "https://modrinth.com/datapack/lactose-intolerance" },
        { platform: "pmc", label: "PMC", url: "https://www.planetminecraft.com/data-pack/lactose-intolerance/" },
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/abyss/197322-lactose.html" },
        { platform: "github", label: "GitHub", url: "https://github.com/X1miyaStudio/Lactose" }
      ]
    },
    {
      id: "acid-rain",
      category: "datapacks",
      featured: true,
      version: "v1.1.0",
      gameVersion: "1.21–26.4+",
      languages: ["RU", "EN"],
      players: { ru: "Выживание · Одиночка / SMP", en: "Survival · Solo / SMP" },
      requirements: { ru: "Датапак (.zip) и Мод (.jar · Fabric/NeoForge/Forge/Quilt)", en: "Datapack (.zip) & Mod (.jar · Fabric/NeoForge/Forge/Quilt)" },
      githubRepo: "X1miyaStudio/Acid-Rain",
      cover: {
        ru: "assets/covers/acid-rain.jpg",
        en: "assets/covers/acid-rain.jpg"
      },
      gallery: [
        "assets/gallery/acid-rain/01.jpg",
        "assets/gallery/acid-rain/02.jpg",
        "assets/gallery/acid-rain/03.jpg",
        "assets/gallery/acid-rain/04.jpg",
        "assets/gallery/acid-rain/05.jpg",
        "assets/gallery/acid-rain/06.jpg"
      ],
      title: {
        ru: "Acid Rain (Кислотный дождь)",
        en: "Acid Rain"
      },
      desc: {
        ru: "Опасные кислотные осадки с коррозией брони, укрытиями и крафтовым комплектом химзащиты из 4 предметов.",
        en: "Hazardous acid storms featuring armor corrosion, shelter mechanics, and a craftable 4-piece hazmat suit."
      },
      longDesc: {
        ru: "Acid Rain превращает обычную непогоду в настоящее испытание на выживание. Во время кислотных ливней нахождение под открытым небом разъедает броню и наносит урон — приходится искать укрытия или собирать полный комплект химзащиты из 4 крафтовых предметов.\n\nДатапак идеально вписывается в ванильное выживание и хардкор-сборки, дополняя погоду атмосферными частицами и звуками без установки модов.",
        en: "Acid Rain turns routine storms into a real survival hazard. Standing under open sky during acid showers corrodes armor durability and damages players, forcing you to build shelters or craft a full 4-piece hazmat suit.\n\nDesigned for vanilla survival and hardcore SMP servers with atmospheric particles, sound cues, and zero mod dependencies."
      },
      highlights: {
        ru: [
          "Опасные кислотные ливни с коррозией незащищённой брони",
          "Полный крафтовый комплект химзащиты из 4 предметов",
          "Механика укрытий и атмосферные эффекты без модов"
        ],
        en: [
          "Dynamic acid storms that corrode exposed armor over time",
          "Craftable 4-piece hazmat protection suit",
          "Shelter detection & atmospheric effects in pure vanilla"
        ]
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft/data-packs/acid-rain" },
        { platform: "curseforge", label: "CF Mod (.jar)", url: "https://www.curseforge.com/minecraft/mc-mods/acid-rain-universal-mod" },
        { platform: "pmc", label: "PMC", url: "https://www.planetminecraft.com/data-pack/acid-rain-1-21-11/" },
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/197777/" },
        { platform: "github", label: "GitHub", url: "https://github.com/X1miyaStudio/Acid-Rain" }
      ]
    },
    {
      id: "explosion-item",
      category: "datapacks",
      featured: false,
      version: "v2.1.0",
      gameVersion: "1.20.2–26.4+",
      languages: ["RU", "EN"],
      players: { ru: "Челлендж · Одиночка / Сервер", en: "Challenge · Solo / Server" },
      requirements: { ru: "Датапак (.zip) и Мод (.jar · Fabric/NeoForge/Forge/Quilt)", en: "Datapack (.zip) & Mod (.jar · Fabric/NeoForge/Forge/Quilt)" },
      githubRepo: "X1miyaStudio/Explosion-Item",
      modrinthSlug: "explosion-item",
      cover: {
        ru: "assets/covers/explosion-item.jpg",
        en: "assets/covers/explosion-item.jpg"
      },
      gallery: [
        "assets/gallery/explosion-item/01.jpg",
        "assets/gallery/explosion-item/02.jpg",
        "assets/gallery/explosion-item/03.jpg",
        "assets/gallery/explosion-item/04.jpg",
        "assets/gallery/explosion-item/05.jpg"
      ],
      title: {
        ru: "Explosion Item",
        en: "Explosion Item"
      },
      desc: {
        ru: "Выброшенные предметы взводят таймер и взрываются с мощностью по редкости и размеру стака + режим safe_world.",
        en: "Dropped items arm a fuse and detonate based on item rarity & stack size, including an optional safe_world mode."
      },
      longDesc: {
        ru: "Любой выброшенный на землю предмет превращается во взрывчатку с обратным отсчётом! Мощность взрыва и цепных реакций масштабируется в зависимости от редкости предмета и размера стака.\n\nВключает режим safe_world (защита построек от разрушения блоков). Оригинальный автор — Senior_Mixsily; обновлён и поддерживается X1miyaStudio.",
        en: "Every item dropped on the ground arms a ticking fuse and detonates! Blast power and chain reactions scale with item rarity and stack size.\n\nIncludes a configurable safe_world toggle to protect builds from terrain damage. Original author: Senior_Mixsily; updated & maintained by X1miyaStudio."
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft/data-packs/explosion-item" },
        { platform: "curseforge", label: "CF Mod (.jar)", url: "https://www.curseforge.com/minecraft/mc-mods/explosion-item-v2-mod" },
        { platform: "modrinth", label: "Modrinth", url: "https://modrinth.com/datapack/explosion-item" },
        { platform: "pmc", label: "PMC", url: "https://www.planetminecraft.com/data-pack/explosion-item-v2-1-21-11/" },
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/197780/" },
        { platform: "github", label: "GitHub", url: "https://github.com/X1miyaStudio/Explosion-Item" }
      ]
    },
    {
      id: "artisans-sockets",
      category: "datapacks",
      featured: false,
      version: "v1.1.0",
      gameVersion: "1.21–26.4+",
      languages: ["RU", "EN"],
      players: { ru: "Выживание · RPG", en: "Survival · RPG" },
      requirements: { ru: "Датапак (.zip) и Мод (.jar · Fabric/NeoForge/Forge/Quilt)", en: "Datapack (.zip) & Mod (.jar · Fabric/NeoForge/Forge/Quilt)" },
      githubRepo: "X1miyaStudio/Artisans-Sockets",
      cover: {
        ru: "assets/covers/artisans-sockets.jpg",
        en: "assets/covers/artisans-sockets.jpg"
      },
      gallery: [
        "assets/gallery/artisans-sockets/01.jpg",
        "assets/gallery/artisans-sockets/02.jpg",
        "assets/gallery/artisans-sockets/03.jpg",
        "assets/gallery/artisans-sockets/04.jpg",
        "assets/gallery/artisans-sockets/05.jpg"
      ],
      title: {
        ru: "Artisan's Sockets",
        en: "Artisan's Sockets"
      },
      desc: {
        ru: "Постоянная инкрустация 5 самоцветов (кварц, аметист, алмаз, изумруд, лазурит) в инструменты и броню на наковальне.",
        en: "Permanent socketing of 5 gems (quartz, amethyst, diamond, emerald, lapis) into tools & armor at an anvil."
      },
      longDesc: {
        ru: "Artisan's Sockets расширяет кузнечную прогрессию в ванильном Minecraft: прямо на наковальне можно инкрустировать в броню, оружие и инструменты 5 видов самоцветов (кварц, аметист, алмаз, изумруд, лазурит), получая постоянные бонусы характеристик и аккуратные подсказки в описании предмета.",
        en: "Artisan's Sockets expands vanilla smithing progression by letting you socket 5 gems (Quartz, Amethyst, Diamond, Emerald, Lapis) directly into tools, weapons, and armor at an anvil for permanent attribute bonuses and clean item tooltips."
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft/data-packs/artisans-sockets" },
        { platform: "curseforge", label: "CF Mod (.jar)", url: "https://www.curseforge.com/minecraft/mc-mods/artisans-sockets-mod" },
        { platform: "pmc", label: "PMC", url: "https://www.planetminecraft.com/data-pack/artisan-s-sockets-1-21-11/" },
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/197778/" },
        { platform: "github", label: "GitHub", url: "https://github.com/X1miyaStudio/Artisans-Sockets" }
      ]
    },
    {
      id: "quickstack-plus",
      category: "datapacks",
      featured: false,
      version: "v1.1.0",
      gameVersion: "1.20.5–26.4+",
      languages: ["RU", "EN"],
      players: { ru: "Выживание · QoL / Серверы", en: "Survival · QoL / Servers" },
      requirements: { ru: "Датапак (.zip) и Мод (.jar · Fabric/NeoForge/Forge/Quilt) · 0 лагов", en: "Datapack (.zip) & Mod (.jar · Fabric/NeoForge/Forge/Quilt) · zero lag" },
      githubRepo: "X1miyaStudio/QuickStackPlus",
      cover: {
        ru: "assets/covers/quickstack.jpg",
        en: "assets/covers/quickstack.jpg"
      },
      gallery: [
        "assets/gallery/quickstack-plus/01.jpg",
        "assets/gallery/quickstack-plus/02.jpg",
        "assets/gallery/quickstack-plus/03.jpg",
        "assets/gallery/quickstack-plus/04.jpg"
      ],
      title: {
        ru: "QuickStack+",
        en: "QuickStack+"
      },
      desc: {
        ru: "Мгновенная сортировка совпадающих стаков по сундукам и бочкам в радиусе 16 блоков через Амулет сортировки без лагов.",
        en: "Instant quick-stacking into nearby chests & barrels (16-block radius) via a craftable Charm with zero passive tick lag."
      },
      longDesc: {
        ru: "Забудь про ручную раскладку лута после похода в шахту: скрафти Амулет сортировки и активируй его рядом со складом — QuickStack+ мгновенно разложит совпадающие стаки по ближайшим сундукам и бочкам в радиусе 16 блоков.\n\nПостроен по событийной архитектуре с нулевой пассивной тиковой нагрузкой, поэтому идеально подходит для больших SMP-серверов.",
        en: "Stop sorting chests by hand after every mining trip: craft the Sorting Charm and activate it near your storage room to instantly stack matching items into all chests and barrels within a 16-block radius.\n\nEngineered with event-driven execution for zero passive tick overhead on multiplayer servers."
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft/data-packs/quickstack" },
        { platform: "curseforge", label: "CF Mod (.jar)", url: "https://www.curseforge.com/minecraft/mc-mods/quickstack-mod" },
        { platform: "pmc", label: "PMC", url: "https://www.planetminecraft.com/data-pack/quickstack-1-21-11/" },
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/197779/" },
        { platform: "github", label: "GitHub", url: "https://github.com/X1miyaStudio/QuickStackPlus" }
      ]
    },
    {
      id: "better-blast-furnace",
      category: "datapacks",
      featured: false,
      version: "v2.0.2",
      gameVersion: "1.14–26.4+",
      languages: ["RU", "EN"],
      players: { ru: "Выживание · QoL", en: "Survival · QoL" },
      requirements: { ru: "Датапак (.zip) и Мод (.jar · Fabric/NeoForge/Forge/Quilt)", en: "Datapack (.zip) & Mod (.jar · Fabric/NeoForge/Forge/Quilt)" },
      githubRepo: "X1miyaStudio/Better-Blast-Furnuce",
      modrinthSlug: "better-blast-furnace",
      cover: {
        ru: "assets/covers/bbf-ru.jpg",
        en: "assets/covers/bbf-en.jpg"
      },
      title: {
        ru: "Better Blast Furnace",
        en: "Better Blast Furnace"
      },
      desc: {
        ru: "46 логичных высокотемпературных рецептов плавки для ванильной плавильной печи (стекло, камень, кирпич и др.).",
        en: "46 balanced high-temperature smelting recipes for the vanilla Blast Furnace (glass, stone, bricks & more)."
      },
      longDesc: {
        ru: "Better Blast Furnace раскрывает потенциал ванильной плавильной печи, добавляя 46 логичных рецептов ускоренной ×2 плавки: песок в стекло, булыжник в камень, глину в кирпич, терракоту, незерак, сланец и многое другое — без единого тика нагрузки.",
        en: "Unlocks the true utility of the vanilla Blast Furnace by adding 46 balanced 2×-speed high-temperature recipes: glass, stone, smooth stone, bricks, terracotta, deepslate, and more — 100% recipe-based with zero tick cost."
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft/data-packs/better-blast-furnace-x1miyastudio" },
        { platform: "curseforge", label: "CF Mod (.jar)", url: "https://www.curseforge.com/minecraft/mc-mods/better-blast-furnace-universal-mod" },
        { platform: "modrinth", label: "Modrinth", url: "https://modrinth.com/datapack/better-blast-furnace" },
        { platform: "pmc", label: "PMC", url: "https://www.planetminecraft.com/data-pack/better-blast-furnace-6972464/" },
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/data-packs/179066-better-blast-furnace.html" },
        { platform: "github", label: "GitHub", url: "https://github.com/X1miyaStudio/Better-Blast-Furnuce" }
      ]
    },

    // ---------- RESOURCE PACKS ----------
    {
      id: "pvp-colors-64",
      category: "resourcepacks",
      featured: false,
      version: "64×64",
      gameVersion: "Java 1.8.9",
      languages: ["RU", "EN"],
      players: { ru: "PvP · BedWars / SkyWars", en: "PvP · BedWars / SkyWars" },
      requirements: { ru: "Java 1.8.9", en: "Java 1.8.9" },
      trailer: "Q05EKc-gujA",
      cover: {
        ru: "assets/covers/pvp-colors.jpg",
        en: "assets/covers/pvp-colors.jpg"
      },
      title: {
        ru: "Ресурспаки всех цветов [64×64]",
        en: "All-Color PvP Resource Packs [64×64]"
      },
      desc: {
        ru: "Популярный набор PvP-ресурспаков в ярких цветовых палитрах (более 23 900 скачиваний).",
        en: "Popular PvP resource pack collection in vibrant color themes (23,900+ downloads)."
      },
      longDesc: {
        ru: "Крупнейший ресурспак-хит студии на Minecraft Inside (почти 24 000 скачиваний и 190 000+ просмотров): чёткие 64×64 текстуры, короткие мечи, читаемая броня и яркие цветовые палитры под любой стиль PvP.",
        en: "X1miyaStudio's most downloaded resource pack series (nearly 24,000 downloads): crisp 64×64 PvP textures, clean short swords, readable armor, and vibrant color themes."
      },
      links: [
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/resource-packs/166590-resurspak-red-64x64.html" }
      ]
    },
    {
      id: "warden-to-lukas",
      category: "resourcepacks",
      featured: false,
      version: "v1.0",
      gameVersion: "Java 1.19–1.19.4",
      languages: ["RU", "EN"],
      players: { ru: "Фан-ресурспак", en: "Fan Resource Pack" },
      requirements: { ru: "Java 1.19–1.19.4", en: "Java 1.19–1.19.4" },
      cover: {
        ru: "assets/covers/warden-lukas.jpg",
        en: "assets/covers/warden-lukas.jpg"
      },
      title: {
        ru: "Warden to Lukas",
        en: "Warden to Lukas"
      },
      desc: {
        ru: "Авторская замена модели и текстуры Хранителя (Warden) на Лукаса (более 6 300 скачиваний).",
        en: "Custom resource pack replacing the Warden with Lukas (6,300+ downloads)."
      },
      longDesc: {
        ru: "Забавный авторский ресурспак, полностью заменяющий грозного Хранителя (Warden) из Глубинного мрака на Лукаса. Собрал свыше 6 300 скачиваний на Minecraft Inside.",
        en: "Custom fan resource pack replacing the Deep Dark's Warden with Lukas — over 6,300 downloads on Minecraft Inside."
      },
      links: [
        { platform: "mcinside", label: "MC Inside", url: "https://minecraft-inside.ru/resource-packs/168542-warden-to-lukas.html" }
      ]
    },

    // ---------- BEDROCK ----------
    {
      id: "bedrock-furnaces-id",
      category: "bedrock",
      featured: true,
      version: "v2.0.1",
      gameVersion: "Bedrock 1.21+",
      languages: ["RU", "EN"],
      players: { ru: "Одиночка и Realms", en: "Solo & Realms" },
      requirements: { ru: "Bedrock 1.21+ · .mcpack", en: "Bedrock 1.21+ · .mcpack" },
      githubRepo: "X1miyaStudio/Better-Furnaces-Bedrock",
      cover: {
        ru: "assets/covers/bedrock-furnaces.jpg",
        en: "assets/covers/bedrock-furnaces.jpg"
      },
      title: {
        ru: "Better Furnaces (Bedrock)",
        en: "Better Furnaces (Bedrock)"
      },
      desc: {
        ru: "190 новых рецептов переплавки для плавильной печи (×2), обычной печи, коптильни и костров в формате .mcpack.",
        en: "190 new smelting recipes for Blast Furnace (2× speed), Furnace, Smoker & Campfire packaged as a clean .mcpack add-on."
      },
      longDesc: {
        ru: "Полноценный аддон для Minecraft Bedrock Edition, добавляющий 190 продуманных рецептов переплавки для плавильной печи (ускорение ×2), обычной печи, коптильни и костров.\n\nПоддерживает переплавку ненужной экипировки обратно в слитки, обжиг целых рудных блоков, переработку бетона и угля. Импортируется в игру одним кликом по файлу .mcpack без включения экспериментальных флагов.",
        en: "A clean Minecraft Bedrock add-on expanding smelting with 190 balanced recipes across Blast Furnace (2× speed), Furnace, Smoker, and Campfire.\n\nSupports gear recycling, raw ore block smelting, charcoal, and concrete. Packaged as a 1-click .mcpack with no experimental toggles required."
      },
      highlights: {
        ru: [
          "190 сбалансированных рецептов для 4 видов печей и костров",
          "Переплавка экипировки, рудных блоков, угля и бетона",
          "Удобный формат .mcpack для мгновенного импорта в Bedrock 1.21+"
        ],
        en: [
          "190 balanced smelting recipes across Blast Furnace, Furnace, Smoker & Campfire",
          "Gear recycling, raw ore blocks, charcoal & concrete smelting",
          "Clean .mcpack format for 1-click import into Bedrock 1.21+"
        ]
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft-bedrock/addons/better-furnaces-bedrock" },
        { platform: "github", label: "GitHub", url: "https://github.com/X1miyaStudio/Better-Furnaces-Bedrock" }
      ]
    },
    {
      id: "bedrock-acid-rain",
      category: "bedrock",
      featured: true,
      version: "v1.0.2",
      gameVersion: "Bedrock 1.21.90+ / 26.x",
      languages: ["RU", "EN"],
      players: { ru: "Выживание · Одиночка / Realms", en: "Survival · Solo / Realms" },
      requirements: { ru: "Bedrock 1.21.90+ · .mcaddon · без экспериментов", en: "Bedrock 1.21.90+ · .mcaddon · no experiments" },
      githubRepo: "X1miyaStudio/Acid-Rain-Bedrock",
      cover: {
        ru: "assets/covers/acid-rain.jpg",
        en: "assets/covers/acid-rain.jpg"
      },
      title: {
        ru: "Acid Rain (Bedrock)",
        en: "Acid Rain (Bedrock)"
      },
      desc: {
        ru: "Кислотные ливни, коррозия брони, 4-элементный 3D-костюм химзащиты с баллонами и нативная команда /x1miya:acidrain без экспериментов.",
        en: "Hazardous acid storms, armor corrosion, redesigned 4-piece 3D hazmat suit & native /x1miya:acidrain command via stable Script API."
      },
      longDesc: {
        ru: "Acid Rain (Bedrock) переносит опасные кислотные ливни X1miyaStudio в Minecraft Bedrock Edition 1.21.90+ / 26.x на стабильном Script API 2.1.0 — без включения экспериментальных функций.\n\nВключает проверку открытого неба, крафтовый комплект химзащиты из 4 предметов с перерисованными 16×16 иконками, детализированной 3D-бронёй (стальной шлем с визором, кислородные баллоны на спине, наколенники) и поддержкой чар «Прочность», а также нативную команду /x1miya:acidrain с автодополнением и окном настроек (EN/RU).",
        en: "Acid Rain (Bedrock) brings X1miyaStudio's hazardous acid weather survival mechanics to Minecraft Bedrock Edition 1.21.90+ / 26.x using the stable Script API 2.1.0 with zero experimental toggles required.\n\nFeatures sky exposure detection, a craftable 4-piece Iron-Reinforced Chemical Protection suit with custom 16×16 icons, detailed 3D armor layers (steel hood, tinted visor, twin back oxygen tanks) & Unbreaking support, plus the native /x1miya:acidrain slash command & settings UI (EN/RU)."
      },
      highlights: {
        ru: [
          "Стабильный Script API 2.1.0 без экспериментальных флагов (формат .mcaddon)",
          "Крафтовый 4-элементный костюм химзащиты с 3D-бронёй и поддержкой Прочности",
          "Нативная команда /x1miya:acidrain и меню настроек (шанс, язык EN/RU, тест погоды)"
        ],
        en: [
          "Stable Script API 2.1.0 with zero experimental toggles (.mcaddon 1-click import)",
          "Craftable 4-piece Chemical Protection armor with 3D layers & Unbreaking support",
          "Native /x1miya:acidrain slash command & settings UI (chance, EN/RU, weather controls)"
        ]
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft-bedrock/addons/acid-rain-bedrock" },
        { platform: "github", label: "GitHub Releases", url: "https://github.com/X1miyaStudio/Acid-Rain-Bedrock/releases/latest" }
      ]
    },
    {
      id: "bedrock-quickstack",
      category: "bedrock",
      featured: true,
      version: "v1.0.0",
      gameVersion: "Bedrock 1.21.60+ / 26.x",
      languages: ["RU", "EN"],
      players: { ru: "Выживание · QoL / Realms", en: "Survival · QoL / Realms" },
      requirements: { ru: "Bedrock 1.21.60+ · .mcaddon · 0 лагов", en: "Bedrock 1.21.60+ · .mcaddon · zero lag" },
      githubRepo: "X1miyaStudio/QuickStackPlus-Bedrock",
      cover: {
        ru: "assets/covers/quickstack.jpg",
        en: "assets/covers/quickstack.jpg"
      },
      title: {
        ru: "QuickStack+ (Bedrock)",
        en: "QuickStack+ (Bedrock)"
      },
      desc: {
        ru: "Сортировка инвентаря в 1 клик по ближайшим сундукам и бочкам через Амулет сортировки + меню настроек (Shift + ПКМ).",
        en: "One-tap quick-stacking into nearby chests & barrels via the craftable Sorting Amulet + Sneak+Use native settings UI."
      },
      longDesc: {
        ru: "QuickStack+ (Bedrock) решает главную боль управления складом в Bedrock Edition (на телефонах, консолях и ПК): скрафти Амулет сортировки и активируй его рядом со складом — совпадающие стаки автоматически разложатся по сундукам и бочкам в радиусе до 16 блоков.\n\nРаботает на стабильном Script API (system.runJob) с нулевой пассивной нагрузкой, не смешивает зачарованные/переименованные предметы и имеет нативное меню настроек по Присесть + ПКМ (EN/RU).",
        en: "QuickStack+ (Bedrock) brings effortless 1-tap inventory sorting to Minecraft Bedrock Edition on touch, controller, and PC: craft the Sorting Amulet and use it near chests or barrels (up to 16-block radius) to stack matching items automatically.\n\nPowered by stable Script API (system.runJob) with zero passive tick lag, strict enchantment/name matching, and a Sneak+Use native settings UI (EN/RU)."
      },
      highlights: {
        ru: [
          "Крафтовый Амулет сортировки с 16×16 текстурой — без экспериментальных флагов",
          "Сортировка без лагов (system.runJob) и точная защита чар и имён предметов",
          "Нативное меню настроек (Присесть + ПКМ): защита хотбара, радиус 4–16, EN/RU"
        ],
        en: [
          "Craftable Sorting Amulet with custom 16×16 icon — zero experimental toggles",
          "Lag-free tick-spread scanning (system.runJob) with strict enchantment/name safety",
          "Native Sneak+Use settings menu: hotbar protection, 4–16 block radius, EN/RU"
        ]
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft-bedrock/addons/quickstack-bedrock" },
        { platform: "github", label: "GitHub Releases", url: "https://github.com/X1miyaStudio/QuickStackPlus-Bedrock/releases/latest" }
      ]
    },
    {
      id: "bedrock-artisans-sockets",
      category: "bedrock",
      featured: false,
      version: "v1.0.0",
      gameVersion: "Bedrock 1.21.90+ / 26.x",
      languages: ["RU", "EN"],
      players: { ru: "Выживание · RPG / Realms", en: "Survival · RPG / Realms" },
      requirements: { ru: "Bedrock 1.21.90+ · .mcaddon · без экспериментов", en: "Bedrock 1.21.90+ · .mcaddon · no experiments" },
      githubRepo: "X1miyaStudio/Artisans-Sockets-Bedrock",
      cover: {
        ru: "assets/covers/artisans-sockets.jpg",
        en: "assets/covers/artisans-sockets.jpg"
      },
      title: {
        ru: "Artisan's Sockets (Bedrock)",
        en: "Artisan's Sockets (Bedrock)"
      },
      desc: {
        ru: "Постоянная инкрустация 5 самоцветов на наковальне (авто-плавка, скорость, сила, живучесть, подводье) + команда /x1miya:sockets.",
        en: "Permanent anvil gemstone socketing (Auto-Smelt, Speed, Strength, Vitality, Aqua) + /x1miya:sockets guide UI via stable Script API."
      },
      longDesc: {
        ru: "Artisan's Sockets (Bedrock) переносит ковку самоцветов на наковальне в Minecraft Bedrock Edition 1.21.90+ / 26.x на стабильном Script API 2.1.0 без экспериментов.\n\nБрось на наковальню инструмент, оружие или броню и 1 самоцвет (Кварц, Аметист, Алмаз, Изумруд или Лазурит), чтобы навсегда получить авто-плавку руд, ускорение, силу, прилив здоровья, защиту от падения или подводную спешку.",
        en: "Artisan's Sockets (Bedrock) brings Vanilla+ anvil gemstone socketing to Minecraft Bedrock Edition 1.21.90+ / 26.x on stable Script API 2.1.0 with zero experimental toggles.\n\nDrop any tool, weapon, or armor piece with 1 gemstone (Quartz, Amethyst, Diamond, Emerald, or Lapis) on an Anvil for permanent Auto-Smelt, Speed, Strength, Health Boost, Safe-Fall, or Aqua bonuses."
      },
      highlights: {
        ru: [
          "5 самоцветов с разными бонусами для инструментов и брони",
          "Реальная авто-плавка руд и блоков кварцевым инструментом",
          "Нативная команда /x1miya:sockets (EN/RU), ноль экспериментов"
        ],
        en: [
          "5 gemstones with distinct tool/weapon & armor upgrade paths",
          "True ore & block Auto-Smelting on Quartz-socketed tools",
          "Native /x1miya:sockets menu (EN/RU) with zero experiments"
        ]
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft-bedrock/addons/artisans-sockets-bedrock" },
        { platform: "github", label: "GitHub Releases", url: "https://github.com/X1miyaStudio/Artisans-Sockets-Bedrock/releases/latest" }
      ]
    },
    {
      id: "bedrock-explosion-item",
      category: "bedrock",
      featured: false,
      version: "v1.0.0",
      gameVersion: "Bedrock 1.21.90+ / 26.x",
      languages: ["RU", "EN"],
      players: { ru: "Челлендж · Одиночка / Realms", en: "Challenge · Solo / Realms" },
      requirements: { ru: "Bedrock 1.21.90+ · .mcaddon · без экспериментов", en: "Bedrock 1.21.90+ · .mcaddon · no experiments" },
      githubRepo: "X1miyaStudio/Explosion-Item-Bedrock",
      cover: {
        ru: "assets/covers/explosion-item.jpg",
        en: "assets/covers/explosion-item.jpg"
      },
      title: {
        ru: "Explosion Item v2 (Bedrock)",
        en: "Explosion Item v2 (Bedrock)"
      },
      desc: {
        ru: "Выброшенные предметы взводят таймер и взрываются по ценности и стаку + режим Safe World через /x1miya:explosionitem.",
        en: "Dropped items arm a live fuse and detonate by rarity & stack size + Safe World toggle via /x1miya:explosionitem."
      },
      longDesc: {
        ru: "Explosion Item v2 (Bedrock) превращает каждый выброшенный предмет в тикающую взрывчатку с обратным отсчётом, защитой от лагов кратерного мусора и нативной командой /x1miya:explosionitem (Safe World, огонь, мощность 50–200%, EN/RU).\n\nОригинальный автор — Senior_Mixsily; порт на Bedrock Edition и поддержка — X1miyaStudio.",
        en: "Explosion Item v2 (Bedrock) turns every dropped item into a ticking hazard with live countdown tags, crater debris lag protection, and a native /x1miya:explosionitem settings UI (Safe World, fire, 50–200% power, EN/RU).\n\nOriginal author: Senior_Mixsily; Bedrock Edition port & maintenance by X1miyaStudio."
      },
      highlights: {
        ru: [
          "Мощность взрыва и молнии масштабируются от ценности и размера стака",
          "Защита от кратерного мусора для стабильных 20 TPS на телефонах",
          "Нативная команда /x1miya:explosionitem с режимом Safe World"
        ],
        en: [
          "Blast power & lightning scale with item value and stack size",
          "Crater debris protection keeps mobile & Realms lag-free",
          "Native /x1miya:explosionitem menu with instant Safe World toggle"
        ]
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft-bedrock/addons/explosion-item-v2-bedrock" },
        { platform: "github", label: "GitHub Releases", url: "https://github.com/X1miyaStudio/Explosion-Item-Bedrock/releases/latest" }
      ]
    },
    {
      id: "bedrock-lactose",
      category: "bedrock",
      featured: false,
      version: "v1.0.0",
      gameVersion: "Bedrock 1.21.90+ / 26.x",
      languages: ["RU", "EN"],
      players: { ru: "Выживание · Одиночка / Realms", en: "Survival · Solo / Realms" },
      requirements: { ru: "Bedrock 1.21.90+ · .mcaddon · без экспериментов", en: "Bedrock 1.21.90+ · .mcaddon · no experiments" },
      githubRepo: "X1miyaStudio/Lactose-Bedrock",
      cover: {
        ru: "assets/covers/lactose-ru.jpg",
        en: "assets/covers/lactose-en.jpg"
      },
      title: {
        ru: "Lactose Intolerance (Bedrock)",
        en: "Lactose Intolerance (Bedrock)"
      },
      desc: {
        ru: "Физиология лактозы, адаптация толерантности, 3 режима сложности и крафтовые Безлактозное молоко и торт (/x1miya:lactose).",
        en: "Per-player lactose metabolism, dynamic tolerance, 3 difficulty profiles & craftable Lactose-Free Milk and Cake (/x1miya:lactose)."
      },
      longDesc: {
        ru: "Lactose Intolerance (Bedrock) переносит полноценную систему непереносимости лактозы в Minecraft Bedrock Edition 1.21.90+ / 26.x без экспериментов: личная толерантность, 3 режима (Soft / Default / Spicy) + Challenge, крафтовые Безлактозное молоко и Безлактозный торт с авторскими 16×16 иконками и команда /x1miya:lactose.\n\nОригинальный автор — Senior_Mixsily; порт на Bedrock Edition и поддержка — X1miyaStudio.",
        en: "Lactose Intolerance (Bedrock) brings per-player milk digestion and dynamic tolerance to Minecraft Bedrock Edition 1.21.90+ / 26.x with zero experiments: Soft/Default/Spicy + Challenge profiles, craftable Lactose-Free Milk & Cake with custom 16×16 icons, and /x1miya:lactose.\n\nOriginal author: Senior_Mixsily; Bedrock Edition port & maintenance by X1miyaStudio."
      },
      highlights: {
        ru: [
          "Индивидуальная толерантность (0–100%), события и 3 профиля сложности",
          "Крафтовые Безлактозное молоко и торт со своими 16×16 иконками",
          "Нативная команда /x1miya:lactose со статистикой и настройками (EN/RU)"
        ],
        en: [
          "Per-player tolerance (0–100%), random events & 3 difficulty profiles",
          "Craftable Lactose-Free Milk & Cake with handcrafted 16×16 icons",
          "Native /x1miya:lactose stats & settings UI (EN/RU), zero experiments"
        ]
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft-bedrock/addons/lactose-intolerance-bedrock" },
        { platform: "github", label: "GitHub Releases", url: "https://github.com/X1miyaStudio/Lactose-Bedrock/releases/latest" }
      ]
    },

    // ---------- MINECRAFT DUNGEONS II ----------
    {
      id: "md2-realtime-clock",
      category: "md2",
      featured: true,
      version: "v1.0.2",
      gameVersion: "Dungeons II · UE 5.6",
      languages: ["EN"],
      players: { ru: "Клиентский HUD-мод", en: "Client HUD Mod" },
      requirements: { ru: "Unreal Engine 5.6 · Blueprint Loader 2.8+", en: "UE 5.6 · Blueprint Loader 2.8+" },
      githubRepo: "X1miyaStudio/Realtime-Clock-MD2",
      cover: {
        ru: "assets/covers/md2-clock.jpg",
        en: "assets/covers/md2-clock.jpg"
      },
      icon: "assets/icons/md2-clock.png",
      title: {
        ru: "Realtime Clock Overlay (MD2)",
        en: "Realtime Clock Overlay (MD2)"
      },
      desc: {
        ru: "Настраиваемый HUD-оверлей реального времени в стиле Minecraft Dungeons II (12ч/24ч, секунды, 5 позиций, F9).",
        en: "Customizable real-time clock HUD styled natively for Minecraft Dungeons II (12h/24h, seconds, 5 positions, F9 menu)."
      },
      longDesc: {
        ru: "Аккуратный HUD-оверлей реального времени, разработанный на C# → NeoRune специально под визуальный стиль Minecraft Dungeons II (Unreal Engine 5.6).\n\nПоддерживает 12- и 24-часовой формат, отображение секунд, выбор из 5 позиций на экране, настройку цвета и прозрачности прямо во время игры через меню на клавишу F9.",
        en: "A sleek real-time clock overlay compiled via C# → NeoRune to match the native UI aesthetic of Minecraft Dungeons II (Unreal Engine 5.6).\n\nSupports 12h/24h formats, optional seconds, 5 screen anchors, and live color/opacity customization in-game via the F9 menu."
      },
      highlights: {
        ru: [
          "Нативный стиль интерфейса Minecraft Dungeons II (Unreal Engine 5.6 / NeoRune)",
          "5 позиций на экране, формат 12ч/24ч, секунды, цвет и прозрачность",
          "Быстрое меню настроек прямо в игре по клавише F9"
        ],
        en: [
          "Styled natively for Minecraft Dungeons II (UE 5.6 / NeoRune)",
          "5 screen anchor positions, 12h/24h format, seconds, color & opacity",
          "Instant in-game configuration menu bound to F9"
        ]
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft-dungeons-II/mods/realtime-clock-overlay" },
        { platform: "github", label: "GitHub Releases", url: "https://github.com/X1miyaStudio/Realtime-Clock-MD2/releases/latest" }
      ]
    },
    {
      id: "md2-sprint-momentum",
      category: "md2",
      featured: true,
      version: "v1.0.2",
      gameVersion: "Dungeons II · UE 5.6",
      languages: ["EN"],
      players: { ru: "Геймплейный мод", en: "Gameplay Mod" },
      requirements: { ru: "Unreal Engine 5.6 · Blueprint Loader 2.8+", en: "UE 5.6 · Blueprint Loader 2.8+" },
      githubRepo: "X1miyaStudio/Sprint-Momentum-MD2",
      cover: {
        ru: "assets/covers/md2-sprint.jpg",
        en: "assets/covers/md2-sprint.jpg"
      },
      icon: "assets/icons/md2-sprint.png",
      title: {
        ru: "Sprint Momentum (MD2)",
        en: "Sprint Momentum (MD2)"
      },
      desc: {
        ru: "Мгновенный спринт (3 режима, 3 стиля), умная стамина без расхода у стен, таран врагов через GAS и сегментный HUD.",
        en: "Instant sprint (3 activation modes & styles), smart wall-aware stamina, GAS enemy ramming, and segmented HUD."
      },
      longDesc: {
        ru: "Sprint Momentum добавляет в Minecraft Dungeons II отзывчивую систему спринта с инерцией и боевым тараном. Доступны 3 режима активации и 3 стиля ускорения, умная стамина (не тратится впустую при упоре в стену), нанесение урона и отбрасывания врагов через Unreal GAS, а также собственный сегментный HUD-индикатор.",
        en: "Sprint Momentum brings responsive momentum-based sprinting and combat ramming to Minecraft Dungeons II. Features 3 activation modes, 3 sprint styles, wall-aware smart stamina that stops draining when blocked, enemy ramming damage & knockback powered by Unreal GAS, and a crisp segmented HUD."
      },
      highlights: {
        ru: [
          "3 режима активации и 3 стиля спринта с плавным ускорением",
          "Умная стамина — не расходуется при упоре в стены",
          "Таран врагов с уроном и отбрасыванием через GAS + сегментный HUD"
        ],
        en: [
          "3 activation modes & 3 sprint styles with responsive momentum",
          "Smart wall-aware stamina that pauses drain when blocked",
          "Enemy ramming damage & knockback via GAS + segmented stamina HUD"
        ]
      },
      links: [
        { platform: "curseforge", label: "CurseForge", url: "https://www.curseforge.com/minecraft-dungeons-II/mods/sprint-momentum" },
        { platform: "github", label: "GitHub Releases", url: "https://github.com/X1miyaStudio/Sprint-Momentum-MD2/releases/latest" }
      ]
    }
  ]
};
