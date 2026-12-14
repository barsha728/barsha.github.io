// ---------- THEME TOGGLER ----------
const root = document.documentElement;
const themeToggleBtn = document.getElementById("theme-toggle");

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  try { localStorage.setItem("portfolio-theme", theme); } catch (e) {}
  if (themeToggleBtn) themeToggleBtn.textContent = theme === "light" ? "🌙" : "☀️";
}

let savedTheme = null;
try { savedTheme = localStorage.getItem("portfolio-theme"); } catch (e) {}
setTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light");

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");
  });
}

// ---------- MOBILE NAV TOGGLE ----------
const navToggle = document.querySelector(".nav-toggle");
const navList = document.querySelector(".nav-links");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => navList.classList.toggle("open"));
  navList.addEventListener("click", (e) => {
    if (e.target.tagName === "A") navList.classList.remove("open");
  });
}

// ---------- ACTIVE LINK HIGHLIGHT ----------
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) link.classList.add("active");
  });
});

// ---------- FILTER PROJECTS BY SEMESTER (projects page) ----------
document.addEventListener("DOMContentLoaded", () => {
  const filterSelect = document.getElementById("semester-filter");
  if (!filterSelect) return;

  const cards = document.querySelectorAll(".project-card");

  function applySemesterFilter() {
    const selected = filterSelect.value;
    cards.forEach((card) => {
      const label = card.querySelector(".blog-card-date");
      const m = label ? label.textContent.match(/\d+/) : null;
      const semester = m ? m[0] : card.dataset.semester;
      const shouldShow = selected === "all" || semester === selected;
      card.style.display = shouldShow ? "" : "none";
    });
  }

  applySemesterFilter();
  filterSelect.addEventListener("change", applySemesterFilter);
});

// ---------- TYPING EFFECT (hero role) ----------
(function () {
  const el = document.getElementById("typed");
  if (!el) return;

  const words = [
    "Geomatics Engineer",
    "EO Analyst",
    "Geospatial Project Manager",
    "Cartographer",
  ];
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = words[0];
    return;
  }

  let w = 0, c = words[0].length, deleting = true;

  function tick() {
    const word = words[w];
    el.textContent = word.slice(0, c);

    let delay = deleting ? 40 : 75;
    if (!deleting && c === word.length) {
      deleting = true;
      delay = 1700;
    } else if (deleting && c === 0) {
      deleting = false;
      w = (w + 1) % words.length;
      delay = 350;
    } else {
      c += deleting ? -1 : 1;
    }
    setTimeout(tick, delay);
  }
  setTimeout(tick, 1700);
})();

