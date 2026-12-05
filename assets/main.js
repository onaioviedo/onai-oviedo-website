(() => {
  const S = window.SITE;
  const $ = (s) => document.querySelector(s);

  // Book grid
  const grid = $("#grid");
  S.book.forEach((p, i) => {
    const a = document.createElement("a");
    a.href = `/img/book/${p.src}-1600.webp`;
    a.className = "tile" + (p.wide ? " tile--wide" : "");
    a.dataset.index = i;
    a.innerHTML = `<img src="/img/book/${p.src}-800.webp"
      srcset="/img/book/${p.src}-800.webp 800w, /img/book/${p.src}-1600.webp ${p.w}w"
      sizes="(min-width: 900px) 33vw, 50vw" width="${p.w}" height="${p.h}"
      alt="${p.alt}" loading="${i < 3 ? "eager" : "lazy"}" decoding="async">
      <span class="tile__credit">${p.credit}</span>`;
    grid.appendChild(a);
  });

  // Digitals strip
  const strip = $("#strip");
  S.digitals.forEach((p) => {
    const f = document.createElement("figure");
    f.innerHTML = `<img src="/img/digitals/${p.src}-600.webp"
      srcset="/img/digitals/${p.src}-600.webp 600w, /img/digitals/${p.src}-1200.webp 1200w"
      sizes="(min-width: 900px) 22vw, 60vw" width="1200" height="1600" alt="${p.alt}" loading="lazy" decoding="async">`;
    strip.appendChild(f);
  });

  // Stats
  $("#stats-list").innerHTML = S.stats.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  $("#stats-date").textContent = `Measured ${S.measuredOn}`;
  $("#year").textContent = new Date().getFullYear();

  // Lightbox
  const box = $("#lightbox"), img = $("#lightbox-img"), count = $("#lightbox-count");
  let cur = 0;
  const show = (i) => {
    cur = (i + S.book.length) % S.book.length;
    const p = S.book[cur];
    img.src = `/img/book/${p.src}-1600.webp`;
    img.alt = p.alt;
    count.textContent = `${cur + 1} / ${S.book.length} — ${p.credit}`;
  };
  grid.addEventListener("click", (e) => {
    const t = e.target.closest(".tile");
    if (!t || !box.showModal) return;
    e.preventDefault();
    show(+t.dataset.index);
    box.showModal();
  });
  box.addEventListener("click", (e) => {
    if (e.target.closest("[data-next]")) show(cur + 1);
    else if (e.target.closest("[data-prev]")) show(cur - 1);
    else if (e.target.closest("[data-close]") || e.target === box) box.close();
  });
  document.addEventListener("keydown", (e) => {
    if (!box.open) return;
    if (e.key === "ArrowRight") show(cur + 1);
    if (e.key === "ArrowLeft") show(cur - 1);
  });
  let x0 = null;
  box.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  box.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  // Nav turns solid after the cover
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("nav--solid", window.scrollY > window.innerHeight * 0.6);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();
