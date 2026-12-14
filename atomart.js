/* World Atom Atlas: drawings for entries with no free picture. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    atom: h => `<g fill="none" stroke="hsl(${h} 80% 70%)" stroke-width="4"><ellipse cx="110" cy="74" rx="52" ry="18"/><ellipse cx="110" cy="74" rx="52" ry="18" transform="rotate(60 110 74)"/><ellipse cx="110" cy="74" rx="52" ry="18" transform="rotate(120 110 74)"/></g><circle cx="110" cy="74" r="11" fill="#a3e635" stroke="#031820" stroke-width="3"/>`,
    tile: (h, x) => `<rect x="70" y="28" width="80" height="92" rx="10" fill="hsl(${h} 55% 45%)" stroke="#031820" stroke-width="3"/><text x="80" y="46" font-size="12" font-weight="700" fill="#eef6ff" font-family="sans-serif">${esc(x && x[6] || "")}</text><text x="110" y="92" text-anchor="middle" font-size="36" font-weight="800" fill="#eef6ff" font-family="sans-serif">${esc(String(x && x[0] || "?").slice(0, 2))}</text>`,
    molecule: h => `<path d="M80 90l30-30 30 30M110 60V36" stroke="#eef6ff" stroke-width="6"/><circle cx="110" cy="60" r="18" fill="#ef4444" stroke="#031820" stroke-width="3"/><circle cx="80" cy="92" r="13" fill="#eef6ff" stroke="#031820" stroke-width="3"/><circle cx="140" cy="92" r="13" fill="#eef6ff" stroke="#031820" stroke-width="3"/><circle cx="110" cy="32" r="10" fill="hsl(${h} 60% 55%)" stroke="#031820" stroke-width="3"/>`,
    flask: h => `<path d="M98 30h24v30l26 50q4 10-8 10H80q-12 0-8-10l26-50z" fill="#eef6ff" stroke="#031820" stroke-width="3" stroke-linejoin="round"/><path d="M84 96h52l8 16q2 6-6 6H82q-8 0-6-6z" fill="hsl(${h} 70% 55%)"/><circle cx="104" cy="84" r="4" fill="hsl(${h} 70% 55%)"/><circle cx="116" cy="74" r="3" fill="hsl(${h} 70% 55%)"/>`,
    bolt: h => `<path d="M118 26L80 84h26l-8 46 42-62h-28z" fill="#fde047" stroke="#031820" stroke-width="3" stroke-linejoin="round"/>`,
    formula: h => `<rect x="54" y="40" width="112" height="70" rx="8" fill="#1f3a2f" stroke="hsl(${h} 30% 60%)" stroke-width="4"/><text x="110" y="84" text-anchor="middle" font-size="24" font-weight="700" fill="#eef6ff" font-family="serif">E = mc²</text>`,
    ruler: h => `<rect x="46" y="60" width="128" height="30" rx="4" fill="#facc15" stroke="#031820" stroke-width="3"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${56 + i * 10} 60v${i % 2 ? 8 : 14}" stroke="#031820" stroke-width="2"/>`).join("")}`,
    reactor: h => `<path d="M76 120l8-70q26-10 52 0l8 70z" fill="hsl(${h} 10% 80%)" stroke="#031820" stroke-width="3"/><path d="M96 40q-10-14 4-22M120 40q-10-14 4-22" stroke="#cbd5e1" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    warn: h => `<path d="M110 28l54 92H56z" fill="#facc15" stroke="#031820" stroke-width="4" stroke-linejoin="round"/><circle cx="110" cy="88" r="7" fill="#031820"/>${[0, 120, 240].map(a => `<path d="M110 88l0-24a24 24 0 0 1 20.8 12z" fill="#031820" transform="rotate(${a} 110 88)"/>`).join("")}`,
    coat: h => `<circle cx="110" cy="52" r="20" fill="#ffe0c4" stroke="#031820" stroke-width="3"/><path d="M70 124q4-46 40-46t40 46z" fill="#eef6ff" stroke="#031820" stroke-width="3"/><rect x="96" y="46" width="28" height="10" rx="5" fill="none" stroke="#031820" stroke-width="3"/>`
  };
  function pick(k) { return ({ element: "tile", isotope: "atom", particle: "atom", molecule: "molecule", reaction: "flask", law: "formula", force: "bolt", unit: "ruler", experiment: "flask", reactor: "reactor", plant: "reactor", event: "warn", chemist: "coat", physicist: "coat" })[k] || "atom"; }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 50% 35%)" opacity=".28"/>${E[pick(k)](h, x)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#eef6ff" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.AtomArt = { draw, E };
})();