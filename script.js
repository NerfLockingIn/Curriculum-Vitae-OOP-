/* ============ EDIT YOUR DETAILS HERE ============ */
const CV = {
  name: "John Nerfe B. Pruta",
  firstName: "Nerfe",
  profession: "Web Developer",
  roles: ["Web Developer", "Programming Specialist"],
  summary: "BSIT student at the University of Northwestern Mindanao and a honor graduate of the Web Engineering program at Maple Ledger Academy in Toronto. Certified Web Engineer and Python Services Specialist, building web apps with React, Node.js, FastAPI and Python, backed by performance testing and code review. Ready to take on a developer role and deliver from day one.",
  about: "I am a humble and respectful BSIT student at the University of Northwestern Mindanao who values collaboration and empathy. I built a strong technical foundation through the Python Backend Development Program at Northern Lights Institute in Vancouver, BC (2022 to 2023), earning my Python Services Specialist certification with advanced skills in Python, FastAPI, testing and code review. I then completed the Web Engineering program at Maple Ledger Academy in Toronto, ON (2023 to 2024), where I ranked among the top students and earned my Certified Web Engineer certification, with strong skills in React, Node.js and performance testing. Today I continue sharpening these skills through my BSIT studies at UNM and through projects in HTML, CSS and JavaScript. I am eager to bring my technical expertise and people skills to my first developer role.",
  facts: [["Education", "BSIT, UNM, MLA"], ["Focus", "Web Development, Python Backend, Programming Specialist"], ["Technologies", "OCaml & Haskell, TypeScript, Kotlin, Python"]],
  email: "johnnerfe.pruta@nmsc.edu.ph",       // "you@example.com"
  github: "https://github.com/NerfLockingIn",      // "https://github.com/yourname"
  twitter: "https://x.com/JohnNerfePruta",
  instagram: "https://www.instagram.com/nerfdihh/",
  LinkedIn: "https://www.linkedin.com/in/john-nerfe-pruta-a6011b456/", 
  Facebook: "https://www.facebook.com/johnnerfe.pruta",
  resumeUrl: "",   // link to a PDF copy of your résumé
  // Each entry: { title: "", detail: "", url: "" }
  projects: [
    { title: "Rock Paper Scissors", demo: "rps", detail: "A quick game against the computer. First to 5 points wins. Built with HTML, CSS and JavaScript." },
    { title: "Calculator", demo: "calc", detail: "A basic calculator for adding, subtracting, multiplying, dividing and working out percentages. Built with HTML, CSS and JavaScript." }
  ],
  skills: [
    { title: "Programming & Web", icon: "code", items: ["Python (basic to intermediate)", "HTML / CSS basics", "JavaScript", "Basic Web Development"] },
    { title: "Hardware & IT Support", icon: "screen", items: ["Hardware", "Basic Computer Skills", "Equipment Troubleshooting"] },
    { title: "Frameworks & Testing", icon: "stack", items: ["React", "Node.js", "FastAPI", "Performance Testing", "Code Review"], sample: true },
    { title: "Work Habits", icon: "pulse", items: ["Teamwork", "Time Management", "Willingness to Learn"] }
  ],
  certifications: [
    { title: "Excellence Web Designing", detail: "Maple Ledger Academy, Computer System Servicing." },
    { title: "Highest honors", detail: "Maple Ledger Academy, Computer System Servicing." },
    { title: "Certified Web Engineer", detail: "Earned through the Web Engineering program at Maple Ledger Academy, 2024. Covers React, Node.js and performance testing.", sample: true },
    { title: "Python Services Specialist", detail: "Earned through the Python Backend program at Northern Lights Institute, 2023. Covers FastAPI, testing and code review.", sample: true },
    { title: "Developer of the Year", detail: "Maple Ledger Technologies, 2025. Top engineer among 120 developers.", sample: true }
  ],
  experience: [
    { title: "Web Developer, Maple Ledger Technologies (Toronto, ON)", detail: "2024 to 2025. Built React and Node.js dashboards for 40,000 users and cut page load time by 38%.", sample: true },
    { title: "Programming Specialist, Northern Lights Software (Vancouver, BC)", detail: "2023 to 2024. Wrote Python and FastAPI services that handled 1.2 million requests a day and led weekly code reviews.", sample: true },
    { title: "Junior Web Developer, Aurora Cloudworks (Montréal, QC)", detail: "2022 to 2023. Shipped 15 responsive pages in HTML, CSS and JavaScript and fixed accessibility issues site-wide.", sample: true }
  ],
  education: [
    { title: "BS Information Technology", detail: "University of Northwestern Mindanao (UNM), 2025 to Present" },
    { title: "Professional Certificate in Web Engineering", detail: "Maple Ledger Academy, Toronto, ON, 2023 to 2024. Led to the Certified Web Engineer certification.", sample: true },
    { title: "Python Backend Development Program", detail: "Northern Lights Institute, Vancouver, BC, 2022 to 2023. Led to the Python Services Specialist certification.", sample: true },
    { title: "Computer System Servicing", detail: "Sacred Heart Diocesan School, 2023 to 2025" },
    { title: "Information and Communication Technology", detail: "Sacred Heart Diocesan School, 2018 to 2023" }
  ]
};
/* ===== */

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)");
function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
}

