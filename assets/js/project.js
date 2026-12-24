// #region Theme Toggle
document.getElementById("mode").onclick = () => {
  const l = document.documentElement.classList.toggle("light");
  try {
    localStorage.setItem("theme", l ? "light" : "dark");
  } catch (e) {}
};
// #endregion Theme Toggle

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

// #region Mermaid Diagrams
const diagrams = document.querySelectorAll("code.language-mermaid");
if (diagrams.length) {
  diagrams.forEach((c) => {
    const d = document.createElement("pre");
    d.className = "mermaid";
    d.textContent = c.textContent;
    (c.closest("div.language-mermaid") || c.parentElement).replaceWith(d);
  });
  const s = document.createElement("script");
  s.src = "https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.min.js";
  s.onload = () => mermaid.initialize({ startOnLoad: true, theme: "neutral" });
  document.head.append(s);
}
// #endregion Mermaid Diagrams
