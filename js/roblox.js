(window.LUNAR.mounts ||= []).push(({ $, $$, esc, slug, reduced }) => {
  const S = window.LUNAR.studio;
  const canHover = matchMedia("(hover: hover)").matches;
  const youtubeId = (src) => src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/)?.[1];

  function emptyFrame(text) {
    return `<div class="frame frame--empty"><img src="static/img/lunar-mark.webp" alt="" /><span>${esc(text)}</span></div>`;
  }

  function frame(clip, emptyText) {
    if (!clip.src) return emptyFrame(emptyText);
    const yt = youtubeId(clip.src);
    const poster = clip.poster || (yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : "");
    const media = yt
      ? `<img class="frame__poster" src="${esc(poster)}" alt="" loading="lazy" />`
      : `<video src="${esc(clip.src)}"${poster ? ` poster="${esc(poster)}"` : ""} muted loop playsinline preload="metadata"></video>`;
    return `<button class="frame" data-src="${esc(clip.src)}" data-title="${esc(clip.title)}" data-cursor="play" aria-label="Play ${esc(clip.title)}">${media}<span class="frame__play" aria-hidden="true">play</span></button>`;
  }

  const clips = S.clips.filter((c) => c.src || S.showEmpty);

  function team(keys = []) {
    if (!keys.length) return "";
    const list = keys
      .map((k) => [k, S.people[k]])
      .map(([k, p]) => !p ? `<li><span>${esc(k)}</span></li>` : `<li><button data-person="${esc(k)}" aria-haspopup="dialog" data-cursor="view"><img src="${esc(p.avatar)}" alt="" width="40" height="40" />${esc(p.name)}</button></li>`)
      .join("");
    return `<div class="team"><p>Worked with</p><ul>${list}</ul></div>`;
  }

  const isImage = (src) => /\.(webp|png|jpe?g|gif|avif)$/i.test(src);

  function shotMedia(s) {
    return isImage(s.src)
      ? `<img class="frame__poster" src="${esc(s.src)}" alt="${esc(s.alt)}" />`
      : `<video src="${esc(s.src)}" poster="${esc(s.poster)}" muted loop playsinline preload="none"></video><span class="frame__play" aria-hidden="true">play</span>`;
  }

  function gallery(shots) {
    const [cover] = shots;
    const thumbs = shots
      .map((s, i) => `<button class="shots__thumb" data-shot="${esc(s.src)}" data-poster="${esc(s.poster || "")}" data-alt="${esc(s.alt)}" aria-label="${esc(s.alt)}" aria-pressed="${!i}"><img src="${esc(s.poster || s.src)}" alt="" loading="lazy" /></button>`)
      .join("");
    return `
      <div class="shots">
        <button class="frame" data-src="${esc(cover.src)}" data-title="${esc(cover.alt)}" aria-label="${esc(cover.alt)}" data-cursor="view">${shotMedia(cover)}</button>
        ${shots.length > 1 ? `<div class="shots__thumbs">${thumbs}</div>` : ""}
      </div>`;
  }

  function scene({ leaves, pets }) {
    const drops = Array.from({ length: leaves }, (_, i) => {
      const x = (i * 61.8 + 4) % 100;
      return `<i class="scene__leaf" style="--x:${x.toFixed(1)}%;--rest:${((i * 37 + 3) % 80)}%;--kind:${i % 5};--size:${i % 3 ? 40 : 20}px;--time:${11 + ((i * 7) % 9)}s;--delay:-${(i * 5) % 19}s"></i>`;
    }).join("");
    const walkers = pets.map((row) => `<i class="scene__pet" style="--row:${row}"></i>`).join("");
    return `
      <div class="scene__sky" aria-hidden="true">${drops}</div>
      <div class="scene__ground" aria-hidden="true"><div class="scene__walk">${walkers}<i class="scene__sweeper"></i></div></div>`;
  }

  function project(p) {
    const facts = [p.years, ...(p.facts || [])].filter(Boolean);
    return `
      <article class="game reveal${p.scene ? " game--scene" : ""}" id="${slug(p.title)}">
        ${p.scene ? scene(p.scene) : ""}
        ${p.shots?.length ? gallery(p.shots) : frame(p, "trailer coming soon")}
        <div class="game__info">
          <h3 class="game__name">${p.logo ? `<img src="${esc(p.logo)}" alt="${esc(p.title)}" width="1120" height="492" />` : esc(p.title)}</h3>
          ${p.role ? `<p class="game__role">${esc(p.role)}</p>` : ""}
          ${p.style ? `<p class="game__desc">${esc(p.style.text)} <a href="${esc(p.style.url)}"${p.style.url.startsWith("#") ? "" : ' target="_blank" rel="noopener"'}>${esc(p.style.link)}</a></p>` : ""}
          ${p.desc ? `<p class="game__desc">${esc(p.desc)}</p>` : ""}
          <ul class="game__facts">${facts.map((f) => `<li class="tag">${esc(f)}</li>`).join("")}</ul>
          ${team(p.team)}
          ${p.url ? `<a class="btn btn--light" href="${esc(p.url)}" target="_blank" rel="noopener" data-cursor="play">play on roblox</a>` : ""}
        </div>
        ${p.systems?.length ? `
          <div class="systems">
            ${p.allSystems ? "<h4>What I built</h4>" : "<h4>Some of the systems I built</h4><p>Only part of what I developed for this game.</p>"}
            <ul>${p.systems.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
          </div>` : ""}
      </article>`;
  }

  $("#gameList").innerHTML = S.games.map(project).join("");
  $("#unreleasedList").innerHTML = S.unreleased.map(project).join("");

  if (S.reel.src) $("#reel").innerHTML = frame(S.reel);
  else $("#reel").remove();

  if (clips.length) {
    const cats = [...new Set(clips.map((c) => c.cat))];
    const filters = $("#clipFilters");
    if (cats.length > 1) {
      filters.innerHTML = ["all", ...cats]
        .map((c, i) => `<button class="filter${i ? "" : " is-active"}" data-cat="${esc(c)}" aria-pressed="${!i}">${esc(c)}</button>`)
        .join("");
    }
    $("#clipGrid").innerHTML = clips
      .map((c) => `
        <li class="clip reveal${c.wide ? " is-wide" : ""}" data-cat="${esc(c.cat)}">
          ${frame(c, "clip coming soon")}
          <div class="clip__cap"><h3>${esc(c.title)}</h3><span class="mono">${esc(c.cat)}</span></div>
          <p class="clip__desc">${esc(c.desc)}</p>
        </li>`)
      .join("");
  } else {
    $("#clips").remove();
    $$('[href="#clips"]').forEach((a) => a.remove());
  }

  $("#skills").innerHTML = S.skills
    .map((k) => `
      <article class="skill reveal">
        <h2 class="skill__name">${esc(k.name)}</h2>
        <p class="skill__level">${esc(k.level)}</p>
        <p class="skill__desc">${esc(k.desc)}</p>
        <p class="skill__tags">${k.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</p>
      </article>`)
    .join("");

  $("#clipFilters")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    $$("#clipFilters .filter").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-pressed", b === btn);
    });
    const cat = btn.dataset.cat;
    $$(".clip").forEach((c) => c.classList.toggle("is-hidden", cat !== "all" && c.dataset.cat !== cat));
  });

  function watchVideo(v) {
    const box = v.closest(".frame");
    v.addEventListener("error", () => (box.outerHTML = emptyFrame(`video not found: ${box.dataset.src}`)));
    if (!canHover || reduced) return;
    box.addEventListener("mouseenter", () => v.play().catch(() => {}));
    box.addEventListener("mouseleave", () => v.pause());
  }
  $$(".frame video").forEach(watchVideo);

  const card = $("#personCard");

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-person]");
    if (!btn) return;
    const p = S.people[btn.dataset.person];
    $(".person", card).innerHTML = `
      <img class="person__avatar" src="${esc(p.avatar)}" alt="" width="420" height="420" />
      <div>
        <h2 class="person__name" id="personName">${esc(p.name)}</h2>
        <p class="person__user">${esc(p.user)}</p>
        <ul class="person__notes">${p.notes
          .map((n) => `<li>${esc(n.text)} <a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.link)}</a></li>`)
          .join("")}</ul>
        ${p.stats ? `
          <dl class="person__stats">${p.stats.map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join("")}</dl>
          <p class="person__date">${esc(p.statsDate)}</p>` : ""}
        <div class="person__links">
          <a class="btn btn--dark" href="${esc(p.roblox)}" target="_blank" rel="noopener">roblox profile</a>
          ${p.youtube ? `<a class="btn btn--line" href="${esc(p.youtube)}" target="_blank" rel="noopener">youtube channel</a>` : ""}
        </div>
      </div>`;
    card.showModal();
  });
  card.addEventListener("click", (e) => {
    if (e.target === card || e.target.closest(".card__close")) card.close();
  });

  $("#unreleasedList").addEventListener("click", (e) => {
    const thumb = e.target.closest(".shots__thumb");
    if (!thumb) return;
    const box = thumb.closest(".shots");
    const cover = $(".frame", box);
    const { alt } = thumb.dataset;
    cover.dataset.src = thumb.dataset.shot;
    cover.dataset.title = alt;
    cover.setAttribute("aria-label", alt);
    cover.innerHTML = shotMedia({ src: thumb.dataset.shot, poster: thumb.dataset.poster, alt });
    const video = $("video", cover);
    if (video) watchVideo(video);
    $$(".shots__thumb", box).forEach((t) => t.setAttribute("aria-pressed", t === thumb));
  });

  const player = $("#player");
  const media = $(".player__media", player);

  document.addEventListener("click", (e) => {
    const box = e.target.closest(".frame[data-src]");
    if (!box) return;
    box.querySelector("video")?.pause();
    const { src, title } = box.dataset;
    const yt = youtubeId(src);
    $(".player__title", player).textContent = title;
    media.innerHTML = isImage(src)
      ? `<img src="${esc(src)}" alt="${esc(title)}" />`
      : yt
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0" title="${esc(title)}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>`
      : `<video src="${esc(src)}" controls autoplay playsinline></video>`;
    player.showModal();
  });
  player.addEventListener("click", (e) => {
    if (e.target === player || e.target.closest(".player__close")) player.close();
  });
  player.addEventListener("close", () => (media.innerHTML = ""));
});
