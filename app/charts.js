// Hand-written SVG charts for the Alvarez budget site. No library, no
// network: every chart is built from the numbers in data.js.
// v3: ledger green replaces the old dashboard blue; the pay line is ink.

import { TREND, INCOME_MONTHLY } from "./data.js";

const INK = "#191713";
const GREEN = "#14532d";
const GREEN_MID = "#2d6a4f";
const GREEN_PALE = "#dcead9";
const RED = "#b42318";
const FAINT = "#8d877b";
const RULE = "#d8ddd2";
const INK_SOFT = "#4c4740";

function money(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

// Six-month spending bars with a dashed ink pay line at $7,850.
// Bar-value labels sit inside the bars in white, so the pay line never
// strikes through them. Shorter than v2 so the whole chart, month
// labels included, fits the cover frame.
export function trendChart() {
  const W = 920;
  const H = 232;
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
    bars += `<rect x="${x}" y="${top}" width="${bw}" height="${plotH - (top - padT)}" fill="${isNov ? GREEN : GREEN_PALE}" stroke="${isNov ? GREEN : "none"}" />`;
    bars += `<text x="${x + bw / 2}" y="${top + 20}" text-anchor="middle" font-size="13" font-weight="700" fill="${isNov ? "#ffffff" : INK}">${money(m.spent)}</text>`;
    bars += `<text x="${x + bw / 2}" y="${H - 10}" text-anchor="middle" font-size="13" fill="${INK}">${m.month}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Six-month spending trend, bars against the monthly pay line of $7,850">
  <line x1="${padL}" y1="${H - padB + 8}" x2="${W - padR}" y2="${H - padB + 8}" stroke="${INK}" stroke-width="1" />
  <line x1="${padL}" y1="${payY}" x2="${W - padR}" y2="${payY}" stroke="${INK}" stroke-width="2" stroke-dasharray="7 5" />
  <text x="${W - padR}" y="${payY - 7}" text-anchor="end" font-size="12" font-weight="700" fill="${INK}">Pay $7,850</text>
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
  const colors = ["#14532d", "#2d6a4f", "#40916c", "#74a892", "#a3c4ab", "#191713", "#4c4740", "#8d877b", "#c9c4b8"];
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
  <text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="13" fill="${INK_SOFT}">Spent, savings aside</text>
  <text x="${cx}" y="${cy + 22}" text-anchor="middle" font-size="26" font-weight="800" fill="${INK}">${money(total)}</text>
</svg>`;
}

// Horizontal plan bars: plan in pale green, actual overlaid in ledger
// green; overspend runs past the plan bar and is marked in ledger red.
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
    rows += `<rect x="${labelW}" y="${y + 4}" width="${planW}" height="14" fill="${GREEN_PALE}" />`;
    rows += `<rect x="${labelW}" y="${y + 4}" width="${actW}" height="14" fill="${over ? RED : GREEN}" />`;
    rows += `<text x="${W - valueW + 8}" y="${y + 15}" font-size="13" font-weight="700" fill="${over ? RED : INK}">$${actual[k].toLocaleString("en-US")} / $${plan[k].toLocaleString("en-US")}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Plan against actual by category">
  ${rows}
</svg>`;
}
