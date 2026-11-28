(function () {
  const C = window.COMIC, $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  // the cast: one picture, a name label under each person
  $("#cast").innerHTML = `<img src="${C.cast.img}" alt="${esc(C.cast.alt)}" width="1600" height="900">
    <figcaption class="cast-labels">${C.cast.people.map(p => `
      <span class="cast-label${p.lantern ? " is-lantern" : ""}" style="--x:${p.x}%"><b>${esc(p.name)}</b><span>${esc(p.note)}</span></span>`).join("")}
    </figcaption>`;

  // the strip
  const overlay = o => {
    const style = `left:${o.x}%;top:${o.y}%;${o.w ? `width:${o.w}%;` : ""}`;
    if (o.kind === "feature") return `<span class="ov feature" style="${style}">${esc(o.text)}</span>`;
    const who = o.who ? `<span class="who">${esc(o.who)}</span>` : "";
    const photo = o.photo ? `<img class="msg-photo" src="${o.photo}" alt="${esc(o.photoAlt || "")}">` : "";
    return `<span class="ov ${o.kind}${o.tail ? " tail-" + o.tail : ""}" style="${style}">${who}${photo}${esc(o.text)}</span>`;
  };
  const caps = (list, quote) => (list || []).map(t => `<p class="cap${quote ? " quote" : ""}">${esc(t)}</p>`).join("");

  $("#strip").innerHTML = C.chapters.map(ch => `
    <section class="chapter" aria-labelledby="ch-${ch.n}">
      <h2 class="chapter-title" id="ch-${ch.n}"><span class="ch-n">${ch.n}</span>${esc(ch.title)}</h2>
      ${ch.panels.map(p => `
        <figure class="panel${p.wide ? " wide" : ""}${p.square ? " square" : ""}">
          ${caps(p.before)}
          <div class="art">
            <img src="img/comic/${p.img}.webp" alt="${esc(p.alt)}" loading="lazy">
            ${(p.overlays || []).map(overlay).join("")}
          </div>
          ${caps(p.after, p.quote)}
        </figure>`).join("")}
    </section>`).join("");
})();