/* ---------- content ---------- */
$$("[data-cv]").forEach(n => n.textContent = CV[n.dataset.cv]);

const SECTIONS = [["home","Home"],["about","About"],["projects","Projects"],["skills","Skills"],["certifications","Certifications"],["education","Education"],["contact","Contact"]];
SECTIONS.forEach(([id, label]) => {
  const b = el("button", { className: "dmc", type: "button", textContent: label });
  b.dataset.go = id; b.dataset.title = label;
  $("#links").append(el("li", {}, b));
});

const EMPTY = {
  projects: [["Project name", "What it does, your part in it, and the stack."], ["Project name", "A live link or repository helps a reviewer."], ["Project name", "A thesis or capstone fits well here."]],
  skills: [["Skill area", "The tools and technologies you use in it."], ["Skill area", "Where you used it, such as a project or class."]],
  certifications: [["Certificate title", "Issuer and the month you earned it."], ["Certificate title", "Add a verification link if there is one."]],
  education: [["Degree or program", "School and years attended."]],
  experience: [["Role or internship", "Company, dates, and what you delivered."]]
};
const ICONS = {
  code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
  screen: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4"/>',
  print: '<path d="M6 9V3h12v6M6 18H4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2"/><rect x="6" y="14" width="12" height="7"/>',
  pulse: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  stack: '<path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5"/>'
};
function skillCard({ title, icon, items, sample }) {
  const ico = el("span", { className: "sk-ico" });
  ico.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[icon]}</svg>`;
  return el("article", { className: "sk" },
    el("div", { className: "sk-head" }, ico, el("h3", { textContent: title }), ...(sample ? [el("span", { className: "tag", textContent: "Sample" })] : []), el("span", { className: "sk-n", textContent: String(items.length).padStart(2, "0") })),
    el("div", { className: "chips" }, ...items.map(t => el("span", { className: "chip", textContent: t }))));
}
CV.facts.forEach(([k, v]) => $("#facts").append(el("div", { className: "fact" }, el("span", { textContent: k }), el("b", { textContent: v }))));
CV.skills.forEach(k => $("#g-skills").append(skillCard(k)));
$("#g-skills").className = "skills";
function card({ title, detail, url }, tag) {
  const c = el("article", { className: "card" + (tag === "To be filled in" ? " empty" : "") },
    el("span", { className: "tag", textContent: tag }), el("h3", { textContent: title }), el("p", { textContent: detail }));
  if (url) c.append(el("a", { className: "dmc", href: url, target: "_blank", rel: "noopener", textContent: "View" }));
  return c;
}
/* ---------- playable projects ---------- */
const DEMOS = {
  rps() {
    const MOVES = ["Rock", "Paper", "Scissors"], BEATS = { Rock: "Scissors", Paper: "Rock", Scissors: "Paper" }, GOAL = 5;
    let you = 0, cpu = 0, over = false;
    const youScore = el("b", { textContent: "0" }), cpuScore = el("b", { textContent: "0" });
    const msg = el("p", { className: "msg", textContent: "Make your move. First to " + GOAL + " wins." });
    msg.setAttribute("aria-live", "polite");
    const picks = el("div", { className: "picks" });
    const lock = locked => picks.querySelectorAll("button").forEach(b => b.disabled = locked);
    MOVES.forEach(m => picks.append(el("button", { className: "dmc", type: "button", textContent: m, onclick() {
      if (over) return;
      const c = MOVES[Math.floor(Math.random() * 3)];
      let verdict = "Draw.";
      if (c !== m) { if (BEATS[m] === c) { you++; verdict = "You win this round!"; } else { cpu++; verdict = "CPU wins this round."; } }
      youScore.textContent = you; cpuScore.textContent = cpu;
      msg.textContent = `You: ${m}. CPU: ${c}. ${verdict}`;
      if (you === GOAL || cpu === GOAL) { over = true; lock(true); msg.textContent += you === GOAL ? " You win the match!" : " CPU wins the match."; }
    } })));
    const reset = el("button", { className: "dmc", type: "button", textContent: "Reset", onclick() {
      you = cpu = 0; over = false; lock(false);
      youScore.textContent = cpuScore.textContent = "0";
      msg.textContent = "Make your move. First to " + GOAL + " wins.";
    } });
    return el("div", { className: "demo" },
      el("p", { className: "how", textContent: "How to play: pick Rock, Paper or Scissors. Rock beats Scissors, Scissors beats Paper, and Paper beats Rock." }),
      el("div", { className: "scores" }, el("span", {}, "You", youScore), el("span", {}, "CPU", cpuScore)),
      picks, msg, reset);
  },
  calc() {
    const OPS = { "+": (a, b) => a + b, "−": (a, b) => a - b, "×": (a, b) => a * b, "÷": (a, b) => a / b };
    const NAMES = { "⌫": "Backspace", "÷": "Divide", "×": "Multiply", "−": "Subtract", "+": "Add", "=": "Equals", "C": "Clear", "±": "Plus or minus", "%": "Percent", ".": "Decimal point" };
    const fmt = n => Number.isFinite(n) ? String(+n.toPrecision(12)) : "Error";
    let cur = "0", acc = 0, op = null, fresh = true;
    const hist = el("small", { textContent: "\u00a0" }), out = el("output", { textContent: "0" });
    const show = h => { out.textContent = cur; hist.textContent = h || (op ? fmt(acc) + " " + op : "\u00a0"); };
    function press(k) {
      if (cur === "Error") { cur = "0"; acc = 0; op = null; fresh = true; }
      let h = "";
      if (/^\d$/.test(k)) { if (fresh || cur === "0") cur = k; else if (cur.length < 12) cur += k; fresh = false; }
      else if (k === ".") { if (fresh) { cur = "0."; fresh = false; } else if (!cur.includes(".")) cur += "."; }
      else if (k in OPS) {
        acc = op && !fresh ? OPS[op](acc, +cur) : +cur;
        if (!Number.isFinite(acc)) { cur = "Error"; op = null; } else { op = k; cur = fmt(acc); }
        fresh = true;
      }
      else if (k === "=") { if (op) { const b = +cur, r = OPS[op](acc, b); h = fmt(acc) + " " + op + " " + fmt(b) + " ="; cur = fmt(r); op = null; fresh = true; } }
      else if (k === "C") { cur = "0"; acc = 0; op = null; fresh = true; }
      else if (k === "⌫") { if (!fresh) { cur = cur.slice(0, -1); if (cur === "" || cur === "-") cur = "0"; } }
      else if (k === "±") { if (cur !== "0") cur = cur.startsWith("-") ? cur.slice(1) : "-" + cur; }
      else if (k === "%") { cur = fmt(+cur / 100); fresh = true; }
      show(h);
    }
    const keys = el("div", { className: "keys" });
    ["C","⌫","%","÷","7","8","9","×","4","5","6","−","1","2","3","+","±","0",".","="].forEach(k => {
      const b = el("button", { className: "key" + (k in OPS ? " op" : "") + (k === "=" ? " eq" : ""), type: "button", textContent: k, onclick: () => press(k) });
      if (NAMES[k]) b.setAttribute("aria-label", NAMES[k]);
      keys.append(b);
    });
    const box = el("div", { className: "calc", tabIndex: 0 }, el("div", { className: "screen" }, hist, out), keys);
    box.setAttribute("role", "group"); box.setAttribute("aria-label", "Calculator");
    const KEYMAP = { "*": "×", "/": "÷", "-": "−", Enter: "=", Backspace: "⌫", Escape: "C" };
    box.addEventListener("keydown", e => {
      if (e.target !== box) return;
      const k = KEYMAP[e.key] || e.key;
      if (/^[\d.+−×÷=C⌫%]$/.test(k)) { e.preventDefault(); press(k); }
    });
    return el("div", { className: "demo" },
      el("p", { className: "how", textContent: "How to use: tap the keys, or click the display area and type on your keyboard. Enter gives the answer, Backspace deletes, Esc clears." }),
      box);
  }
};
for (const key of Object.keys(EMPTY).filter(k => k !== "skills")) {
  const grid = $("#g-" + key);
  const label = { projects: "Project", certifications: "Certification", education: "Education", experience: "Experience" }[key];
  if (CV[key].length) CV[key].forEach(item => { const c = card(item, item.todo ? "To be filled in" : item.sample ? "Sample " + label : label); if (item.demo) c.append(DEMOS[item.demo]()); grid.append(c); });
  else EMPTY[key].forEach(([title, detail]) => grid.append(card({ title, detail }, "To be filled in")));
}

async function copy(text, button, source) {
  const old = button.textContent;
  try { await navigator.clipboard.writeText(text); button.textContent = "Copied"; }
  catch { const r = document.createRange(); r.selectNodeContents(source); getSelection().removeAllRanges(); getSelection().addRange(r); button.textContent = "Selected, now copy"; }
  setTimeout(() => button.textContent = old, 1800);
}
[["Email", CV.email, "Add your email"], ["GitHub", CV.github, "Add your GitHub link"], ["Twitter / X", CV.twitter, "Add your X link"], ["Instagram", CV.instagram, "Add your Instagram link"], ["LinkedIn", CV.LinkedIn, "Add your LinkedIn link"], ["Facebook", CV.Facebook, "Add your Facebook link"]].forEach(([label, value, hint]) => {
  const text = el("strong", { textContent: value || hint });
  const row = el("div", { className: "line-item" }, el("div", {}, el("span", { textContent: label }), text));
  if (value) {
    const actions = el("div", { className: "tools" });
    const c = el("button", { className: "dmc", type: "button", textContent: "Copy" });
    c.addEventListener("click", () => copy(value, c, text));
    actions.append(c, el("a", { className: "dmc blood", target: "_blank", rel: "noopener", href: label === "Email" ? "mailto:" + value : value, textContent: "Open" }));
    row.append(actions);
  }
  $("#contacts").append(row);
});

$$("[data-link]").forEach(b => {
  const url = b.dataset.link === "email" ? CV.email && "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(CV.email) : CV.github;
  if (url) b.addEventListener("click", () => open(url, "_blank", "noopener"));
  else { b.dataset.go = "contact"; b.dataset.title = b.getAttribute("aria-label"); }
});

/* ---------- résumé sheet ---------- */
const sheet = $("#resume"), body = $("#resume-body");
const part = (h, t) => body.append(el("h3", { textContent: h }), el("p", { textContent: t }));
part("Profile", CV.summary);
const done = k => CV[k].filter(i => !i.todo);
if (done("education").length) part("Education", done("education").map(i => i.title + (i.sample ? " [sample]" : "") + ", " + i.detail).join("; "));
for (const [h, k] of [["Experience","experience"],["Projects","projects"],["Certifications","certifications"]])
  if (done(k).length) part(h, done(k).map(i => i.title + (i.sample ? " [sample]" : "") + ": " + i.detail).join("; "));
part("Skills", CV.skills.map(k => k.title + (k.sample ? " [sample]" : "") + ": " + k.items.join(", ")).join("; "));
if (CV.email || CV.github) part("Contact", [CV.email, CV.github].filter(Boolean).join("  |  "));
if (CV.resumeUrl) { $("#pdf-link").href = CV.resumeUrl; $("#pdf-link").hidden = false; }
$("#copy-resume").addEventListener("click", e => copy([CV.name, CV.profession, ...[...body.children].map(n => n.textContent)].join("\n"), e.currentTarget, body));
$("#close-resume").addEventListener("click", () => sheet.close());
sheet.addEventListener("click", e => { if (e.target === sheet) sheet.close(); });

/* ---------- brightness ---------- */
const STOPS = {
  dark:  [{bg:[5,3,5],   panel:[16,10,13], ink:[242,233,220], muted:[190,176,174], accent:[255,56,68],  line:[92,40,48],  veil:.74, art:.8},
          {bg:[50,42,47], panel:[63,52,59], ink:[253,247,238], muted:[224,212,208], accent:[255,112,112], line:[140,92,100], veil:.46, art:1.15}],
  light: [{bg:[188,178,172], panel:[203,194,187], ink:[18,9,11], muted:[48,33,36], accent:[108,3,15],  line:[112,82,82],  veil:.78, art:1},
          {bg:[248,243,235], panel:[255,252,247], ink:[26,15,17], muted:[86,66,69], accent:[162,10,28], line:[198,170,164], veil:.84, art:1.15}]
};
const slider = $("#bright");
let level = 18;
function setLight(v, save = true) {
  level = Math.max(0, Math.min(100, Number(v)));
  const mode = level < 50 ? "dark" : "light";
  const t = mode === "dark" ? level / 49 : (level - 50) / 50;
  const [a, b] = STOPS[mode], root = document.documentElement;
  for (const k of Object.keys(a)) {
    const mix = (x, y) => x + (y - x) * Math.min(1, Math.max(0, t));
    root.style.setProperty("--" + k, Array.isArray(a[k]) ? `rgb(${a[k].map((x, i) => Math.round(mix(x, b[k][i]))).join(",")})` : mix(a[k], b[k]).toFixed(3));
  }
  root.style.colorScheme = mode;
  root.dataset.mode = mode;
  slider.value = level;
  $("#bright-out").textContent = level + "%";
  if (save) try { localStorage.setItem("cv-brightness", level); } catch {}
}
let saved = null;
try { saved = localStorage.getItem("cv-brightness"); } catch {}
setLight(saved ?? (document.documentElement.dataset.theme === "light" ? 88 : 18), false);
new MutationObserver(() => setLight(document.documentElement.dataset.theme === "light" ? 88 : 18, false))
  .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
slider.addEventListener("input", () => setLight(slider.value));

/* ---------- menus ---------- */
function toggle(button, open) {
  button.setAttribute("aria-expanded", open);
  if (button.id === "lamp-btn") $("#lamp").hidden = !open; else $("#menu").classList.toggle("open", open);
}
const lampBtn = $("#lamp-btn"), menuBtn = $("#menu-btn");
document.addEventListener("keydown", e => { if (e.key === "Escape") { toggle(lampBtn, false); toggle(menuBtn, false); } });

/* ---------- effects: slashes, red orbs, muzzle flash ---------- */
const canvas = $("#fx"), ctx = canvas.getContext("2d");
let parts = [], running = false;
function size() {
  const d = devicePixelRatio || 1;
  canvas.width = innerWidth * d; canvas.height = innerHeight * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
}
size(); addEventListener("resize", size);
function strike(x, y, width) {
  if (calm.matches) return;
  const now = performance.now(), len = Math.min(340, Math.max(130, width * 1.5));
  parts.push({ type: "slash", x, y, len, angle: -.52, born: now, life: 300 });
  parts.push({ type: "slash", x, y, len: len * .8, angle: .46, born: now + 70, life: 280 });
  parts.push({ type: "flash", x, y, born: now, life: 110 });
  for (let i = 0; i < 14; i++) {
    const a = Math.random() * Math.PI * 2, s = 2 + Math.random() * 5;
    parts.push({ type: "orb", x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, r: 2.5 + Math.random() * 3.5, born: now, life: 550 + Math.random() * 350 });
  }
  if (!running) { running = true; requestAnimationFrame(draw); }
}
function draw(now) {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(p => now - p.born < p.life);
  for (const p of parts) {
    const t = (now - p.born) / p.life;
    if (t < 0) continue;
    ctx.save();
    ctx.shadowColor = "#ff1830";
    if (p.type === "slash") {
      ctx.translate(p.x, p.y); ctx.rotate(p.angle);
      const head = -p.len / 2 + p.len * Math.min(1, t * 2.2), tail = -p.len / 2 + p.len * Math.max(0, t * 1.8 - .8), mid = (head + tail) / 2;
      ctx.shadowBlur = 18; ctx.fillStyle = "#fff6f2";
      ctx.beginPath(); ctx.moveTo(tail, 0); ctx.lineTo(mid, -4.5); ctx.lineTo(head, 0); ctx.lineTo(mid, 4.5); ctx.fill();
    } else if (p.type === "vslash") {
      ctx.translate(p.x, p.y); ctx.rotate(p.angle);
      const half = p.len / 2 * Math.min(1, t * 3), g = ctx.createLinearGradient(-half, 0, half, 0);
      g.addColorStop(0, "rgba(120,190,255,0)"); g.addColorStop(.5, "#ffffff"); g.addColorStop(1, "rgba(120,190,255,0)");
      ctx.globalAlpha = 1 - Math.max(0, (t - .3) / .7); ctx.shadowColor = "#2f8cff"; ctx.shadowBlur = 18; ctx.fillStyle = g;
      const w = p.w * (1 - t * .7);
      ctx.beginPath(); ctx.moveTo(-half, 0); ctx.lineTo(0, -w); ctx.lineTo(half, 0); ctx.lineTo(0, w); ctx.fill();
    } else if (p.type === "shard") {
      p.x += p.vx; p.y += p.vy; p.vy += .12; p.rot += p.vr;
      ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.globalAlpha = 1 - t; ctx.shadowColor = "#2f8cff"; ctx.shadowBlur = 10; ctx.fillStyle = "#bfe0ff";
      ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.lineTo(p.s * .45, p.s * .6); ctx.lineTo(-p.s * .35, p.s * .4); ctx.fill();
    } else if (p.type === "flash") {
      ctx.translate(p.x, p.y); ctx.globalAlpha = 1 - t; ctx.fillStyle = "#ffe3a8"; ctx.shadowBlur = 24;
      ctx.beginPath();
      for (let i = 0; i < 16; i++) { const r = i % 2 ? 8 : 34, a = i * Math.PI / 8; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      ctx.fill();
    } else {
      p.x += p.vx; p.y += p.vy; p.vy += .2; p.vx *= .98;
      ctx.globalAlpha = 1 - t * t; ctx.shadowBlur = 12; ctx.fillStyle = "#e0101f";
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
      ctx.fillStyle = "#ffb9b0"; ctx.beginPath(); ctx.arc(p.x - p.r * .3, p.y - p.r * .3, p.r * .35, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
  if (parts.length) requestAnimationFrame(draw);
  else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
}

/* ---------- style rank ---------- */
const RANKS = [["D","Dismal"],["C","Crazy"],["B","Badass"],["A","Apocalyptic"],["S","Savage!"],["SS","Sick Skills!!"],["SSS","Smokin' Sexy Style!!"]];
const meter = $("#style-meter");
let points = 0, last = 0, ticking = false, shown = -1;

/* ---------- SSS voice line ----------
   Put the audio file in the same folder as index.html. It plays once each time the style meter reaches SSS.
   To play only part of the file, set the start and end in seconds (END = 0 plays to the end of the file). */
const JACKPOT_SRC = "assets/Jackpot.mp3";
const JACKPOT_START = 0;
const JACKPOT_END = 0;
const JACKPOT_VOLUME = 0.9;
const jackpot = new Audio(JACKPOT_SRC);
jackpot.preload = "auto";
jackpot.volume = JACKPOT_VOLUME;
let jackpotAt = -1e9, jackpotStop = 0, jackpotFade = 0;
/* Safari/iOS only allows a sound to start later if it was started once during a tap or key press,
   so the first interaction quietly "unlocks" it. */
function unlockJackpot() {
  removeEventListener("pointerdown", unlockJackpot);
  removeEventListener("keydown", unlockJackpot);
  jackpot.muted = true;
  jackpot.play().then(() => { jackpot.pause(); jackpot.currentTime = 0; }).catch(() => {}).finally(() => { jackpot.muted = false; });
}
addEventListener("pointerdown", unlockJackpot);
addEventListener("keydown", unlockJackpot);
function fadeOutJackpot() {
  let n = 0;
  jackpotFade = setInterval(() => {
    jackpot.volume = Math.max(0, JACKPOT_VOLUME * (1 - ++n / 10));
    if (n >= 10) { clearInterval(jackpotFade); jackpot.pause(); jackpot.volume = JACKPOT_VOLUME; }
  }, 30);
}
function playJackpot(now) {
  if (now - jackpotAt < 4000) return;   // don't repeat if the rank flickers around SSS
  jackpotAt = now;
  clearTimeout(jackpotStop); clearInterval(jackpotFade);
  try {
    jackpot.volume = JACKPOT_VOLUME;
    jackpot.currentTime = JACKPOT_START;
    jackpot.play().catch(() => {});
    if (JACKPOT_END > JACKPOT_START) jackpotStop = setTimeout(fadeOutJackpot, (JACKPOT_END - JACKPOT_START) * 1000 - 300);
  } catch {}
}
function combo() {
  points = Math.min(7.6, points + 1.1);
  if (!ticking) { ticking = true; last = performance.now(); requestAnimationFrame(tick); }
}
function tick(now) {
  points -= (now - last) / 1000 * .55; last = now;
  if (points <= 0) { points = 0; ticking = false; shown = -1; meter.hidden = true; return; }
  const i = Math.max(0, Math.min(6, Math.ceil(points) - 2));
  meter.hidden = false;
  if (i !== shown) {
    const was = shown; shown = i;
    if (i === 6 && was !== 6) playJackpot(now);
    meter.querySelector("b").textContent = RANKS[i][0];
    meter.querySelector("span").textContent = RANKS[i][1];
    meter.classList.remove("bump"); void meter.offsetWidth; meter.classList.add("bump");
  }
  meter.querySelector(".gauge i").style.transform = `scaleX(${Math.min(1, points - Math.floor(points) || 1)})`;
  requestAnimationFrame(tick);
}

/* ---------- title card ---------- */
const title = $("#card");
function announce(big, small) {
  if (calm.matches) return;
  title.querySelector("b").textContent = big;
  title.querySelector("small").textContent = small;
  title.classList.remove("go"); void title.offsetWidth; title.classList.add("go");
}
title.addEventListener("animationend", e => { if (e.target.tagName === "B") title.classList.remove("go"); });

/* ---------- one click handler for every control ---------- */
const wipe = $("#wipe"), VIEWS = SECTIONS.map(([id]) => document.getElementById(id));
let current = "home", busy = false;
function view(id, first = false) {
  current = id;
  VIEWS.forEach(v => v.hidden = v.id !== id);
  const v = document.getElementById(id);
  v.classList.remove("view-in"); void v.offsetWidth; v.classList.add("view-in");
  scrollTo(0, 0);
  $$("#links .dmc").forEach(b => b.setAttribute("aria-current", b.dataset.go === id));
  if (id === "home" && !first) playRole();
}
function go(id, push = true) {
  if (id === current || busy) return;
  if (push) try { history.pushState(null, "", "#" + id); } catch {}
  if (calm.matches) return view(id);
  busy = true;
  wipe.classList.remove("go"); void wipe.offsetWidth; wipe.classList.add("go");
  setTimeout(() => view(id), 360);
  setTimeout(() => { wipe.classList.remove("go"); busy = false; }, 880);
}
function jump(id, big, small) {
  if (id === current || busy) return;
  announce(big, small);
  go(id);
}
addEventListener("popstate", () => {
  const id = location.hash.slice(1) || "home";
  if (VIEWS.some(v => v.id === id)) go(id, false);
});
document.addEventListener("click", e => {
  const b = e.target.closest(".dmc, .brand");
  if (!e.target.closest("#lamp, #lamp-btn")) toggle(lampBtn, false);
  if (!b) return;
  const box = b.getBoundingClientRect();
  const x = e.clientX || box.left + box.width / 2, y = e.clientY || box.top + box.height / 2;
  b.classList.remove("struck"); void b.offsetWidth; b.classList.add("struck");
  setTimeout(() => b.classList.remove("struck"), 360);
  if (!sheet.open) { strike(x, y, box.width); combo(); callout(x, y, b); }

  if (b === lampBtn) toggle(lampBtn, lampBtn.getAttribute("aria-expanded") !== "true");
  if (b === menuBtn) toggle(menuBtn, menuBtn.getAttribute("aria-expanded") !== "true");
  if (b.dataset.level) setLight(b.dataset.level);
  if (b.dataset.go) { toggle(menuBtn, false); jump(b.dataset.go, b.dataset.title, "Mission Start"); }
  if (b.hasAttribute("data-hire")) jump("contact", "Jackpot!", "Let's work together");
  if (b.hasAttribute("data-resume")) sheet.showModal();
});

/* ---------- Vergil's dimensional slash reveals the role ---------- */
const role = $("#role");
role.append(el("span", { className: "sr", textContent: CV.roles.join(" and ") }));
CV.roles.forEach((r, i) => {
  const text = (i ? "& " : "") + r;
  const cut = el("span", { className: "cut" });
  cut.dataset.dir = i % 2 ? "fall" : "rise";
  const a = el("span", { className: "half a", textContent: text }), b = el("span", { className: "half b", textContent: text });
  a.setAttribute("aria-hidden", "true"); b.setAttribute("aria-hidden", "true");
  cut.append(a, b, el("i", { className: "blade" }));
  role.append(cut);
});
const SLOPE = Math.tan(16 * Math.PI / 180);
function aim(cut) {
  const W = cut.offsetWidth, H = cut.offsetHeight, pad = 36, dir = cut.dataset.dir === "rise" ? -1 : 1;
  const y = x => H / 2 + dir * SLOPE * (x - W / 2), x0 = -pad, x1 = W + pad, y0 = y(x0), y1 = y(x1);
  cut.querySelector(".a").style.clipPath = `polygon(${x0}px ${-pad}px,${x1}px ${-pad}px,${x1}px ${y1}px,${x0}px ${y0}px)`;
  cut.querySelector(".b").style.clipPath = `polygon(${x0}px ${y0}px,${x1}px ${y1}px,${x1}px ${H + pad}px,${x0}px ${H + pad}px)`;
  const blade = cut.querySelector(".blade");
  blade.style.left = x0 + "px"; blade.style.top = y0 + "px";
  blade.style.width = Math.hypot(x1 - x0, y1 - y0) + "px";
  blade.style.setProperty("--ba", Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + "deg");
}
function dimension(cut) {
  if (calm.matches) return;
  const r = cut.getBoundingClientRect(), now = performance.now();
  const angle = (cut.dataset.dir === "rise" ? -16 : 16) * Math.PI / 180, cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  parts.push({ type: "vslash", x: cx, y: cy, len: Math.max(560, r.width * 2.2), w: 3.2, angle, born: now, life: 520 });
  parts.push({ type: "vslash", x: cx + 6, y: cy + 8, len: Math.max(380, r.width * 1.5), w: 1.6, angle: angle * 1.25, born: now + 60, life: 460 });
  for (let i = 0; i < 16; i++) {
    const along = (Math.random() - .5) * r.width;
    parts.push({ type: "shard", x: cx + along * Math.cos(angle), y: cy + along * Math.sin(angle) + (Math.random() - .5) * 10,
      vx: (Math.random() - .5) * 4, vy: -Math.random() * 3 - .5, rot: Math.random() * 6, vr: (Math.random() - .5) * .3,
      s: 5 + Math.random() * 9, born: now, life: 650 + Math.random() * 400 });
  }
  if (!running) { running = true; requestAnimationFrame(draw); }
}
function playRole() {
  $$(".cut").forEach((cut, i) => {
    aim(cut);
    if (calm.matches) { cut.querySelectorAll(".half").forEach(h => h.style.opacity = 1); return; }
    const delay = .3 + i * .75;
    cut.style.setProperty("--delay", delay + "s");
    cut.classList.remove("go"); void cut.offsetWidth; cut.classList.add("go");
    setTimeout(() => dimension(cut), delay * 1000 + 30);
  });
}
Promise.race([
  Promise.all([document.fonts.load('400 40px "Pirata One"'), document.fonts.load('800 20px "Cinzel"')]),
  new Promise(r => setTimeout(r, 3000))
]).then(() => window.bootOpen || calm.matches || !$("#boot") ? playRole() : addEventListener("bootopen", () => setTimeout(playRole, 250), { once: true }));
const reaim = () => $$(".cut").forEach(aim);
addEventListener("resize", reaim);
document.fonts.addEventListener("loadingdone", reaim);

/* ---------- a Devil May Cry line for every click ---------- */
const CALLS = ["Stylish!", "Jackpot!", "Showtime!", "Let's rock, baby!", "Not bad!", "Crazy!", "Motivated!", "Devil Trigger!", "Rebellion!", "Ebony & Ivory!", "Royal Guard!", "Judgment Cut!"];
const SPECIFIC = { "Resume": "Stylish!" };
let lastCall = "";
function callout(x, y, b) {
  if (calm.matches) return;
  let text = b.id === "lamp-btn" ? "Devil Trigger!" : SPECIFIC[b.textContent.trim()];
  if (!text) do text = CALLS[Math.floor(Math.random() * CALLS.length)]; while (text === lastCall);
  lastCall = text;
  const n = el("div", { className: "callout", textContent: text });
  n.style.left = Math.min(innerWidth - 110, Math.max(110, x)) + "px";
  n.style.top = Math.max(40, y - 24) + "px";
  n.style.setProperty("--tilt", (Math.random() * 16 - 8).toFixed(1) + "deg");
  document.body.append(n);
  n.addEventListener("animationend", () => n.remove());
}
/* ---------- wall stickers: click a band to see one of its songs ---------- */
const SONGS = {"My Chemical Romance": ["Welcome to the Black Parade", "Helena", "I'm Not Okay (I Promise)", "Teenagers", "Famous Last Words", "Dead!", "The Ghost of You", "Cancer", "Sing", "Na Na Na (Na Na Na Na Na Na Na Na Na)", "Mama", "Disenchanted", "Thank You for the Venom", "Vampires Will Never Hurt You", "Cemetery Drive", "Planetary (GO!)", "Summertime", "Skylines and Turnstiles", "This Is How I Disappear", "Demolition Lovers", "Our Lady of Sorrows", "Early Sunsets Over Monroeville", "Sleep"], "Pierce the Veil": ["King for a Day", "Bulls in the Bronx", "Caraphernelia", "Hold On Till May", "The Divine Zero", "Texas Is Forever", "Props & Mayhem", "Today I Say Goodbye", "She Takes Me High", "Million Dollar Houses (The Painter)", "Hell Above", "Circus in the Sky", "Dive In", "Chemical Kids and Mechanical Brides", "A Match into Water", "Stained Glass Eyes and Colorful Tears", "Fast Times at Ridgemont High", "Southern Constellations", "Besitos"], "Linkin Park": ["In the End", "Numb", "Crawling", "Faint", "Papercut", "One Step Closer", "Breaking the Habit", "Somewhere I Belong", "Bleed It Out", "Leave Out All the Rest", "Valentine's Day", "Easier to Run", "From the Inside", "Lying from You", "Castle of Glass"], "Evanescence": ["Bring Me to Life", "My Immortal", "Going Under", "Everybody's Fool", "Call Me When You're Sober", "Lithium", "Haunted", "Tourniquet", "Lacrymosa", "Imaginary", "Taking Over Me", "My Heart Is Broken", "Sweet Sacrifice", "Whisper"], "Paramore": ["Misery Business", "Ain't It Fun", "Still Into You", "Decode", "The Only Exception", "Hard Times", "Crushcrushcrush", "Brick by Boring Brick", "Playing God", "Fake Happy", "Told You So", "That's What You Get", "Let the Flames Begin", "Pressure"], "Slipknot": ["Duality", "Wait and Bleed", "Psychosocial", "Before I Forget", "Snuff", "Spit It Out", "People = Shit", "Vermilion", "Dead Memories", "Unsainted", "Left Behind", "Surfacing", "Gently", "Prosthetics"], "Fall Out Boy": ["Sugar, We're Goin Down", "Dance, Dance", "Thnks fr th Mmrs", "This Ain't a Scene, It's an Arms Race", "Centuries", "Uma Thurman", "Immortals", "Young Volcanoes", "The Phoenix", "Saturday", "Hum Hallelujah", "I Don't Care", "Alone Together", "Love from the Other Side"], "Green Day": ["Basket Case", "American Idiot", "Boulevard of Broken Dreams", "Good Riddance (Time of Your Life)", "Wake Me Up When September Ends", "Holiday", "When I Come Around", "Longview", "Welcome to Paradise", "Jesus of Suburbia", "Brain Stew", "Jaded", "St. Jimmy", "Whatsername"], "Bring Me The Horizon": ["Can You Feel My Heart", "Drown", "Throne", "Happy Song", "Sleepwalking", "Shadow Moses", "Follow You", "Mantra", "Avalanche", "Doomed", "Diamonds Aren't Forever", "It Never Ends", "The House of Wolves", "Parasite Eve", "Teardrops", "Kingslayer"], "Deftones": ["My Own Summer (Shove It)", "Change (In the House of Flies)", "Be Quiet and Drive (Far Away)", "Digital Bath", "Hexagram", "Knife Prty", "Passenger", "Minerva", "Cherry Waves", "Diamond Eyes", "Rosemary", "Feiticeira", "Around the Fur", "Rocket Skates"]};
const lastSong = {};
let songNote = null;
$$(".sticker").forEach(sticker => sticker.addEventListener("click", () => {
  const band = sticker.textContent.trim(), list = SONGS[band];
  let song;
  do song = list[Math.floor(Math.random() * list.length)]; while (song === lastSong[band]);
  lastSong[band] = song;
  const r = sticker.getBoundingClientRect(), x = r.left + r.width / 2, above = r.top > 100;
  strike(x, r.top + r.height / 2, r.width);
  if (songNote) songNote.remove();
  const note = songNote = el("div", { className: "song", role: "status" }, el("small", { textContent: band }), el("b", { textContent: "\u266a " + song }));
  note.style.left = Math.min(innerWidth - 170, Math.max(170, x)) + "px";
  note.style.top = (above ? r.top - 10 : r.bottom + 10) + "px";
  note.style.translate = above ? "-50% -100%" : "-50% 0";
  document.body.append(note);
  setTimeout(() => note.remove(), 3200);
}));
view("home", true);

/* ---------- loading screen ---------- */
{
  const boot = $("#boot");
  const reenter = () => { const v = document.getElementById(current); v.classList.remove("view-in"); void v.offsetWidth; v.classList.add("view-in"); };
  const hideBoot = () => setTimeout(() => {
    boot.classList.add("done"); window.bootOpen = true; dispatchEvent(new Event("bootopen"));
    setTimeout(reenter, 250);
    setTimeout(() => boot.remove(), 1300);
  }, Math.max(0, 3800 - performance.now()));
  if (boot) document.readyState === "complete" ? hideBoot() : addEventListener("load", hideBoot, { once: true });

  /* percentage counter: follows the same 3.8s minimum the screen is held for, but stops at 95%
     until the page has really finished loading, then reaches 100% as the screen opens */
  if (boot) {
    const MIN = 3800;
    let loaded = document.readyState === "complete";
    addEventListener("load", () => { loaded = true; }, { once: true });
    const num = el("b", { textContent: "0%" });
    const meter = el("div", { className: "pct" }, el("i"), num);
    $("#boot .boot-in").append(meter);
    const frame = () => {
      const timed = Math.min(performance.now() / MIN, 1) * 100;
      const p = loaded ? timed : Math.min(timed, 95);
      num.textContent = Math.floor(p) + "%";
      meter.style.setProperty("--p", p / 100);
      if (p < 100 && boot.isConnected) requestAnimationFrame(frame);
    };
    frame();
  }
}
