import { writeFileSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const dump = spawnSync(
  process.execPath,
  ["--experimental-strip-types", "--no-warnings", "-e", `
    import { CARDS, SUBJECTS, YIELDS } from "./src/data/cards.ts";
    process.stdout.write(JSON.stringify({ CARDS, SUBJECTS, YIELDS }));
  `],
  { cwd: "/workspace", encoding: "utf8", maxBuffer: 20_000_000 },
);

if (dump.status !== 0) {
  console.error(dump.stderr);
  process.exit(dump.status ?? 1);
}

const data = dump.stdout;
const fav = readFileSync("/workspace/public/favicon.svg", "utf8");
const favB64 = Buffer.from(fav).toString("base64");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Yield Deck</title>
  <meta name="description" content="Flip through high-yield MCAT equations — chemistry, physics, and biochem." />
  <meta name="theme-color" content="#111318" />
  <link rel="icon" href="data:image/svg+xml;base64,${favB64}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,650;1,6..72,500&family=Source+Sans+3:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex.min.css" />
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex.min.js"></script>
  <style>
    :root {
      --bg: #111318; --surface: #1a1e27; --surface-2: #232833;
      --paper: #f4ead8; --paper-edge: #e4d5b8; --ink: #1b1712; --ink-soft: #4a433a;
      --fg: #ece6d9; --muted: #9a9284; --primary: #d4a054; --primary-fg: #1b1712;
      --accent: #c45c3e; --sage: #6d8f7a; --border: #2a303c;
      --high: #c45c3e; --mid: #d4a054; --low: #6d8f7a; --conceptual: #7f9bb8; --rare: #8a7f96;
      --font-display: "Newsreader", Palatino, serif;
      --font-sans: "Source Sans 3", "Segoe UI", system-ui, sans-serif;
    }
    * { box-sizing: border-box; }
    html, body { margin: 0; min-height: 100%; }
    body {
      background: var(--bg);
      background-image:
        radial-gradient(1200px 600px at 70% -10%, rgba(212,160,84,.12), transparent 55%),
        radial-gradient(800px 500px at -10% 110%, rgba(196,92,62,.08), transparent 50%);
      color: var(--fg);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
    }
    h1, h2, h3 { font-family: var(--font-display); font-weight: 500; text-wrap: balance; margin: 0; }
    button { font-family: inherit; cursor: pointer; }
    button:disabled { opacity: .45; cursor: default; }
    #app { max-width: 64rem; margin: 0 auto; min-height: 100dvh; padding: 1.5rem 1rem 2.5rem; display: flex; flex-direction: column; }
    header { display: flex; justify-content: space-between; gap: 1rem; margin-bottom: 2rem; }
    .kicker { font-size: 11px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color: var(--primary); margin: 0; }
    .stat { background: var(--surface); border-radius: 12px; padding: .5rem .75rem; text-align: right; box-shadow: 0 0 0 1px rgba(255,255,255,.08); }
    .stat p { margin: 0; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); }
    .stat strong { font-family: var(--font-display); font-size: 1.25rem; font-variant-numeric: tabular-nums; }
    .lede { max-width: 36rem; color: var(--muted); line-height: 1.55; }
    .label { font-size: 11px; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; color: var(--muted); margin: 0 0 .75rem; }
    .subjects { display: grid; grid-template-columns: 1fr; gap: .75rem; }
    @media (min-width: 640px) { .subjects { grid-template-columns: 1fr 1fr; } }
    .subject {
      text-align: left; border: 0; border-radius: 1rem; padding: 1rem;
      background: var(--bg); color: var(--fg); box-shadow: 0 0 0 1px rgba(255,255,255,.08); opacity: .7;
    }
    .subject.on { background: var(--surface); opacity: 1; box-shadow: 0 0 0 1px rgba(255,255,255,.14); }
    .subject .row { display: flex; justify-content: space-between; gap: .5rem; font-family: var(--font-display); font-size: 1.125rem; }
    .subject .blurb { margin: .25rem 0 0; color: var(--muted); font-size: .9rem; }
    .chips { display: flex; flex-wrap: wrap; gap: .5rem; }
    .chip { height: 2.75rem; border: 0; border-radius: 999px; padding: 0 1rem; background: var(--surface); color: var(--muted); font-weight: 500; }
    .chip.on { background: var(--primary); color: var(--primary-fg); }
    .panel { display: flex; flex-direction: column; gap: 1rem; background: var(--surface); border-radius: 1rem; padding: 1rem; box-shadow: 0 0 0 1px rgba(255,255,255,.08); }
    @media (min-width: 640px) { .panel { flex-direction: row; align-items: center; justify-content: space-between; } }
    .panel label { display: flex; align-items: center; gap: .75rem; font-size: .9rem; }
    .actions { display: flex; flex-direction: column; gap: .75rem; margin-top: auto; }
    @media (min-width: 640px) { .actions { flex-direction: row; } }
    .btn { display: inline-flex; align-items: center; justify-content: center; gap: .5rem; min-height: 3rem; border: 0; border-radius: .5rem; padding: 0 1.1rem; font-weight: 600; }
    .btn-primary { background: var(--primary); color: var(--primary-fg); }
    .btn-outline { background: transparent; color: var(--fg); box-shadow: 0 0 0 1px rgba(255,255,255,.08); }
    .btn-again { background: var(--accent); color: var(--fg); }
    .btn-known { background: var(--sage); color: var(--bg); }
    .btn-ghost { background: transparent; color: var(--fg); }
    .paper {
      width: 100%; max-width: 42rem; margin: 0 auto; min-height: 340px; border: 0; border-radius: 1.75rem;
      padding: 1.5rem; text-align: left; color: var(--ink);
      background: linear-gradient(180deg, #f7f0e2, #f1e4cc);
      box-shadow: 0 1px 0 rgba(255,255,255,.4) inset, 0 18px 40px -18px rgba(0,0,0,.55);
    }
    .paper-meta { display: flex; justify-content: space-between; gap: .75rem; font-size: 11px; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; color: var(--ink-soft); }
    .badge { border-radius: 999px; padding: .25rem .65rem; }
    .paper-body { min-height: 280px; display: flex; flex-direction: column; justify-content: center; padding-top: 1.5rem; }
    .paper h2 { font-size: 1.75rem; color: var(--ink); }
    .paper .prompt { color: var(--ink-soft); line-height: 1.5; margin-top: .75rem; }
    .vars { list-style: none; padding: 1rem 0 0; margin: 1rem 0 0; border-top: 1px solid rgba(27,23,18,.1); }
    .vars li { display: flex; flex-wrap: wrap; gap: .5rem; font-size: .9rem; color: var(--ink-soft); margin: .25rem 0; }
    .hint { text-align: center; font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: rgba(74,67,58,.8); margin-top: .5rem; }
    .bar { height: 4px; background: var(--surface-2); border-radius: 99px; overflow: hidden; }
    .bar > i { display: block; height: 100%; background: var(--primary); }
    .study-actions { display: grid; grid-template-columns: 1fr 1fr; gap: .75rem; }
    @media (min-width: 640px) { .study-actions { grid-template-columns: repeat(4, 1fr); } }
    .keys { text-align: center; color: var(--muted); font-size: 12px; }
    .center { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1.25rem; text-align: center; flex: 1; padding: 2.5rem 0; }
    .katex-display { margin: 0; overflow-x: auto; }
    .hidden { display: none !important; }
  </style>
</head>
<body>
  <div id="app"></div>
  <script>
    const DATA = ${data};
    const SUBJECT_LABEL = { chem: "General Chemistry", physics: "Physics", biochem: "Biochemistry", constants: "Constants" };
    const YIELD_LABEL = { high: "High-yield", mid: "Mid-yield", low: "Low-yield", conceptual: "Conceptual", rare: "Rarely tested" };
    const KEY = "yield-deck-progress-v1";
    const $ = (sel, el = document) => el.querySelector(sel);
    const app = document.getElementById("app");

    let view = "home";
    let subjects = new Set(DATA.SUBJECTS.map((s) => s.id));
    let yields = new Set(["high", "mid"]);
    let formulaFirst = false;
    let queue = [];
    let index = 0;
    let flipped = false;
    let sessionKnown = 0;
    let sessionAgain = 0;

    function readProgress() {
      try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
    }
    function writeProgress(map) { localStorage.setItem(KEY, JSON.stringify(map)); }
    function setGrade(id, grade) {
      const map = readProgress();
      map[id] = grade;
      writeProgress(map);
    }
    function pool() {
      return DATA.CARDS.filter((c) => subjects.has(c.subject) && yields.has(c.yield));
    }
    function shuffle(items) {
      const next = items.slice();
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next;
    }
    function tex(latex, display) {
      if (!window.katex) return latex;
      try { return katex.renderToString(latex, { displayMode: display, throwOnError: false, strict: "ignore" }); }
      catch { return latex; }
    }

    function render() {
      const progress = readProgress();
      const known = DATA.CARDS.filter((c) => progress[c.id] === "known").length;
      const learning = DATA.CARDS.filter((c) => progress[c.id] === "learning").length;
      if (view === "home") renderHome(known, learning);
      else if (view === "study") renderStudy();
      else renderDone();
    }

    function renderHome(known, learning) {
      const p = pool();
      app.innerHTML = \`
        <header>
          <div>
            <p class="kicker">MCAT equations</p>
            <h1 style="font-size:2rem;margin-top:.25rem">Yield Deck</h1>
          </div>
          <div class="stat"><p>Mastered</p><strong>\${known}<span style="color:var(--muted)">/\${DATA.CARDS.length}</span></strong></div>
        </header>
        <p class="lede">Flip cards until the high-yield equations sit in muscle memory. Filter the stack, then grade each card as you go — progress stays on this device.</p>
        <section style="margin-top:2rem">
          <h2 class="label">Subject</h2>
          <div class="subjects" id="subjects"></div>
        </section>
        <section style="margin-top:1.75rem">
          <h2 class="label">Yield</h2>
          <div class="chips" id="yields"></div>
        </section>
        <section class="panel" style="margin-top:1.75rem">
          <label><input type="checkbox" id="formulaFirst" \${formulaFirst ? "checked" : ""}/> Show the formula first (name the equation)</label>
          <span style="color:var(--muted);font-size:.9rem">\${learning} still learning · \${p.length} in this stack</span>
        </section>
        <div class="actions" style="margin-top:1.5rem">
          <button class="btn btn-primary" id="start" \${p.length ? "" : "disabled"}>Shuffle \${p.length} cards</button>
          <button class="btn btn-outline" id="reset">Reset progress</button>
        </div>
      \`;
      const subEl = $("#subjects");
      DATA.SUBJECTS.forEach((s) => {
        const n = DATA.CARDS.filter((c) => c.subject === s.id).length;
        const b = document.createElement("button");
        b.className = "subject" + (subjects.has(s.id) ? " on" : "");
        b.innerHTML = \`<div class="row"><span>\${s.label}</span><span style="color:var(--muted);font-family:var(--font-sans);font-size:.9rem">\${n}</span></div><p class="blurb">\${s.blurb}</p>\`;
        b.onclick = () => {
          if (subjects.has(s.id)) { if (subjects.size > 1) subjects.delete(s.id); }
          else subjects.add(s.id);
          render();
        };
        subEl.appendChild(b);
      });
      const yEl = $("#yields");
      DATA.YIELDS.forEach((y) => {
        const b = document.createElement("button");
        b.className = "chip" + (yields.has(y.id) ? " on" : "");
        b.textContent = y.label;
        b.onclick = () => {
          if (yields.has(y.id)) { if (yields.size > 1) yields.delete(y.id); }
          else yields.add(y.id);
          render();
        };
        yEl.appendChild(b);
      });
      $("#formulaFirst").onchange = (e) => { formulaFirst = e.target.checked; };
      $("#start").onclick = () => {
        queue = shuffle(p);
        if (!queue.length) return;
        index = 0; flipped = false; sessionKnown = 0; sessionAgain = 0; view = "study"; render();
      };
      $("#reset").onclick = () => { localStorage.removeItem(KEY); render(); };
    }

    function yieldClass(y) {
      return { high: "var(--high)", mid: "var(--mid)", low: "var(--low)", conceptual: "var(--conceptual)", rare: "var(--rare)" }[y];
    }

    function renderStudy() {
      const card = queue[index];
      const pct = Math.round((index / queue.length) * 100);
      const showBack = flipped;
      const promptIsFormula = formulaFirst;
      let body = "";
      if (!showBack) {
        body = promptIsFormula
          ? tex(card.latex, true)
          : \`<h2>\${card.name}</h2><p class="prompt">\${card.prompt}</p>\`;
      } else if (promptIsFormula) {
        body = \`<h2>\${card.name}</h2><p class="prompt">\${card.prompt}</p>\`;
      } else {
        body = tex(card.latex, true);
      }
      if (showBack) {
        body += \`<ul class="vars">\${card.variables.map((v) => \`<li><span style="color:var(--ink);min-width:4rem">\${tex(v.symbol, false)}</span><span>\${v.meaning}</span></li>\`).join("")}</ul>\`;
        if (card.note) body += \`<p class="prompt" style="font-style:italic">\${card.note}</p>\`;
      }
      app.innerHTML = \`
        <div style="display:flex;align-items:center;justify-content:space-between;gap:.75rem">
          <button class="btn btn-ghost" id="exit">← Deck</button>
          <p class="keys" style="margin:0;font-variant-numeric:tabular-nums">\${index + 1} / \${queue.length}</p>
          <span style="width:4rem"></span>
        </div>
        <div class="bar" style="margin:1rem 0 1.25rem"><i style="width:\${pct}%"></i></div>
        <button class="paper" id="flip" aria-pressed="\${flipped}">
          <div class="paper-meta">
            <span>\${SUBJECT_LABEL[card.subject]}</span>
            <span class="badge" style="background:color-mix(in srgb, \${yieldClass(card.yield)} 18%, transparent);color:\${card.yield === "high" ? "var(--high)" : "var(--ink-soft)"}">\${YIELD_LABEL[card.yield]}</span>
          </div>
          <div class="paper-body">\${body}</div>
          <div class="hint">\${showBack ? "Tap to hide" : "Tap to reveal"}</div>
        </button>
        <div class="study-actions" style="margin-top:1.25rem">
          <button class="btn btn-outline" id="prev" \${index === 0 ? "disabled" : ""}>Back</button>
          <button class="btn btn-outline" id="skip">Skip</button>
          <button class="btn btn-again" id="again">Again</button>
          <button class="btn btn-known" id="got">Got it</button>
        </div>
        <p class="keys">Space to flip · 1 again · 2 got it · arrows to move</p>
      \`;
      $("#exit").onclick = () => { view = "home"; render(); };
      $("#flip").onclick = () => { flipped = !flipped; render(); };
      $("#prev").onclick = () => go(index - 1);
      $("#skip").onclick = () => go(index + 1);
      $("#again").onclick = () => grade("learning");
      $("#got").onclick = () => grade("known");
    }

    function go(next) {
      if (next >= queue.length) { view = "done"; render(); return; }
      if (next < 0) return;
      index = next; flipped = false; render();
    }
    function grade(g) {
      const card = queue[index];
      if (!card) return;
      setGrade(card.id, g);
      if (g === "known") sessionKnown += 1; else sessionAgain += 1;
      go(index + 1);
    }

    function renderDone() {
      app.innerHTML = \`
        <div class="center">
          <h2 style="font-size:2rem">Stack complete</h2>
          <p class="lede">You marked \${sessionKnown} as known and \${sessionAgain} to review, out of \${queue.length}.</p>
          <div class="actions">
            <button class="btn btn-primary" id="again">Shuffle again</button>
            <button class="btn btn-outline" id="home">Change filters</button>
          </div>
        </div>
      \`;
      $("#again").onclick = () => {
        queue = shuffle(pool());
        index = 0; flipped = false; sessionKnown = 0; sessionAgain = 0; view = "study"; render();
      };
      $("#home").onclick = () => { view = "home"; render(); };
    }

    window.addEventListener("keydown", (e) => {
      if (view !== "study") return;
      if (e.code === "Space" || e.key === "Enter") { e.preventDefault(); flipped = !flipped; render(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
      else if (e.key === "1" || e.key === "j" || e.key === "J") { e.preventDefault(); grade("learning"); }
      else if (e.key === "2" || e.key === "k" || e.key === "K") { e.preventDefault(); grade("known"); }
    });

    function boot() {
      if (window.katex) render();
      else setTimeout(boot, 40);
    }
    boot();
  </script>
</body>
</html>
`;

writeFileSync("/workspace/index.html", html);
console.log("wrote index.html", html.length, "bytes");
