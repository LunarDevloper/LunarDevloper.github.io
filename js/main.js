(() => {
  "use strict";

  const D = window.LUNAR;
  const $ = (s, r = document) => r.querySelector(s);
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const STAR = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0 C54 38 62 46 100 50 C62 54 54 62 50 100 C46 62 38 54 0 50 C38 46 46 38 50 0Z"/></svg>';

  const KEYWORDS = {
    luau: "local|function|end|return|if|then|else|elseif|for|in|do|while|not|and|or|nil|true|false|continue|break|export|type|self|const",
    js: "const|let|var|function|return|if|else|for|of|in|await|async|new|true|false|null|undefined|import|export|from",
  };

  function snippetText(id) {
    const el = document.getElementById(id);
    return el ? el.textContent.replace(/^\n+|\s+$/g, "") : "";
  }

  function highlight(src, lang = "luau") {
    const comment = lang === "js" ? "\\/\\/[^\\n]*" : "--[^\\n]*";
    const re = new RegExp(
      `(${comment})|(\`(?:[^\`\\\\]|\\\\.)*\`|"(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')|\\b(${KEYWORDS[lang]})\\b|\\b(\\d+(?:\\.\\d+)?)\\b|([A-Za-z_]\\w*)(?=\\s*\\()`,
      "g"
    );
    let out = "", last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : m[4] ? "n" : "f";
      out += `<span class="${cls}">${esc(m[0])}</span>`;
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  function withLines(html) {
    return html.split("\n").map((l) => `<span class="ln">${l || " "}</span>`).join("\n");
  }

  function renderMarquees() {
    $$(".marquee").forEach((row, i) => {
      const words = D.marquee[i % D.marquee.length];
      const set = words.map((w) => `<span class="marquee__item">${esc(w)}${STAR}</span>`).join("");
      row.innerHTML = `<div class="marquee__track" style="--dur:${row.dataset.speed || 40}s">${set}${set}</div>`;
    });
  }

  function renderIndex() {
    $("#indexList").innerHTML = D.chapters
      .map((c, i) => `
        <li class="index__item reveal" style="--d:${i * 0.07}s">
          <a href="#${c.id}" data-cursor="read">
            <span class="index__name">${esc(c.title)}<sup>${pad(i + 1)}</sup></span>
            <span class="index__num">${esc(c.tagline)} →</span>
          </a>
        </li>`)
      .join("");
  }

  function renderChapters() {
    $("#chapters").innerHTML = D.chapters
      .map((c, i) => {
        const theme = i % 2 === 0 ? "dark" : "light";
        const snip = D.snippets.find((s) => s.id === c.snippet);
        const items = c.items
          .map((it, j) => `
            <li class="sub__item reveal" style="--d:${j * 0.08}s">
              <button class="sub__head" aria-expanded="false" data-cursor="open">
                <span class="sub__n">${i + 1}.${j + 1}</span>
                <span class="sub__t">${esc(it.t)}<span class="sub__s">${esc(it.s)}</span></span>
                <span class="sub__plus" aria-hidden="true"></span>
              </button>
              <div class="sub__body"><div><p>${esc(it.b)}</p></div></div>
            </li>`)
          .join("");
        const code = snip
          ? `<a href="#code" class="chapter__code reveal" data-snippet="${esc(snip.id)}" data-cursor="code">
               <span class="mono">${esc(snip.file)}</span><strong>see the code →</strong>
             </a>`
          : "";
        return `
          <section class="chapter" id="${c.id}" data-theme="${theme}">
            <aside class="chapter__aside">
              <span class="chapter__num reveal">${pad(i + 1)} / ${pad(D.chapters.length)}</span>
              <h2 class="chapter__title reveal">${esc(c.title)}<span class="dot">.</span></h2>
              <p class="chapter__tagline reveal">${esc(c.tagline)}</p>
              <img class="chapter__glyph reveal" src="static/img/lunar-mark.webp" alt="" />
            </aside>
            <div class="chapter__main">
              <p class="chapter__lead reveal">${esc(c.lead)}</p>
              <div class="chapter__tags reveal">${c.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
              <ul class="sub">${items}</ul>
              ${code}
            </div>
          </section>`;
      })
      .join("");
  }

  function renderCodex() {
    const langs = ["all", ...new Set(D.snippets.map((s) => s.lang))];
    $(".codex .filters").innerHTML = langs
      .map((l, i) => {
        const n = l === "all" ? D.snippets.length : D.snippets.filter((s) => s.lang === l).length;
        return `<button class="filter${i === 0 ? " is-active" : ""}" data-lang="${esc(l)}" aria-pressed="${i === 0}">${esc(l)}<sup>${n}</sup></button>`;
      })
      .join("");

    $("#snippetList").innerHTML = D.snippets
      .map((s, i) => `
        <li class="codex__item reveal" data-lang="${esc(s.lang)}" style="--d:${i * 0.05}s">
          <button data-snippet="${esc(s.id)}" data-cursor="view">
            <span class="codex__n">${pad(i + 1)}</span>
            <span class="codex__t">${esc(s.title)}</span>
            <span class="codex__lang mono">${esc(s.lang)}</span>
          </button>
        </li>`)
      .join("");

    $$("[data-highlight]").forEach((el) => (el.innerHTML = highlight(snippetText(el.dataset.highlight))));
  }

  function renderStack() {
    $("#stackGrid").innerHTML = D.stack
      .map((g, i) => `
        <div class="stack__col reveal${i === 0 ? " stack__col--main" : ""}" style="--d:${i * 0.07}s">
          <h3 class="stack__group">${esc(g.group)}</h3>
          <p class="stack__note">${esc(g.note)}</p>
          <ul>${g.items.map((it) => `<li>${esc(it)}</li>`).join("")}</ul>
        </div>`)
      .join("");
  }

  function renderContact() {
    $("#contactLinks").innerHTML = D.contact
      .filter((c) => c.url || c.copy)
      .map((c) => {
        if (c.copy) return `<button class="contact__link" data-copy="${esc(c.handle)}" data-cursor="copy"><span>${esc(c.label)}</span><strong>${esc(c.handle)} <small aria-live="polite">copy</small></strong></button>`;
        const ext = /^https?:/.test(c.url) ? ' target="_blank" rel="noopener"' : "";
        return `<a class="contact__link" href="${esc(c.url)}"${ext} data-cursor="go"><span>${esc(c.label)}</span><strong>${esc(c.handle)} ↗</strong></a>`;
      })
      .join("");

    $("#contactLinks").addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-copy]");
      if (!btn) return;
      const hint = $("small", btn);
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        hint.textContent = "copied";
      } catch {
        hint.textContent = "select & copy";
      }
      setTimeout(() => (hint.textContent = "copy"), 1600);
    });
  }

  function renderFeatured() {
    const { games, unreleased } = D.studio;
    const card = (status) => (g) => {
      const cover = g.cover || g.poster || g.shots?.[0].src;
      const facts = [status, g.years, g.facts?.[0]].filter(Boolean);
      return `
        <a class="feat reveal" href="roblox.html#${slug(g.title)}" data-cursor="view">
          <span class="feat__media"><img src="${esc(cover)}" alt="" loading="lazy" /></span>
          <span class="feat__info">
            <strong class="feat__name">${esc(g.title)}</strong>
            <span class="feat__role">${esc(g.role)}</span>
            <span class="feat__facts">${facts.map((f) => `<span class="tag">${esc(f)}</span>`).join("")}</span>
          </span>
        </a>`;
    };
    $("#featuredGrid").innerHTML = [
      ...games.filter((g) => g.featured).map(card("released")),
      ...unreleased.filter((g) => g.featured).map(card("not released")),
    ].join("");
  }

  function loader() {
    if (!$(".loader")) return revealHero();
    const bar = $(".loader__bar span");
    const count = $(".loader__count");
    let p = 0, finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      bar.style.width = "100%";
      count.textContent = "100";
      setTimeout(() => {
        document.body.classList.remove("is-loading");
        document.body.classList.add("is-loaded");
        revealHero();
      }, 250);
    };
    if (reduced) return done();
    const tick = setInterval(() => {
      p = Math.min(p + Math.random() * 14, 96);
      bar.style.width = p + "%";
      count.textContent = String(Math.floor(p)).padStart(3, "0");
    }, 70);
    const finish = () => { clearInterval(tick); done(); };
    if (document.readyState === "complete") setTimeout(finish, 700);
    else addEventListener("load", () => setTimeout(finish, 300), { once: true });
    setTimeout(finish, 3500);
  }

  function revealHero() {
    $$(".hero .reveal").forEach((el, i) => {
      el.style.setProperty("--d", `${0.1 + i * 0.08}s`);
      el.classList.add("is-in");
    });
  }

  function reveals() {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    $$(".reveal").filter((el) => !el.closest(".hero")).forEach((el) => io.observe(el));
  }

  let mode = "roblox";
  function rotator() {
    const word = $(".rotator__word");
    let i = 0;
    const swap = () => {
      const words = D.rotator[mode];
      i = (i + 1) % words.length;
      if (reduced) { word.textContent = words[i]; return; }
      word.classList.add("is-out");
      setTimeout(() => {
        word.textContent = words[i];
        word.classList.remove("is-out");
        word.classList.add("is-in-start");
        void word.offsetWidth;
        word.classList.remove("is-in-start");
      }, 420);
    };
    setInterval(swap, 2200);

    $$(".mode").forEach((b) =>
      b.addEventListener("click", (e) => {
        e.preventDefault();
        mode = b.dataset.mode;
        $$(".mode").forEach((x) => x.classList.toggle("is-active", x === b));
        i = -1;
        swap();
        $(".marquees__focus").textContent = mode === "roblox" ? "systems" : "APIs";
      })
    );
  }

  function accordions() {
    document.addEventListener("click", (e) => {
      const head = e.target.closest(".sub__head");
      if (!head) return;
      const item = head.parentElement;
      const open = !item.classList.contains("is-open");
      item.classList.toggle("is-open", open);
      head.setAttribute("aria-expanded", open);
    });
    $$(".sub").forEach((ul) => ul.firstElementChild?.querySelector(".sub__head").click());
  }

  function codex() {
    const panel = $(".codex__panel");
    const code = $(".codex__code");
    const copyBtn = $(".codex__copy");
    let current = null;

    const show = (id) => {
      const s = D.snippets.find((x) => x.id === id) || D.snippets[0];
      current = s;
      $$("#snippetList button").forEach((b) => b.classList.toggle("is-active", b.dataset.snippet === s.id));
      panel.classList.remove("is-swap");
      void panel.offsetWidth;
      panel.classList.add("is-swap");
      $(".codex__file").textContent = s.file;
      $(".codex__desc").textContent = s.desc;
      code.innerHTML = withLines(highlight(snippetText(s.src), s.lang));
      copyBtn.textContent = "copy";
    };

    $("#snippetList").addEventListener("click", (e) => {
      const b = e.target.closest("[data-snippet]");
      if (b) show(b.dataset.snippet);
    });

    document.addEventListener("click", (e) => {
      const link = e.target.closest(".chapter__code");
      if (link) show(link.dataset.snippet);
    });

    $(".codex .filters").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter");
      if (!btn) return;
      const lang = btn.dataset.lang;
      $$(".codex .filter").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on);
      });
      $$(".codex__item").forEach((li) => li.classList.toggle("is-hidden", lang !== "all" && li.dataset.lang !== lang));
      const first = $(".codex__item:not(.is-hidden) button");
      if (first && current && lang !== "all" && current.lang !== lang) show(first.dataset.snippet);
    });

    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(snippetText(current.src));
        copyBtn.textContent = "copied";
      } catch {
        copyBtn.textContent = "select & copy";
      }
      setTimeout(() => (copyBtn.textContent = "copy"), 1600);
    });

    show(D.snippets[0].id);
  }

  function cursor() {
    if (matchMedia("(hover: none), (pointer: coarse)").matches) return;
    const c = $(".cursor");
    const label = $(".cursor__label");
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; c.classList.add("is-visible"); });
    document.addEventListener("mouseleave", () => c.classList.remove("is-visible"));
    document.addEventListener("mouseover", (e) => {
      const t = e.target.closest("[data-cursor], a, button");
      c.classList.toggle("is-hover", !!t);
      label.textContent = t?.dataset.cursor || "";
    });
    const loop = () => {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      c.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    };
    loop();
  }

  function menu() {
    const burger = $(".burger");
    const toggle = (force) => {
      const open = force ?? !document.body.classList.contains("menu-open");
      document.body.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", open);
      $(".mobile-nav").setAttribute("aria-hidden", !open);
    };
    burger.addEventListener("click", () => toggle());
    $$(".mobile-nav a").forEach((a) => a.addEventListener("click", () => toggle(false)));
  }

  const run = (steps) => steps.forEach(([target, fn]) => $(target) && fn());

  run([
    [".marquee", renderMarquees],
    ["#featuredGrid", renderFeatured],
    ["#indexList", renderIndex],
    ["#chapters", renderChapters],
    ["#snippetList", renderCodex],
    ["#stackGrid", renderStack],
    ["#contactLinks", renderContact],
    ["#year", () => ($("#year").textContent = new Date().getFullYear())],
  ]);

  (D.mounts || []).forEach((mount) => mount({ $, $$, esc, pad, slug, reduced }));

  run([
    ["body", loader],
    [".reveal", reveals],
    [".rotator__word", rotator],
    [".sub", accordions],
    ["#snippetList", codex],
    [".cursor", cursor],
    [".burger", menu],
  ]);
})();
