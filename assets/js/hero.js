// #region Globe animation for the hero box
(() => {
  const TAU = Math.PI * 2;
  function line(x, a, b, c, d, o = 1, w = 1) {
    x.globalAlpha = o;
    x.lineWidth = w;
    x.beginPath();
    x.moveTo(a, b);
    x.lineTo(c, d);
    x.stroke();
    x.globalAlpha = 1;
  }
  function dot(x, a, b, r, o = 1) {
    x.globalAlpha = o;
    x.beginPath();
    x.arc(a, b, r, 0, TAU);
    x.fill();
    x.globalAlpha = 1;
  }
  function rot(p, ay, ax) {
    const [X, Y, Z] = p,
      c = Math.cos(ay),
      s = Math.sin(ay),
      x = X * c + Z * s,
      z = Z * c - X * s,
      k = Math.cos(ax),
      n = Math.sin(ax);
    return [x, Y * k - z * n, Y * n + z * k];
  }

  const v = (la, lo, h = 1) => {
    la *= Math.PI / 180;
    lo *= Math.PI / 180;
    return [
      h * Math.cos(la) * Math.sin(lo),
      h * Math.sin(la),
      h * Math.cos(la) * Math.cos(lo),
    ];
  };

  // The dot grid and land/sea lookup are computed once, not on every frame
  const DOTS = (() => {
    // rough continent shapes: [latitude, longitude, latitude radius, longitude radius]
    const land = [
      [50, -100, 22, 35],
      [25, -102, 12, 12],
      [-10, -58, 23, 18],
      [-38, -66, 16, 8],
      [8, 20, 24, 30],
      [-18, 25, 17, 14],
      [50, 15, 14, 28],
      [55, 90, 20, 65],
      [32, 100, 16, 28],
      [22, 78, 13, 9],
      [24, 46, 10, 12],
      [0, 102, 6, 7],
      [0, 114, 6, 6],
      [-7, 110, 2, 7],
      [-5, 140, 4, 9],
      [-25, 134, 12, 18],
      [72, -40, 10, 18],
    ];
    const dots = [];
    for (let la = -75; la <= 78; la += 4) {
      const n = Math.max(1, Math.round(90 * Math.cos((la * Math.PI) / 180)));
      for (let i = 0; i < n; i++) {
        const lo = (i * 360) / n - 180;
        const on = land.some(
          ([a, o, h, w]) => ((la - a) / h) ** 2 + ((lo - o) / w) ** 2 < 1,
        );
        dots.push([v(la, lo), on]);
      }
    }
    return dots;
  })();

  function drawGlobe(x, t) {
    const R = 112,
      ay = -1.85 + Math.sin(t * 0.35) * 1.3;
    const P = (p) => {
      const q = rot(p, ay, 0.25);
      return [150 + q[0] * R, 150 - q[1] * R, q[2]];
    };
    x.globalAlpha = 0.25;
    x.beginPath();
    x.arc(150, 150, R, 0, TAU);
    x.stroke();
    x.globalAlpha = 1;
    for (const [p, on] of DOTS) {
      const [a, b, z] = P(p);
      if (z > 0) dot(x, a, b, on ? 1.8 : 0.7, on ? 0.35 + z * 0.65 : 0.2);
    }
    const jkt = [-6, 107];
    [
      [35, 139],
      [1, 104],
      [52, 0],
      [37, -122],
      [-34, 151],
      [25, 55],
    ].forEach((d, k) => {
      const A = v(...jkt),
        B = v(...d),
        u = (t * 0.3 + k / 6) % 1;
      let prev;
      for (let i = 0; i <= 40; i++) {
        const f = i / 40,
          m = A.map((q, j) => q * (1 - f) + B[j] * f),
          len = Math.hypot(...m),
          h = 1 + Math.sin(f * Math.PI) * 0.28;
        const p = P(m.map((q) => (q / len) * h));
        if (prev && p[2] > 0) {
          line(x, prev[0], prev[1], p[0], p[1], 0.3);
          if (f < u && f > u - 0.25)
            line(x, prev[0], prev[1], p[0], p[1], 1, 2.2);
        }
        prev = p;
      }
    });
    const [a, b, z] = P(v(...jkt));
    if (z > 0) {
      dot(x, a, b, 4.5);
      const u = t % 1;
      x.globalAlpha = 1 - u;
      x.beginPath();
      x.arc(a, b, 5 + u * 14, 0, TAU);
      x.stroke();
      x.globalAlpha = 1;
    }
  }

  function animate(cv, fn) {
    const x = cv.getContext("2d"),
      motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true,
      color = "",
      id = 0;
    const readColor = () =>
      (color =
        getComputedStyle(cv).getPropertyValue("--on").trim() || "#eef0ff");
    const draw = (ms) => {
      if (!cv.clientWidth) return;
      const s = Math.round(cv.clientWidth * (devicePixelRatio || 1));
      if (cv.width !== s) cv.width = cv.height = s;
      x.setTransform(s / 300, 0, 0, s / 300, 0, 0);
      x.clearRect(0, 0, 300, 300);
      x.fillStyle = x.strokeStyle = color;
      x.lineWidth = 1;
      x.save();
      fn(x, motion.matches ? 4 : ms / 1000);
      x.restore();
    };
    const frame = (ms) => {
      draw(ms);
      id = requestAnimationFrame(frame);
    };
    // Loop only while visible and motion is allowed; otherwise draw one still frame
    const update = () => {
      cancelAnimationFrame(id);
      if (motion.matches) draw(0);
      else if (visible) id = requestAnimationFrame(frame);
    };
    readColor();
    new IntersectionObserver((e) => {
      visible = e[0].isIntersecting;
      update();
    }).observe(cv);
    new ResizeObserver(update).observe(cv);
    // Re-read the color only when the theme or palette changes
    new MutationObserver(() => {
      readColor();
      update();
    }).observe(document.documentElement, {
      attributeFilter: ["class", "data-c"],
    });
    motion.addEventListener("change", update);
  }

  animate(document.getElementById("hero-anim"), drawGlobe);
})();
// #endregion Globe animation for the hero box
