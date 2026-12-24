// #region Greeting animation
// Starts with the page language, cycles through every greeting once,
// then returns to the page language. Click or press Enter to replay.
(() => {
  const GREETINGS = [
    ["ja", "こんにちは"], ["en", "Hello"], ["id", "Halo"], ["zh", "你好"],
    ["ko", "안녕하세요"], ["es", "Hola"], ["fr", "Bonjour"], ["de", "Hallo"],
    ["it", "Ciao"], ["pt", "Olá"], ["ar", "مرحبا"], ["hi", "नमस्ते"],
  ];
  const STEP = 400; // 12 steps stay under 5 seconds in total
  const button = document.getElementById("greet");
  const word = button.firstElementChild;
  const start = Math.max(0, GREETINGS.findIndex(([l]) => l === document.documentElement.lang));
  let timer;

  const show = (n) => {
    const [lang, text] = GREETINGS[n % GREETINGS.length];
    word.lang = lang;
    word.dir = lang === "ar" ? "rtl" : "ltr";
    word.textContent = text;
    // Restart the CSS transition for the new word
    word.classList.remove("in");
    void word.offsetWidth;
    word.classList.add("in");
  };

  const play = () => {
    clearInterval(timer);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let step = 0;
    show(start);
    timer = setInterval(() => {
      show(start + ++step);
      if (step === GREETINGS.length) clearInterval(timer);
    }, STEP);
  };

  button.onclick = play;
  play();
})();
// #endregion Greeting animation
