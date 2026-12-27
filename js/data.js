window.LUNAR = {
  rotator: {
    roblox: ["combat", "hitboxes", "inventories", "player data", "UI", "frameworks"],
    backend: ["APIs", "services", "databases", "routes", "integrations"],
  },

  marquee: [
    ["Roblox Studio", "Luau", "Combat", "Hitboxes", "Inventories", "Player Data", "UI", "Frameworks"],
    ["Node.js", "Express", "SQL", ".NET", "TypeScript", "JavaScript", "HTML", "CSS"],
    ["C", "C++", "C#", "Assembly", "Python", "Java", "Kotlin", "Dart"],
  ],

  chapters: [
    {
      id: "modular",
      title: "modular",
      tagline: "one engine, many rules",
      lead: "A generic engine reads declarative rules and works out the rest. The core never names a specific case.",
      tags: ["combat", "inventory", "framework"],
      snippet: "rules",
      items: [
        { t: "generic engine", s: "the core doesn't know the case", b: "No if-per-type inside the system. The engine reads the rule — stack, equip, lock — and does it." },
        { t: "declarative rules", s: "describe, don't code", b: "Each system has a rules table. Changing behavior means changing a value, not rewriting a function." },
        { t: "outside hooks", s: "special cases plug in", b: "Specific behavior is a registered callback. The core only fires it." },
      ],
    },
    {
      id: "data-driven",
      title: "data-driven",
      tagline: "a new case is data",
      lead: "A new case is a new registry entry — never another if in the core. Items, enemies, maps: all directories.",
      tags: ["directory", "registry", "scale"],
      snippet: "directory",
      items: [
        { t: "directories", s: "one file per entry", b: "Items, pets, maps and enemies live in typed registries. Adding content touches no logic." },
        { t: "deduction", s: "infer before asking", b: "Folder name is the scope. Instance name is the ID. Attributes are state. No config for what context already answers." },
        { t: "migrations", s: "data that ages well", b: "Versioned player data with explicit migrations." },
      ],
    },
    {
      id: "single-entry",
      title: "single entry",
      tagline: "one route, every case",
      lead: "One parameterized route instead of one per case. Less surface, fewer bugs, fewer remotes to exploit.",
      tags: ["remotes", "APIs", "security"],
      snippet: "route",
      items: [
        { t: "parameterized routes", s: "Game/System/Action", b: "One route takes the parameter and resolves it. No ten remotes doing almost the same thing." },
        { t: "server validation", s: "client asks, server decides", b: "Every input is checked on the right side: the server." },
        { t: "back-end", s: "Node.js · Express · SQL", b: "Same rule outside Roblox: lean APIs, clear services, well-modeled databases." },
      ],
    },
    {
      id: "pieces",
      title: "reusable pieces",
      tagline: "small, blind, precise",
      lead: "Small parts that do one thing and know nothing about the whole. A bar, a slot, a button: they get data and render.",
      tags: ["UI", "components", "upkeep"],
      snippet: "slot",
      items: [
        { t: "UI components", s: "actually generic", b: "Slots, bars and cards don't know where data comes from. Variations are registry entries." },
        { t: "shared services", s: "write once, use everywhere", b: "Signals, timers, multipliers and player caches reused in every new system." },
        { t: "cleanup", s: "no leaks", b: "Every connection has an owner. Every instance has an end." },
      ],
    },
  ],

  snippets: [
    { id: "rules", src: "snip-rules", file: "InventoriesRules.luau", lang: "luau", title: "inventory rules", desc: "Every inventory is a row of flags. The engine reads them; no inventory has its own code." },
    { id: "engine", src: "snip-engine", file: "Inventories.luau", lang: "luau", title: "generic engine", desc: "One Add for every inventory. Stacking, UIDs and limits come from the rule, not from an if." },
    { id: "directory", src: "snip-directory", file: "ItemsDirectory/Forest/Essence.luau", lang: "luau", title: "directory entry", desc: "A new item is a file. No logic changes to ship it." },
    { id: "route", src: "snip-route", file: "Endpoint.luau", lang: "luau", title: "single route", desc: "One validated entry point per system. The client asks, the server decides." },
    { id: "hitbox", src: "snip-hitbox", file: "Hitbox.luau", lang: "luau", title: "hitbox", desc: "Spatial query with a filter and a hit-once guard. Small, fast, reusable by any attack." },
    { id: "slot", src: "snip-slot", file: "Slot.luau", lang: "luau", title: "blind UI slot", desc: "A slot gets data and renders. It doesn't know which inventory it belongs to." },
    { id: "api", src: "snip-api", file: "routes/players.js", lang: "js", title: "express route", desc: "Same idea on the back-end: one parameterized route, validated input, plain SQL." },
  ],

  stack: [
    { group: "roblox", note: "main · 5+ years", items: ["Roblox Studio", "Luau"] },
    { group: "back-end", note: "APIs & services", items: ["Node.js", "Express", "SQL", ".NET"] },
    { group: "web", note: "interfaces", items: ["HTML", "CSS", "JavaScript", "TypeScript"] },
    { group: "systems", note: "low level", items: ["C", "C++", "C#", "Assembly"] },
    { group: "more", note: "also", items: ["Python", "Java", "Kotlin", "Dart"] },
  ],

  contact: [
    { label: "roblox", handle: "@Azzy_Wolf", url: "https://www.roblox.com/users/4103559844/profile" },
    { label: "discord", handle: "z.lunar", copy: true },
    { label: "github", handle: "@LunarDevloper", url: "https://github.com/LunarDevloper" },
    { label: "email", handle: "you@email.com", url: "" },
  ],
};
