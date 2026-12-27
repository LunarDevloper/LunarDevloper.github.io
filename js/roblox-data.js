window.LUNAR.studio = {
  showEmpty: false,

  people: {
    alonezinho: {
      name: "Alonezinho",
      user: "@Alone_XSG",
      avatar: "static/img/people/alonezinho-youtube.jpg",
      roblox: "https://www.roblox.com/users/2431738777/profile",
      youtube: "https://www.youtube.com/@alonezinho",
      stats: [
        { value: "61.9K", label: "subscribers" },
        { value: "8.2M+", label: "views" },
        { value: "480", label: "videos" },
      ],
      statsDate: "YouTube, December 2026",
      notes: [
        { text: "A legend of", link: "Anime Fighters", url: "https://www.roblox.com/games/6299805723/Anime-Fighters" },
        { text: "One of the owners of", link: "Anime Lost Simulator", url: "https://www.roblox.com/games/12413786484/Anime-Lost-Simulator" },
      ],
    },
    voidsky: {
      name: "voidSky",
      user: "@zVoidSky",
      avatar: "static/img/people/voidsky.png",
      roblox: "https://www.roblox.com/users/96177860/profile",
      notes: [
        { text: "One of the owners of", link: "Anime Lost Simulator", url: "https://www.roblox.com/games/12413786484/Anime-Lost-Simulator" },
      ],
    },
  },

  unreleased: [
    {
      title: "Sweep up all the leaves!",
      featured: true,
      cover: "static/img/sweep-up/yard.webp",
      logo: "static/img/sweep-up/logo.webp",
      scene: { leaves: 12, pets: [4, 0, 1, 2, 5] },
      years: "2026",
      facts: ["solo project", "2D pixel art", "4 maps, one per season"],
      role: "I made this one on my own.",
      desc: "A cozy game about cleaning yards covered in leaves. Sweep, empty the bag in the bin, earn coins and buy better tools. It is fully 2D inside Roblox, built only with GUI. Leaves are numbers in a grid instead of separate objects, so a yard can hold thousands of them.",
      team: [],
      systems: [
        "Leaf Simulation", "Tools", "Shop", "Inventory", "Skill Tree", "Rebirth", "Pets & Eggs", "Helper Robots",
        "Offline Earnings", "Maps & Seasons", "Weather", "Yard Goals", "Potions", "Data", "Settings", "Loading Screen",
      ],
      shots: [
        { src: "static/video/sweep-up.mp4", poster: "static/img/sweep-up/video-poster.webp", alt: "The loading screen and the main menu, on video" },
        { src: "static/img/sweep-up/yard.webp", alt: "Grandma's backyard, covered in leaves" },
        { src: "static/img/sweep-up/skill-tree.webp", alt: "The skill tree" },
        { src: "static/img/sweep-up/shop.webp", alt: "The tool shop" },
        { src: "static/img/sweep-up/inventory.webp", alt: "The inventory" },
        { src: "static/img/sweep-up/menu.webp", alt: "The main menu" },
        { src: "static/img/sweep-up/settings.webp", alt: "The settings window" },
      ],
    },
    {
      title: "Anime Boss Fighters",
      featured: true,
      systems: [
        "Inventory", "Combat", "Data", "Shop", "Monetization", "Dash", "Run", "Skills", "Ultimates",
        "Quests", "Index", "Daily Rewards", "Group Rewards", "Time Rewards",
      ],
      years: "2023/2024",
      role: "I did the UI and the scripting.",
      desc: "A different kind of anime game: one central boss in an arena. You attack it with abilities and buy pets, skills and new attacks along the way.",
      team: ["alonezinho", "voidsky"],
      shots: [
        { src: "static/img/anime-boss-fighters/lobby.webp", alt: "The lobby, with the boss upgrader" },
        { src: "static/img/anime-boss-fighters/skills-shop.webp", alt: "The skills shop" },
        { src: "static/img/anime-boss-fighters/abilities.webp", alt: "The abilities inventory" },
      ],
    },
    {
      title: "Project Valkyrie",
      years: "2021/2022",
      facts: ["battlegrounds"],
      role: "I made this game with a team.",
      style: { text: "A Battlegrounds game, in the style of", link: "The Strongest Battlegrounds", url: "https://www.roblox.com/games/10449761463/The-Strongest-Battlegrounds" },
      desc: "It was a long time ago. I don't remember everyone who helped, and all I still have are the files and the videos.",
      team: ["Liori", "Almeida", "and others"],
      systems: ["Combat", "Moveset", "Data", "Top Bar"],
      allSystems: true,
      shots: [
        { src: "static/video/valkyrie-combat.mp4", poster: "static/img/project-valkyrie/combat-poster.webp", alt: "A combat test, on video" },
        { src: "static/img/project-valkyrie/arena.webp", alt: "The arena" },
        { src: "static/img/project-valkyrie/arena-stands.webp", alt: "The arena, seen from the stands" },
        { src: "static/video/valkyrie-arena.mp4", poster: "static/img/project-valkyrie/arena-poster.webp", alt: "A character in the arena, on video" },
      ],
    },
    {
      title: "Anime Ascension",
      years: "2020/2021",
      facts: ["anime simulator"],
      role: "I made this game with Mariano. I also did the UI.",
      style: { text: "An anime simulator, in the style of", link: "Anime Soulborn Simulator", url: "#anime-soulborn-simulator" },
      team: ["Mariano"],
      systems: [
        "Inventory", "Combat", "Data", "Shop", "Monetization", "Dash", "Run", "Skills",
        "Quests", "Index", "Daily Rewards", "Group Rewards",
        "Enemies System", "Powers Gacha", "Pets Gacha", "Interacts",
      ],
      shots: [
        { src: "static/img/anime-ascension/gameplay.webp", alt: "The map, with enemies and the HUD" },
        { src: "static/img/anime-ascension/star.webp", alt: "The star that opens to reveal a unit" },
        { src: "static/img/anime-ascension/unit.webp", alt: "A rare unit revealed" },
        { src: "static/img/anime-ascension/loading.webp", alt: "The loading screen" },
      ],
    },
  ],

  games: [
    {
      title: "Anime Soulborn Simulator",
      featured: true,
      systems: [
        "Inventory", "Combat", "Data", "Shop", "Monetization", "Dash", "Run", "Skills",
        "Quests", "Index", "Daily Rewards", "Group Rewards", "Time Rewards",
        "Enemies System", "Craft System", "Upgrade System", "Powers Gacha", "Pets Gacha", "Interacts",
      ],
      years: "2025/2026",
      team: ["alonezinho", "voidsky"],
      role: "I did the scripting, part of the UI and some of the VFX.",
      desc: "Harvest souls from enemies, evolve your hero and unlock new abilities. Collect mounts, equip items and explore the world.",
      facts: ["134K+ visits", "incremental simulator", "PC, mobile, tablet and console", "by X Studio G2"],
      url: "https://www.roblox.com/games/132005092093329/Anime-Soulborn-Simulator",
      src: "https://youtu.be/YUDJU0fIWUk",
      poster: "https://i.ytimg.com/vi/YUDJU0fIWUk/maxresdefault.jpg",
    },
  ],

  reel: { title: "showreel", src: "", poster: "" },

  clips: [
    { title: "combat", cat: "scripting", desc: "Hits, combos and server-side validation.", src: "", wide: true },
    { title: "inventory", cat: "scripting", desc: "Stacking, equipping and locking items.", src: "" },
    { title: "interface", cat: "ui", desc: "Menus and HUD in motion.", src: "" },
    { title: "skill effect", cat: "vfx", desc: "Particles, beams and trails.", src: "" },
    { title: "animation", cat: "animation", desc: "A rig animated inside Studio.", src: "" },
  ],

  skills: [
    {
      name: "scripting",
      level: "main craft, 5+ years",
      desc: "Combat, inventories, player data and the frameworks that hold a game together.",
      tags: ["Luau", "client & server", "remotes", "DataStore", "frameworks"],
    },
    {
      name: "UI",
      level: "design to script",
      desc: "Menus, HUDs and shops, built and scripted in Studio.",
      tags: ["ScreenGui", "layouts", "TweenService", "mobile"],
    },
    {
      name: "VFX",
      level: "made in the engine",
      desc: "Hits, skills and ultimates, fired by code at the right frame.",
      tags: ["ParticleEmitter", "Beam", "Trail", "lights"],
    },
    {
      name: "animation",
      level: "the basics",
      desc: "Enough to animate a rig and wire it to the gameplay.",
      tags: ["Animation Editor", "keyframes", "animation events"],
    },
  ],
};
