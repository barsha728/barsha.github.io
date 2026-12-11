const F = "https://donor-keep-47483156.figma.site/";
const WORK = [
  ["Web GIS", "DMAPS, CultureMap and a hydrological forecasting portal", "Project management, Maputnik, JIRA", "Led delivery at Naxa: requirements with government clients, UI/UX and cartographic layouts, geospatial data modelling, and coordination of GIS, frontend and backend teams."],
  ["Remote sensing", "Potato health and yield with UAVs", "Multispectral UAV, Python, ML", "Bachelor thesis. Random Forest vs multi-linear regression reached up to 71.2% accuracy, with NDVI at tuber initiation as a key predictor. Won an NRSPS research grant."],
  ["Remote sensing", "Forest fire risk mapping in Nepal", "GIS, remote sensing", "Ongoing since Nov 2025, in one major landscape of Nepal."],
  ["GIS analysis", "Landfill site suitability, Banepa", "QGIS, multi-criteria analysis", "Coordinated a GIS suitability analysis for landfill site selection for Banepa Municipality."],
  ["GIS analysis", "EV charging stations in Nepal", "QGIS, Python", "Analysis of EV charging stations during my GIS analyst internship at Kathmandu Living Labs."],
  ["Remote sensing", "UAV mapping and building heights", "DJI Mavic Pro 2, Pix4D, OpenDroneMap", "Planned and flew UAV missions, processed orthophotos and measured building heights with GIS."],
  ["GIS analysis", "Soil quality interpolation", "IDW, Ordinary and Universal Kriging", "Compared interpolation methods. Ordinary and Universal Kriging were the most accurate."],
  ["Code", "Land parcel boundaries in Python", "Python, Geopandas, Shapely", "A script that defines land parcel boundaries from spatial data, land use and topography."]
];
const PASSION = [
  ["Basemaps", "Base map themes for Baato Maps", "Maputnik, Mapbox Style JSON", "Custom basemap styles for Nepal's Baato Maps: layers, symbology and icons.", F + "baato"],
  ["Visual stories", "Nepal's vertical extremes", "Google Earth Pro, Carto Builder", "A visualisation of the highest and lowest points of Nepal.", F + "elevation"],
  ["Web maps", "Animated map with AntPath", "HTML, CSS, JS, Leaflet", "An animated web map using the Leaflet AntPath plugin.", F + "antpath"],
  ["Visual stories", "Contour story: Langtang Valley", "Google Earth Pro, ArcMap", "The shape of a Himalayan valley, told through contours.", F + "contour"],
  ["Design", "Road profile module design", "Figma", "Interface design and workflow for a road profile module.", F + "road-profile"],
  ["Data to map", "COVID vaccine distribution database", "ArcMap, PostgreSQL", "From SQL tables to a map of vaccine distribution.", F + "covid"]
];
const SKILLS = {
  "Mapping": ["QGIS", "ArcGIS", "Maputnik", "GeoServer", "Leaflet", "OpenLayers", "WebGIS", "AutoCAD"],
  "Earth observation": ["Google Earth Engine", "ENVI", "SNAP", "ERDAS", "Pix4D", "OpenDroneMap", "LiDAR", "UAV flights"],
  "Code and data": ["Python", "Geopandas", "SQL", "MATLAB", "C and C++", "Java", "HTML", "Git and GitHub"],
  "Teamwork": ["Scrum", "JIRA", "Requirements", "UI/UX", "Teaching", "Training", "Public speaking", "Event coordination"]
};

const page = document.body.dataset.page;
const links = [["index.html", "Work", "work"], ["passion-projects.html", "Passion projects", "passion"], ["about.html", "About", "about"]];
document.body.insertAdjacentHTML("afterbegin",
  `<nav><b>Barsha ✿</b>${links.map(l => `<a href="${l[0]}"${l[2] === page ? " aria-current=page" : ""}>${l[1]}</a>`).join("")}<button id="theme" aria-label="Switch between light and dusk theme">🌙</button></nav>`);
document.body.insertAdjacentHTML("beforeend",
  `<footer><h2>Let's map something together ✿</h2><p>Open to Earth observation, geovisualisation and geospatial project work.</p><a class="btn" href="mailto:bhattaraibarsaa728@gmail.com">Email me</a><a class="btn alt" href="${F}">Figma portfolio</a><p class="hint">© 2026 Barsha Bhattarai</p></footer>`);

const root = document.documentElement, tb = document.getElementById("theme");
try { if (localStorage.getItem("theme") === "dusk") { root.dataset.theme = "dusk"; tb.textContent = "☀️"; } } catch (e) {}
tb.onclick = () => {
  const d = root.dataset.theme !== "dusk";
  root.dataset.theme = d ? "dusk" : "light";
  tb.textContent = d ? "☀️" : "🌙";
  try { localStorage.setItem("theme", d ? "dusk" : "light"); } catch (e) {}
};

const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
if (!still) {
  let last = 0;
  addEventListener("pointermove", e => {
    const n = Date.now(); if (n - last < 70) return; last = n;
    const s = document.createElement("span"); s.className = "sp";
    s.textContent = ["✦", "✿", "♡", "✧"][Math.floor(Math.random() * 4)];
    s.style.left = e.clientX + "px"; s.style.top = e.clientY + "px";
    s.style.color = ["#ff8fb8", "#b79cff", "#7fd6b4", "#ffb36b"][Math.floor(Math.random() * 4)];
    document.body.append(s); setTimeout(() => s.remove(), 900);
  });
}

