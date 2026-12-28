(() => {
  const catalog = window.X1MIYA_CATALOG;
  if (!catalog) return;
  const liveRoot = window.X1MIYA_LIVE || { syncedAt: "", totals: {}, youtube: { studio: [], main: [] }, projects: {} };

  const I18N = {
    ru: {
      "nav.projects": "Проекты",
      "nav.videos": "Трейлеры",
      "nav.roadmap": "В разработке",
      "nav.community": "Сообщество",
      "nav.divisions": "Студия",
      "nav.platforms": "Площадки",
      "nav.socials": "Соцсети",
      "announceWinter.badge": "НОВЫЙ РЕЛИЗ",
      "announceWinter.title": "WinterEvent v1.0.0",
      "announceWinter.desc": "обратимый ванильный снегопад, метели, снежки и 3D-сани Санты на сервер без модов (Java & Bedrock).",
      "announceWinter.cta": "Открыть плагин →",
      "announceWinter.dl": "Скачать .jar ↓",
      "announce.badge": "НОВЫЙ РЕЛИЗ",
      "announce.title": "Эффект Манделы V2.0",
      "announce.desc": "12 комнат аномалий, 3D Хроно-Сканер, режим Reveal и встроенный ресурспак (без OptiFine).",
      "announce.cta": "Открыть карту →",
      "announce.tg": "Скачать .zip ↓",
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
      "roadmap.tasks": "задач",
      "roadmap.details": "Подробнее →",
      "roadmap.inDevBadge": "В РАЗРАБОТКЕ",
      "roadmap.devlogBtn": "Дневники разработки в Telegram ↗",
      "roadmap.discordBtn": "Обсудить в Discord ↗",
      "roadmap.notReleasedNote": "Проект находится в разработке и ещё не опубликован. Следи за обновлениями и тестами в нашем Telegram!",
      "roadmap.specStatus": "Статус",
      "community.kicker": "СООБЩЕСТВО · ПРОХОЖДЕНИЯ И ОТЗЫВЫ",
      "community.title": "Прохождения и отзывы",
      "community.btnPlaythrough": "Добавить прохождение",
      "community.btnReview": "Написать отзыв",
      "community.tabPlaythroughs": "🎬 Прохождения ютуберов",
      "community.tabReviews": "★ Отзывы игроков",
      "community.allProjects": "Все проекты",
      "community.emptyPtTitle": "Снял прохождение нашей карты на YouTube?",
      "community.emptyPtDesc": "Пришли ссылку на видео — после быстрой модерации оно появится здесь и прямо в карточке карты с указанием твоего канала!",
      "community.emptyRevTitle": "Играл на наших картах или с датапаками?",
      "community.emptyRevDesc": "Оставь первый честный отзыв и оценку — после модерации он появится в каталоге и поможет другим игрокам.",
      "community.pdPlaythroughsKicker": "ПРОХОЖДЕНИЯ ЮТУБЕРОВ",
      "community.pdPlaythroughsTitle": "Прохождения",
      "community.pdAddVideo": "+ Добавить видео",
      "community.pdNoVideos": "Пока нет добавленных прохождений. Снял видео по этому проекту? Пришли ссылку — добавим после модерации!",
      "community.pdReviewsKicker": "ОТЗЫВЫ ИГРОКОВ",
      "community.pdReviewsTitle": "Отзывы",
      "community.pdAddReview": "+ Оставить отзыв",
      "community.pdNoReviews": "Пока нет отзывов. Поделись впечатлениями и поставь оценку первым!",
      "community.showMore": "Показать ещё",
      "community.remaining": "осталось",
      "community.sortFeatured": "✦ Подборка (разные карты)",
      "community.sortNewest": "↓ Сначала новые",
      "community.sortOldest": "↑ Сначала старые",
      "community.sortOfficial": "★ Видео автора (Хімія)",
      "community.sortChannel": "А–Я По каналу",
      "community.sortRating": "★ Высокая оценка",
      "community.authorBadge": "АВТОР",
      "community.rulesBadge": "ПРАВИЛА",
      "community.rulesShort": "Прохождения принимаются только со ссылкой на проект и упоминанием X1miyaStudio в описании видео. В отзывах и обращениях — уважительное общение без оскорблений, токсичности и спама.",
      "modal.rulesReviewTitle": "Правила публикации отзывов",
      "modal.rulesReview1": "Пишите честно и по делу — конструктивная критика помогает делать карты и датапаки лучше.",
      "modal.rulesReview2": "Запрещены оскорбления, неуважение к авторам или игрокам, токсичность, спам и реклама.",
      "modal.rulesReview3": "Все отзывы проходят модерацию перед публикацией на сайте.",
      "modal.rulesPtTitle": "Правила добавления прохождений",
      "modal.rulesPt1": "В описании видео на YouTube обязательны ссылка на карту/проект (или наш сайт) и упоминание X1miyaStudio / @X1miyaStudio — без этого заявки не принимаются.",
      "modal.rulesPt2": "Видео должно быть в открытом доступе и действительно относиться к выбранному проекту.",
      "modal.rulesPt3": "Запрещены оскорбления, спам и неуважительный контент — заявки проверяются модератором.",
      "modal.rulesContactTitle": "Правила обращения в студию",
      "modal.rulesContact1": "Опишите вопрос, баг или предложение чётко и укажите рабочий контакт для ответа.",
      "modal.rulesContact2": "Уважительное общение обязательно: сообщения с оскорблениями, неуважением, флудом или спамом игнорируются.",
      "contact.writeBtn": "Написать нам",
      "modal.titleReview": "Оставить отзыв о проекте",
      "modal.titlePlaythrough": "Добавить прохождение (YouTube)",
      "modal.titleContact": "Написать в X1miyaStudio",
      "modal.tabReview": "★ Отзыв",
      "modal.tabPlaythrough": "🎬 Прохождение",
      "modal.tabContact": "✉ Написать нам",
      "modal.projectLabel": "Проект",
      "modal.ratingLabel": "Оценка",
      "modal.topicLabel": "Тема обращения",
      "modal.topicBug": "🐛 Баг-репорт / Проблема",
      "modal.topicCollab": "🤝 Сотрудничество / YouTube",
      "modal.topicJoin": "⚡ Вступить в студию",
      "modal.topicOther": "💬 Предложение / Вопрос",
      "modal.ytLabel": "Ссылка на YouTube-видео",
      "modal.authorLabel": "Ваш ник",
      "modal.channelLabel": "Название канала (необязательно — подтянется само)",
      "modal.contactLabel": "Контакт для ответа (Telegram / Discord / Email)",
      "modal.reviewLabel": "Ваш отзыв",
      "modal.ptNoteLabel": "Короткий комментарий (необязательно)",
      "modal.messageLabel": "Сообщение",
      "modal.modNote": "Публикуется после быстрой проверки модератором.",
      "modal.contactNote": "Сообщение придёт напрямую команде студии в Telegram.",
      "modal.cancel": "Отмена",
      "modal.submit": "Отправить",
      "modal.sending": "Отправляем...",
      "modal.errAuthor": "Укажите ваш ник (минимум 2 символа).",
      "modal.errReview": "Напишите отзыв (минимум 10 символов).",
      "modal.errYt": "Вставьте корректную ссылку на YouTube-видео (youtube.com или youtu.be).",
      "modal.errContact": "Укажите контакт для ответа и текст сообщения (от 10 символов).",
      "modal.errNoApi": "Сервер приёма заявок (Cloudflare Worker) ещё не подключён в catalog.js → apiBaseUrl. Пока можно написать напрямую в Telegram (@X1miyaStudio) или на x1miyastudio@gmail.com.",
      "modal.okModeration": "Заявка отправлена на модерацию! После одобрения она автоматически появится на сайте.",
      "modal.okContact": "Сообщение отправлено команде X1miyaStudio! Мы ответим по указанному контакту.",
      "modal.errNetwork": "Не удалось отправить заявку. Проверь соединение и попробуй ещё раз.",
      "divisions.kicker": "ПРОИЗВОДСТВЕННАЯ СИСТЕМА",
      "divisions.title": "Как устроена X1miyaStudio",
      "divisions.more": "Подробнее →",
      "divisions.modalTasks": "ЧЕМ ЗАНИМАЕТСЯ ОТДЕЛ",
      "divisions.modalStandards": "СТАНДАРТЫ КАЧЕСТВА",
      "divisions.modalStack": "ИНСТРУМЕНТЫ И СТЕК",
      "divisions.modalShowcase": "ПРИМЕРЫ ПРОЕКТОВ ОТДЕЛА",
      "divisions.modalJoin": "Подать заявку в отдел",
      "divisions.modalDiscord": "Discord студии ↗",
      "divisions.joinPrefix": "Заявка в отдел",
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
      "detail.newRelease": "Свежий релиз",
      "detail.cfNote": "Статистика обновляется автоматически (GitHub, Modrinth, CurseForge, MC Inside). Монетизация засчитывается при переходе по главной кнопке.",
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
      "nav.community": "Community",
      "nav.divisions": "Studio",
      "nav.platforms": "Platforms",
      "nav.socials": "Socials",
      "announceWinter.badge": "NEW RELEASE",
      "announceWinter.title": "WinterEvent v1.0.0",
      "announceWinter.desc": "reversible vanilla snowfall, blizzards, snowball fights & 3D Santa sleigh for Paper/Spigot 1.21+ — zero mods.",
      "announceWinter.cta": "Open plugin →",
      "announceWinter.dl": "Download .jar ↓",
      "announce.badge": "NEW RELEASE",
      "announce.title": "Mandela Effect V2.0",
      "announce.desc": "12 anomaly rooms, 3D Chrono-Scanner, live Reveal mode & built-in resource pack (no OptiFine).",
      "announce.cta": "Open map →",
      "announce.tg": "Download .zip ↓",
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
      "roadmap.tasks": "tasks",
      "roadmap.details": "Details →",
      "roadmap.inDevBadge": "IN DEVELOPMENT",
      "roadmap.devlogBtn": "Follow Devlogs on Telegram ↗",
      "roadmap.discordBtn": "Join Discord ↗",
      "roadmap.notReleasedNote": "This project is currently in development and not yet released. Follow progress and playtests on Telegram!",
      "roadmap.specStatus": "Status",
      "community.kicker": "COMMUNITY · PLAYTHROUGHS & REVIEWS",
      "community.title": "Playthroughs & Reviews",
      "community.btnPlaythrough": "Submit Playthrough",
      "community.btnReview": "Write a Review",
      "community.tabPlaythroughs": "🎬 YouTuber Playthroughs",
      "community.tabReviews": "★ Player Reviews",
      "community.allProjects": "All projects",
      "community.emptyPtTitle": "Recorded a playthrough of our map on YouTube?",
      "community.emptyPtDesc": "Submit your video link — after quick moderation it will appear right here and on the project's page with full channel credit!",
      "community.emptyRevTitle": "Played our maps or data packs?",
      "community.emptyRevDesc": "Be the first to leave a rating and review — once approved by a moderator it goes live in the catalog.",
      "community.pdPlaythroughsKicker": "YOUTUBER PLAYTHROUGHS",
      "community.pdPlaythroughsTitle": "Playthroughs",
      "community.pdAddVideo": "+ Submit Video",
      "community.pdNoVideos": "No playthroughs listed yet. Recorded a video on this project? Submit your link for moderation!",
      "community.pdReviewsKicker": "PLAYER REVIEWS",
      "community.pdReviewsTitle": "Reviews",
      "community.pdAddReview": "+ Write Review",
      "community.pdNoReviews": "No reviews yet. Be the first to rate and review this project!",
      "community.showMore": "Show more",
      "community.remaining": "more",
      "community.sortFeatured": "✦ Featured (diverse)",
      "community.sortNewest": "↓ Newest first",
      "community.sortOldest": "↑ Oldest first",
      "community.sortOfficial": "★ Author videos (Хімія)",
      "community.sortChannel": "A–Z By channel",
      "community.sortRating": "★ Highest rated",
      "community.authorBadge": "AUTHOR",
      "community.rulesBadge": "RULES",
      "community.rulesShort": "Playthroughs are only accepted with a link to the project and X1miyaStudio credit in the YouTube description. Reviews & messages must stay respectful — no insults, toxicity, or spam.",
      "modal.rulesReviewTitle": "Review Guidelines",
      "modal.rulesReview1": "Keep reviews honest and constructive — helpful feedback improves future updates.",
      "modal.rulesReview2": "No insults, disrespect toward creators or players, toxicity, spam, or self-promotion.",
      "modal.rulesReview3": "All reviews are moderated before appearing on the site.",
      "modal.rulesPtTitle": "Playthrough Submission Rules",
      "modal.rulesPt1": "Your YouTube description must include a link to the map/project (or our website) and credit X1miyaStudio / @X1miyaStudio — videos without this will be declined.",
      "modal.rulesPt2": "The video must be public and actually feature the selected project.",
      "modal.rulesPt3": "Respectful content only — no spam or harassment. All submissions are reviewed by a moderator.",
      "modal.rulesContactTitle": "Contact Guidelines",
      "modal.rulesContact1": "Describe your bug report, question, or collab idea clearly and include a working contact handle.",
      "modal.rulesContact2": "Stay respectful: messages containing insults, disrespect, flood, or spam will be ignored.",
      "contact.writeBtn": "Message Us",
      "modal.titleReview": "Write a Project Review",
      "modal.titlePlaythrough": "Submit YouTube Playthrough",
      "modal.titleContact": "Contact X1miyaStudio",
      "modal.tabReview": "★ Review",
      "modal.tabPlaythrough": "🎬 Playthrough",
      "modal.tabContact": "✉ Contact Us",
      "modal.projectLabel": "Project",
      "modal.ratingLabel": "Rating",
      "modal.topicLabel": "Topic",
      "modal.topicBug": "🐛 Bug Report / Issue",
      "modal.topicCollab": "🤝 Collaboration / YouTube",
      "modal.topicJoin": "⚡ Join the Studio",
      "modal.topicOther": "💬 Suggestion / Question",
      "modal.ytLabel": "YouTube Video URL",
      "modal.authorLabel": "Your Nickname",
      "modal.channelLabel": "Channel Name (optional — auto-detected)",
      "modal.contactLabel": "Your Contact (Telegram / Discord / Email)",
      "modal.reviewLabel": "Your Review",
      "modal.ptNoteLabel": "Short Note (optional)",
      "modal.messageLabel": "Message",
      "modal.modNote": "Published automatically once approved by a moderator.",
      "modal.contactNote": "Delivered directly to the studio team via Telegram.",
      "modal.cancel": "Cancel",
      "modal.submit": "Submit",
      "modal.sending": "Sending...",
      "modal.errAuthor": "Please enter your nickname (at least 2 characters).",
      "modal.errReview": "Please write a review (at least 10 characters).",
      "modal.errYt": "Please paste a valid YouTube video URL (youtube.com or youtu.be).",
      "modal.errContact": "Please enter your contact handle and message (at least 10 characters).",
      "modal.errNoApi": "The submission endpoint (Cloudflare Worker) is not yet configured in catalog.js → apiBaseUrl. You can reach us via Telegram (@X1miyaStudio) or x1miyastudio@gmail.com.",
      "modal.okModeration": "Submitted for moderation! It will appear on the site right after approval.",
      "modal.okContact": "Message sent to X1miyaStudio! We will reply via your provided contact.",
      "modal.errNetwork": "Failed to send request. Please check your connection and try again.",
      "divisions.kicker": "PRODUCTION SYSTEM",
      "divisions.title": "Inside X1miyaStudio",
      "divisions.more": "Details →",
      "divisions.modalTasks": "WHAT THIS DIVISION DOES",
      "divisions.modalStandards": "QUALITY STANDARDS",
      "divisions.modalStack": "TOOLS & TECH STACK",
      "divisions.modalShowcase": "FEATURED WORK",
      "divisions.modalJoin": "Apply to this Division",
      "divisions.modalDiscord": "Studio Discord ↗",
      "divisions.joinPrefix": "Division application",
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
      "detail.newRelease": "Fresh Release",
      "detail.cfNote": "Live stats sync automatically (GitHub, Modrinth, CurseForge, MC Inside). Creator revenue applies via the primary platform button.",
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
    plugins: {
      ru: [
        "Скачай файл плагина (.jar) для Paper / Spigot / Purpur 1.21+.",
        "Помести .jar в папку plugins/ твоего сервера и перезапусти сервер.",
        "Введи /winter on в игре или консоли (язык ru/en настраивается в plugins/WinterEvent/config.yml)."
      ],
      en: [
        "Download the plugin (.jar) for Paper / Spigot / Purpur 1.21+.",
        "Drop the .jar file into your server's plugins/ folder and restart.",
        "Run /winter on in-game or console (configure language en/ru in plugins/WinterEvent/config.yml)."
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
    { id: "plugins", label: { ru: "Плагины", en: "Plugins" } },
    { id: "datapacks", label: { ru: "Датапаки", en: "Data Packs" } },
    { id: "resourcepacks", label: { ru: "Ресурспаки", en: "Resource Packs" } },
    { id: "bedrock", label: { ru: "Bedrock", en: "Bedrock" } },
    { id: "md2", label: { ru: "Dungeons II", en: "Dungeons II" } }
  ];

  const CAT_SHORT = {
    maps: { ru: "КАРТА", en: "MAP" },
    plugins: { ru: "ПЛАГИН", en: "PLUGIN" },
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

  function detectInitialDivision() {
    const params = new URLSearchParams(window.location.search);
    const did = params.get("division");
    if (did && (catalog.divisions || []).some((d) => d.id === did)) return did;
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
    activeRoadmapId: null,
    activeDivisionId: detectInitialDivision(),
    liveCache: buildInitialLiveCache(),
    roadmapLive: null,
    community: { reviews: [], playthroughs: [] },
    commTab: "playthroughs",
    commProjectFilter: "all",
    commSort: "featured",
    commVisibleCount: 9,
    pdPtVisibleCount: 6,
    modalMode: "review",
    modalRating: 5,
    modalOpenedAt: 0,
    modalSubmitting: false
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
    lightboxClose: document.getElementById("lightbox-close"),
    commContent: document.getElementById("community-content"),
    commFilter: document.getElementById("comm-project-filter"),
    commSort: document.getElementById("comm-sort"),
    commCountPt: document.getElementById("comm-count-playthroughs"),
    commCountRev: document.getElementById("comm-count-reviews"),
    commTabs: document.querySelectorAll("[data-comm-tab]"),
    pdCommGrid: document.getElementById("pd-community-grid"),
    pdMirrors: document.querySelector(".pd-mirrors"),
    pdPtTitle: document.getElementById("pd-playthroughs-title"),
    pdPtList: document.getElementById("pd-playthroughs-list"),
    pdAddPt: document.getElementById("pd-add-playthrough"),
    pdRevTitle: document.getElementById("pd-reviews-title"),
    pdRevList: document.getElementById("pd-reviews-list"),
    pdAddRev: document.getElementById("pd-add-review"),
    commModal: document.getElementById("community-modal"),
    cmTitle: document.getElementById("cm-title"),
    cmRulesTitle: document.getElementById("cm-rules-title"),
    cmRulesList: document.getElementById("cm-rules-list"),
    cmClose: document.getElementById("cm-close"),
    cmCancel: document.getElementById("cm-cancel"),
    cmForm: document.getElementById("community-form"),
    cmModeBtns: document.querySelectorAll("[data-cm-mode]"),
    cmFieldProject: document.getElementById("cm-field-project"),
    cmProject: document.getElementById("cm-project"),
    cmFieldRating: document.getElementById("cm-field-rating"),
    cmStarBtns: document.querySelectorAll("#cm-star-picker .star-btn"),
    cmStarLabel: document.getElementById("cm-star-label"),
    cmFieldTopic: document.getElementById("cm-field-topic"),
    cmTopic: document.getElementById("cm-topic"),
    cmFieldYt: document.getElementById("cm-field-youtube"),
    cmYoutube: document.getElementById("cm-youtube"),
    cmYtPreview: document.getElementById("cm-yt-preview"),
    cmYtThumb: document.getElementById("cm-yt-thumb"),
    cmYtId: document.getElementById("cm-yt-id"),
    cmAuthorLabel: document.getElementById("cm-author-label"),
    cmAuthor: document.getElementById("cm-author"),
    cmFieldContact: document.getElementById("cm-field-contact"),
    cmContact: document.getElementById("cm-contact"),
    cmMessageLabel: document.getElementById("cm-message-label"),
    cmMessage: document.getElementById("cm-message"),
    cmModNote: document.getElementById("cm-mod-note"),
    cmCharCount: document.getElementById("cm-char-count"),
    cmAlert: document.getElementById("cm-alert"),
    divModal: document.getElementById("division-modal"),
    divModalCard: document.getElementById("division-modal-card"),
    dmTabs: document.getElementById("dm-tabs"),
    dmClose: document.getElementById("dm-close"),
    dmCode: document.getElementById("dm-code"),
    dmLeadRole: document.getElementById("dm-leadrole"),
    dmTitle: document.getElementById("dm-title"),
    dmSummary: document.getElementById("dm-summary"),
    dmTasks: document.getElementById("dm-tasks"),
    dmStandards: document.getElementById("dm-standards"),
    dmStack: document.getElementById("dm-stack"),
    dmShowcaseWrap: document.getElementById("dm-showcase-wrap"),
    dmShowcase: document.getElementById("dm-showcase"),
    dmJoin: document.getElementById("dm-join"),
    cmSubmit: document.getElementById("cm-submit"),
    cmHp: document.getElementById("cm-hp")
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
    return (
      (live.mci?.downloads || 0) +
      (live.modrinth?.downloads || 0) +
      (live.curseforge?.downloads || 0) +
      (live.github?.downloads || 0)
    );
  }

  function getProjectReviews(pid) {
    return (state.community?.reviews || []).filter((r) => r.projectId === pid);
  }

  function getProjectPlaythroughs(pid) {
    return (state.community?.playthroughs || []).filter((v) => v.projectId === pid);
  }

  function getProjectRatingSummary(pid) {
    const list = getProjectReviews(pid);
    if (!list.length) return null;
    const sum = list.reduce((acc, r) => acc + Math.min(5, Math.max(1, Number(r.rating) || 5)), 0);
    return { avg: (sum / list.length).toFixed(1), count: list.length };
  }

  function renderStars(n) {
    const k = Math.min(5, Math.max(1, Math.round(Number(n) || 5)));
    return "★".repeat(k) + "☆".repeat(5 - k);
  }

  function extractYouTubeId(input) {
    if (!input) return null;
    const raw = String(input).trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw;
    try {
      const u = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
      const host = u.hostname.replace(/^www\./, "").toLowerCase();
      if (host === "youtu.be") {
        const id = u.pathname.split("/").filter(Boolean)[0];
        return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
      }
      if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com") {
        const v = u.searchParams.get("v");
        if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
        const parts = u.pathname.split("/").filter(Boolean);
        if ((parts[0] === "shorts" || parts[0] === "embed" || parts[0] === "live") && parts[1] && /^[A-Za-z0-9_-]{11}$/.test(parts[1])) {
          return parts[1];
        }
      }
    } catch {}
    return null;
  }

  function getProjectTitle(pid) {
    const p = catalog.projects.find((x) => x.id === pid);
    return p ? p.title[state.lang] : pid;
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

  function getProjectLinks(p) {
    const out = Array.isArray(p.links) ? p.links.slice() : [];
    const seen = new Set(out.map((l) => l.platform));
    const live = state.live?.[p.id] || liveRoot.projects?.[p.id];
    if (live?.curseforge?.url && !seen.has("curseforge")) {
      out.unshift({ platform: "curseforge", label: "CurseForge", url: live.curseforge.url });
      seen.add("curseforge");
    }
    if (live?.modrinth?.url && !seen.has("modrinth")) {
      out.unshift({ platform: "modrinth", label: "Modrinth", url: live.modrinth.url });
      seen.add("modrinth");
    }
    return out;
  }

  function pickPrimaryMonetizedLink(p) {
    const links = getProjectLinks(p);
    const priority = ["curseforge", "modrinth", "mcinside", "pmc", "github"];
    for (const plat of priority) {
      const found = links.find((l) => l.platform === plat);
      if (found) return found;
    }
    return links[0] || null;
  }

  function trimChangelogSafely(text, maxLen = 16000) {
    const body = String(text || "").trim();
    if (body.length <= maxLen) return body;
    let cut = body.lastIndexOf("\n", maxLen);
    if (cut < Math.floor(maxLen / 2)) cut = body.lastIndexOf(" ", maxLen);
    if (cut <= 0) cut = maxLen;
    return `${body.slice(0, cut).trimEnd()}\n...`;
  }

  function renderInlineMarkdown(text) {
    const links = [];
    const withPlaceholders = text.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => {
      const idx = links.length;
      links.push({ label, url });
      return `@@MDLINK${idx}@@`;
    });
    let html = esc(withPlaceholders)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
    html = html.replace(/@@MDLINK(\d+)@@/g, (_, idxStr) => {
      const link = links[Number(idxStr)];
      if (!link) return "";
      const labelHtml = esc(link.label).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      return `<a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer" style="color:var(--emerald)">${labelHtml}</a>`;
    });
    return html;
  }

  function renderSimpleMarkdown(md) {
    if (!md) return "";
    const cleaned = md
      .replace(/\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)/g, "")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, "");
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
        html += `<h4>${renderInlineMarkdown(line.replace(/^#{1,4}\s+/, ""))}</h4>`;
      } else if (/^[-*•]\s+/.test(line)) {
        if (!inList) { html += "<ul>"; inList = true; }
        html += `<li>${renderInlineMarkdown(line.replace(/^[-*•]\s+/, ""))}</li>`;
      } else {
        if (inList) { html += "</ul>"; inList = false; }
        html += `<p style="margin:4px 0">${renderInlineMarkdown(line)}</p>`;
      }
    }
    if (inList) html += "</ul>";
    return html;
  }

  async function lazyRefreshProject(p, force = false) {
    if (!p.githubRepo && !p.modrinthSlug) return;
    const cacheKey = `x1miya_live_v2_${p.id}`;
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
              changelog: trimChangelogSafely(rel.body || "", 16000),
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
    state.activeRoadmapId = null;
    state.pdPtVisibleCount = 6;
    if (pushUrl) syncUrlProject(pid);
    els.pdMirrors?.classList.remove("hidden");
    els.pdInstallBox?.classList.remove("hidden");
    els.pdCommGrid?.classList.remove("hidden");
    els.pdShare?.classList.remove("hidden");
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

  function openRoadmapItem(rid) {
    const r = (catalog.roadmap || []).find((item) => item.id === rid);
    if (!r) return;
    state.activeProjectId = null;
    state.activeRoadmapId = rid;
    renderRoadmapOverlay(r);
    els.overlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function renderRoadmapOverlay(r) {
    const dict = I18N[state.lang];
    const liveItem = state.roadmapLive?.items?.[r.id] || null;
    const progress = liveItem && typeof liveItem.progress === "number" ? liveItem.progress : r.progress;
    const statusText = (liveItem?.status && liveItem.status[state.lang]) || r.status[state.lang];

    if (r.cover) {
      els.pdStage.innerHTML = `<img src="${esc(r.cover)}" alt="${esc(r.title[state.lang])}" class="pd-stage-cover" />`;
      els.pdStage.onclick = () => openLightbox(r.cover, r.title[state.lang]);
    } else if (r.icon) {
      els.pdStage.innerHTML = `
        <div class="pd-stage-emblem" style="--rm-color:${esc(r.color)}">
          <img src="${esc(r.icon)}" alt="${esc(r.title[state.lang])}" />
          <span>${esc(r.title[state.lang])}</span>
        </div>
      `;
      els.pdStage.onclick = null;
    } else {
      els.pdStage.innerHTML = `
        <div class="pd-stage-emblem" style="--rm-color:${esc(r.color)}">
          <div class="pd-stage-glyph">⚡</div>
          <span>${esc(r.title[state.lang])}</span>
        </div>
      `;
      els.pdStage.onclick = null;
    }
    els.pdThumbs.innerHTML = "";

    els.pdBadges.innerHTML = `
      <span class="vbadge vbadge--wip">⚡ ${esc(dict["roadmap.inDevBadge"])}</span>
      <span class="pill pill--game">${esc(r.target)}</span>
      <span class="pill">${esc(progress)}%</span>
    `;
    els.pdTitle.textContent = r.title[state.lang];
    els.pdDesc.textContent = r.desc[state.lang];

    const msHtml =
      liveItem && liveItem.tasksTotal > 0
        ? `<a class="roadmap-ms-chip" href="${esc(liveItem.milestoneUrl || "#roadmap")}" target="_blank" rel="noopener noreferrer">⚡ GitHub: ${liveItem.tasksDone}/${liveItem.tasksTotal} ${esc(dict["roadmap.tasks"])} ↗</a>`
        : "";

    els.pdDownloadDeck.innerHTML = `
      <div class="pd-roadmap-deck" style="--rm-color:${esc(r.color)}">
        <div class="roadmap-progress-top">
          <span>${esc(dict["roadmap.progress"])} · ${esc(statusText)}</span>
          <strong>${esc(progress)}%</strong>
        </div>
        <div class="roadmap-bar">
          <div class="roadmap-bar-fill" style="width:${esc(Math.max(0, Math.min(100, progress)))}%"></div>
        </div>
        ${msHtml}
        <p class="pd-roadmap-note">${esc(dict["roadmap.notReleasedNote"])}</p>
        <div class="pd-dl-row">
          <a class="pd-dl-primary pd-dl-primary--mcinside" href="https://t.me/X1miyaStudio" target="_blank" rel="noopener noreferrer">
            <span class="pd-dl-primary__main">${esc(dict["roadmap.devlogBtn"])}</span>
            <span class="pd-dl-primary__sub">@X1miyaStudio · Telegram</span>
          </a>
          <a class="pd-dl-direct" href="https://discord.gg/pwk6X8ecNJ" target="_blank" rel="noopener noreferrer">
            <span class="pd-dl-direct__main">${esc(dict["roadmap.discordBtn"])}</span>
            <span class="pd-dl-direct__sub">X1miyaStudio Server</span>
          </a>
        </div>
      </div>
    `;

    els.pdStatsStrip.classList.add("hidden");
    els.pdMirrors?.classList.add("hidden");
    els.pdShare?.classList.add("hidden");
    els.pdChangelogSection.classList.add("hidden");
    els.pdRefresh.classList.add("hidden");
    els.pdCommGrid?.classList.add("hidden");

    const longText = r.longDesc?.[state.lang] || r.desc[state.lang];
    els.pdLongDesc.innerHTML = longText
      .split(/\n\n+/)
      .map((para) => `<p>${esc(para)}</p>`)
      .join("");

    const hl = r.highlights?.[state.lang] || [];
    els.pdHighlights.innerHTML = hl.map((item) => `<li>${esc(item)}</li>`).join("");
    els.pdHighlights.classList.toggle("hidden", hl.length === 0);

    if (r.trailer) {
      els.pdTrailerPanel.classList.remove("hidden");
      const thumbUrl = `https://i.ytimg.com/vi/${esc(r.trailer)}/maxresdefault.jpg`;
      els.pdTrailerBox.innerHTML = `
        <button type="button" class="pd-trailer-poster" id="pd-play-trailer" aria-label="Play trailer">
          <img src="${esc(thumbUrl)}" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${esc(r.trailer)}/hqdefault.jpg'" alt="${esc(r.title[state.lang])} Trailer" loading="lazy" />
          <span class="video-play-btn">▶</span>
        </button>
      `;
      document.getElementById("pd-play-trailer")?.addEventListener("click", () => {
        if (IS_FILE_PROTOCOL) {
          window.open(`https://www.youtube.com/watch?v=${encodeURIComponent(r.trailer)}`, "_blank", "noopener,noreferrer");
        } else {
          els.pdTrailerBox.innerHTML = makeYtIframe(r.trailer);
        }
      });
    } else {
      els.pdTrailerPanel.classList.add("hidden");
      els.pdTrailerBox.innerHTML = "";
    }

    els.pdSpecsList.innerHTML = `
      <div class="pd-spec-item"><span class="pd-spec-k">${esc(dict["detail.specVersion"])}</span><span class="pd-spec-v">${esc(r.target)}</span></div>
      <div class="pd-spec-item"><span class="pd-spec-k">${esc(dict["roadmap.specStatus"])}</span><span class="pd-spec-v">${esc(statusText)} (${esc(progress)}%)</span></div>
      <div class="pd-spec-item"><span class="pd-spec-k">${esc(dict["detail.specPlayers"])}</span><span class="pd-spec-v">${esc(r.players?.[state.lang] || "1+ Player")}</span></div>
      <div class="pd-spec-item"><span class="pd-spec-k">${esc(dict["detail.specReq"])}</span><span class="pd-spec-v">${esc(r.requirements?.[state.lang] || "Vanilla")}</span></div>
    `;
    els.pdInstallBox?.classList.add("hidden");
  }

  function closeProject() {
    state.activeProjectId = null;
    state.activeRoadmapId = null;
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
    const ratingSum = getProjectRatingSummary(p.id);
    const pubDate = live?.github?.publishedAt || live?.modrinth?.latest?.publishedAt || "";
    els.pdBadges.innerHTML = `
      <span class="vbadge vbadge--cat">${esc(catLabel)}</span>
      <span class="pill pill--game">${esc(p.gameVersion)}</span>
      <span class="pill">${live?.github ? '<span class="live-dot"></span>' : ""}${esc(ver)}</span>
      ${pubDate ? `<span class="pill">${esc(pubDate)}</span>` : ""}
      ${totalDl > 0 ? `<span class="card-dl-pill">↓ ${esc(totalDl.toLocaleString())} ${esc(dict["detail.liveDownloads"])}</span>` : ""}
      ${ratingSum ? `<span class="card-rating-pill">★ ${esc(ratingSum.avg)} (${ratingSum.count})</span>` : ""}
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
    if (live?.curseforge?.downloads > 0) {
      chips.push(`<span class="pd-stat-chip">CurseForge: <strong>${live.curseforge.downloads.toLocaleString()}</strong></span>`);
    }
    if (live?.github?.downloads > 0) {
      chips.push(`<span class="pd-stat-chip">GitHub Releases: <strong>${live.github.downloads.toLocaleString()}</strong></span>`);
    }
    if (live?.mci?.views > 0) {
      chips.push(`<span class="pd-stat-chip">Views (MCI): <strong>${live.mci.views.toLocaleString()}</strong></span>`);
    }
    if (!chips.length && live?.github) {
      chips.push(`<span class="pd-stat-chip">${esc(dict["detail.newRelease"])}: <strong>${esc(ver)}</strong></span>`);
    }
    if (chips.length) {
      els.pdStatsStrip.classList.remove("hidden");
      els.pdStatsStrip.innerHTML = `${chips.join("")}<span class="pd-stat-note">${esc(dict["detail.cfNote"])}</span>`;
    } else {
      els.pdStatsStrip.classList.add("hidden");
    }

    // All Links
    els.pdLinksRow.innerHTML = getProjectLinks(p)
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

    // Per-project Community Playthroughs & Reviews
    renderProjectCommunity(p);
  }

  function renderProjectCommunity(p) {
    const dict = I18N[state.lang];
    const pts = getProjectPlaythroughs(p.id);
    const revs = getProjectReviews(p.id);
    const ratingSum = getProjectRatingSummary(p.id);

    if (els.pdPtTitle) {
      els.pdPtTitle.textContent = `${dict["community.pdPlaythroughsTitle"]} (${pts.length})`;
    }
    if (els.pdRevTitle) {
      els.pdRevTitle.textContent = ratingSum
        ? `${dict["community.pdReviewsTitle"]} · ★ ${ratingSum.avg} (${revs.length})`
        : `${dict["community.pdReviewsTitle"]} (0)`;
    }

    if (els.pdPtList) {
      if (!pts.length) {
        els.pdPtList.innerHTML = `<div class="pd-mini-empty">${esc(dict["community.pdNoVideos"])}</div>`;
      } else {
        const visiblePts = pts.slice(0, state.pdPtVisibleCount);
        const rem = pts.length - visiblePts.length;
        els.pdPtList.innerHTML =
          visiblePts
            .map(
              (v) => `
              <button type="button" class="pd-pt-item" data-vid="${esc(v.videoId)}" data-vtitle="${esc(v.title || v.channel || p.title[state.lang])}">
                <div class="pd-pt-thumb">
                  <img src="https://i.ytimg.com/vi/${esc(v.videoId)}/hqdefault.jpg" alt="${esc(v.title || "Playthrough")}" loading="lazy" />
                  <span class="pd-pt-play">▶</span>
                </div>
                <div class="pd-pt-meta">
                  <span class="pd-pt-title">${esc(v.title || p.title[state.lang])}</span>
                  <span class="pd-pt-chan">${esc(v.channel || "YouTube")}${v.createdAt ? ` · ${esc(String(v.createdAt).slice(0, 10))}` : ""}</span>
                </div>
              </button>
            `
            )
            .join("") +
          (rem > 0
            ? `<button type="button" class="pd-pt-more-btn" id="pd-pt-more">${esc(dict["community.showMore"])} (${rem} ${esc(dict["community.remaining"])})</button>`
            : "");
        els.pdPtList.querySelectorAll("[data-vid]").forEach((btn) => {
          btn.addEventListener("click", () => {
            openVideoModal(btn.getAttribute("data-vid"), btn.getAttribute("data-vtitle"));
          });
        });
        document.getElementById("pd-pt-more")?.addEventListener("click", () => {
          state.pdPtVisibleCount += 12;
          renderProjectCommunity(p);
        });
      }
    }

    if (els.pdRevList) {
      if (!revs.length) {
        els.pdRevList.innerHTML = `<div class="pd-mini-empty">${esc(dict["community.pdNoReviews"])}</div>`;
      } else {
        els.pdRevList.innerHTML = revs
          .map(
            (r) => `
              <div class="pd-rev-item">
                <div class="review-head">
                  <span class="review-author">${esc(r.author)}</span>
                  <span class="review-stars" aria-label="${esc(r.rating)}/5">${renderStars(r.rating)}</span>
                </div>
                <p class="review-text">${esc(r.text)}</p>
                ${r.createdAt ? `<span class="review-date">${esc(String(r.createdAt).slice(0, 10))}</span>` : ""}
              </div>
            `
          )
          .join("");
      }
    }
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
      const dn = (direct.name || "").toLowerCase();
      const spotExt = dn.endsWith(".jar") ? ".jar" : dn.endsWith(".mcaddon") ? ".mcaddon" : dn.endsWith(".mcpack") ? ".mcpack" : dn.endsWith(".pak") ? ".pak" : ".zip";
      linksHtml += `<a class="plink plink--direct" href="${esc(direct.url)}" download>↓ ${spotExt}</a>`;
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
        const dn = (direct?.name || "").toLowerCase();
        const extLabel = dn.endsWith(".jar") ? ".jar" : dn.endsWith(".mcaddon") ? ".mcaddon" : dn.endsWith(".mcpack") ? ".mcpack" : dn.endsWith(".pak") ? ".pak" : ".zip";
        const totalDl = getTotalDownloads(p.id);
        const ratingSum = getProjectRatingSummary(p.id);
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
                ${ratingSum ? `<span class="card-rating-pill">★ ${esc(ratingSum.avg)}</span>` : ""}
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
    const liveMap = state.roadmapLive?.items || {};
    const dict = I18N[state.lang];
    els.roadmapGrid.innerHTML = (catalog.roadmap || [])
      .map((r) => {
        const liveItem = liveMap[r.id] || null;
        const progress = liveItem && typeof liveItem.progress === "number" ? liveItem.progress : r.progress;
        const statusText = (liveItem?.status && liveItem.status[state.lang]) || r.status[state.lang];
        const iconHtml = r.icon
          ? `<img src="${esc(r.icon)}" alt="${esc(r.title[state.lang])}" class="roadmap-icon" loading="lazy" />`
          : `<div class="roadmap-icon roadmap-icon--glyph">⚡</div>`;
        const coverHtml = r.cover
          ? `<div class="roadmap-cover"><img src="${esc(r.cover)}" alt="${esc(r.title[state.lang])}" loading="lazy" /></div>`
          : "";
        const trailerBtn = r.trailer
          ? `<button type="button" class="roadmap-trailer-btn" data-vid="${esc(r.trailer)}" data-vtitle="${esc(r.title[state.lang])}">${esc(dict["roadmap.watchTrailer"])}</button>`
          : "";
        const msHtml =
          liveItem && liveItem.tasksTotal > 0
            ? `<a class="roadmap-ms-chip" href="${esc(liveItem.milestoneUrl || "#roadmap")}" target="_blank" rel="noopener noreferrer">⚡ GitHub: ${liveItem.tasksDone}/${liveItem.tasksTotal} ${esc(dict["roadmap.tasks"])} ↗</a>`
            : "";

        return `
          <article class="roadmap-card roadmap-card--clickable" style="--rm-color: ${esc(r.color)}" data-open-roadmap="${esc(r.id)}">
            ${coverHtml}
            <div class="roadmap-head">
              ${iconHtml}
              <div>
                <h3 class="roadmap-title">${esc(r.title[state.lang])}</h3>
                <div class="roadmap-meta">
                  <span>${esc(r.target)}</span>
                  <span>·</span>
                  <span>${esc(statusText)}</span>
                </div>
              </div>
            </div>
            <p class="roadmap-desc">${esc(r.desc[state.lang])}</p>
            <div class="roadmap-card-actions">
              ${trailerBtn}
              <button type="button" class="roadmap-details-btn" data-open-roadmap="${esc(r.id)}">${esc(dict["roadmap.details"])}</button>
            </div>
            ${msHtml}
            <div class="roadmap-progress-wrap">
              <div class="roadmap-progress-top">
                <span>${esc(dict["roadmap.progress"])}</span>
                <span>${esc(progress)}%</span>
              </div>
              <div class="roadmap-bar">
                <div class="roadmap-bar-fill" style="width:${esc(Math.max(0, Math.min(100, progress)))}%"></div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    els.roadmapGrid.querySelectorAll("[data-vid]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openVideoModal(btn.getAttribute("data-vid"), btn.getAttribute("data-vtitle"));
      });
    });

    els.roadmapGrid.querySelectorAll("[data-open-roadmap]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target.closest("a") || e.target.closest("[data-vid]")) return;
        e.stopPropagation();
        openRoadmapItem(el.getAttribute("data-open-roadmap"));
      });
    });
  }

  function populateProjectSelects() {
    const dict = I18N[state.lang];
    const sorted = [...catalog.projects].sort((a, b) => {
      if (a.category === "maps" && b.category !== "maps") return -1;
      if (a.category !== "maps" && b.category === "maps") return 1;
      return 0;
    });

    if (els.commFilter) {
      const prev = state.commProjectFilter;
      els.commFilter.innerHTML =
        `<option value="all">${esc(dict["community.allProjects"])}</option>` +
        sorted.map((p) => `<option value="${esc(p.id)}">${esc(p.title[state.lang])}</option>`).join("");
      els.commFilter.value = prev;
    }

    if (els.cmProject) {
      const prev = els.cmProject.value || sorted[0]?.id || "";
      els.cmProject.innerHTML = sorted
        .map((p) => `<option value="${esc(p.id)}">${esc(p.title[state.lang])} (${esc(CAT_SHORT[p.category]?.[state.lang] || p.category)})</option>`)
        .join("");
      if (prev && sorted.some((p) => p.id === prev)) els.cmProject.value = prev;
    }
  }

  function populateSortSelect() {
    if (!els.commSort) return;
    const dict = I18N[state.lang];
    const opts =
      state.commTab === "playthroughs"
        ? [
            { val: "featured", label: dict["community.sortFeatured"] },
            { val: "newest", label: dict["community.sortNewest"] },
            { val: "oldest", label: dict["community.sortOldest"] },
            { val: "official", label: dict["community.sortOfficial"] },
            { val: "channel", label: dict["community.sortChannel"] }
          ]
        : [
            { val: "newest", label: dict["community.sortNewest"] },
            { val: "oldest", label: dict["community.sortOldest"] },
            { val: "rating_desc", label: dict["community.sortRating"] }
          ];
    if (!opts.some((o) => o.val === state.commSort)) {
      state.commSort = opts[0].val;
    }
    els.commSort.innerHTML = opts.map((o) => `<option value="${esc(o.val)}">${esc(o.label)}</option>`).join("");
    els.commSort.value = state.commSort;
  }

  function sortPlaythroughItems(list) {
    const arr = [...list];
    const dateKey = (x) => (x.createdAt ? String(x.createdAt).slice(0, 10) : "");
    if (state.commSort === "newest") {
      arr.sort((a, b) => {
        const da = dateKey(a);
        const db = dateKey(b);
        if (da && !db) return -1;
        if (!da && db) return 1;
        if (da !== db) return db.localeCompare(da);
        return (a.channel || "").localeCompare(b.channel || "");
      });
    } else if (state.commSort === "oldest") {
      arr.sort((a, b) => {
        const da = dateKey(a);
        const db = dateKey(b);
        if (da && !db) return -1;
        if (!da && db) return 1;
        if (da !== db) return da.localeCompare(db);
        return (a.channel || "").localeCompare(b.channel || "");
      });
    } else if (state.commSort === "official") {
      return arr
        .filter((x) => x.official)
        .sort((a, b) => dateKey(b).localeCompare(dateKey(a)));
    } else if (state.commSort === "channel") {
      arr.sort((a, b) => (a.channel || "").localeCompare(b.channel || "", "ru"));
    }
    return arr;
  }

  function sortReviewItems(list) {
    const arr = [...list];
    const dateKey = (x) => (x.createdAt ? String(x.createdAt).slice(0, 10) : "");
    if (state.commSort === "oldest") {
      arr.sort((a, b) => dateKey(a).localeCompare(dateKey(b)));
    } else if (state.commSort === "rating_desc") {
      arr.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0) || dateKey(b).localeCompare(dateKey(a)));
    } else {
      arr.sort((a, b) => dateKey(b).localeCompare(dateKey(a)));
    }
    return arr;
  }

  function renderCommunity() {
    if (!els.commContent) return;
    const dict = I18N[state.lang];
    const allPt = state.community?.playthroughs || [];
    const allRev = state.community?.reviews || [];
    const pid = state.commProjectFilter;
    populateSortSelect();

    if (els.commCountPt) els.commCountPt.textContent = String(allPt.length);
    if (els.commCountRev) els.commCountRev.textContent = String(allRev.length);
    els.commTabs.forEach((btn) => {
      const isAct = btn.dataset.commTab === state.commTab;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });

    if (state.commTab === "playthroughs") {
      const filtered = pid === "all" ? allPt : allPt.filter((v) => v.projectId === pid);
      const items = sortPlaythroughItems(filtered);
      if (!items.length) {
        els.commContent.innerHTML = `
          <div class="comm-empty-card">
            <div class="comm-empty-left">
              <div class="comm-empty-ico">🎬</div>
              <div>
                <h3 class="comm-empty-title">${esc(dict["community.emptyPtTitle"])}</h3>
                <p class="comm-empty-desc">${esc(dict["community.emptyPtDesc"])}</p>
              </div>
            </div>
            <button type="button" class="mc-btn mc-btn--primary mc-btn--sm" data-open-modal="playthrough">
              <span>🎬</span> ${esc(dict["community.btnPlaythrough"])}
            </button>
          </div>
        `;
      } else {
        const visible = items.slice(0, state.commVisibleCount);
        const rem = items.length - visible.length;
        els.commContent.innerHTML =
          `<div class="community-grid">${visible
            .map(
              (v) => `
              <button type="button" class="video-card" data-vid="${esc(v.videoId)}" data-vtitle="${esc(v.title || getProjectTitle(v.projectId))}">
                <div class="video-thumb">
                  <img src="https://i.ytimg.com/vi/${esc(v.videoId)}/hqdefault.jpg" alt="${esc(v.title || "Playthrough")}" loading="lazy" />
                  <span class="video-play-btn">▶</span>
                  ${v.official ? `<span class="video-official-pill">★ ${esc(dict["community.authorBadge"])}</span>` : ""}
                  ${v.createdAt ? `<span class="video-date">${esc(String(v.createdAt).slice(0, 10))}</span>` : ""}
                </div>
                <div class="video-info">
                  <div class="playthrough-card-meta">
                    <span class="video-channel">${esc(v.channel || "YouTube")}</span>
                    <span class="playthrough-proj-pill">${esc(getProjectTitle(v.projectId))}</span>
                  </div>
                  <h3 class="video-title">${esc(v.title || getProjectTitle(v.projectId))}</h3>
                </div>
              </button>
            `
            )
            .join("")}</div>` +
          (rem > 0
            ? `<div class="comm-more-wrap"><button type="button" class="mc-btn mc-btn--ghost" id="comm-show-more">${esc(dict["community.showMore"])} (${rem} ${esc(dict["community.remaining"])}) ↓</button></div>`
            : "");

        els.commContent.querySelectorAll("[data-vid]").forEach((btn) => {
          btn.addEventListener("click", () => {
            openVideoModal(btn.getAttribute("data-vid"), btn.getAttribute("data-vtitle"));
          });
        });
        document.getElementById("comm-show-more")?.addEventListener("click", () => {
          state.commVisibleCount += 12;
          renderCommunity();
        });
      }
    } else {
      const filtered = pid === "all" ? allRev : allRev.filter((r) => r.projectId === pid);
      const items = sortReviewItems(filtered);
      if (!items.length) {
        els.commContent.innerHTML = `
          <div class="comm-empty-card">
            <div class="comm-empty-left">
              <div class="comm-empty-ico">★</div>
              <div>
                <h3 class="comm-empty-title">${esc(dict["community.emptyRevTitle"])}</h3>
                <p class="comm-empty-desc">${esc(dict["community.emptyRevDesc"])}</p>
              </div>
            </div>
            <button type="button" class="mc-btn mc-btn--primary mc-btn--sm" data-open-modal="review">
              <span>★</span> ${esc(dict["community.btnReview"])}
            </button>
          </div>
        `;
      } else {
        els.commContent.innerHTML = `<div class="community-grid">${items
          .map(
            (r) => `
              <article class="review-card">
                <div class="review-head">
                  <span class="review-author">${esc(r.author)}</span>
                  <span class="review-stars" aria-label="${esc(r.rating)}/5">${renderStars(r.rating)}</span>
                </div>
                <button type="button" class="review-proj-tag" data-open-proj="${esc(r.projectId)}">${esc(getProjectTitle(r.projectId))} →</button>
                <p class="review-text">${esc(r.text)}</p>
                ${r.createdAt ? `<span class="review-date">${esc(String(r.createdAt).slice(0, 10))}</span>` : ""}
              </article>
            `
          )
          .join("")}</div>`;

        els.commContent.querySelectorAll("[data-open-proj]").forEach((btn) => {
          btn.addEventListener("click", () => openProject(btn.getAttribute("data-open-proj")));
        });
      }
    }

    els.commContent.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preProj = state.commProjectFilter !== "all" ? state.commProjectFilter : null;
        openCommunityModal(btn.getAttribute("data-open-modal"), preProj);
      });
    });
  }

  function showModalAlert(type, msg) {
    if (!els.cmAlert) return;
    els.cmAlert.className = `cm-alert cm-alert--${type}`;
    els.cmAlert.textContent = msg;
    els.cmAlert.classList.remove("hidden");
  }

  function hideModalAlert() {
    if (!els.cmAlert) return;
    els.cmAlert.classList.add("hidden");
    els.cmAlert.textContent = "";
  }

  function updateModalModeUI() {
    const dict = I18N[state.lang];
    const mode = state.modalMode;
    hideModalAlert();

    els.cmModeBtns.forEach((b) => b.classList.toggle("active", b.dataset.cmMode === mode));
    els.cmFieldProject.classList.toggle("hidden", mode === "contact");
    els.cmFieldRating.classList.toggle("hidden", mode !== "review");
    els.cmFieldTopic.classList.toggle("hidden", mode !== "contact");
    els.cmFieldYt.classList.toggle("hidden", mode !== "playthrough");
    els.cmFieldContact.classList.toggle("hidden", mode !== "contact");

    if (mode === "review") {
      els.cmTitle.textContent = dict["modal.titleReview"];
      els.cmAuthorLabel.textContent = dict["modal.authorLabel"];
      els.cmMessageLabel.textContent = dict["modal.reviewLabel"];
      els.cmModNote.textContent = dict["modal.modNote"];
      els.cmMessage.maxLength = 600;
      els.cmMessage.rows = 4;
      if (els.cmRulesTitle) els.cmRulesTitle.textContent = dict["modal.rulesReviewTitle"];
      if (els.cmRulesList) {
        els.cmRulesList.innerHTML = [dict["modal.rulesReview1"], dict["modal.rulesReview2"], dict["modal.rulesReview3"]]
          .map((t) => `<li>${esc(t)}</li>`)
          .join("");
      }
    } else if (mode === "playthrough") {
      els.cmTitle.textContent = dict["modal.titlePlaythrough"];
      els.cmAuthorLabel.textContent = dict["modal.channelLabel"];
      els.cmMessageLabel.textContent = dict["modal.ptNoteLabel"];
      els.cmModNote.textContent = dict["modal.modNote"];
      els.cmMessage.maxLength = 250;
      els.cmMessage.rows = 2;
      if (els.cmRulesTitle) els.cmRulesTitle.textContent = dict["modal.rulesPtTitle"];
      if (els.cmRulesList) {
        els.cmRulesList.innerHTML = [dict["modal.rulesPt1"], dict["modal.rulesPt2"], dict["modal.rulesPt3"]]
          .map((t) => `<li>${esc(t)}</li>`)
          .join("");
      }
    } else {
      els.cmTitle.textContent = dict["modal.titleContact"];
      els.cmAuthorLabel.textContent = dict["modal.authorLabel"];
      els.cmMessageLabel.textContent = dict["modal.messageLabel"];
      els.cmModNote.textContent = dict["modal.contactNote"];
      els.cmMessage.maxLength = 1500;
      els.cmMessage.rows = 4;
      if (els.cmRulesTitle) els.cmRulesTitle.textContent = dict["modal.rulesContactTitle"];
      if (els.cmRulesList) {
        els.cmRulesList.innerHTML = [dict["modal.rulesContact1"], dict["modal.rulesContact2"]]
          .map((t) => `<li>${esc(t)}</li>`)
          .join("");
      }
    }
    updateCharCounter();
  }

  function updateStarPicker(val) {
    state.modalRating = Math.min(5, Math.max(1, Number(val) || 5));
    els.cmStarBtns.forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.star) <= state.modalRating);
    });
    if (els.cmStarLabel) els.cmStarLabel.textContent = `${state.modalRating} / 5`;
  }

  function updateCharCounter() {
    if (!els.cmCharCount || !els.cmMessage) return;
    els.cmCharCount.textContent = `${els.cmMessage.value.length} / ${els.cmMessage.maxLength}`;
  }

  function openCommunityModal(mode = "review", preselectProjectId = null) {
    state.modalMode = mode;
    state.modalOpenedAt = Date.now();
    populateProjectSelects();
    if (preselectProjectId && els.cmProject && catalog.projects.some((p) => p.id === preselectProjectId)) {
      els.cmProject.value = preselectProjectId;
    }
    updateStarPicker(5);
    updateModalModeUI();
    els.commModal.classList.remove("hidden");
  }

  function closeCommunityModal() {
    els.commModal.classList.add("hidden");
    hideModalAlert();
  }

  async function handleCommunitySubmit(e) {
    e.preventDefault();
    if (state.modalSubmitting) return;
    const dict = I18N[state.lang];
    hideModalAlert();

    const mode = state.modalMode;
    const author = (els.cmAuthor.value || "").trim();
    const message = (els.cmMessage.value || "").trim();
    const hp = (els.cmHp.value || "").trim();
    const projectId = els.cmProject.value;

    let endpoint = "";
    let payload = { hp, openedAt: state.modalOpenedAt, lang: state.lang };

    if (mode === "review") {
      if (author.length < 2) return showModalAlert("err", dict["modal.errAuthor"]);
      if (message.length < 10) return showModalAlert("err", dict["modal.errReview"]);
      endpoint = "/api/review";
      payload = { ...payload, projectId, projectTitle: getProjectTitle(projectId), rating: state.modalRating, author, text: message };
    } else if (mode === "playthrough") {
      const ytUrl = (els.cmYoutube.value || "").trim();
      const videoId = extractYouTubeId(ytUrl);
      if (!videoId) return showModalAlert("err", dict["modal.errYt"]);
      endpoint = "/api/playthrough";
      payload = { ...payload, projectId, projectTitle: getProjectTitle(projectId), youtubeUrl: ytUrl, videoId, channel: author, note: message };
    } else {
      const contact = (els.cmContact.value || "").trim();
      if (author.length < 2) return showModalAlert("err", dict["modal.errAuthor"]);
      if (contact.length < 3 || message.length < 10) return showModalAlert("err", dict["modal.errContact"]);
      endpoint = "/api/contact";
      payload = { ...payload, topic: els.cmTopic.value, author, contact, message };
    }

    const apiBase = (catalog.meta.apiBaseUrl || "").trim().replace(/\/+$/, "");
    if (!apiBase) {
      return showModalAlert("info", dict["modal.errNoApi"]);
    }

    state.modalSubmitting = true;
    els.cmSubmit.disabled = true;
    els.cmSubmit.textContent = dict["modal.sending"];

    try {
      const resp = await fetch(`${apiBase}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || data.ok === false) {
        showModalAlert("err", data.error || dict["modal.errNetwork"]);
      } else {
        showModalAlert("ok", mode === "contact" ? dict["modal.okContact"] : dict["modal.okModeration"]);
        els.cmMessage.value = "";
        els.cmYoutube.value = "";
        els.cmYtPreview.classList.add("hidden");
        updateCharCounter();
      }
    } catch {
      showModalAlert("err", dict["modal.errNetwork"]);
    } finally {
      state.modalSubmitting = false;
      els.cmSubmit.disabled = false;
      els.cmSubmit.textContent = dict["modal.submit"];
    }
  }

  async function loadDynamicJsonData() {
    if (IS_FILE_PROTOCOL) return;
    const bust = Date.now();
    const [rmRes, commRes] = await Promise.all([
      fetch(`data/roadmap-live.json?v=${bust}`, { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch(`data/community.json?v=${bust}`, { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
    ]);

    let changed = false;
    if (rmRes && rmRes.items) {
      state.roadmapLive = rmRes;
      changed = true;
    }
    if (commRes && (Array.isArray(commRes.reviews) || Array.isArray(commRes.playthroughs))) {
      state.community = {
        reviews: Array.isArray(commRes.reviews) ? commRes.reviews : [],
        playthroughs: Array.isArray(commRes.playthroughs) ? commRes.playthroughs : []
      };
      changed = true;
    }
    if (changed) {
      renderProjects();
      renderRoadmap();
      renderCommunity();
      if (state.activeProjectId) {
        const p = catalog.projects.find((item) => item.id === state.activeProjectId);
        if (p) renderProjectOverlay(p);
      }
    }
  }

  function renderDivisions() {
    const moreLabel = I18N[state.lang]["divisions.more"] || "Подробнее →";
    els.divisionsGrid.innerHTML = (catalog.divisions || [])
      .map(
        (d) => `
          <button type="button" class="division-card" data-open-division="${esc(d.id)}" style="--div-color: ${esc(d.color)}">
            <div class="division-head">
              <span class="division-code">UNIT // ${esc(d.code)}</span>
              <span style="color:${esc(d.color)}">✦</span>
            </div>
            <h3 class="division-name">${esc(d.name)}</h3>
            <p class="division-role">${esc(d.role[state.lang])}</p>
            <span class="division-more">${esc(moreLabel)}</span>
          </button>
        `
      )
      .join("");

    els.divisionsGrid.querySelectorAll(".division-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
      card.addEventListener("click", () => {
        openDivisionModal(card.getAttribute("data-open-division"));
      });
    });
  }

  function renderDivisionModal(div) {
    if (!div || !els.divModalCard) return;
    const lang = state.lang;
    els.divModalCard.style.setProperty("--div-color", div.color || "#00FF88");

    if (els.dmTabs) {
      els.dmTabs.innerHTML = (catalog.divisions || [])
        .map(
          (item) => `
            <button type="button" class="div-tab-btn${item.id === div.id ? " active" : ""}" data-switch-division="${esc(item.id)}" style="--tab-color:${esc(item.color)}" role="tab" aria-selected="${item.id === div.id ? "true" : "false"}">
              <span class="div-tab-dot"></span>
              <span>${esc(item.code)} ${esc(item.name)}</span>
            </button>
          `
        )
        .join("");

      els.dmTabs.querySelectorAll("[data-switch-division]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openDivisionModal(btn.getAttribute("data-switch-division"));
        });
      });
    }

    if (els.dmCode) els.dmCode.textContent = `UNIT // ${div.code} · X1MIYASTUDIO`;
    if (els.dmLeadRole) els.dmLeadRole.textContent = div.leadRole?.[lang] || "";
    if (els.dmTitle) els.dmTitle.textContent = div.name;
    if (els.dmSummary) els.dmSummary.textContent = div.summary?.[lang] || div.role?.[lang] || "";

    if (els.dmTasks) {
      const items = div.responsibilities?.[lang] || [];
      els.dmTasks.innerHTML = items.map((t) => `<li>${esc(t)}</li>`).join("");
    }

    if (els.dmStandards) {
      const items = div.standards?.[lang] || [];
      els.dmStandards.innerHTML = items.map((s) => `<li>${esc(s)}</li>`).join("");
    }

    if (els.dmStack) {
      els.dmStack.innerHTML = (div.stack || [])
        .map((tech) => `<span class="div-stack-pill">${esc(tech)}</span>`)
        .join("");
    }

    if (els.dmShowcase && els.dmShowcaseWrap) {
      const projects = (div.showcaseIds || [])
        .map((pid) => (catalog.projects || []).find((p) => p.id === pid))
        .filter(Boolean);
      if (projects.length) {
        els.dmShowcaseWrap.classList.remove("hidden");
        els.dmShowcase.innerHTML = projects
          .map((p) => {
            const cov = getCover(p);
            const catLabel = CAT_SHORT[p.category]?.[lang] || p.category;
            return `
              <button type="button" class="div-showcase-item" data-dm-project="${esc(p.id)}">
                <img class="div-showcase-thumb" src="${esc(cov)}" alt="${esc(p.title[lang])}" loading="lazy" />
                <div class="div-showcase-info">
                  <div class="div-showcase-title">${esc(p.title[lang])}</div>
                  <div class="div-showcase-meta">${esc(catLabel)} · ${esc(getEffectiveVersion(p))}</div>
                </div>
                <span class="div-showcase-arrow">→</span>
              </button>
            `;
          })
          .join("");

        els.dmShowcase.querySelectorAll("[data-dm-project]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const pid = btn.getAttribute("data-dm-project");
            closeDivisionModal();
            openProject(pid);
          });
        });
      } else {
        els.dmShowcaseWrap.classList.add("hidden");
      }
    }
  }

  function openDivisionModal(divId) {
    const div = (catalog.divisions || []).find((item) => item.id === divId);
    if (!div || !els.divModal) return;
    state.activeDivisionId = div.id;
    renderDivisionModal(div);
    els.divModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeDivisionModal() {
    if (!els.divModal) return;
    state.activeDivisionId = null;
    els.divModal.classList.add("hidden");
    if (!state.activeProjectId && !state.activeRoadmapId) {
      document.body.style.overflow = "";
    }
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
    populateProjectSelects();
    renderCommunity();
    renderDivisions();
    renderPlatforms();
    renderSocials();
    if (state.activeProjectId) {
      const p = catalog.projects.find((item) => item.id === state.activeProjectId);
      if (p) renderProjectOverlay(p);
    } else if (state.activeRoadmapId) {
      const r = (catalog.roadmap || []).find((item) => item.id === state.activeRoadmapId);
      if (r) renderRoadmapOverlay(r);
    }
    if (els.commModal && !els.commModal.classList.contains("hidden")) {
      updateModalModeUI();
    }
    if (state.activeDivisionId && els.divModal && !els.divModal.classList.contains("hidden")) {
      const div = (catalog.divisions || []).find((item) => item.id === state.activeDivisionId);
      if (div) renderDivisionModal(div);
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

  // Community Hub & Submission Modal Events
  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preProj = state.commProjectFilter !== "all" ? state.commProjectFilter : null;
      openCommunityModal(btn.getAttribute("data-open-modal"), preProj);
    });
  });

  els.commTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.commTab = btn.dataset.commTab;
      state.commVisibleCount = 9;
      renderCommunity();
    });
  });

  els.commFilter?.addEventListener("change", (e) => {
    state.commProjectFilter = e.target.value;
    state.commVisibleCount = 9;
    renderCommunity();
  });

  els.commSort?.addEventListener("change", (e) => {
    state.commSort = e.target.value;
    state.commVisibleCount = 9;
    renderCommunity();
  });

  els.pdAddPt?.addEventListener("click", () => openCommunityModal("playthrough", state.activeProjectId));
  els.pdAddRev?.addEventListener("click", () => openCommunityModal("review", state.activeProjectId));

  els.cmModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.modalMode = btn.dataset.cmMode;
      updateModalModeUI();
    });
  });

  els.cmStarBtns.forEach((btn) => {
    btn.addEventListener("click", () => updateStarPicker(btn.dataset.star));
  });

  els.cmYoutube?.addEventListener("input", (e) => {
    const vid = extractYouTubeId(e.target.value);
    if (vid) {
      els.cmYtThumb.src = `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`;
      els.cmYtId.textContent = `ID: ${vid}`;
      els.cmYtPreview.classList.remove("hidden");
    } else {
      els.cmYtPreview.classList.add("hidden");
    }
  });

  els.cmMessage?.addEventListener("input", updateCharCounter);
  els.cmForm?.addEventListener("submit", handleCommunitySubmit);
  els.cmClose?.addEventListener("click", closeCommunityModal);
  els.cmCancel?.addEventListener("click", closeCommunityModal);
  els.commModal?.addEventListener("click", (e) => {
    if (e.target === els.commModal) closeCommunityModal();
  });

  els.dmClose?.addEventListener("click", closeDivisionModal);
  els.divModal?.addEventListener("click", (e) => {
    if (e.target === els.divModal) closeDivisionModal();
  });
  els.dmJoin?.addEventListener("click", () => {
    const div = (catalog.divisions || []).find((item) => item.id === state.activeDivisionId);
    closeDivisionModal();
    openCommunityModal("contact");
    if (els.cmTopic) els.cmTopic.value = "join";
    if (div && els.cmMessage) {
      const prefix = `${I18N[state.lang]["divisions.joinPrefix"] || "Заявка в отдел"} ${div.name} (UNIT // ${div.code}):\n`;
      if (!els.cmMessage.value.trim()) {
        els.cmMessage.value = prefix;
        updateCharCounter();
      }
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!els.lightbox.classList.contains("hidden")) closeLightbox();
      else if (!els.videoModal.classList.contains("hidden")) closeVideoModal();
      else if (els.commModal && !els.commModal.classList.contains("hidden")) closeCommunityModal();
      else if (els.divModal && !els.divModal.classList.contains("hidden")) closeDivisionModal();
      else if (state.activeProjectId || state.activeRoadmapId) closeProject();
    } else if (
      (e.key === "ArrowLeft" || e.key === "ArrowRight") &&
      state.activeDivisionId &&
      els.divModal &&
      !els.divModal.classList.contains("hidden")
    ) {
      const divs = catalog.divisions || [];
      const idx = divs.findIndex((item) => item.id === state.activeDivisionId);
      if (idx >= 0 && divs.length > 1) {
        const nextIdx = (idx + (e.key === "ArrowRight" ? 1 : -1) + divs.length) % divs.length;
        openDivisionModal(divs[nextIdx].id);
      }
    }
  });

  renderAll();
  loadDynamicJsonData();
  document.querySelectorAll("[data-open-project-banner]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openProject(el.getAttribute("data-open-project-banner"));
    });
  });

  if (state.activeProjectId) {
    openProject(state.activeProjectId, false);
  } else if (state.activeDivisionId) {
    openDivisionModal(state.activeDivisionId);
  }
  initPixelSparks();
})();
