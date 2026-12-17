// =========================================================================
// MAIN.JS: how the site BEHAVES. (To change WORDS, edit js/content.js.)
//
//   1. Small helpers + icons
//   2. Shared header, mobile menu and footer (built once for every page)
//   3. Theme toggle (light is the default)
//   4. Interactions: scroll reveal, card spotlight, header on scroll
//   5. Hero "ridgeline" animation (home page)
//   6. Page renderers: one function per page, chosen by <body data-page="...">
// =========================================================================

(function () {
  "use strict";

  const C = siteContent; // defined in js/content.js
  const page = document.body.dataset.page;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // -----------------------------------------------------------------------
  // 1. HELPERS
  // -----------------------------------------------------------------------
  const $ = (sel, root = document) => root.querySelector(sel);

  // Escape text before putting it into HTML.
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Turns *word* into the italic accent style.
  const accent = (s) => esc(s).replace(/\*(.+?)\*/g, '<span class="accent-word">$1</span>');
  const plain = (s) => String(s ?? "").replace(/\*/g, "");

  const projectById = (id) => C.projects.find((p) => p.id === id);
  const projectUrl = (p) => `project.html?id=${encodeURIComponent(p.id)}`;

  // Tiny repeatable random numbers (so illustrations look the same every visit).
  function rng(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const I = {
    // experience icons
    stadium: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M12 6v12"/><circle cx="12" cy="12" r="2.5"/><path d="M3 9.5h2.5v5H3M21 9.5h-2.5v5H21"/></svg>',
    chefhat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 14a4 4 0 1 1 1.5-7.7A4 4 0 0 1 15.5 6.3 4 4 0 1 1 17 14v5H7z"/><path d="M7 16.5h10"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 3.5v2.5M12 3.5v2.5"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4"/><path d="M12 13v4M8 20h8M9.5 17h5"/></svg>',
    presentation: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="11" rx="1.5"/><path d="M12 15v3M8 21l4-3 4 3"/><path d="m7 11 3-3 2 2 4-4"/></svg>',
    gamepad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 8h10a4 4 0 0 1 4 4v2.5a2.5 2.5 0 0 1-4.5 1.5L15 14H9l-1.5 2A2.5 2.5 0 0 1 3 14.5V12a4 4 0 0 1 4-4z"/><path d="M7.5 10.5v3M6 12h3"/><circle cx="15.5" cy="11" r=".9" fill="currentColor"/><circle cx="17.5" cy="13" r=".9" fill="currentColor"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.5 11h11L21 8H6.2"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13.5" r="3.5"/></svg>',
    arrow: '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowUp: '<svg class="arrow-up" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    chevron: '<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    sun: '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-4V9.75Z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
    cap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1Z"/><path d="M7 12h3l1-2 2 4 1-2h3"/></svg>',
    // interest icons
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-7"/></svg>',
    database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
    sigma: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 5H6l6 7-6 7h12"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg>',
    mountain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 20 7-12 4 6 2-3 7 9z"/><path d="m7.5 10.5 1.5 1 1.5-1"/></svg>',
    tent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20zM12 3v17M9 20l3-6 3 6"/></svg>',
    run: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="14" cy="4" r="2"/><path d="m6 20 4-5 3 2 1-5 3 3h3M9 9l3-2 2 1"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12Z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
    laurier: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>',
  };

  // Topographic-line pattern, used on photo placeholders (mountains + data).
  function topo(seed) {
    const r = rng(seed);
    const cx = 30 + r() * 40, cy = 30 + r() * 40;
    let paths = "";
    for (let k = 1; k <= 9; k++) {
      const base = k * 9;
      let d = "";
      for (let a = 0; a <= 64; a++) {
        const t = (a / 64) * Math.PI * 2;
        const rad = base * (1 + 0.12 * Math.sin(3 * t + seed) + 0.07 * Math.cos(5 * t + k));
        d += (a ? "L" : "M") + (cx + Math.cos(t) * rad).toFixed(1) + " " + (cy + Math.sin(t) * rad * 0.8).toFixed(1);
      }
      paths += `<path d="${d}Z"/>`;
    }
    return `<svg class="topo" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="0.35" aria-hidden="true">${paths}</svg>`;
  }

  // -----------------------------------------------------------------------
  // Built-in project illustrations (used when a project has no images).
  // They are abstract on purpose and don't show real results.
  // -----------------------------------------------------------------------
  function coverArt(kind, seed = 7) {
    const r = rng(seed);
    const W = 800, H = 450;
    let g = "";
    if (kind === "sigmoid") {
      // axes + scattered points + an S-curve (the shape of a logistic model)
      g += `<path class="faint" d="M90 380H730M90 380V70" stroke-width="1.5"/>`;
      for (let i = 0; i < 6; i++) g += `<path class="faint" d="M90 ${380 - i * 55}H730" stroke-dasharray="2 6" stroke-width="1"/>`;
      for (let i = 0; i < 70; i++) {
        const x = 100 + r() * 620;
        const p = 1 / (1 + Math.exp(-(x - 410) / 60));
        const top = r() < p;
        const y = top ? 100 + r() * 30 : 330 + r() * 30;
        g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="currentColor" opacity="${top ? 0.9 : 0.28}"/>`;
      }
      let d = "";
      for (let x = 90; x <= 730; x += 8) {
        const y = 345 - 230 / (1 + Math.exp(-(x - 410) / 60));
        d += (x === 90 ? "M" : "L") + x + " " + y.toFixed(1);
      }
      g += `<path d="${d}" stroke="currentColor" stroke-width="3" fill="none"/>`;
    } else if (kind === "text") {
      // a page of text where a few sentences are picked out (a summary)
      let y = 70;
      for (let i = 0; i < 9; i++) {
        let x = 110;
        const hl = i === 1 || i === 4 || i === 7;
        while (x < 690) {
          const w = 30 + r() * 90;
          if (x + w > 690) break;
          g += `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="12" rx="6" ${hl ? 'fill="currentColor" opacity="0.85"' : 'class="fill-faint"'}/>`;
          x += w + 10;
        }
        if (hl) g += `<rect x="92" y="${y - 2}" width="4" height="16" rx="2" fill="currentColor"/>`;
        y += 36;
      }
    } else if (kind === "donut") {
      // a ring chart beside a small bar chart (a budget breakdown)
      const cx = 280, cy = 225, R = 120, w = 34;
      const parts = [0.34, 0.24, 0.16, 0.12, 0.08, 0.06];
      let a0 = -Math.PI / 2;
      parts.forEach((p, i) => {
        const a1 = a0 + p * Math.PI * 2 - 0.04;
        const large = a1 - a0 > Math.PI ? 1 : 0;
        const pt = (a, rad) => `${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)}`;
        g += `<path d="M${pt(a0, R)} A${R} ${R} 0 ${large} 1 ${pt(a1, R)}" stroke="currentColor" stroke-width="${w}" fill="none" opacity="${(1 - i * 0.14).toFixed(2)}"/>`;
        a0 = a1 + 0.04;
      });
      for (let i = 0; i < 12; i++) {
        const h = 40 + r() * 150;
        g += `<rect x="${480 + i * 22}" y="${340 - h}" width="13" height="${h.toFixed(1)}" rx="3" fill="currentColor" opacity="${(0.25 + (i % 3) * 0.2).toFixed(2)}"/>`;
      }
      g += `<path class="faint" d="M470 340H750" stroke-width="1.5"/>`;
    } else if (kind === "network") {
      // a community of connected points
      const pts = [];
      for (let i = 0; i < 26; i++) pts.push([90 + r() * 620, 60 + r() * 330]);
      pts.forEach((a, i) => pts.slice(i + 1).forEach((b) => {
        const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (d < 150) g += `<line class="faint" x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke-width="1.2"/>`;
      }));
      pts.forEach((p, i) => {
        const hub = i % 7 === 0;
        g += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${hub ? 10 : 4.5}" fill="currentColor" opacity="${hub ? 1 : 0.5}"/>`;
        if (hub) g += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="20" stroke="currentColor" fill="none" opacity="0.3"/>`;
      });
    } else if (kind === "pulse") {
      // a heart-monitor trace with a precision target on one beat (surgery)
      for (let i = 0; i <= 8; i++) g += `<path class="faint" d="M${80 + i * 80} 70V380" stroke-dasharray="2 6" stroke-width="1"/>`;
      for (let i = 0; i <= 4; i++) g += `<path class="faint" d="M80 ${70 + i * 77.5}H720" stroke-dasharray="2 6" stroke-width="1"/>`;
      const beat = (x0) => `L${x0} 260 L${x0 + 14} 250 L${x0 + 28} 260 L${x0 + 44} 260 L${x0 + 54} 282 L${x0 + 70} 160 L${x0 + 86} 306 L${x0 + 98} 260 L${x0 + 124} 260 L${x0 + 142} 244 L${x0 + 162} 260`;
      let d = "M80 260";
      [110, 330, 550].forEach((x0) => (d += beat(x0)));
      d += "L720 260";
      g += `<path d="${d}" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linejoin="round"/>`;
      const tx = 400, ty = 160;
      g += `<circle cx="${tx}" cy="${ty}" r="34" stroke="currentColor" fill="none" opacity="0.55" stroke-width="1.5"/>`;
      g += `<circle cx="${tx}" cy="${ty}" r="58" stroke="currentColor" fill="none" opacity="0.2" stroke-width="1.2" stroke-dasharray="4 6"/>`;
      g += `<path d="M${tx - 74} ${ty}H${tx - 42}M${tx + 42} ${ty}H${tx + 74}M${tx} ${ty - 74}V${ty - 42}M${tx} ${ty + 42}V${ty + 74}" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>`;
      g += `<circle cx="${tx}" cy="${ty}" r="6" fill="currentColor"/>`;
    } else if (kind === "waves") {
      // layered water lines with ripples where a line meets the surface (fishing)
      const cx = 470, cy = 250;
      for (let k = 0; k < 7; k++) {
        const base = 250 + k * 26, amp = 6 + k * 2, ph = r() * 6;
        let d = "";
        for (let x = 60; x <= 740; x += 10) {
          const y = base + Math.sin(x / (50 + k * 6) + ph) * amp;
          d += (x === 60 ? "M" : "L") + x + " " + y.toFixed(1);
        }
        g += `<path d="${d}" stroke="currentColor" stroke-width="${k === 0 ? 2.5 : 1.5}" fill="none" opacity="${(0.95 - k * 0.12).toFixed(2)}"/>`;
      }
      for (let i = 1; i <= 4; i++) g += `<ellipse cx="${cx}" cy="${cy}" rx="${i * 34}" ry="${i * 9}" stroke="currentColor" fill="none" opacity="${(0.6 - i * 0.12).toFixed(2)}" stroke-width="1.3"/>`;
      g += `<path d="M720 60 Q600 70 ${cx} ${cy - 4}" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.7"/>`;
      g += `<circle cx="${cx}" cy="${cy - 6}" r="7" fill="currentColor"/>`;
      for (let i = 0; i < 9; i++) g += `<circle cx="${(90 + r() * 260).toFixed(1)}" cy="${(80 + r() * 110).toFixed(1)}" r="${(1.5 + r() * 2).toFixed(1)}" fill="currentColor" opacity="0.35"/>`;
    } else {
      // "frames": a film strip with a rising line through it (growth strategy)
      for (let i = 0; i < 5; i++) {
        const x = 80 + i * 132;
        g += `<rect class="faint" x="${x}" y="110" width="112" height="210" rx="10" stroke-width="1.5" fill="none"/>`;
        for (let k = 0; k < 6; k++) {
          g += `<rect x="${x + 8 + k * 17}" y="92" width="9" height="9" rx="2" class="fill-faint"/>`;
          g += `<rect x="${x + 8 + k * 17}" y="329" width="9" height="9" rx="2" class="fill-faint"/>`;
        }
        if (i === 3) g += `<rect x="${x}" y="110" width="112" height="210" rx="10" fill="currentColor" opacity="0.12" stroke="currentColor" stroke-width="2"/>`;
      }
      g += `<path d="M80 300 C200 290 260 250 350 240 S520 190 600 150 S700 120 720 110" stroke="currentColor" stroke-width="3" fill="none"/>`;
      g += `<circle cx="600" cy="150" r="7" fill="currentColor"/>`;
    }
    return `<svg class="cover-art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="${W}" height="${H}" fill="none"/>${g}</svg>`;
  }

  function coverHTML(p, i = 0) {
    if (p.images && p.images[i]) {
      const alt = (p.imageAlts && p.imageAlts[i]) || p.title;
      return `<img src="${esc(p.images[i])}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
    }
    return coverArt(p.cover || "frames", p.id.length * 13 + i);
  }

  // -----------------------------------------------------------------------
  // 2. SHARED HEADER / MOBILE MENU / FOOTER
  // -----------------------------------------------------------------------
  const NAV = [
    { id: "about", label: "About", href: "about.html" },
    { id: "experience", label: "Experience & Education", href: "experience.html" },
    { id: "projects", label: "Projects", href: "projects.html" },
    { id: "contact", label: "Contact", href: "contact.html" },
  ];
  // The project detail page counts as "Projects" in the nav.
  const activeNav = page === "project" ? "projects" : page;
  const cur = (id) => (id === activeNav ? ' aria-current="page"' : "");
  // There are two resumes (Finance and Data Analytics, listed in content.js).
  // Each resume button opens a small menu to pick one; the PDF opens in a new tab.
  const RES = C.resume.versions;
  const resumeMenu = (btnCls, text, wrapCls = "") => `
    <div class="resume-menu ${wrapCls}">
      <button class="${btnCls}" type="button" aria-expanded="false" aria-haspopup="true">${text} ${I.chevron}</button>
      <div class="resume-pop" hidden>
        ${RES.map((r) => `<a class="resume-opt" href="${esc(r.pdf)}" target="_blank" rel="noopener">
          <span><span class="resume-opt-name">${esc(r.label)}</span><span class="resume-opt-note">${esc(r.note)}</span></span>${I.arrowUp}</a>`).join("")}
      </div>
    </div>`;

  function renderChrome() {
    const S = C.site;
    const header = document.getElementById("site-header");
    if (header) {
      header.outerHTML = `
      <header class="site-header" id="top-header">
        <div class="container header-inner">
          <a class="logo" href="index.html" aria-label="${esc(S.name)}, home">
            <span class="logo-mark" aria-hidden="true">${esc(S.shortName)}</span>
            <span class="logo-name">${esc(S.name)}</span>
          </a>
          <nav class="nav" aria-label="Primary">
            <span class="nav-indicator" aria-hidden="true"></span>
            <ul class="nav-list">
              ${NAV.map((n) => `<li><a class="nav-link" href="${n.href}"${cur(n.id)}>${n.label}</a></li>`).join("")}
            </ul>
            <span class="nav-dot" aria-hidden="true"></span>
          </nav>
          <div class="header-actions">
            ${resumeMenu("btn btn--sm btn--primary", "Resume", "resume-menu--right btn-resume")}
            <button class="icon-btn theme-toggle" type="button" aria-label="Switch colour theme">${I.moon}${I.sun}</button>
            <button class="icon-btn menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">
              <span class="menu-toggle-inner"><span></span><span></span></span>
            </button>
          </div>
        </div>
      </header>
      <div class="mobile-menu" id="mobile-menu" aria-label="Menu" inert>
        <ul>
          ${[{ id: "home", label: "Home", href: "index.html" }, ...NAV]
            .map((n, i) => `<li><a class="m-link" href="${n.href}"${cur(n.id)} style="transition-delay:${(0.04 * i).toFixed(2)}s"><span class="label">0${i + 1}</span>${n.label}</a></li>`).join("")}
        </ul>
        <div class="mobile-menu-foot">
          <div class="btn-row">
            ${RES.map((r, i) => `<a class="btn ${i === 0 ? "btn--primary" : ""}" href="${esc(r.pdf)}" target="_blank" rel="noopener">${esc(r.label)} resume ${I.arrowUp}</a>`).join("")}
          </div>
          <a class="text-link" href="mailto:${esc(S.email)}">${esc(S.email)}</a>
          <div class="btn-row">
            <a class="btn btn--sm" href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn ${I.arrowUp}</a>
            <a class="btn btn--sm" href="${esc(S.github)}" target="_blank" rel="noopener">GitHub ${I.arrowUp}</a>
          </div>
        </div>
      </div>`;
    }

    const footer = document.getElementById("site-footer");
    if (footer) {
      const year = new Date().getFullYear();
      footer.outerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-top">
            <div>
              <span class="label">Let's connect</span>
              <p class="footer-big" style="margin-top:1rem">Always happy to <a href="contact.html">start a conversation</a>.</p>
            </div>
            <div class="footer-cols">
              <div><span class="label">Explore</span><ul>
                <li><a href="index.html">Home</a></li><li><a href="about.html">About</a></li>
                <li><a href="experience.html">Experience & Education</a></li><li><a href="projects.html">Projects</a></li>
              </ul></div>
              <div><span class="label">Resume</span><ul>
                ${RES.map((r) => `<li><a href="${esc(r.pdf)}" target="_blank" rel="noopener">${esc(r.label)} (PDF)</a></li>`).join("")}
              </ul></div>
              <div><span class="label">Connect</span><ul>
                <li><a href="mailto:${esc(S.email)}">Email</a></li>
                <li><a href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li>
                <li><a href="${esc(S.github)}" target="_blank" rel="noopener">GitHub</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul></div>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${year} ${esc(S.name)} · ${esc(S.location)}</span>
            <a class="to-top" href="#main-content">Back to top ${I.arrow}</a>
          </div>
        </div>
      </footer>
      <div class="toast" role="status" aria-live="polite"></div>`;
    }
  }

  function initMobileMenu() {
    const btn = $(".menu-toggle");
    const menu = $("#mobile-menu");
    if (!btn || !menu) return;
    const set = (open) => {
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      if (open) { menu.removeAttribute("inert"); $("#top-header").classList.remove("is-hidden"); }
      else menu.setAttribute("inert", "");
    };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) { set(false); btn.focus(); } });
    window.addEventListener("resize", () => { if (window.innerWidth >= 960) set(false); });
  }

  // The pill that slides between nav links on hover, resting on the current page.
  function initNavIndicator() {
    const nav = $(".nav");
    const list = $(".nav-list");
    if (!list) return;
    const pill = $(".nav-indicator", nav);
    const dot = $(".nav-dot", nav);
    const active = $('.nav-link[aria-current="page"]', list);
    const moveTo = (el, show) => {
      if (!el) { pill.style.opacity = "0"; return; }
      pill.style.width = el.offsetWidth + "px";
      pill.style.transform = `translateX(${el.offsetLeft}px)`;
      pill.style.opacity = show ? "1" : "0";
    };
    const placeDot = () => {
      if (!active) return;
      dot.style.transform = `translateX(${active.offsetLeft + active.offsetWidth / 2 - 2}px)`;
      dot.style.opacity = "1";
    };
    list.querySelectorAll(".nav-link").forEach((a) => {
      a.addEventListener("mouseenter", () => moveTo(a, true));
      a.addEventListener("focus", () => moveTo(a, true));
    });
    list.addEventListener("mouseleave", () => moveTo(active, false));
    // Wait for web fonts so measurements are right.
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { placeDot(); moveTo(active, false); });
    window.addEventListener("resize", placeDot);
  }

  // Header: solid background once scrolled; slides away on scroll down,
  // comes back on scroll up, so it never sits over what you're reading.
  function initHeaderScroll() {
    const h = $("#top-header");
    if (!h) return;
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      h.classList.toggle("is-scrolled", y > 12);
      const goingDown = y > lastY;
      h.classList.toggle("is-hidden", goingDown && y > 400 && !document.body.classList.contains("menu-open"));
      lastY = y;
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    update();
  }

  // -----------------------------------------------------------------------
  // 3. THEME TOGGLE (the initial theme is set by a tiny script in <head>)
  // -----------------------------------------------------------------------
  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme-v2", theme); } catch (e) { /* private mode: fine */ }
    document.dispatchEvent(new CustomEvent("themechange"));
  }

  function initThemeToggle() {
    const btn = $(".theme-toggle");
    if (!btn) return;
    const label = () => {
      const t = document.documentElement.getAttribute("data-theme");
      btn.setAttribute("aria-label", t === "light" ? "Switch to dark theme" : "Switch to light theme");
    };
    label();
    btn.addEventListener("click", (e) => {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      // Circle-reveal from the button, where supported.
      if (!document.startViewTransition || reduceMotion) { setTheme(next); label(); return; }
      const rect = btn.getBoundingClientRect();
      const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
      const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      document.documentElement.classList.add("theme-switching");
      let applied = false;
      const apply = () => { if (applied) return; applied = true; setTheme(next); label(); };
      const vt = document.startViewTransition(apply);
      // Safety net: if the browser stalls the transition, switch anyway.
      setTimeout(() => { if (!applied) { apply(); document.documentElement.classList.remove("theme-switching"); } }, 500);
      vt.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      });
      vt.finished.finally(() => document.documentElement.classList.remove("theme-switching"));
    });
  }

  // -----------------------------------------------------------------------
  // 4. INTERACTIONS
  // -----------------------------------------------------------------------
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((el) => io.observe(el));
  }

  // Soft light that follows the cursor on cards.
  function initSpotlight() {
    if (window.matchMedia("(hover: none)").matches) return;
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest(".spotlight");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    }, { passive: true });
  }

  function toast(msg) {
    const t = $(".toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function copyText(text, msg) {
    const done = () => toast(msg);
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, () => fallback());
    else fallback();
    function fallback() {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { /* ignore */ }
      ta.remove();
    }
  }

  // -----------------------------------------------------------------------
  // 5. HERO RIDGELINE: stacked lines that rise into peaks, like a ridgeline
  //    chart and a mountain range at the same time. Gently moves, reacts to
  //    the cursor, and pauses when off-screen or when motion is reduced.
  // -----------------------------------------------------------------------
  function initRidgeline() {
    const canvas = $(".hero-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, dpr = 1, raf = 0, running = false, t = 0;
    let mouse = { x: -9999, y: -9999, k: 0 };
    let colors = {};

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      colors.bg = cs.getPropertyValue("--bg").trim();
      colors.rgb = cs.getPropertyValue("--ridge").trim();
      colors.light = document.documentElement.getAttribute("data-theme") === "light";
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    // Each line gets its own fixed "personality" (peak positions/heights).
    const LINES = 26;
    const seeds = Array.from({ length: LINES }, (_, i) => {
      const r = rng(i * 97 + 3);
      return { c1: 0.15 + r() * 0.35, c2: 0.5 + r() * 0.4, p1: 0.4 + r() * 0.8, p2: 0.3 + r() * 0.9, s1: 0.05 + r() * 0.08, s2: 0.04 + r() * 0.1, ph: r() * 6.28 };
    });

    function draw() {
      ctx.clearRect(0, 0, W, H);
      const n = W < 600 ? 18 : LINES;
      const top = H * 0.12;
      const gap = (H * 0.9 - top) / n;
      const amp = Math.min(H * 0.34, 150);
      const step = W < 600 ? 5 : 6;
      const mk = mouse.k;
      for (let i = 0; i < n; i++) {
        const s = seeds[i];
        const base = top + i * gap + gap;
        const depth = i / (n - 1);              // 0 = back, 1 = front
        ctx.beginPath();
        for (let x = 0; x <= W + step; x += step) {
          const u = x / W;
          const d1 = (u - (s.c1 + 0.04 * Math.sin(t * 0.25 + s.ph))) / s.s1;
          const d2 = (u - (s.c2 + 0.05 * Math.cos(t * 0.2 + s.ph))) / s.s2;
          let h = s.p1 * Math.exp(-d1 * d1) + s.p2 * Math.exp(-d2 * d2);
          h += 0.05 * Math.sin(u * 22 + t * 0.9 + i) + 0.03 * Math.sin(u * 51 - t * 0.6 + s.ph);
          // cursor lifts nearby lines a little
          if (mk > 0) {
            const dx = (x - mouse.x) / 140, dy = (base - mouse.y) / 160;
            h += 0.55 * mk * Math.exp(-dx * dx - dy * dy);
          }
          const y = base - Math.max(0, h) * amp * (0.45 + 0.55 * depth);
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        // fill below with the background so front lines hide back ones
        ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
        ctx.fillStyle = colors.bg;
        ctx.fill();
        const a = (colors.light ? 0.08 : 0.05) + depth * (colors.light ? 0.38 : 0.36);
        ctx.strokeStyle = `rgba(${colors.rgb}, ${a.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    }

    function loop() {
      t += 0.012;
      mouse.k += ((mouse.x > -9000 ? 1 : 0) - mouse.k) * 0.05;
      draw();
      if (running) raf = requestAnimationFrame(loop);
    }
    const start = () => { if (!running && !reduceMotion) { running = true; raf = requestAnimationFrame(loop); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    readColors();
    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("themechange", () => { readColors(); draw(); });
    const hero = canvas.closest(".hero");
    hero.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
    new IntersectionObserver(([en]) => (en.isIntersecting ? start() : stop())).observe(canvas);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  }

  // -----------------------------------------------------------------------
  // 6. PAGE RENDERERS
  // -----------------------------------------------------------------------
  const chips = (list, cls = "") => (list || []).map((x) => `<span class="chip ${cls}">${esc(x)}</span>`).join("");

  // Project card: picture, title, one-line description, main tools. No paragraphs.
  function projectCard(p, { wide = false, delay = 0 } = {}) {
    const art = !(p.images && p.images[0]);
    return `
      <a class="project-card reveal ${wide ? "is-wide" : ""}" href="${projectUrl(p)}" data-category="${esc(p.category)}" style="--d:${delay}s">
        <div class="project-cover ${art ? "is-art" : ""}">${coverHTML(p)}<span class="chip">${esc(p.category)}</span></div>
        <div class="project-body">
          <div class="project-top"><h3 class="project-title">${esc(p.title)} ${I.arrow}</h3><span class="role-dates">${esc(p.dates)}</span></div>
          <p class="project-sub">${esc(p.subtitle)}</p>
          <div class="project-foot chips">${chips((p.tools || []).slice(0, 3))}</div>
        </div>
      </a>`;
  }

  // The badge beside each role: its icon, or the organization's first letter.
  const roleBadge = (r, i) => `<span class="role-badge t${i % 4}" aria-hidden="true">${r.icon && I[r.icon] ? I[r.icon] : esc((r.organization || r.role).trim().charAt(0))}</span>`;
  const slug = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const roleId = (r) => r.id || slug(r.organization || r.role);

  // A photo that opens bigger when clicked (uses the pop-up viewer).
  const zoomImg = (src, alt, title, meta = "", cls = "") => `
    <button class="zoom ${cls}" type="button" data-zoom="${esc(src)}" data-zoom-alt="${esc(alt)}" data-zoom-title="${esc(title)}" data-zoom-meta="${esc(meta)}" aria-label="Enlarge: ${esc(title)}">
      <img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">
      <span class="zoom-hint" aria-hidden="true">${I.expand}</span>
    </button>`;

  // One role. Highlights are always visible; details + skills open on click.
  function roleCard(r, i = 0) {
    const id = roleId(r);
    const current = /present/i.test(r.dates);
    const hasMore = (r.details && r.details.length) || (r.skills && r.skills.length);
    return `
      <article class="role reveal ${r.photo ? "has-photo" : ""}" id="${id}" style="--d:${(Math.min(i, 3) * 0.05).toFixed(2)}s">
        ${roleBadge(r, i)}
        <div class="role-main">
          <header class="role-head">
            <div class="role-headline"><h3 class="role-title">${esc(r.role)}</h3><span class="role-dates">${esc(r.dates)}</span></div>
            <p class="role-org">${esc(r.organization)}${r.place ? ` · ${esc(r.place)}` : ""}</p>
            <div class="role-tags">${r.type ? `<span class="role-type">${esc(r.type)}</span>` : ""}${current ? `<span class="role-current"><span class="status-dot"></span>Current</span>` : ""}</div>
          </header>
          ${r.highlights && r.highlights.length ? `<ul class="role-bullets">${r.highlights.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
          ${hasMore ? `
            <div class="role-more" id="${id}-more" hidden>
              ${r.details && r.details.length ? `<ul class="role-bullets">${r.details.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
              ${r.skills && r.skills.length ? `<div class="chips">${chips(r.skills)}</div>` : ""}
            </div>
            <button class="role-toggle" type="button" aria-expanded="false" aria-controls="${id}-more">
              <span class="when-closed">More details</span><span class="when-open">Show less</span>${I.plus}
            </button>` : ""}
        </div>
        ${r.photo ? `<figure class="role-photo">${zoomImg(r.photo, r.photoAlt || r.photoCaption || r.role, r.photoCaption || r.role, r.organization)}${r.photoCaption ? `<figcaption>${esc(r.photoCaption)}</figcaption>` : ""}</figure>` : ""}
      </article>`;
  }

  // "More details" buttons on roles. Also opens a role linked as experience.html#its-id.
  function initRoleToggles() {
    const setOpen = (btn, open) => {
      btn.setAttribute("aria-expanded", String(open));
      document.getElementById(btn.getAttribute("aria-controls")).hidden = !open;
    };
    document.querySelectorAll(".role-toggle").forEach((btn) =>
      btn.addEventListener("click", () => setOpen(btn, btn.getAttribute("aria-expanded") !== "true")));
    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target && target.classList.contains("role")) {
      const btn = $(".role-toggle", target);
      if (btn) setOpen(btn, true);
      target.classList.add("is-in", "is-target");
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    }
  }

  // Placeholder shown wherever a photo hasn't been added yet.
  const photoPlaceholder = (title, hint, seed = 7) => `
    <div class="ph">${topo(seed)}<span class="ph-icon">${I.camera}</span><strong>${esc(title)}</strong>${hint ? `<span class="ph-hint">${esc(hint)}</span>` : ""}</div>`;

  function photoTile(ph, i) {
    if (ph.src) {
      return `<figure class="photo"><img src="${esc(ph.src)}" alt="${esc(ph.alt || ph.caption)}" loading="lazy" decoding="async"><figcaption>${esc(ph.caption)}</figcaption></figure>`;
    }
    return `<figure class="photo photo--placeholder" aria-label="${esc(ph.caption)}: photo coming soon">${photoPlaceholder(ph.caption, "Photo coming soon", i * 31 + 5)}</figure>`;
  }

  const sectionHead = (label, title, text = "", link = "") => `
    <div class="section-head ${link ? "section-head--row" : ""} reveal">
      <div style="display:grid;gap:.9rem">
        <span class="label label--accent">${esc(label)}</span>
        <h2>${accent(title)}</h2>
        ${text ? `<p>${esc(text)}</p>` : ""}
      </div>
      ${link}
    </div>`;

  const pageHero = (label, title, lede, extra = "") => `
    <section class="page-hero">
      <div class="container">
        <span class="label label--accent hero-anim">${esc(label)}</span>
        <h1 class="hero-anim" style="animation-delay:.05s">${accent(title)}</h1>
        ${lede ? `<p class="lede hero-anim" style="animation-delay:.12s">${esc(lede)}</p>` : ""}
        ${extra}
      </div>
    </section>`;

  // ---- HOME ---------------------------------------------------------------
  function renderHome(main) {
    const H = C.home, S = C.site;
    const [first, ...rest] = S.name.split(" ");
    const featured = H.featuredProjects.map(projectById).filter(Boolean);
    // Home shows a mix: competitions, a venture, and the current job.
    const roles = [...C.leadership.slice(0, 2), (C.ventures || [])[0], C.experience[0]].filter(Boolean);
    const headshot = H.headshot
      ? `<img src="${esc(H.headshot)}" alt="${esc(H.headshotAlt)}">`
      : photoPlaceholder("Headshot coming soon", "A clear, friendly photo of you from the shoulders up works best here.", 11);

    main.innerHTML = `
      <section class="hero" aria-labelledby="hero-name">
        <canvas class="hero-canvas" aria-hidden="true"></canvas>
        <div class="container hero-grid">
          <div>
            <div class="hero-meta hero-anim">
              <span class="hero-badge"><span class="laurier">${I.laurier}</span>${esc(H.eyebrow)}</span>
              ${S.availability ? `<span class="role-current"><span class="status-dot"></span>${esc(S.availability)}</span>` : ""}
            </div>
            <h1 class="hero-name" id="hero-name">
              <span class="line"><span>${esc(first)}</span></span>
              <span class="line"><span>${esc(rest.join(" "))}</span></span>
            </h1>
            <p class="hero-tagline hero-anim" style="animation-delay:.25s">${accent(H.tagline)}</p>
            <p class="hero-desc hero-anim" style="animation-delay:.32s">${esc(H.introBody)}</p>
            <div class="btn-row hero-anim" style="animation-delay:.4s">
              <a class="btn btn--primary" href="projects.html">See my projects ${I.arrow}</a>
              ${resumeMenu("btn", "View resume")}
              <a class="btn" href="about.html">About me</a>
            </div>
          </div>
          <div class="hero-visual hero-anim" style="animation-delay:.2s">
            <figure class="hero-photo" ${H.headshot ? "" : 'aria-label="Headshot coming soon"'}>${headshot}</figure>
            <span class="hero-tag hero-tag--a">${I.pin}${esc(S.location.split(",").slice(0, 2).join(","))}</span>
            <span class="hero-tag hero-tag--b">${I.cap}BBA · Class of 2029</span>
          </div>
        </div>
      </section>

      <section class="section section--tight" style="padding-top:0">
        <div class="container">
          <div class="highlights reveal" style="--n:${(H.highlights || []).length}">
            ${(H.highlights || []).map((h) => `<div class="hl"><span class="hl-value">${esc(h.value)}</span><span class="hl-label">${esc(h.label)}</span></div>`).join("")}
          </div>
        </div>
      </section>

      <section class="section band band--panel">
        <div class="container">
          ${sectionHead("Selected work", "Things I've *built*", "", `<a class="btn" href="projects.html">All projects ${I.arrow}</a>`)}
          <div class="project-grid">
            ${featured.map((p, i) => projectCard(p, { delay: (i % 2) * 0.06 })).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container split">
          <div>
            ${sectionHead("Experience", "What I've been *up to*")}
            <a class="btn reveal" href="experience.html">Experience & education ${I.arrow}</a>
          </div>
          <div class="row-list reveal" style="--d:.1s">
            ${roles.map((r, i) => `
              <a class="row-item" href="experience.html#${roleId(r)}">
                ${roleBadge(r, i)}
                <div><h3>${esc(r.role)}</h3><p class="row-org">${esc(r.organization)}</p></div>
                <span class="role-dates">${esc(r.dates)}</span>
              </a>`).join("")}
          </div>
        </div>
      </section>

      <section class="section section--alt">
        <div class="container">
          ${sectionHead("Life outside work", H.interestsHeading, H.interestsBody, `<a class="btn" href="about.html">More about me ${I.arrow}</a>`)}
          <div class="mosaic reveal">${C.photos.slice(0, 4).map((ph, i) => photoTile(ph, i)).join("")}</div>
        </div>
      </section>

      <section class="section" style="padding-bottom:0">
        <div class="container">
          <div class="band cta reveal" style="border-radius:clamp(20px,3vw,36px)">
            <div class="cta-rings" aria-hidden="true"></div>
            <span class="label label--accent">Contact</span>
            <h2 style="margin-top:1rem">${accent(C.contact.heading)}</h2>
            <p>${esc(C.contact.body)}</p>
            <div class="btn-row">
              <a class="btn btn--primary" href="contact.html">Get in touch ${I.arrow}</a>
              <a class="btn" href="${esc(S.linkedin)}" target="_blank" rel="noopener">Connect on LinkedIn ${I.arrowUp}</a>
            </div>
          </div>
        </div>
      </section>`;
    initRidgeline();
  }

  // ---- ABOUT --------------------------------------------------------------
  // Short intro, then tabs (background, what drives me, interests, values),
  // then the photo gallery.
  function renderAbout(main) {
    const A = C.about;
    const groups = [...new Set(A.interests.map((x) => x.group))];
    const portrait = A.portrait
      ? `<img src="${esc(A.portrait)}" alt="${esc(A.portraitAlt)}">`
      : photoPlaceholder("Photo coming soon", "", 11);

    const tabs = [
      ...(A.sections || []).map((s) => ({ label: s.tab, body: `<p class="tab-text">${esc(s.text)}</p>` })),
      {
        label: A.interestsTab || "Interests",
        body: `<div class="interest-cols">${groups.map((g) => `
          <div><h3 class="label">${esc(g)}</h3><ul class="interest-list">
            ${A.interests.filter((x) => x.group === g).map((x) => `<li class="interest-item"><span class="ic">${I[x.icon] || I.compass}</span>${esc(x.name)}</li>`).join("")}
          </ul></div>`).join("")}</div>`,
      },
      {
        label: A.valuesTab || "Values",
        body: `<ul class="value-list">${A.values.map((v) => `<li><strong>${esc(v.name)}</strong><span>${esc(v.text)}</span></li>`).join("")}</ul>`,
      },
    ];

    main.innerHTML = `
      <section class="hero about-hero">
        <div class="container hero-grid">
          <div>
            <span class="label label--accent hero-anim">About</span>
            <h1 class="hero-anim" style="animation-delay:.05s">${accent(A.heading)}</h1>
            <p class="lede hero-anim" style="animation-delay:.12s;margin-bottom:2rem">${esc(A.lede)}</p>
            <div class="btn-row hero-anim" style="animation-delay:.18s">
              ${resumeMenu("btn btn--primary", "View my resume")}
              <a class="btn" href="contact.html">Get in touch</a>
            </div>
          </div>
          <div class="hero-visual hero-anim" style="animation-delay:.15s">
            <figure class="hero-photo">${portrait}</figure>
          </div>
        </div>
      </section>

      <section class="section section--tight" style="padding-top:0">
        <div class="container">
          <div class="about-tabs reveal">
            <div class="tab-list" role="tablist" aria-label="About me">
              ${tabs.map((t, i) => `<button class="tab" role="tab" type="button" id="tab-${i}" aria-controls="panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span class="num">${String(i + 1).padStart(2, "0")}</span>${esc(t.label)}</button>`).join("")}
            </div>
            <div class="tab-panels">
              ${tabs.map((t, i) => `<div class="tab-panel" role="tabpanel" id="panel-${i}" aria-labelledby="tab-${i}" tabindex="0" ${i === 0 ? "" : "hidden"}>${t.body}</div>`).join("")}
            </div>
          </div>
        </div>
      </section>

      <section class="section section--alt">
        <div class="container">
          ${sectionHead("Adventures", "Out *exploring*")}
          <div class="gallery reveal">${C.photos.map((ph, i) => photoTile(ph, i)).join("")}</div>
        </div>
      </section>`;

    // Tabs: click, or use the arrow keys.
    const tabEls = [...main.querySelectorAll(".tab")];
    const select = (i, focus) => {
      tabEls.forEach((t, k) => {
        const on = k === i;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tabEls[i].focus();
    };
    tabEls.forEach((t, i) => {
      t.addEventListener("click", () => select(i));
      t.addEventListener("keydown", (e) => {
        const n = tabEls.length;
        const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (k) { e.preventDefault(); select((i + k + n) % n, true); }
        if (e.key === "Home") { e.preventDefault(); select(0, true); }
        if (e.key === "End") { e.preventDefault(); select(n - 1, true); }
      });
    });
  }

  // ---- EXPERIENCE & EDUCATION ---------------------------------------------
  // One page: leadership, work, ventures, education, skills & certifications.
  function renderExperience(main) {
    const V = C.ventures || [];
    const E = C.education;
    const parts = [
      { id: "leadership", label: "Leadership" },
      { id: "work", label: "Work" },
      V.length && { id: "ventures", label: "Ventures" },
      { id: "education", label: "Education" },
      { id: "skills", label: "Skills" },
    ].filter(Boolean);
    const jump = `
      <nav class="jump hero-anim" style="animation-delay:.18s" aria-label="On this page">
        ${parts.map((p) => `<a href="#${p.id}">${esc(p.label)}</a>`).join("")}
        ${resumeMenu("jump-resume", `${I.download} Resume`)}
      </nav>`;

    // Education extras, each hidden until filled in.
    const eduRows = [
      ...(E.previous || []).map((h) => `<div class="edu-row"><span class="label">${esc(h.dates)}</span><div><h3>${esc(h.school)}</h3><p>${esc(h.program)}${h.place ? ` · ${esc(h.place)}` : ""}</p></div></div>`),
      ...(E.awards || []).map((a) => `<div class="edu-row"><span class="label">Award${a.year ? ` · ${esc(a.year)}` : ""}</span><div><h3>${esc(a.name)}</h3></div></div>`),
      E.gpa && `<div class="edu-row"><span class="label">GPA</span><div><h3>${esc(E.gpa)}</h3></div></div>`,
      E.coursework && E.coursework.length && `<div class="edu-row"><span class="label">Relevant coursework</span><div><ul class="focus-list">${E.coursework.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div></div>`,
    ].filter(Boolean);

    // Simple progress through the 4-year degree (Sept 2025 – Apr 2029).
    const yearIdx = Math.min(4, Math.max(1, Math.ceil((Date.now() - new Date(2025, 8, 1)) / (365.25 * 864e5))));
    const eduPhoto = E.photo
      ? `<img src="${esc(E.photo)}" alt="${esc(E.photoAlt)}" loading="lazy">`
      : photoPlaceholder("Campus photo coming soon", "Best fit: you on Laurier's campus or with your BBA cohort.", 23);

    const skillName = (s) => {
      const p = (s.usedIn || []).map(projectById).find(Boolean);
      return p ? `<a href="${projectUrl(p)}" title="See it in ${esc(p.title)}">${esc(s.name)} ${I.arrow}</a>` : `<span>${esc(s.name)}</span>`;
    };

    const group = (id, label, title, roles, offset, alt) => `
      <section class="section ${alt ? "section--alt" : ""}" id="${id}">
        <div class="container">
          ${sectionHead(label, title)}
          <div class="timeline">${roles.map((r, i) => roleCard(r, i + offset)).join("")}</div>
        </div>
      </section>`;

    main.innerHTML = `
      ${pageHero("Experience & Education", "What I've *done*", "Leadership, work, things I've started, and where I study.", jump)}
      ${group("leadership", "Leadership & competitions", "Stepping *up*", C.leadership, 2)}
      ${group("work", "Part-time work", "Where I've *worked*", C.experience, 0, true)}
      ${V.length ? group("ventures", "Ventures", "Things I *started*", V, 1) : ""}

      <section class="section band band--panel" id="education">
        <div class="container">
          ${sectionHead("Education", "Where I *study*")}
          <div class="edu-grid">
            <div class="edu-main reveal">
              <span class="label label--accent">${esc(E.status)}</span>
              <h3 class="edu-school">${esc(E.school)}</h3>
              <p class="edu-program">${esc(E.program)}</p>
              ${E.intendedConcentration || E.intendedMinor ? `<p class="edu-minor">Working toward ${[E.intendedConcentration && `a <strong>${esc(E.intendedConcentration)}</strong> concentration`, E.intendedMinor && `a minor in <strong>${esc(E.intendedMinor)}</strong>`].filter(Boolean).join(" and ")}</p>` : ""}
              <div class="edu-meta">
                <div><span class="label">Dates</span><span class="value">${esc(E.dates)}</span></div>
                <div><span class="label">Year ${yearIdx} of 4</span><div class="progress-track" aria-hidden="true">${[1, 2, 3, 4].map((n) => `<span class="${n <= yearIdx ? "on" : ""}"></span>`).join("")}</div></div>
              </div>
              <div><span class="label">Academic interests</span><ul class="focus-list" style="margin-top:.7rem">${E.focusAreas.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></div>
            </div>
            <figure class="edu-photo reveal" style="--d:.08s">${eduPhoto}</figure>
          </div>
          ${eduRows.length ? `<div class="edu-rows reveal">${eduRows.join("")}</div>` : ""}
        </div>
      </section>

      <section class="section section--alt" id="skills">
        <div class="container">
          ${sectionHead("Skills & certifications", "What I *bring*")}
          <div class="skill-cols reveal">
            ${C.skills.map((cat) => `
              <div>
                <h3 class="label">${esc(cat.category)}</h3>
                <ul class="skill-list">${cat.items.map((s) => `<li>${skillName(s)}</li>`).join("")}</ul>
              </div>`).join("")}
          </div>
          <div class="tools-row reveal">
            <h3 class="label">Tools I use</h3>
            <div class="chips">${chips(C.tools)}</div>
          </div>
          <div class="cert-grid">${C.certifications.map(certCard).join("")}</div>
        </div>
      </section>`;
  }

  // ---- PROJECTS -----------------------------------------------------------
  function renderProjects(main) {
    const cats = ["All", ...new Set(C.projects.map((p) => p.category))];
    const count = (c) => (c === "All" ? C.projects.length : C.projects.filter((p) => p.category === c).length);
    main.innerHTML = `
      ${pageHero("Projects", "Things I've *built*", "Games, data, software and strategy. Open one for the full story.")}
      <section class="section section--tight">
        <div class="container">
          <div class="filter-bar reveal" role="group" aria-label="Filter projects by category">
            ${cats.map((c, i) => `<button class="filter-btn" type="button" data-filter="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}<span class="count">${count(c)}</span></button>`).join("")}
          </div>
          <div class="project-grid" id="project-grid">
            ${C.projects.map((p, i) => projectCard(p, { wide: i === 0, delay: (i % 2) * 0.06 })).join("")}
          </div>
          <p class="sr-only" id="filter-status" aria-live="polite"></p>
        </div>
      </section>`;

    const grid = $("#project-grid");
    main.querySelectorAll(".filter-btn").forEach((btn) => btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      main.querySelectorAll(".filter-btn").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      const apply = () => {
        let shown = 0;
        grid.querySelectorAll(".project-card").forEach((card) => {
          const show = f === "All" || card.dataset.category === f;
          card.classList.toggle("is-filtered-out", !show);
          card.classList.add("is-in");
          // first visible card is wide only when showing everything
          card.classList.toggle("is-wide", show && f === "All" && shown === 0);
          if (show) shown++;
        });
        $("#filter-status").textContent = `Showing ${shown} project${shown === 1 ? "" : "s"}`;
      };
      if (document.startViewTransition && !reduceMotion) document.startViewTransition(apply); else apply();
    }));
  }

  // ---- PROJECT DETAIL (project.html?id=...) -------------------------------
  // Order: what it is → why → what I did → tools & skills → what came of it.
  function renderProject(main) {
    const id = new URLSearchParams(location.search).get("id");
    const p = projectById(id);
    if (!p) {
      main.innerHTML = `${pageHero("Projects", "Project not *found*", "That project doesn't exist, or its link has changed.")}
        <div class="container"><a class="btn" href="projects.html">See all projects ${I.arrow}</a></div>`;
      return;
    }
    document.title = `${p.title} | ${C.site.name}`;
    const md = $('meta[name="description"]');
    if (md) md.setAttribute("content", p.summary);

    const idx = C.projects.indexOf(p);
    const next = C.projects[(idx + 1) % C.projects.length];
    const imgs = p.images || [];
    const alt = (i) => (p.imageAlts && p.imageAlts[i]) || p.title;
    const media = imgs.length
      ? `<div class="pd-media ${imgs.length > 1 ? "two" : ""} reveal">${imgs.slice(0, 2).map((src, i) => `<div class="project-cover">${zoomImg(src, alt(i), p.title, alt(i))}</div>`).join("")}</div>`
      : `<div class="pd-media reveal"><div class="project-cover is-art">${coverHTML(p)}</div></div>`;

    const links = [
      p.live && `<a class="btn btn--primary" href="${esc(p.live)}" target="_blank" rel="noopener">${esc(p.liveLabel || "Live demo")} ${I.arrowUp}</a>`,
      p.github && `<a class="btn" href="${esc(p.github)}" target="_blank" rel="noopener">${I.github} View on GitHub</a>`,
      p.extraLink && p.extraLink.url && `<a class="btn" href="${esc(p.extraLink.url)}" target="_blank" rel="noopener">${esc(p.extraLink.label)} ${I.arrowUp}</a>`,
    ].filter(Boolean).join("");

    main.innerHTML = `
      <section class="page-hero pd-hero">
        <div class="container">
          <a class="pd-back hero-anim" href="projects.html">${I.arrow} All projects</a>
          <h1 class="hero-anim" style="animation-delay:.05s">${esc(p.title)}</h1>
          <p class="lede hero-anim" style="animation-delay:.12s">${esc(p.summary)}</p>
          ${links ? `<div class="btn-row hero-anim" style="animation-delay:.16s;margin-top:1.75rem">${links}</div>` : ""}
          ${p.liveNote ? `<p class="pd-note hero-anim" style="animation-delay:.18s">${esc(p.liveNote)}</p>` : ""}
          <div class="pd-meta hero-anim" style="animation-delay:.2s">
            <div><span class="label">Role</span><span class="value">${esc(p.role)}</span></div>
            <div><span class="label">When</span><span class="value">${esc(p.dates)}</span></div>
            <div><span class="label">Category</span><span class="value">${esc(p.category)}</span></div>
          </div>
        </div>
      </section>
      <div class="container">
        ${media}
        <div class="pd-story">
          <div class="pd-block reveal"><span class="label label--accent">01</span><h2>${esc(p.problemLabel || "The problem")}</h2><p>${esc(p.problem)}</p></div>
          <div class="pd-block reveal" style="--d:.06s"><span class="label label--accent">02</span><h2>What I did</h2><p>${esc(p.contribution)}</p></div>
        </div>
        <div class="pd-tools reveal">
          <div><h3 class="label">Built with</h3><div class="chips">${chips(p.tools, "chip--accent")}</div></div>
          <div><h3 class="label">Skills</h3><div class="chips">${chips(p.skills)}</div></div>
        </div>
        <div class="pd-results reveal">
          <div>
            <span class="label label--accent">03</span>
            <h2>What came of it</h2>
          </div>
          <div>
            <ul class="role-bullets">${(p.highlights || []).map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
            ${p.learned ? `<p class="pd-learned"><span class="label">What I learned</span>${esc(p.learned)}</p>` : ""}
          </div>
        </div>
        <div class="section" style="padding-bottom:0">
          <a class="card spotlight pd-next reveal" href="${projectUrl(next)}">
            <span class="label">Next project</span>
            <h3>${esc(next.title)} ${I.arrow}</h3>
            <p class="muted" style="margin:0">${esc(next.subtitle)}</p>
          </a>
        </div>
      </div>`;
  }

  // A certification. With an "image", it's a button that opens the certificate.
  function certCard(c) {
    const meta = [c.issuer, c.year].filter(Boolean).join(" · ");
    const inner = `<span class="ic">${I[c.icon] || I.heart}</span><span class="cert-txt"><h3>${esc(c.name)}</h3>${meta ? `<p>${esc(meta)}</p>` : ""}${c.image ? `<span class="cert-view">View certificate ${I.arrowUp}</span>` : ""}</span>`;
    return c.image
      ? `<button class="card cert cert--btn reveal" type="button" data-zoom="${esc(c.image)}" data-zoom-alt="${esc(c.name)} certificate" data-zoom-title="${esc(c.name)}" data-zoom-meta="${esc(meta)}" data-zoom-contain>${inner}</button>`
      : `<div class="card cert reveal">${inner}</div>`;
  }

  // Pop-up viewer for any button with data-zoom (photos, screenshots, certificates).
  function initLightbox() {
    const btns = document.querySelectorAll("[data-zoom]");
    if (!btns.length) return;
    const dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", "Image viewer");
    dlg.innerHTML = `
      <div class="lightbox-inner">
        <div class="lightbox-head">
          <div><h2 class="lightbox-title"></h2><p class="lightbox-meta"></p></div>
          <button class="icon-btn lightbox-close" type="button" aria-label="Close">${I.close}</button>
        </div>
        <img class="lightbox-img" alt="">
      </div>`;
    document.body.appendChild(dlg);
    const img = $(".lightbox-img", dlg);
    let opener = null;
    const close = () => dlg.close();
    btns.forEach((b) => b.addEventListener("click", () => {
      opener = b;
      img.src = b.dataset.zoom;
      img.alt = b.dataset.zoomAlt || "";
      img.classList.toggle("is-doc", b.hasAttribute("data-zoom-contain"));
      $(".lightbox-title", dlg).textContent = b.dataset.zoomTitle || "";
      const meta = b.dataset.zoomMeta || "";
      $(".lightbox-meta", dlg).textContent = meta === b.dataset.zoomAlt ? "" : meta;
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
      document.body.classList.add("menu-open"); // stops the page scrolling behind
    }));
    $(".lightbox-close", dlg).addEventListener("click", close);
    dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); }); // click outside
    dlg.addEventListener("close", () => { document.body.classList.remove("menu-open"); if (opener) opener.focus(); });
  }

  // ---- CONTACT ------------------------------------------------------------
  function renderContact(main) {
    const S = C.site, K = C.contact, R = C.resume;
    const useEndpoint = !!K.formEndpoint;
    main.innerHTML = `
      ${pageHero("Contact", K.heading, K.body)}
      <section class="section section--tight">
        <div class="container contact-grid">
          <div class="card form-card reveal">
            <form class="form" id="contact-form" novalidate>
              <div class="form-row">
                <div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required><span class="err" aria-live="polite"></span></div>
                <div class="field"><label for="f-email">Your email</label><input id="f-email" name="email" type="email" autocomplete="email" required><span class="err" aria-live="polite"></span></div>
              </div>
              <div class="field"><label for="f-reason">What's it about?</label>
                <select id="f-reason" name="reason">${K.reasons.map((r) => `<option>${esc(r)}</option>`).join("")}</select>
              </div>
              <div class="field"><label for="f-msg">Message</label><textarea id="f-msg" name="message" required></textarea><span class="err" aria-live="polite"></span></div>
              <div class="btn-row" style="align-items:center">
                <button class="btn btn--primary" type="submit">${useEndpoint ? "Send message" : "Write email"} ${I.arrow}</button>
              </div>
              <p class="form-note">${useEndpoint ? "Your message comes straight to my inbox." : `This opens your email app with your message filled in, addressed to ${esc(S.email)}.`}</p>
              <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
            </form>
          </div>
          <div class="contact-list">
            <button class="card contact-item reveal" type="button" id="copy-email">
              <span class="ic">${I.mail}</span><span class="txt"><span class="label">Email · click to copy</span><span class="val">${esc(S.email)}</span></span><span class="go">${I.copy}</span>
            </button>
            <a class="card contact-item reveal" href="${esc(S.linkedin)}" target="_blank" rel="noopener">
              <span class="ic">${I.linkedin}</span><span class="txt"><span class="label">LinkedIn</span><span class="val">in/karimnasereddin</span></span><span class="go">${I.arrowUp}</span>
            </a>
            <a class="card contact-item reveal" href="${esc(S.github)}" target="_blank" rel="noopener">
              <span class="ic">${I.github}</span><span class="txt"><span class="label">GitHub</span><span class="val">karimnasereddin</span></span><span class="go">${I.arrowUp}</span>
            </a>
            ${R.versions.map((r) => `<a class="card contact-item reveal" href="${esc(r.pdf)}" download="${esc(r.downloadName)}">
              <span class="ic">${I.file}</span><span class="txt"><span class="label">${esc(r.label)} resume · PDF</span><span class="val">Download (updated ${esc(R.lastUpdated)})</span></span><span class="go">${I.download}</span>
            </a>`).join("")}
            ${S.phone ? `<a class="card contact-item reveal" href="tel:${esc(S.phone.replace(/[^\d+]/g, ""))}">
              <span class="ic">${I.phone}</span><span class="txt"><span class="label">Phone</span><span class="val">${esc(S.phone)}</span></span><span class="go">${I.arrowUp}</span>
            </a>` : ""}
          </div>
        </div>
      </section>`;

    $("#copy-email").addEventListener("click", () => copyText(S.email, "Email copied"));

    const form = $("#contact-form");
    const status = $("#form-status");
    const setErr = (input, msg) => {
      const f = input.closest(".field");
      f.classList.toggle("invalid", !!msg);
      $(".err", f).textContent = msg || "";
      input.setAttribute("aria-invalid", msg ? "true" : "false");
    };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = form.name.value.trim(), email = form.email.value.trim(), msg = form.message.value.trim(), reason = form.reason.value;
      let ok = true;
      setErr(form.name, name ? "" : (ok = false, "Please add your name."));
      setErr(form.email, /^\S+@\S+\.\S+$/.test(email) ? "" : (ok = false, "Please add a valid email."));
      setErr(form.message, msg ? "" : (ok = false, "Please write a message."));
      if (!ok) { form.querySelector("[aria-invalid='true']").focus(); return; }

      if (useEndpoint) {
        status.className = "form-status"; status.textContent = "Sending…";
        try {
          const res = await fetch(K.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
          if (!res.ok) throw new Error();
          form.reset(); status.className = "form-status ok"; status.textContent = "Thanks! Your message is on its way.";
        } catch (err) {
          status.className = "form-status"; status.innerHTML = `Something went wrong. Please email me directly at <a class="text-link" href="mailto:${esc(S.email)}">${esc(S.email)}</a>.`;
        }
        return;
      }
      const subject = `${reason}: from ${name}`;
      const body = `${msg}\n\n${name}\n${email}`;
      window.location.href = `mailto:${S.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.className = "form-status ok";
      status.innerHTML = `Your email app should open now. If it doesn't, email me at <a class="text-link" href="mailto:${esc(S.email)}">${esc(S.email)}</a>.`;
    });
  }

  // Resume menus: click the button to open, click anywhere else or press Escape to close.
  function initResumeMenus() {
    // Each menu's list is moved to the end of the page, so it floats above
    // everything and no section or animation can cut it off.
    document.querySelectorAll(".resume-menu").forEach((m, i) => {
      const pop = $(".resume-pop", m), btn = $("button", m);
      pop.id = `resume-pop-${i}`;
      btn.setAttribute("aria-controls", pop.id);
      document.body.appendChild(pop);
    });
    const popOf = (btn) => document.getElementById(btn.getAttribute("aria-controls"));
    const closeAll = (except) => document.querySelectorAll(".resume-menu > button").forEach((b) => {
      if (b === except) return;
      b.setAttribute("aria-expanded", "false");
      popOf(b).hidden = true;
    });
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".resume-menu > button");
      if (!btn) return closeAll();
      const open = btn.getAttribute("aria-expanded") === "true", pop = popOf(btn);
      closeAll(btn);
      btn.setAttribute("aria-expanded", String(!open));
      pop.hidden = open;
      if (open) return;
      // Place it under the button, kept inside the screen.
      const r = btn.getBoundingClientRect(), w = pop.offsetWidth, vw = document.documentElement.clientWidth;
      const left = btn.parentElement.classList.contains("resume-menu--right") ? r.right - w : r.left;
      pop.style.left = Math.max(12, Math.min(left, vw - w - 12)) + "px";
      pop.style.top = r.bottom + 8 + "px";
      // Opened with the keyboard (Enter/Space)? Move focus into the menu.
      if (e.detail === 0) $(".resume-opt", pop).focus({ preventScroll: true });
    });
    // Close on scroll or resize, since the menu doesn't move with the page.
    addEventListener("scroll", () => closeAll(), { passive: true });
    addEventListener("resize", () => closeAll());
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      const open = document.querySelector('.resume-menu > button[aria-expanded="true"]');
      if (open) { closeAll(); open.focus(); }
    });
  }

  // -----------------------------------------------------------------------
  // START
  // -----------------------------------------------------------------------
  const renderers = {
    home: renderHome, about: renderAbout, experience: renderExperience,
    projects: renderProjects, project: renderProject, contact: renderContact,
  };

  renderChrome();
  const main = document.getElementById("main-content");
  if (main && renderers[page]) renderers[page](main);
  initThemeToggle();
  initMobileMenu();
  initNavIndicator();
  initHeaderScroll();
  initSpotlight();
  initReveal();
  initRoleToggles();
  initLightbox();
  initResumeMenus();
})();
