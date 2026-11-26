// Hand-written SVG charts for the Alvarez budget site. No library, no
// network: every chart is built from the numbers in data.js.

import { TREND, INCOME_MONTHLY } from "./data.js";

const INK = "#0f172a";
const BLUE = "#1e3a8a";
const RED = "#b42318";
const GOLD = "#a16207";
const FAINT = "#94a3b8";
const RULE = "#cbd5e1";
const BLUE_SOFT = "#dbe4f5";

function money(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

// Six-month spending bars with a dashed gold pay line at $7,850.
// Bar-value labels sit inside the bars in white, so the pay line never
// strikes through them.
export function trendChart() {
  const W = 920;
  const H = 300;
  const padL = 8;
  const padR = 8;
  const padT = 18;
  const padB = 30;
  const max = 8200;
  const plotH = H - padT - padB;
  const plotW = W - padL - padR;
  const y = (v) => padT + plotH - (v / max) * plotH;
  const bw = 96;
  const gap = (plotW - TREND.length * bw) / (TREND.length + 1);
  const payY = y(INCOME_MONTHLY);
  let bars = "";
  TREND.forEach((m, i) => {
    const x = padL + gap + i * (bw + gap);
    const top = y(m.spent);
    const isNov = m.month === "Nov";
    bars += `<rect x="${x}" y="${top}" width="${bw}" height="${plotH - (top - padT)}" fill="${isNov ? BLUE : BLUE_SOFT}" stroke="${isNov ? BLUE : "none"}" />`;
    bars += `<text x="${x + bw / 2}" y="${top + 20}" text-anchor="middle" font-size="13" font-weight="700" fill="${isNov ? "#ffffff" : INK}">${money(m.spent)}</text>`;
    bars += `<text x="${x + bw / 2}" y="${H - 10}" text-anchor="middle" font-size="13" fill="${INK}">${m.month}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Six-month spending trend, bars against the monthly pay line of $7,850">
  <line x1="${padL}" y1="${payY}" x2="${W - padR}" y2="${payY}" stroke="${GOLD}" stroke-width="2" stroke-dasharray="7 5" />
  <text x="${W - padR}" y="${payY - 7}" text-anchor="end" font-size="12" font-weight="700" fill="${GOLD}">Pay $7,850</text>
  ${bars}
</svg>`;
}

// Donut ring: where November's money went, by category, excluding the
// savings transfer so the ring shows spending only.
export function spendingRing(byCategory) {
  const W = 340;
  const H = 340;
  const cx = 170;
  const cy = 170;
  const r = 118;
  const order = ["housing", "transport", "food", "utilities", "health", "entertainment", "clothing", "education", "household"];
  const colors = ["#1e3a8a", "#3b5bbf", "#7d9bd6", "#0f172a", "#475569", "#64748b", "#94a3b8", "#cbd5e1", "#e2e8f0"];
  const total = order.reduce((s, k) => s + byCategory[k], 0);
  let start = -Math.PI / 2;
  let arcs = "";
  order.forEach((k, i) => {
    const frac = byCategory[k] / total;
    if (frac <= 0) return;
    const end = start + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    arcs += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${colors[i]}" stroke-width="34" />`;
    start = end;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Where November's money went, by category">
  ${arcs}
  <circle cx="${cx}" cy="${cy}" r="${r - 34}" fill="#ffffff" />
  <text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="13" fill="#475569">Spent, savings aside</text>
  <text x="${cx}" y="${cy + 22}" text-anchor="middle" font-size="26" font-weight="800" fill="${INK}">${money(total)}</text>
</svg>`;
}

// Horizontal plan bars: plan in pale blue, actual overlaid in navy;
// overspend runs past the plan bar and is marked in ledger red.
export function planBars(plan, actual) {
  const W = 920;
  const rowH = 34;
  const labelW = 110;
  const valueW = 130;
  const plotW = W - labelW - valueW;
  const max = 2600;
  const keys = Object.keys(plan);
  const H = keys.length * rowH + 8;
  let rows = "";
  keys.forEach((k, i) => {
    const y = 8 + i * rowH;
    const planW = (plan[k] / max) * plotW;
    const actW = (actual[k] / max) * plotW;
    const over = actual[k] > plan[k];
    rows += `<text x="0" y="${y + 15}" font-size="13" fill="${INK}">${k[0].toUpperCase() + k.slice(1)}</text>`;
    rows += `<rect x="${labelW}" y="${y + 4}" width="${planW}" height="14" fill="${BLUE_SOFT}" />`;
    rows += `<rect x="${labelW}" y="${y + 4}" width="${actW}" height="14" fill="${over ? RED : BLUE}" />`;
    rows += `<text x="${W - valueW + 8}" y="${y + 15}" font-size="13" font-weight="700" fill="${over ? RED : INK}">$${actual[k].toLocaleString("en-US")} / $${plan[k].toLocaleString("en-US")}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Plan against actual by category">
  ${rows}
</svg>`;
}
