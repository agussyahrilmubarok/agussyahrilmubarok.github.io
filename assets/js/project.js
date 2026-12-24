// #region Theme Toggle
document.getElementById("mode").onclick = () => {
  const l = document.documentElement.classList.toggle("light");
  try {
    localStorage.setItem("theme", l ? "light" : "dark");
  } catch (e) {}
};
// #endregion Theme Toggle

// Follow device theme changes until the visitor picks a theme
matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
  try {
    if (localStorage.getItem("theme")) return;
  } catch (err) {}
  document.documentElement.classList.toggle("light", e.matches);
});

// #region Table of Contents
const toc = document.querySelector(".toc"),
  heads = [...document.querySelectorAll("article h2")];
const links = heads.map((h) => {
  const a = document.createElement("a");
  a.href = "#" + h.id;
  a.textContent = h.textContent;
  toc.append(a);
  return a;
});
const spy = () => {
  let i = 0;
  heads.forEach((h, n) => {
    if (h.getBoundingClientRect().top < 120) i = n;
  });
  links.forEach((a, n) => a.classList.toggle("on", n === i));
};
addEventListener("scroll", spy, { passive: true });
spy();
// #endregion Table of Contents

// #region Localized Summary
// Japanese is the default, matching the home page
let lang = "ja";
try {
  lang = sessionStorage.getItem("pageLang") || localStorage.getItem("lang") || "ja";
} catch (e) {}
document.querySelectorAll("[data-summary]").forEach((el) => {
  el.hidden = el.dataset.summary !== lang;
  if (!el.hidden) document.getElementById("back").textContent = "← " + el.dataset.back;
});
// #endregion Localized Summary

// #region Back Link
// Return to the language page the visitor came from
try {
  const home = sessionStorage.getItem("home");
  if (home) document.getElementById("back").href = home + "#portfolio";
} catch (e) {}
// #endregion Back Link
