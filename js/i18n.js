(() => {
  "use strict";

  const PT = {
    "Lunar — Roblox Developer & Back-end": "Lunar — Desenvolvedor Roblox e Back-end",
    "Roblox Studio — Lunar": "Roblox Studio — Lunar",

    "home": "início", "method": "método", "code": "código", "games": "jogos", "unreleased": "não lançados",
    "skills": "habilidades", "clips": "vídeos", "get in touch": "falar comigo",
    "top ↑": "topo ↑", "close": "fechar", "play": "assistir", "all": "todos", "copy": "copiar", "copied": "copiado",
    "select & copy": "selecione e copie",
    "Main": "Principal", "Open menu": "Abrir menu", "Lunar — home": "Lunar — início", "Language": "Idioma",
    "Tools": "Ferramentas", "Lunar symbol in 3D": "Símbolo Lunar em 3D", "Lunar symbol": "Símbolo Lunar",
    "Filter by language": "Filtrar por linguagem", "Filter clips": "Filtrar vídeos", "Roblox services": "Serviços do Roblox",
    "Video player": "Player",

    "go": "ir", "hi": "oi", "view": "ver", "watch": "assistir", "read": "ler", "open": "abrir",

    "lunar / roblox developer — 2026": "lunar / desenvolvedor roblox — 2026",
    "i build": "eu construo", "the systems behind": "os sistemas por trás de",
    "combat": "combate", "hitboxes": "hitboxes", "inventories": "inventários", "player data": "player data",
    "UI": "UI", "frameworks": "frameworks", "APIs": "APIs", "services": "serviços", "databases": "bancos de dados",
    "routes": "rotas", "integrations": "integrações",
    "see the code": "ver o código", "one symbol. one presence.": "um símbolo. uma presença.", "scroll ↓": "role ↓",
    "built with": "feito com", ", shipped as": ", entregue como", "systems": "sistemas",
    "Combat": "Combate", "Inventories": "Inventários",

    "inside roblox studio": "dentro do roblox studio",

    "brief": "conversa", "build": "construção", "scale": "expansão",
    "Send the idea or the problem. We define what the system has to do.": "Mande a ideia ou o problema. A gente define o que o sistema precisa fazer.",
    "Modular code. Declarative rules. One entry point. New cases are data.": "Código modular. Regras declarativas. Uma entrada só. Caso novo é dado.",
    "Small pieces that do one thing. The game grows without rewrites.": "Peças pequenas que fazem uma coisa só. O jogo cresce sem reescrever tudo.",
    "let's talk →": "vamos conversar →", "see the code →": "ver o código →", "stack →": "stack →",

    "index": "índice", "How I write code. Four rules.": "Como eu escrevo código. Quatro regras.",
    "modular": "modular", "one engine, many rules": "um motor, várias regras", "one engine, many rules →": "um motor, várias regras →",
    "A generic engine reads declarative rules and works out the rest. The core never names a specific case.": "Um motor genérico lê regras declarativas e deduz o resto. O core nunca cita um caso específico.",
    "inventory": "inventário", "framework": "framework",
    "generic engine": "motor genérico", "the core doesn't know the case": "o core não conhece o caso",
    "No if-per-type inside the system. The engine reads the rule — stack, equip, lock — and does it.": "Nada de um if por tipo dentro do sistema. O motor lê a regra (empilhar, equipar, travar) e executa.",
    "declarative rules": "regras declarativas", "describe, don't code": "descreva, não programe",
    "Each system has a rules table. Changing behavior means changing a value, not rewriting a function.": "Cada sistema tem uma tabela de regras. Mudar o comportamento é mudar um valor, não reescrever uma função.",
    "outside hooks": "ganchos externos", "special cases plug in": "casos especiais se encaixam",
    "Specific behavior is a registered callback. The core only fires it.": "Comportamento específico é um callback registrado. O core só dispara.",
    "data-driven": "guiado por dados", "a new case is data": "caso novo é dado", "a new case is data →": "caso novo é dado →",
    "A new case is a new registry entry — never another if in the core. Items, enemies, maps: all directories.": "Um caso novo é uma entrada nova no registro, nunca mais um if no core. Itens, inimigos, mapas: tudo é directory.",
    "directory": "directory", "registry": "registro",
    "directories": "directories", "one file per entry": "um arquivo por entrada",
    "Items, pets, maps and enemies live in typed registries. Adding content touches no logic.": "Itens, pets, mapas e inimigos ficam em registros tipados. Adicionar conteúdo não mexe na lógica.",
    "deduction": "dedução", "infer before asking": "deduzir antes de pedir",
    "Folder name is the scope. Instance name is the ID. Attributes are state. No config for what context already answers.": "O nome da pasta é o escopo. O nome da instância é o ID. Os atributos são o estado. Sem config para o que o contexto já responde.",
    "migrations": "migrações", "data that ages well": "dados que envelhecem bem",
    "Versioned player data with explicit migrations.": "Player data versionado, com migrações explícitas.",
    "single entry": "entrada única", "one route, every case": "uma rota, todos os casos", "one route, every case →": "uma rota, todos os casos →",
    "One parameterized route instead of one per case. Less surface, fewer bugs, fewer remotes to exploit.": "Uma rota parametrizada em vez de uma por caso. Menos superfície, menos bugs, menos remotes para explorar.",
    "remotes": "remotes", "security": "segurança",
    "parameterized routes": "rotas parametrizadas", "Game/System/Action": "Jogo/Sistema/Ação",
    "One route takes the parameter and resolves it. No ten remotes doing almost the same thing.": "Uma rota recebe o parâmetro e resolve. Sem dez remotes fazendo quase a mesma coisa.",
    "server validation": "validação no servidor", "client asks, server decides": "cliente pede, servidor decide",
    "Every input is checked on the right side: the server.": "Toda entrada é conferida do lado certo: o servidor.",
    "Same rule outside Roblox: lean APIs, clear services, well-modeled databases.": "A mesma regra fora do Roblox: APIs enxutas, serviços claros, bancos bem modelados.",
    "reusable pieces": "peças reutilizáveis", "small, blind, precise": "pequenas, cegas, precisas", "small, blind, precise →": "pequenas, cegas, precisas →",
    "Small parts that do one thing and know nothing about the whole. A bar, a slot, a button: they get data and render.": "Partes pequenas que fazem uma coisa só e não sabem nada do todo. Uma barra, um slot, um botão: recebem dados e mostram.",
    "components": "componentes", "upkeep": "manutenção",
    "UI components": "componentes de UI", "actually generic": "genéricos de verdade",
    "Slots, bars and cards don't know where data comes from. Variations are registry entries.": "Slots, barras e cards não sabem de onde vêm os dados. Variações são entradas no registro.",
    "shared services": "serviços compartilhados", "write once, use everywhere": "escreve uma vez, usa em tudo",
    "Signals, timers, multipliers and player caches reused in every new system.": "Sinais, timers, multiplicadores e caches de jogador reaproveitados em cada sistema novo.",
    "cleanup": "limpeza", "no leaks": "sem vazamentos",
    "Every connection has an owner. Every instance has an end.": "Toda conexão tem dono. Toda instância tem fim.",

    "05 / code": "05 / código", "Patterns I use in every system. Pick one.": "Padrões que uso nos sistemas. Escolha um.",
    "inventory rules": "regras de inventário", "directory entry": "entrada de directory", "single route": "rota única",
    "hitbox": "hitbox", "blind UI slot": "slot de UI cego", "express route": "rota express",
    "Every inventory is a row of flags. The engine reads them; no inventory has its own code.": "Cada inventário é uma linha de flags. O motor lê; nenhum inventário tem código próprio.",
    "One Add for every inventory. Stacking, UIDs and limits come from the rule, not from an if.": "Um Add para todos os inventários. Empilhamento, UIDs e limites vêm da regra, não de um if.",
    "A new item is a file. No logic changes to ship it.": "Um item novo é um arquivo. Nenhuma lógica muda.",
    "One validated entry point per system. The client asks, the server decides.": "Uma entrada validada por sistema. O cliente pede, o servidor decide.",
    "Spatial query with a filter and a hit-once guard. Small, fast, reusable by any attack.": "Consulta espacial com filtro e proteção contra acerto duplo. Pequena, rápida e reutilizável em qualquer ataque.",
    "A slot gets data and renders. It doesn't know which inventory it belongs to.": "O slot recebe dados e mostra. Não sabe de qual inventário faz parte.",
    "Same idea on the back-end: one parameterized route, validated input, plain SQL.": "A mesma ideia no back-end: uma rota parametrizada, entrada validada, SQL puro.",

    "06 / toolkit": "06 / ferramentas", "Roblox is the craft. The rest supports, connects and ships it.": "Roblox é o ofício. O resto apoia, conecta e entrega.",
    "main · 5+ years": "principal · 5+ anos", "APIs & services": "APIs e serviços", "interfaces": "interfaces", "low level": "baixo nível",
    "more": "mais", "also": "também",
    "07 / contact": "07 / contato", "what's next": "e agora", "Kept it short. Send me the details.": "Fui direto ao ponto. Me mande os detalhes.",
    "few pieces. every cut has a purpose.": "poucas peças. cada recorte tem função.",

    "i work on": "eu mexo em", "everything in": "tudo dentro do", "roblox studio.": "roblox studio.",
    "All projects and skills →": "Todos os projetos e habilidades →",
    "released": "lançado", "not released": "não lançado", "I did the UI and the scripting.": "Fiz a UI e os scripts.",
    "see the games": "ver os jogos", "play on roblox": "jogar no roblox",
    "trailer coming soon": "trailer em breve", "clip coming soon": "vídeo em breve",
    "Some of the systems I built": "Alguns dos sistemas que desenvolvi",
    "Only part of what I developed for this game.": "Apenas uma parte do que desenvolvi para este jogo.",
    "Enemies System": "Sistema de Enemies", "Craft System": "Sistema de Craft", "Upgrade System": "Sistema de Upgrade",
    "Inventory": "Inventário", "Data": "Data", "Shop": "Loja", "Monetization": "Monetização", "Dash": "Dash", "Run": "Run",
    "Skills": "Skills", "Ultimates": "Ultimates", "Quests": "Quests", "Index": "Index",
    "Daily Rewards": "Daily Rewards", "Group Rewards": "Group Rewards", "Time Rewards": "Time Rewards",
    "Worked with": "Trabalhei com",
    "I did the scripting, part of the UI and some of the VFX.": "Fiz os scripts, partes da UI e alguns VFX.",
    "Harvest souls from enemies, evolve your hero and unlock new abilities. Collect mounts, equip items and explore the world.": "Colete almas dos inimigos, evolua seu herói e desbloqueie novas habilidades. Colecione montarias, equipe itens e explore o mundo.",
    "134K+ visits": "mais de 134 mil visitas", "incremental simulator": "simulador incremental",
    "PC, mobile, tablet and console": "PC, celular, tablet e console", "by X Studio G2": "por X Studio G2",
    "Projects that are not public.": "Projetos que não foram lançados.",
    "solo project": "projeto solo", "2D pixel art": "pixel art 2D", "4 maps, one per season": "4 mapas, um por estação",
    "I made this one on my own.": "Este eu fiz sozinho.",
    "A cozy game about cleaning yards covered in leaves. Sweep, empty the bag in the bin, earn coins and buy better tools. It is fully 2D inside Roblox, built only with GUI. Leaves are numbers in a grid instead of separate objects, so a yard can hold thousands of them.":
      "Um jogo relaxante de limpar quintais cobertos de folhas. Varra, esvazie a bolsa na lixeira, ganhe moedas e compre ferramentas melhores. É 100% 2D dentro do Roblox, feito só com GUI. As folhas são números em uma grade, e não objetos separados, então um quintal aguenta milhares delas.",
    "Leaf Simulation": "Simulação de folhas", "Tools": "Ferramentas", "Skill Tree": "Skill Tree", "Pets & Eggs": "Pets e ovos",
    "Helper Robots": "Robôs ajudantes", "Offline Earnings": "Ganhos offline", "Maps & Seasons": "Mapas e estações", "Weather": "Clima",
    "Yard Goals": "Metas do quintal", "Potions": "Poções", "Settings": "Configurações", "Loading Screen": "Tela de loading",
    "The loading screen and the main menu, on video": "A tela de loading e o menu principal, em vídeo",
    "Grandma's backyard, covered in leaves": "O quintal da vovó, coberto de folhas", "The skill tree": "A skill tree",
    "The tool shop": "A loja de ferramentas", "The inventory": "O inventário", "The main menu": "O menu principal", "The settings window": "A janela de configurações",
    "A different kind of anime game: one central boss in an arena. You attack it with abilities and buy pets, skills and new attacks along the way.": "Um jogo de anime bem diferente: um boss central em uma arena. Você ataca ele com habilidades e vai comprando pets, skills e ataques novos.",
    "The lobby, with the boss upgrader": "O lobby, com o upgrade de bosses", "The skills shop": "A loja de skills", "The abilities inventory": "O inventário de habilidades",

    "I made this game with a team.": "Fiz este jogo em equipe.", "and others": "e outras pessoas", "battlegrounds": "battlegrounds",
    "A Battlegrounds game, in the style of": "Um jogo de Battlegrounds, no estilo do",
    "It was a long time ago. I don't remember everyone who helped, and all I still have are the files and the videos.": "Faz muito tempo. Não lembro de todas as pessoas que ajudaram, e só tenho os arquivos e os vídeos.",
    "I made this game with Mariano. I also did the UI.": "Fiz este jogo com o Mariano. Também fiz as UIs.", "anime simulator": "simulador de anime",
    "An anime simulator, in the style of": "Um simulador de anime, no estilo do",
    "The map, with enemies and the HUD": "O mapa, com inimigos e o HUD", "The star that opens to reveal a unit": "A estrela que abre e revela uma unidade",
    "A rare unit revealed": "Uma unidade rara revelada", "The loading screen": "A tela de loading",
    "What I built": "O que eu desenvolvi", "Moveset": "Moveset", "Top Bar": "Top Bar",
    "A combat test, on video": "Um teste de combate, em vídeo", "The arena": "A arena", "The arena, seen from the stands": "A arena, vista da arquibancada",
    "A character in the arena, on video": "Um personagem na arena, em vídeo",

    "61.9K": "61,9 mil", "8.2M+": "8,2 mi+", "subscribers": "inscritos", "views": "visualizações", "videos": "vídeos",
    "YouTube, December 2026": "YouTube, dezembro de 2026",
    "A legend of": "Uma lenda do", "One of the owners of": "Um dos donos do",
    "roblox profile": "perfil no roblox", "youtube channel": "canal no youtube",

    "scripting": "programação", "main craft, 5+ years": "ofício principal, 5+ anos", "animation": "animação", "the basics": "o básico",
    "design to script": "do visual ao script", "made in the engine": "feito na engine",
    "Combat, inventories, player data and the frameworks that hold a game together.": "Combate, inventários, player data e os frameworks que sustentam um jogo.",
    "Menus, HUDs and shops, built and scripted in Studio.": "Menus, HUDs e lojas, montados e programados no Studio.",
    "Hits, skills and ultimates, fired by code at the right frame.": "Golpes, skills e ultimates, disparados pelo código no momento certo.",
    "Enough to animate a rig and wire it to the gameplay.": "O suficiente para animar um rig e ligar ao gameplay.",
    "client & server": "cliente e servidor", "mobile": "celular", "lights": "luzes", "animation events": "eventos de animação",

    "Things working, recorded in the engine.": "Coisas funcionando, gravadas na engine.",
    "ui": "ui", "vfx": "vfx", "interface": "interface", "skill effect": "efeito de skill",
    "Hits, combos and server-side validation.": "Golpes, combos e validação no servidor.",
    "Stacking, equipping and locking items.": "Empilhar, equipar e travar itens.",
    "Menus and HUD in motion.": "Menus e HUD em movimento.",
    "Particles, beams and trails.": "Partículas, beams e trails.",
    "A rig animated inside Studio.": "Um rig animado dentro do Studio.",

    "got a game": "tem um jogo",
    "Tell me what it needs: a system, an interface, an effect, or all of it.": "Me diga o que ele precisa: um sistema, uma interface, um efeito ou tudo isso.",
  };

  const KEY = "lunar-lang";
  const LANGS = { en: "en", pt: "pt-BR" };
  const SKIP = "pre, script, style, [data-pt], .lang";
  const ATTRS = ["aria-label", "alt"];
  const store = {
    get: () => { try { return localStorage.getItem(KEY); } catch { return null; } },
    set: (v) => { try { localStorage.setItem(KEY, v); } catch { } },
  };

  let lang = LANGS[store.get()] ? store.get() : "en";
  const seen = new WeakMap();
  const title = document.title;

  function translate(text) {
    const hit = lang === "pt" && PT[text.trim().replace(/\s+/g, " ")];
    return hit ? text.match(/^\s*/)[0] + hit + text.match(/\s*$/)[0] : text;
  }

  function swap(owner, slot, current, write) {
    const slots = seen.get(owner) || seen.set(owner, {}).get(owner);
    if (!slots[slot] || slots[slot].out !== current) slots[slot] = { en: current };
    const out = (slots[slot].out = translate(slots[slot].en));
    if (out !== current) write(out);
  }

  function visitText(node) {
    if (node.data.trim() && !node.parentElement?.closest(SKIP)) swap(node, "text", node.data, (v) => (node.data = v));
  }

  function visitAttrs(el) {
    ATTRS.forEach((a) => el.getAttribute(a) && swap(el, a, el.getAttribute(a), (v) => el.setAttribute(a, v)));
  }

  function visit(root) {
    if (root.nodeType === Node.TEXT_NODE) return visitText(root);
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const texts = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) visitText(texts.currentNode);
    [root, ...root.querySelectorAll("[aria-label], [alt]")].forEach(visitAttrs);
  }

  function apply() {
    document.documentElement.lang = LANGS[lang];
    document.title = translate(title);
    document.querySelectorAll("[data-pt]").forEach((el) => {
      el.dataset.en ??= el.innerHTML;
      el.innerHTML = el.dataset[lang];
    });
    visit(document.body);
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  }

  const box = document.createElement("div");
  box.className = "lang";
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", "Language");
  box.innerHTML = '<button data-lang="en" aria-label="English">EN</button><button data-lang="pt" aria-label="Português">PT</button>';
  box.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    lang = b.dataset.lang;
    store.set(lang);
    apply();
  });
  document.querySelector(".burger").before(box);

  apply();

  new MutationObserver((list) =>
    list.forEach((m) => {
      if (m.type === "characterData") visitText(m.target);
      else if (m.type === "attributes") visitAttrs(m.target);
      else m.addedNodes.forEach(visit);
    })
  ).observe(document.body, { childList: true, characterData: true, attributeFilter: ATTRS, subtree: true });
})();