function render(grid, chips, data) {
  if (!grid) return;
  data.forEach(p => {
    const c = document.createElement("button");
    c.className = "card"; c.dataset.cat = p[0]; c.setAttribute("aria-expanded", "false");
    c.innerHTML = `<span class="t">${p[0]} · ${p[2]}</span><h3>${p[1]}</h3><span class="more">${p[3]}${p[4] ? `<br><a href="${p[4]}" target="_blank" rel="noopener" onclick="event.stopPropagation()">Open project ✿</a>` : ""}</span>`;
    c.onclick = () => c.setAttribute("aria-expanded", c.getAttribute("aria-expanded") !== "true");
    grid.append(c);
  });
  ["All", ...new Set(data.map(p => p[0]))].forEach((n, i) => {
    const b = document.createElement("button");
    b.textContent = n; b.setAttribute("aria-pressed", i === 0);
    b.onclick = () => {
      chips.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      grid.querySelectorAll(".card").forEach(c => c.classList.toggle("hide", n !== "All" && c.dataset.cat !== n));
    };
    chips.append(b);
  });
}
render(document.getElementById("grid"), document.getElementById("chips"), WORK);
render(document.getElementById("pgrid"), document.getElementById("pchips"), PASSION);

const tabs = document.getElementById("tabs"), pills = document.getElementById("pills");
if (tabs) {
  const show = k => {
    tabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.textContent === k));
    pills.innerHTML = SKILLS[k].map(s => `<span>${s}</span>`).join("");
  };
  Object.keys(SKILLS).forEach(k => { const b = document.createElement("button"); b.textContent = k; b.onclick = () => show(k); tabs.append(b); });
  show("Mapping");
}

const cv = document.getElementById("map");
if (cv) {
  const cx = cv.getContext("2d"), G = 7, COL = ["#ff8fb8", "#b79cff", "#7fd6b4", "#ffb36b", "#7fc0ff"];
  const L = [...Array(14)].map((_, i) => i * .14 - .7);
  const E = [[], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[0, 3], [1, 2]], [[0, 2]], [[0, 3]], [[0, 3]], [[0, 2]], [[0, 1], [2, 3]], [[0, 1]], [[3, 1]], [[1, 2]], [[3, 2]], []];
  let W, H, cols, rows, f, mx = -1, my = -1, sx = -1, sy = -1, T = 0;
  const size = () => {
    const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = r.width * d; H = cv.height = r.height * d;
    cols = Math.ceil(r.width / (G * 3)) + 2; rows = Math.ceil(r.height / (G * 3)) + 2; f = new Float32Array(cols * rows);
  };
  const draw = () => {
    if (sx >= 0) { sx += (mx - sx) * .12; sy += (my - sy) * .12; }
    if (!still) T += .004;
    const s = W / (cols - 1), k = H / (rows - 1);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = i / cols * 6, y = j / rows * 4;
      let v = Math.sin(x * 1.3 + T) * .35 + Math.sin(y * 2.1 - T * .8 + x * .6) * .3 + Math.sin((x + y) * 1.7 + T * .5) * .25;
      if (sx >= 0) { const dx = (i * s - sx) / W * 5, dy = (j * k - sy) / H * 3; v += 1.1 * Math.exp(-(dx * dx + dy * dy) * 4); }
      f[j * cols + i] = v;
    }
    cx.clearRect(0, 0, W, H); cx.lineWidth = 2; cx.lineCap = "round";
    L.forEach((lv, li) => {
      cx.strokeStyle = COL[li % COL.length]; cx.globalAlpha = li % 3 === 0 ? .85 : .5; cx.beginPath();
      for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
        const a = f[j * cols + i], b = f[j * cols + i + 1], c = f[(j + 1) * cols + i + 1], d = f[(j + 1) * cols + i];
        const n = (a > lv) * 8 + (b > lv) * 4 + (c > lv) * 2 + (d > lv);
        for (const [e1, e2] of E[n]) {
          const p = e => e === 0 ? [i + (lv - a) / (b - a), j] : e === 1 ? [i + 1, j + (lv - b) / (c - b)] : e === 2 ? [i + (lv - d) / (c - d), j + 1] : [i, j + (lv - a) / (d - a)];
          const A = p(e1), B = p(e2); cx.moveTo(A[0] * s, A[1] * k); cx.lineTo(B[0] * s, B[1] * k);
        }
      }
      cx.stroke();
    });
    if (!still || sx >= 0) requestAnimationFrame(draw);
  };
  const pt = e => {
    const r = cv.getBoundingClientRect(), p = e.touches ? e.touches[0] : e, d = W / r.width;
    mx = (p.clientX - r.left) * d; my = (p.clientY - r.top) * d; if (sx < 0) { sx = mx; sy = my; }
  };
  addEventListener("pointermove", pt); addEventListener("touchmove", pt, { passive: true });
  addEventListener("resize", size); size(); draw();
}
