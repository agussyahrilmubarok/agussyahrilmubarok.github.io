// #region Greeting animation
// Starts with the page language, cycles through every greeting once,
// then returns to the page language. Click or press Enter to stop or replay.
(() => {
  const GREETINGS = [
    ["ja", "こんにちは"], ["en", "Hello"], ["id", "Halo"], ["zh", "你好"],
    ["ko", "안녕하세요"], ["es", "Hola"], ["fr", "Bonjour"], ["de", "Hallo"],
    ["it", "Ciao"], ["pt", "Olá"], ["ar", "مرحبا"], ["hi", "नमस्ते"],
  ];
  const STEP = 900; // milliseconds per greeting, about 11 seconds in total
  const button = document.getElementById("greet");
  const word = button.firstElementChild;
  const start = Math.max(0, GREETINGS.findIndex(([l]) => l === document.documentElement.lang));
  let timer = 0;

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

  const stop = () => {
    clearInterval(timer);
    timer = 0;
  };

  const play = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let step = 0;
    show(start);
    timer = setInterval(() => {
      show(start + ++step);
      if (step === GREETINGS.length) stop();
    }, STEP);
  };

  // A click during playback stops on the page language; otherwise it replays
  button.onclick = () => {
    if (!timer) return play();
    stop();
    show(start);
  };
  play();
})();
// #endregion Greeting animation