// ---------- INTERACTIVE CONTOUR LINES (hero background) ----------
(function () {
  const cv = document.getElementById("contours");
  if (!cv) return;

  const hero = cv.parentElement;
  const cx = cv.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const G = 7; // grid detail: lower = finer lines, more work
  const LEVELS = [...Array(14)].map((_, i) => i * 0.14 - 0.7);
  // marching-squares edge table: 0 top, 1 right, 2 bottom, 3 left
  const E = [[], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[0, 3], [1, 2]], [[0, 2]], [[0, 3]],
    [[0, 3]], [[0, 2]], [[0, 1], [2, 3]], [[0, 1]], [[3, 1]], [[1, 2]], [[3, 2]], []];

  let W = 0, H = 0, cols = 0, rows = 0, f = new Float32Array(0), dpr = 1;
  let mx = -1, my = -1, sx = -1, sy = -1; // pointer target and smoothed position
  let amp = 0, ampTarget = 0; // how strongly the pointer raises the terrain
  let T = 0, visible = true;

  function size() {
    const r = cv.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.width = Math.max(1, Math.round(r.width * dpr));
    H = cv.height = Math.max(1, Math.round(r.height * dpr));
    cols = Math.ceil(r.width / (G * 3)) + 2;
    rows = Math.ceil(r.height / (G * 3)) + 2;
    f = new Float32Array(cols * rows);
  }

  function colours() {
    const s = getComputedStyle(root);
    return [
      s.getPropertyValue("--contour-1").trim() || "#007bff",
      s.getPropertyValue("--contour-2").trim() || "#7c5cf0",
      s.getPropertyValue("--contour-3").trim() || "#19b5a5",
    ];
  }

  function draw() {
    if (!W) return;

    if (sx >= 0) { sx += (mx - sx) * 0.12; sy += (my - sy) * 0.12; }
    amp += (ampTarget - amp) * 0.08;
    if (!still) T += 0.0015;

    const s = W / (cols - 1), k = H / (rows - 1);

    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const x = (i / cols) * 6, y = (j / rows) * 4;
        let v = Math.sin(x * 1.3 + T) * 0.35 +
                Math.sin(y * 2.1 - T * 0.8 + x * 0.6) * 0.3 +
                Math.sin((x + y) * 1.7 + T * 0.5) * 0.25;
        if (sx >= 0) {
          const dx = ((i * s - sx) / W) * 5, dy = ((j * k - sy) / H) * 3;
          v += 1.1 * amp * Math.exp(-(dx * dx + dy * dy) * 4);
        }
        f[j * cols + i] = v;
      }
    }

    const COL = colours();
    cx.clearRect(0, 0, W, H);
    cx.lineWidth = 1.6 * dpr;
    cx.lineCap = "round";

    LEVELS.forEach((lv, li) => {
      cx.strokeStyle = COL[li % COL.length];
      cx.globalAlpha = li % 3 === 0 ? 0.7 : 0.4;
      cx.beginPath();

      for (let j = 0; j < rows - 1; j++) {
        for (let i = 0; i < cols - 1; i++) {
          const a = f[j * cols + i], b = f[j * cols + i + 1];
          const c = f[(j + 1) * cols + i + 1], d = f[(j + 1) * cols + i];
          const n = (a > lv) * 8 + (b > lv) * 4 + (c > lv) * 2 + (d > lv);
          if (n === 0 || n === 15) continue;

          for (const [e1, e2] of E[n]) {
            const p = (e) =>
              e === 0 ? [i + (lv - a) / (b - a), j]
              : e === 1 ? [i + 1, j + (lv - b) / (c - b)]
              : e === 2 ? [i + (lv - d) / (c - d), j + 1]
              : [i, j + (lv - a) / (d - a)];
            const A = p(e1), B = p(e2);
            cx.moveTo(A[0] * s, A[1] * k);
            cx.lineTo(B[0] * s, B[1] * k);
          }
        }
      }
      cx.stroke();
    });
    cx.globalAlpha = 1;
  }

  function loop() {
    if (visible) draw();
    requestAnimationFrame(loop);
  }

  function pointer(e) {
    const r = cv.getBoundingClientRect();
    const p = e.touches ? e.touches[0] : e;
    if (!p) return;
    mx = (p.clientX - r.left) * dpr;
    my = (p.clientY - r.top) * dpr;
    if (sx < 0) { sx = mx; sy = my; }
    ampTarget = 1;
    if (still) draw();
  }

  function leave() {
    ampTarget = 0;
    if (still) draw();
  }

  hero.addEventListener("pointermove", pointer);
  hero.addEventListener("touchmove", pointer, { passive: true });
  hero.addEventListener("pointerleave", leave);
  hero.addEventListener("touchend", leave);

  if ("ResizeObserver" in window) {
    new ResizeObserver(() => { size(); if (still) draw(); }).observe(hero);
  } else {
    addEventListener("resize", () => { size(); if (still) draw(); });
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(hero);
  }

  // redraw once when the theme changes (matters when animation is off)
  new MutationObserver(() => { if (still) draw(); })
    .observe(root, { attributes: true, attributeFilter: ["data-theme"] });

  size();
  draw();
  if (!still) requestAnimationFrame(loop);
})();