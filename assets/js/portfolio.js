// #region Navigation
      const $ = (s) => document.querySelector(s),
        $$ = (s) => [...document.querySelectorAll(s)];
      const deck = $("#deck"),
        nav = $("#nav"),
        tabs = $$("#nav button:not(#more)");
      let cur = -1,
        down = null,
        moved = false;
      function mark(i) {
        if (i === cur || !tabs[i]) return;
        cur = i;
        tabs.forEach((b, n) => b.setAttribute("aria-current", n === i));
        nav.scrollTo({
          left:
            tabs[i].offsetLeft - (nav.clientWidth - tabs[i].offsetWidth) / 2,
          behavior: "smooth",
        });
      }
      const go = (i) =>
        deck.scrollTo({ left: i * deck.clientWidth, behavior: "smooth" });
      deck.addEventListener("scroll", () =>
        mark(Math.round(deck.scrollLeft / deck.clientWidth)),
      );
      nav.addEventListener("pointerdown", (e) => {
        moved = false;
        if (e.pointerType === "mouse")
          down = { x: e.clientX, s: nav.scrollLeft };
      });
      addEventListener("pointermove", (e) => {
        if (!down) return;
        const d = e.clientX - down.x;
        if (Math.abs(d) > 5) {
          moved = true;
          nav.scrollLeft = down.s - d;
        }
      });
      addEventListener("pointerup", () => (down = null));
      tabs.forEach(
        (b, i) =>
          (b.onclick = () => {
            if (!moved) go(i);
          }),
      );
      addEventListener("keydown", (e) => {
        if ($("#dlg").open) return;
        if (e.key === "ArrowRight") go(Math.min(cur + 1, 4));
        if (e.key === "ArrowLeft") go(Math.max(cur - 1, 0));
      });
      addEventListener(
        "resize",
        () => (deck.scrollLeft = cur * deck.clientWidth),
      );
      // #endregion Navigation

      // #region Cards, Popup & Filter
      $$(".acc").forEach(
        (b) =>
          (b.onclick = () =>
            b.setAttribute("aria-expanded", b.classList.toggle("open"))),
      );
      $$(".pop").forEach(
        (b) =>
          (b.onclick = () => {
            $("#dt").textContent = b.querySelector("h3").textContent;
            $("#di").textContent = b.dataset.info;
            $("#dl").href = b.dataset.url;
            $("#dlg").showModal();
          }),
      );
      $$("#filter button").forEach(
        (f) =>
          (f.onclick = () => {
            $$("#filter button").forEach((x) =>
              x.setAttribute("aria-pressed", x === f),
            );
            $$("[data-cat]").forEach(
              (c) =>
                (c.hidden =
                  f.dataset.f !== "all" && c.dataset.cat !== f.dataset.f),
            );
          }),
      );
      // #endregion Cards, Popup & Filter

      // #region Translations
// Teks Inggris ada di HTML, terjemahan di atribut data-id dan data-ja
const texts=$$('[data-id]');texts.forEach(e=>e.dataset.en=e.textContent);
const infos=$$('[data-info]');infos.forEach(e=>e.dataset.infoEn=e.dataset.info);
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const press=(a,v)=>$$(`[data-${a}]`).forEach(b=>b.setAttribute('aria-pressed',b.getAttribute('data-'+a)===v));
function setLang(l){if(l!=='id'&&l!=='ja')l='en';document.documentElement.lang=l;
texts.forEach(e=>e.textContent=e.dataset[l]);
infos.forEach(e=>e.dataset.info=e.dataset['info'+l[0].toUpperCase()+l.slice(1)]);
press('lang',l);const c=cur;cur=-1;mark(Math.max(c,0))}
// #endregion Translations

      // #region Theme, Color & Language Menu
      function setTheme(v) {
        document.documentElement.classList.toggle("light", v === "light");
        press("theme-set", v);
      }
      const menu = $("#menu"),
        more = $("#more"),
        openMenu = (o) => {
          menu.hidden = !o;
          more.setAttribute("aria-expanded", o);
        };
      more.onclick = () => openMenu(menu.hidden);
      addEventListener("click", (e) => {
        if (!e.target.closest("#menu,#more")) openMenu(false);
      });
      addEventListener("keydown", (e) => {
        if (e.key === "Escape") openMenu(false);
      });
      $$("[data-theme-set]").forEach(
        (b) =>
          (b.onclick = () => {
            setTheme(b.dataset.themeSet);
            save("theme", b.dataset.themeSet);
          }),
      );
      $$("[data-lang]").forEach(
        (b) =>
          (b.onclick = () => {
            setLang(b.dataset.lang);
            save("lang", b.dataset.lang);
          }),
      );
      function setColor(v) {
        document.documentElement.dataset.c = v;
        press("color", v);
      }
      $$("[data-color]").forEach(
        (b) =>
          (b.onclick = () => {
            setColor(b.dataset.color);
            save("color", b.dataset.color);
          }),
      );
      let sl = "en",
        st = "light",
        sc = "forest";
      try {
        sc = localStorage.getItem("color") || sc;
      } catch {}
      try {
        sl = localStorage.getItem("lang") || sl;
        st = localStorage.getItem("theme") || st;
      } catch {}
      setColor(sc);
      setTheme(st);
      setLang(sl);
      // #endregion Theme, Color & Language Menu

// #region Deep Link
const at=['#intro','#experiences','#education','#certificate','#portfolio'].indexOf(location.hash);
if(at>0){deck.scrollLeft=at*deck.clientWidth;mark(at)}
// #endregion Deep Link
