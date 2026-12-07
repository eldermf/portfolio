/* ══════════════════════════════════════════════════════════════════
   File        : script.js
   Project     : Elder M. Fouraux — Personal Portfolio
   Author      : eldermf <eldermf@bsd.com.br>
   Description : Vanilla JavaScript (no frameworks).
                   1. Theme toggle (Frappé ↔ Latte)
                   2. Navbar, scroll progress, active link, hamburger
                   3. Scroll-reveal animations
                   4. Typed role line & animated counters
                   5. Interactive terminal (type `help`)
                   6. Li⁺(LiF)ₙ ionic cluster — rotating 3D canvas
                   7. Fourier demo — DFT / band-pass filter on canvas
                   8. Project filter
                   9. Contact form → Supabase (REST + RLS)
   Version     : 2.0.0 (2026-12)
   ══════════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  /* ── Supabase (chave publicável: segura no front-end; RLS só permite INSERT) ── */
  const SUPABASE_URL = "https://byflpfdwmubvufaettii.supabase.co";
  const SUPABASE_KEY = "sb_publishable_Ebw-FYxpiENMJ8eWy4OS4g_n9JoZ45c";

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const THIS_YEAR = new Date().getFullYear();

  /* ── Toast helper ── */
  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* ══ 1. THEME TOGGLE ══════════════════════════════ */
  const html = document.documentElement;
  const STORAGE_KEY = "emf-theme";
  const themeListeners = [];

  function applyTheme(theme, persist) {
    html.setAttribute("data-theme", theme);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#303446" : "#eff1f5");
    if (persist) { try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) { /* storage indisponível */ } }
    themeListeners.forEach((fn) => fn(theme));
  }
  function toggleTheme() {
    applyTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
  }
  $("#theme-toggle")?.addEventListener("click", toggleTheme);

  /* ══ 2. NAVBAR ════════════════════════════════════ */
  const navbar    = $("#navbar");
  const progress  = $("#scroll-progress");
  const navLinks  = $$(".nav-link");
  const navMenu   = $("#nav-links");
  const hamburger = $("#hamburger");

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 10);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Link ativo: a última seção cujo topo passou de ~35% da janela
  const navSections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  function updateActive() {
    const mark = window.scrollY + window.innerHeight * 0.35;
    let current = navSections[0];
    navSections.forEach((sec) => { if (sec.offsetTop <= mark) current = sec; });
    // "Formação" fica dentro do menu "Acadêmico"
    const id = current?.id;
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
  }
  window.addEventListener("scroll", updateActive, { passive: true });
  updateActive();

  function closeMenu() {
    navMenu.classList.remove("open");
    hamburger?.setAttribute("aria-expanded", "false");
  }
  hamburger?.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = navMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(open));
  });
  navLinks.forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("click", (e) => { if (!navbar.contains(e.target)) closeMenu(); });

  /* ══ 3. SCROLL-REVEAL ═════════════════════════════ */
  const revealSel = [".hero-content", ".hero-terminal", ".stat", ".sobre-img-wrap", ".sobre-text",
    ".skill-card", ".tl-item", ".lab-intro", ".paper-card", ".form-card", ".feature-card",
    ".proj-card", ".contato-card"];
  if (!reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealSel.forEach((sel) => {
      $$(sel).forEach((el, i) => {
        el.classList.add("reveal");
        el.style.transitionDelay = `${Math.min(i % 6, 5) * 0.07}s`;
        io.observe(el);
      });
    });
  }

  /* ══ 4. TYPED ROLE & COUNTERS ═════════════════════ */
  const roles = [
    "Desenvolvedor em formação",
    "Químico teórico (UFRJ ’95)",
    "Arch / CachyOS power user",
    "Pythonista & shell scripter",
    "Processamento de sinais · FFT",
    "Técnico em Ensaios em Voo",
  ];
  const typedEl = $("#typed-role");
  if (typedEl && !reduceMotion) {
    let r = 0, c = roles[0].length, deleting = true;
    (function tick() {
      const word = roles[r];
      if (deleting) {
        c--;
        if (c <= 0) { deleting = false; r = (r + 1) % roles.length; }
      } else {
        c++;
        if (c >= roles[r].length) { deleting = true; typedEl.textContent = roles[r]; return setTimeout(tick, 2200); }
      }
      typedEl.textContent = (deleting ? word : roles[r]).slice(0, Math.max(c, 0));
      setTimeout(tick, deleting ? 35 : 70);
    })();
  }

  // Contadores: data-count-from="ANO" → anos decorridos; data-count="N" → valor fixo
  const counters = $$(".stat-num");
  counters.forEach((el) => {
    const from = parseInt(el.dataset.countFrom, 10);
    el.dataset.target = String(from ? THIS_YEAR - from : parseInt(el.dataset.count, 10));
    el.textContent = el.dataset.target;
  });
  if (!reduceMotion && "IntersectionObserver" in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target, target = +el.dataset.target, t0 = performance.now(), dur = 1400;
        (function step(now) {
          const p = Math.min((now - t0) / dur, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        })(t0);
        cio.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => { el.textContent = "0"; cio.observe(el); });
  }
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = THIS_YEAR;

  /* ══ 5. TERMINAL INTERATIVO ═══════════════════════ */
  const termBody  = $("#terminal-body");
  const termForm  = $("#terminal-form");
  const termInput = $("#terminal-input");
  const termHist  = $("#terminal-history");
  const PROMPT = '<span class="t-prompt">eldermf@jarwis</span> <span class="t-path">~</span><span class="t-sym">&gt;</span> ';
  const history = [];
  let histIdx = 0;

  const esc = (s) => s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const goTo = (id) => { const el = $(id); if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); };

  const COMMANDS = {
    help: () => [
      '<span class="t-acc">Comandos disponíveis:</span>',
      '  <span class="t-cmd">whoami</span>      quem sou eu',
      '  <span class="t-cmd">skills</span>      minha stack',
      '  <span class="t-cmd">ufrj</span>        pesquisa na UFRJ (1991–96)',
      '  <span class="t-cmd">projetos</span>    ir para os projetos',
      '  <span class="t-cmd">contato</span>     ir para o formulário',
      '  <span class="t-cmd">theme</span>       alternar Frappé ↔ Latte',
      '  <span class="t-cmd">fastfetch</span>   informações do sistema',
      '  <span class="t-cmd">clear</span>       limpar a tela',
      '<span class="t-dim">  (↑/↓ navegam pelo histórico, Tab completa)</span>',
    ].join("\n"),
    whoami: () =>
      'Elder M. Fouraux — químico (UFRJ), técnico em Ensaios em Voo (IPEV),\n' +
      'estudante de Ciência da Computação e Matemática (UNINTER).\n' +
      `<span class="t-dim">GNU/Linux há ${THIS_YEAR - 2003} anos · ciência há ${THIS_YEAR - 1991}.</span>`,
    skills: () => [
      '<span class="t-key">lang</span>    Python · Bash · fish · Lua · JavaScript · SQL · LaTeX',
      '<span class="t-key">sys</span>     Arch · CachyOS · Artix · Hyprland · MangoWM · bspwm',
      '<span class="t-key">data</span>    Supabase · PostgreSQL · MySQL · Chart.js',
      '<span class="t-key">sci</span>     FFT · DSP/RF/EMI · MatLab/Octave · Scilab · Química Quântica',
    ].join("\n"),
    ufrj: () => [
      '<span class="t-acc">UFRJ · Instituto de Química</span>',
      '  1991  Monitor de Química Estrutural  <span class="t-dim">(R. B. de Alencastro)</span>',
      '  1993  IC: Li⁺(LiF)ₙ e F⁻(LiF)ₙ        <span class="t-dim">(C. E. Bielschowsky)</span>',
      '  1995  VIII SBQT · Caxambu–MG',
      '  1996  TCC: Acidez e Basicidade em Organometálicos',
      '<span class="t-dim">→ role até "Produção Acadêmica" para detalhes</span>',
    ].join("\n"),
    projetos: () => { setTimeout(() => goTo("#portfolio"), 300); return '<span class="t-ok">cd ~/projetos …</span>'; },
    contato:  () => { setTimeout(() => goTo("#contato"), 300);  return '<span class="t-ok">abrindo o cliente de e-mail… (brincadeira, rolando até o formulário)</span>'; },
    theme: () => { toggleTheme(); return `tema: <span class="t-acc">${html.getAttribute("data-theme") === "dark" ? "Catppuccin Frappé" : "Catppuccin Latte"}</span>`; },
    fastfetch: () => $(".terminal-body .t-out").innerHTML.split("\n").slice(1, 15).join("\n"),
    neofetch: () => '<span class="t-dim">neofetch foi arquivado — usando fastfetch:</span>\n' + COMMANDS.fastfetch(),
    ls: () => '<span class="t-path">Documentos/</span>  <span class="t-path">Projetos/</span>  <span class="t-path">artigos/</span>  <span class="t-path">.config/</span>  curriculo.pdf',
    pwd: () => "/home/eldermf",
    date: () => new Date().toLocaleString("pt-BR"),
    echo: (args) => esc(args.join(" ")),
    github: () => { window.open("https://github.com/eldermf", "_blank", "noopener"); return '<span class="t-link">https://github.com/eldermf</span>'; },
    sudo: () => '<span class="t-err">[sudo] senha para visitante:</span> boa tentativa 😄 — este incidente será relatado.',
    rm: () => '<span class="t-err">rm: permissão negada.</span> Aqui nada se perde, tudo se transforma (Lavoisier).',
    vim: () => 'Para sair do vim, digite <span class="t-cmd">:q!</span> … ou só feche a aba 😉',
    pacman: () => '<span class="t-dim">:: Sincronizando bancos de dados…</span>\n<span class="t-ok"> core está atualizado · extra está atualizado · cachyos está atualizado</span>',
    exit: () => '<span class="t-dim">logout… brincadeira. Sempre há mais um comando.</span>',
  };
  COMMANDS.clear = null;

  function printLine(cmdHtml, outHtml) {
    const pre = document.createElement("pre");
    pre.innerHTML = PROMPT + '<span class="t-cmd">' + cmdHtml + "</span>" + (outHtml ? "\n" + outHtml : "");
    termHist.appendChild(pre);
    termBody.scrollTop = termBody.scrollHeight;
  }

  termForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = termInput.value.trim();
    termInput.value = "";
    if (!raw) { printLine("", ""); return; }
    history.push(raw); histIdx = history.length;
    const [cmd, ...args] = raw.split(/\s+/);
    const key = cmd.toLowerCase();
    if (key === "clear") { termHist.innerHTML = ""; $(".terminal-body .t-out").style.display = "none"; return; }
    const fn = COMMANDS[key];
    printLine(esc(raw), fn ? fn(args) : `<span class="t-err">fish: comando desconhecido: ${esc(cmd)}</span>\n<span class="t-dim">digite help</span>`);
  });
  termInput?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && history.length) { histIdx = Math.max(0, histIdx - 1); termInput.value = history[histIdx]; e.preventDefault(); }
    else if (e.key === "ArrowDown") { histIdx = Math.min(history.length, histIdx + 1); termInput.value = history[histIdx] || ""; e.preventDefault(); }
    else if (e.key === "Tab") {
      const v = termInput.value.toLowerCase();
      const m = Object.keys(COMMANDS).filter((k) => v && k.startsWith(v));
      if (m.length === 1) termInput.value = m[0];
      e.preventDefault();
    }
  });
  termBody?.addEventListener("click", () => { if (!window.getSelection().toString()) termInput.focus({ preventScroll: true }); });

  /* ══ 6. AGLOMERADO IÔNICO Li⁺(LiF)₁₃ — canvas 3D ═══ */
  (function cluster() {
    const cv = $("#cluster-canvas");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W, H;
    function resize() {
      const r = cv.getBoundingClientRect();
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    // Rede cúbica 3×3×3 (tipo NaCl): paridade ímpar → Li⁺ (14), par → F⁻ (13)
    const ions = [];
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) {
      const li = ((i + j + k) & 1) !== 0;
      ions.push({ x: i, y: j, z: k, li });
    }
    const bonds = [];
    ions.forEach((a, ia) => ions.forEach((b, ib) => {
      if (ib > ia && Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z) === 1) bonds.push([ia, ib]);
    }));

    let ay = 0.6, ax = -0.45, vy = 0.004, dragging = false, lx = 0, ly = 0, visible = true;
    let colLi, colF, colBond;
    const readColors = () => { colLi = cssVar("--ctp-peach"); colF = cssVar("--ctp-teal"); colBond = cssVar("--ctp-overlay0"); };
    readColors();
    themeListeners.push(readColors);

    function project(p) {
      const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
      let x = p.x * cy + p.z * sy, z = -p.x * sy + p.z * cy, y = p.y;
      const y2 = y * cx - z * sx; z = y * sx + z * cx; y = y2;
      const s = Math.min(W, H) * 0.205, persp = 4 / (4 + z);
      return { X: W / 2 + x * s * persp, Y: H / 2 + y * s * persp, z, k: persp, s };
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      const P = ions.map(project);
      ctx.lineWidth = 1.5;
      bonds.forEach(([a, b]) => {
        const pa = P[a], pb = P[b];
        ctx.globalAlpha = 0.25 + 0.25 * ((pa.k + pb.k) / 2 - 0.8) * 2;
        ctx.strokeStyle = colBond;
        ctx.beginPath(); ctx.moveTo(pa.X, pa.Y); ctx.lineTo(pb.X, pb.Y); ctx.stroke();
      });
      ctx.globalAlpha = 1;
      P.map((p, i) => ({ p, ion: ions[i] })).sort((a, b) => b.p.z - a.p.z).forEach(({ p, ion }) => {
        const r = (ion.li ? 0.17 : 0.28) * p.s * p.k;   // raios ~ Li⁺ 0,76 Å · F⁻ 1,33 Å
        const base = ion.li ? colLi : colF;
        const g = ctx.createRadialGradient(p.X - r * 0.35, p.Y - r * 0.35, r * 0.1, p.X, p.Y, r);
        g.addColorStop(0, "#ffffff");
        g.addColorStop(0.25, base);
        g.addColorStop(1, shade(base, -0.45));
        ctx.fillStyle = g;
        ctx.globalAlpha = 0.55 + 0.45 * Math.min(1, (p.k - 0.75) * 2.2);
        ctx.beginPath(); ctx.arc(p.X, p.Y, r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }

    function shade(hex, amt) {
      const n = parseInt(hex.replace("#", ""), 16);
      const f = (v) => Math.max(0, Math.min(255, Math.round(v * (1 + amt))));
      return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
    }

    function loop() {
      if (visible && !dragging && !reduceMotion) ay += vy;
      if (visible) draw();
      requestAnimationFrame(loop);
    }

    cv.addEventListener("pointerdown", (e) => { dragging = true; lx = e.clientX; ly = e.clientY; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      ay += (e.clientX - lx) * 0.01; ax += (e.clientY - ly) * 0.01;
      ax = Math.max(-1.4, Math.min(1.4, ax));
      lx = e.clientX; ly = e.clientY;
    });
    const stop = () => { dragging = false; };
    cv.addEventListener("pointerup", stop);
    cv.addEventListener("pointercancel", stop);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(cv);
    }
    window.addEventListener("resize", () => { resize(); draw(); });
    resize();
    requestAnimationFrame(loop);
  })();

  /* ══ 7. DEMO DE FOURIER — DFT + filtro passa-faixa ═ */
  (function fourier() {
    const cvT = $("#fft-time"), cvF = $("#fft-freq");
    if (!cvT || !cvF) return;
    const N = 256, BAND = [8, 34];             // bins mantidos pelo filtro
    let mode = "raw", noise = 0.45, visible = false, t = 0, last = 0;
    const noiseInput = $("#fft-noise");

    function gauss() { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

    function signal() {
      const x = new Float64Array(N);
      for (let n = 0; n < N; n++) {
        const w = (2 * Math.PI * n) / N;
        x[n] = Math.sin(12 * w + t)                  // portadora "COMM"
             + 0.55 * Math.sin(29 * w + 1.3 * t)     // tom "NAV"
             + 0.45 * Math.sin(78 * w + 3 * t)       // interferência EMI
             + noise * 0.9 * gauss();
      }
      return x;
    }
    function dft(x) {
      const re = new Float64Array(N), im = new Float64Array(N);
      for (let k = 0; k < N; k++) {
        let r = 0, i = 0;
        for (let n = 0; n < N; n++) { const a = (-2 * Math.PI * k * n) / N; r += x[n] * Math.cos(a); i += x[n] * Math.sin(a); }
        re[k] = r; im[k] = i;
      }
      return { re, im };
    }
    function idft(re, im) {
      const x = new Float64Array(N);
      for (let n = 0; n < N; n++) {
        let s = 0;
        for (let k = 0; k < N; k++) { const a = (2 * Math.PI * k * n) / N; s += re[k] * Math.cos(a) - im[k] * Math.sin(a); }
        x[n] = s / N;
      }
      return x;
    }
    const inBand = (k) => { const kk = k <= N / 2 ? k : N - k; return kk >= BAND[0] && kk <= BAND[1]; };

    function setup(cv) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = cv.clientWidth, h = w * (150 / 560);
      cv.width = w * dpr; cv.height = h * dpr;
      const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { c, w, h };
    }

    function render() {
      const x = signal();
      const X = dft(x);
      let y = x;
      if (mode === "filtered") {
        for (let k = 0; k < N; k++) if (!inBand(k)) { X.re[k] = 0; X.im[k] = 0; }
        y = idft(X.re, X.im);
      }
      // tempo
      const T = setup(cvT);
      T.c.strokeStyle = "#414559"; T.c.lineWidth = 1;
      T.c.beginPath(); T.c.moveTo(0, T.h / 2); T.c.lineTo(T.w, T.h / 2); T.c.stroke();
      T.c.strokeStyle = mode === "filtered" ? "#a6d189" : "#8caaee"; T.c.lineWidth = 1.6;
      T.c.beginPath();
      for (let n = 0; n < N; n++) {
        const px = (n / (N - 1)) * T.w, py = T.h / 2 - (y[n] / 3.2) * (T.h / 2 - 6);
        n ? T.c.lineTo(px, py) : T.c.moveTo(px, py);
      }
      T.c.stroke();
      // espectro (0..N/2)
      const F = setup(cvF), half = N / 2, bw = F.w / half;
      if (mode === "filtered") {
        F.c.fillStyle = "rgba(166,209,137,.10)";
        F.c.fillRect(BAND[0] * bw, 0, (BAND[1] - BAND[0] + 1) * bw, F.h);
      }
      for (let k = 1; k < half; k++) {
        const mag = Math.hypot(X.re[k], X.im[k]) / (N / 2);
        const hgt = Math.min(1, mag / 1.05) * (F.h - 8);
        F.c.fillStyle = k === 78 ? "#e78284" : (k === 12 || k === 29) ? "#e5c890" : "#ca9ee6";
        F.c.globalAlpha = mode === "filtered" && !inBand(k) ? 0.25 : 1;
        F.c.fillRect(k * bw, F.h - hgt, Math.max(1, bw - 1), hgt);
      }
      F.c.globalAlpha = 1;
      F.c.fillStyle = "#838ba7"; F.c.font = "10px JetBrains Mono, monospace";
      F.c.fillText("COMM", 12 * bw - 10, 12); F.c.fillText("NAV", 29 * bw - 6, 12);
      F.c.fillStyle = "#e78284"; F.c.fillText("EMI", 78 * bw - 8, 12);
    }

    function loop(now) {
      if (visible && !reduceMotion && now - last > 90) { t += 0.12; render(); last = now; }
      requestAnimationFrame(loop);
    }
    $$("[data-fft]").forEach((b) => b.addEventListener("click", () => {
      mode = b.dataset.fft;
      $$("[data-fft]").forEach((o) => o.classList.toggle("active", o === b));
      render();
    }));
    noiseInput?.addEventListener("input", () => { noise = noiseInput.value / 100; render(); });
    if ("IntersectionObserver" in window) new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(cvT);
    else visible = true;
    window.addEventListener("resize", render);
    render();
    requestAnimationFrame(loop);
  })();

  /* ══ 8. FILTRO DE PROJETOS ════════════════════════ */
  $$("[data-filter]").forEach((btn) => btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    $$("[data-filter]").forEach((b) => b.classList.toggle("active", b === btn));
    $$("#portfolio-grid .proj-card").forEach((card) => {
      const cats = (card.dataset.cat || "").split(" ");
      card.classList.toggle("hidden", f !== "all" && !cats.includes(f));
    });
  }));

  /* ══ 9. FORMULÁRIO DE CONTATO → SUPABASE ══════════ */
  const form   = $("#contact-form");
  const notice = $("#form-notice");
  const btn    = $("#btn-enviar");
  const msgEl  = $("#c-msg");
  const count  = $("#char-count");
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  msgEl?.addEventListener("input", () => {
    const n = msgEl.value.trim().length;
    count.textContent = n < 10 ? `${n} / 5000 · mín. 10` : `${n} / 5000`;
    count.style.color = n > 0 && n < 10 ? "var(--ctp-peach)" : "";
    if (n >= 10) msgEl.classList.remove("invalid");
  });

  function setNotice(text, kind) {
    notice.textContent = text;
    notice.className = "form-notice " + (kind || "");
  }

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    $$(".invalid", form).forEach((el) => el.classList.remove("invalid"));

    if (data.site) return; // honeypot preenchido → bot; ignora em silêncio

    const nome = (data.nome || "").trim(), email = (data.email || "").trim(), mensagem = (data.mensagem || "").trim();
    const errors = [];
    if (nome.length < 2) errors.push("#c-nome");
    if (!EMAIL_RE.test(email)) errors.push("#c-email");
    if (mensagem.length < 10) errors.push("#c-msg");
    if (errors.length) {
      errors.forEach((s) => $(s).classList.add("invalid"));
      $(errors[0]).focus();
      const msgs = [];
      if (errors.includes("#c-nome"))  msgs.push("informe seu nome");
      if (errors.includes("#c-email")) msgs.push("insira um e-mail válido");
      if (errors.includes("#c-msg"))   msgs.push(`a mensagem precisa ter pelo menos 10 caracteres (faltam ${10 - mensagem.length})`);
      setNotice("⚠ " + msgs.join("; ").replace(/^./, (c) => c.toUpperCase()) + ".", "err");
      return;
    }

    btn.disabled = true; btn.classList.add("loading");
    btn.querySelector(".btn-label").textContent = "Enviando…";
    setNotice("", "");

    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/contatos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": SUPABASE_KEY,
          "Prefer": "return=minimal",
        },
        body: JSON.stringify({
          nome, email, mensagem,
          assunto: data.assunto || "outro",
          idioma: navigator.language || "pt-BR",
          pagina: location.pathname.slice(0, 300),
        }),
      });
      if (!res.ok) {
        let msg = "";
        try { msg = (await res.json()).message || ""; } catch (_) { /* sem corpo */ }
        throw new Error(/Muitas mensagens/.test(msg) ? msg : `HTTP ${res.status}`);
      }
      form.reset();
      count.textContent = "0 / 5000";
      setNotice("✓ Mensagem enviada! Obrigado pelo contato — responderei em breve.", "ok");
      toast("📨 Mensagem gravada no banco de dados");
    } catch (err) {
      setNotice(/Muitas mensagens/.test(err.message)
        ? "⚠ " + err.message
        : "⚠ Não foi possível enviar agora. Tente de novo ou escreva para eldermf@bsd.com.br.", "err");
    } finally {
      btn.disabled = false; btn.classList.remove("loading");
      btn.querySelector(".btn-label").textContent = "Enviar mensagem";
    }
  });

  /* ── Copiar e-mail ── */
  $$(".copy-btn").forEach((b) => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast("E-mail copiado ✓"); }
    catch (_) { toast(b.dataset.copy); }
  }));
})();
