// Конфиг сайта. Меняешь данные тут — на странице всё обновится само.
window.SITE_CONFIG = {
  profile: {
    nickname: "xKeylo",
    handle: "@Fil112",
    studio: "MT Studio",
    domain: "xkeylomt.space",
    role: "Разработчик → Сайты, боты, плагины, игры",
    about: "Пишу код под Android, веб и игровые серверы. Здесь собраны мои основные площадки, инструменты и проекты экосистемы MT Studio.",
    socials: [
      { title: "GitHub", url: "https://github.com/Fil112/" },
      { title: "Modrinth", url: "https://modrinth.com/user/Keylo/" },
      { title: "RuStore", url: "https://www.rustore.ru/catalog/app/mt.keylo.clickmt" }
    ]
  },

  // Раздел "Мои сайты"
  sites: [
    {
      name: "Основной портал",
      url: "https://xkeylomt.space",
      repo: "https://github.com/Fil112/own-site",
      description: "Главная страница и единый хаб со всеми проектами, ссылками и контактами.",
      status: "online" // online | dev | archived
    },
    {
      name: "Проект по литературе",
      url: "https://vk.xkeylomt.space",
      repo: "https://github.com/Fil112/vkgore",
      description: "ВК-страница Скалозуба из произведения Грибоедова «Горе от ума».",
      status: "dev"
    }
  ],

  // Раздел "Проекты"
  projects: [
    {
      name: "ClickMT",
      stack: ["Kotlin", "Android", "Game"],
      description: "Мобильная игра-кликер для Android.",
      links: [
        { label: "RuStore", url: "https://www.rustore.ru/catalog/app/mt.keylo.clickmt" }
      ]
    },
    {
      name: "ChatMT",
      stack: ["Java", "Minecraft", "Plugin"],
      description: "Мощное ядро для чата, объединяющее поддержку HEX-градиентов, умного ИИ-бота (Gemini), продвинутую модерацию и встроенную систему наказаний.",
      links: [
        { label: "Modrinth", url: "https://modrinth.com/project/ChatMT" },
        { label: "GitHub", url: "https://github.com/Fil112/ChatMT" }
      ]
    },
    {
      name: "AuthMT",
      stack: ["Java", "Minecraft", "Plugin"],
      description: "Оптимизированный плагин авторизации для Minecraft с поддержкой SQLite/MySQL и асинхронной защитой аккаунтов для максимальной производительности на слабом железе.",
      links: [
        { label: "Modrinth", url: "https://modrinth.com/project/AuthMT" },
        { label: "GitHub", url: "https://github.com/Fil112/AuthMT" }
      ]
    },
    {
      name: "CommandMT",
      stack: ["Java", "Minecraft", "Plugin"],
      description: "Мощная замена устаревшим менеджерам команд. Динамически создавайте собственные команды, цепочки действий и сокращения без перезагрузки сервера.",
      links: [
        { label: "Modrinth", url: "https://modrinth.com/project/CommandMT" },
        { label: "GitHub", url: "https://github.com/Fil112/CommandMT" }
      ]
    },
    {
      name: "VaultMT",
      stack: ["Java", "Minecraft", "Plugin"],
      description: "Лёгкое, современное API для управления экономикой на серверах Minecraft (Paper/Folia), построенное на гибкой архитектуре провайдеров.",
      links: [
        { label: "Modrinth", url: "https://modrinth.com/project/VaultMT" },
        { label: "GitHub", url: "https://github.com/Fil112/VaultMT" }
      ]
    },
    {
      name: "PackMT",
      stack: ["Java", "Minecraft", "Plugin"],
      description: "Умный менеджер ресурс-паков для серверов Minecraft (1.16.5–1.20+) со встроенным HTTP-сервером и автоматическим слиянием JSON-файлов и текстур.",
      links: [
        { label: "Modrinth", url: "https://modrinth.com/project/PackMT" },
        { label: "GitHub", url: "https://github.com/Fil112/PackMT" }
      ]
    },
    {
      name: "SunShulkers",
      stack: ["Java", "Minecraft", "Plugin"],
      description: "Плагин для Minecraft серверов Paper (1.16.5–26.2), позволяющий открывать шалкеры прямо из инвентаря с множеством дополнительных функций.",
      links: [
        { label: "Modrinth", url: "https://modrinth.com/project/SunShulkerss" },
        { label: "GitHub", url: "https://github.com/Fil112/SunShulkers" }
      ]
    },
    {
      name: "Metel",
      stack: ["Java", "Minecraft", "Plugin"],
      description: "Хардкорный атмосферный плагин вечной зимы: изменяет генерацию биомов, ограничивает видимость плотным туманом, вводит обморожение и локальный чат.",
      links: [
        { label: "Modrinth", url: "https://modrinth.com/plugin/Metel" },
        { label: "GitHub", url: "https://github.com/Fil112/Metel" }
      ]
    }
  ],

  // Раздел "Стек и инструменты"
  stack: [
    {
      title: "Языки",
      items: ["Java", "Kotlin", "C#", "Python", "JavaScript", "HTML", "CSS"]
    },
    {
      title: "Платформы и БД",
      items: ["Paper / Folia", "Android", "Unity", "FastAPI", "Discord Bots", "SQLite", "MySQL"]
    },
    {
      title: "Инструменты",
      items: ["IntelliJ IDEA", "Android Studio", "VS Code", "Git", "Maven", "Linux", "Termux"]
    }
  ]
};
