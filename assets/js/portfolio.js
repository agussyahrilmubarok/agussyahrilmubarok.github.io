// #region Navigation
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
// Sections come from the markup; nav buttons must follow the same order
const sections = $$("#deck > section").map((s) => "#" + s.id);
const deck = $("#deck"),
  nav = $("#nav"),
  tabs = $$("#nav button:not(#more)");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const behavior = () => (reducedMotion.matches ? "auto" : "smooth");
let cur = -1,
  down = null,
  moved = false;
let viewTimer;
// Send the event only if the visitor stays on a section
function trackSection(i) {
  clearTimeout(viewTimer);
  viewTimer = setTimeout(() => {
    window.gtag?.("event", "section_view", { section_name: sections[i].slice(1) });
  }, 800);
}
function mark(i) {
  if (i === cur || !tabs[i]) return;
  cur = i;
  trackSection(i);
  tabs.forEach((b, n) => b.setAttribute("aria-current", n === i));
  center();
}
function center() {
  const tab = tabs[cur];
  if (!tab) return;
  nav.scrollTo({
    left: tab.offsetLeft - (nav.clientWidth - tab.offsetWidth) / 2,
    behavior: behavior(),
  });
}
// The active label expands with a transition, so center again once it ends
nav.addEventListener("transitionend", (e) => {
  if (e.propertyName === "max-width" && e.target.closest("[aria-current=true]"))
    center();
});
const go = (i) =>
  deck.scrollTo({ left: i * deck.clientWidth, behavior: behavior() });
deck.addEventListener("scroll", () =>
  mark(Math.round(deck.scrollLeft / deck.clientWidth)),
);
nav.addEventListener("pointerdown", (e) => {
  moved = false;
  if (e.pointerType === "mouse") down = { x: e.clientX, s: nav.scrollLeft };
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
    (b.onclick = (e) => {
      // e.detail is 0 for keyboard activation, which is never a drag
      if (!moved || e.detail === 0) go(i);
    }),
);
addEventListener("keydown", (e) => {
  if ($("#dlg").open) return;
  if (e.key === "ArrowRight") go(Math.min(cur + 1, sections.length - 1));
  if (e.key === "ArrowLeft") go(Math.max(cur - 1, 0));
});
addEventListener("resize", () => (deck.scrollLeft = cur * deck.clientWidth));
// #endregion Navigation

// #region Cards, Popup & Filter
$$(".pop").forEach(
  (b) =>
    (b.onclick = (e) => {
      // Keep the native behavior for "open in new tab" clicks
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      window.gtag?.("event", "project_preview", {
        project_name: b.querySelector("h3").textContent,
      });
      $("#dt").textContent = b.querySelector("h3").textContent;
      $("#di").textContent = b.dataset.info;
      const link = $("#dl");
      link.href = b.href;
      // GitHub cards open a repository list, so the label says so
      link.textContent =
        new URL(b.href).hostname === "github.com"
          ? link.dataset.github
          : link.dataset.more;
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
          (c.hidden = f.dataset.f !== "all" && c.dataset.cat !== f.dataset.f),
      );
    }),
);
// #endregion Cards, Popup & Filter

// #region Storage
const save = (k, v) => {
  try {
    localStorage.setItem(k, v);
  } catch {}
};
const press = (a, v) =>
  $$(`[data-${a}]`).forEach((b) =>
    b.setAttribute("aria-pressed", b.getAttribute("data-" + a) === v),
  );
// #endregion Storage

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
// Follow device theme changes until the visitor picks a theme
matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
  try {
    if (localStorage.getItem("theme")) return;
  } catch (err) {}
  setTheme(e.matches ? "light" : "dark");
});
// Each language has its own page; remember the choice and keep the current section
$$("[data-lang]").forEach((a) =>
  a.addEventListener("click", () => {
    save("lang", a.dataset.lang);
    a.hash = sections[Math.max(cur, 0)];
  }),
);
const COLORS = ["ocean", "forest", "sunset"];
function setColor(v) {
  if (!COLORS.includes(v)) v = "ocean"; // Aqua is the default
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
// The inline script in <head> has already applied the saved preferences
const root = document.documentElement;
setColor(root.dataset.c);
setTheme(root.classList.contains("light") ? "light" : "dark");
// #endregion Theme, Color & Language Menu

// #region Deep Link
const at = sections.indexOf(location.hash);
if (at > 0) deck.scrollLeft = at * deck.clientWidth;
mark(Math.max(at, 0));
// #endregion Deep Link

// #region Close Popup on Backdrop Click
$("#dlg").addEventListener("click", (e) => {
  if (e.target !== e.currentTarget) return;
  const r = e.currentTarget.getBoundingClientRect();
  const outside =
    e.clientX < r.left ||
    e.clientX > r.right ||
    e.clientY < r.top ||
    e.clientY > r.bottom;
  if (outside) e.currentTarget.close();
});
// #endregion Close Popup on Backdrop Click

// #region Profile Icon Buttons
// Touch screens have no hover: the first tap shows the text, the second opens the link
const iconButtons = $$(".ibtn");
const noHover = matchMedia("(hover: none)");
addEventListener("click", (e) => {
  const hit = e.target.closest(".ibtn");
  // e.detail is 0 for keyboard activation, which opens right away
  if (hit && noHover.matches && e.detail !== 0 && !hit.classList.contains("open"))
    e.preventDefault();
  iconButtons.forEach((b) => b.classList.toggle("open", b === hit));
});
// #endregion Profile Icon Buttons

// #region Years of Experience Counter
(() => {
  const el = document.getElementById("years");

  // Count months inclusively between two dates
  const monthsBetween = (start, end) =>
    (end.getFullYear() - start.getFullYear()) * 12 +
    end.getMonth() - start.getMonth() + 1;
function mark(i) {
  // JavaScript months are zero-based: 0 = January, 11 = December
  const totalMonths =
    monthsBetween(new Date(2021, 11), new Date(2023, 10)) + // MZS: Dec 2021 - Nov 2023
    monthsBetween(new Date(2024, 8), new Date()); // HAND: Sep 2024 - present

  const years = Math.floor(totalMonths / 12);

  // Skip the animation for visitors who prefer reduced motion
  if (reducedMotion.matches) {
    el.textContent = years + "+";
    return;
  }

  const DURATION = 1500; // milliseconds
  let startTime;

  const step = (now) => {
    startTime ??= now;
    const progress = Math.min((now - startTime) / DURATION, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // fast start, slow finish
    el.textContent = Math.round(eased * years) + "+";
    if (progress < 1) requestAnimationFrame(step);
  };

  el.textContent = "0+";
  requestAnimationFrame(step);
})();
// #endregion Years of Experience Counter