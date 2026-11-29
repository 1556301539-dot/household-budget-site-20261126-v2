// Alvarez budget site — rendering, routing and every control.
// All state the household edits lives in localStorage; the figures in
// data.js are the recorded months and never change.
// v3: the statement page carries a goals-and-bills sidebar and a
// computed next step; routes also accept ?page= and ?filter= deep
// links so any page can be opened directly.

import {
  FAMILY, INCOME_MONTHLY, MONTHS, PLAN, CATEGORIES,
  TRANSACTIONS, BILLS, GOALS, BENCHMARKS, TREND,
} from "./data.js";
import { trendChart, spendingRing, planBars } from "./charts.js";

const $ = (sel) => document.querySelector(sel);
const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const money2 = (n) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (n) => (Math.round(n * 10) / 10).toString() + "%";

// ---------- Stored state ----------

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or full storage: the page still works for this visit.
  }
}

let plan = { ...PLAN, ...load("alvarez-plan-v1", {}) };
let added = load("alvarez-added-v1", []);
let goalExtra = load("alvarez-goals-v1", {});
let paidExtra = load("alvarez-paid-v1", {});

let monthKey = "2026-11";
let logFilter = "all";

function allTransactions() {
  return TRANSACTIONS.concat(added);
}

function figures(month) {
  const rows = allTransactions().filter((t) => t[0].startsWith(month));
  const byCategory = {};
  for (const c of CATEGORIES) byCategory[c.key] = 0;
  for (const [, , amount, cat] of rows) {
    byCategory[cat] = Math.round((byCategory[cat] + amount) * 100) / 100;
  }
  const spent = Math.round(rows.reduce((s, t) => s + t[2], 0) * 100) / 100;
  const planned = Object.values(plan).reduce((a, b) => a + b, 0);
  const leftover = Math.round((INCOME_MONTHLY - spent) * 100) / 100;
  const saved = Math.round((byCategory.savings + leftover) * 100) / 100;
  const savingRate = Math.round((saved / INCOME_MONTHLY) * 1000) / 10;
  return { rows, byCategory, spent, planned, leftover, saved, savingRate };
}

function monthLabel() {
  return MONTHS.find((m) => m.key === monthKey).label;
}

// ---------- Shell ----------

function renderShell() {
  $("#month-switch").innerHTML = MONTHS.map(
    (m) =>
      `<button type="button" data-month="${m.key}" aria-pressed="${m.key === monthKey}">${m.short} 2026</button>`,
  ).join("");
  const stamp = $("#masthead-stamp");
  if (stamp) stamp.innerHTML = `Statement<br>${monthLabel()}`;
  document.querySelectorAll("#month-switch button").forEach((b) => {
    b.addEventListener("click", () => {
      monthKey = b.dataset.month;
      renderShell();
      renderPage();
    });
  });
}

function setNav(route) {
  document.querySelectorAll("nav.main a").forEach((a) => {
    if (a.dataset.route === route) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

// ---------- Statement ----------

// The one actionable line: computed from this month's real variances,
// never hard-coded. Biggest overspend is covered from the biggest
// underspend; if the month came in under plan, the leftover goes to
// the emergency fund.
function nextStep(f) {
  const over = f.spent - f.planned;
  const diffs = CATEGORIES.map((c) => ({
    label: c.label,
    diff: Math.round((f.byCategory[c.key] - plan[c.key]) * 100) / 100,
  }));
  const worst = diffs.reduce((a, b) => (b.diff > a.diff ? b : a));
  const best = diffs.reduce((a, b) => (b.diff < a.diff ? b : a));
  if (over > 0 && worst.diff > 0 && best.diff < 0) {
    return `<strong>Next step:</strong> ${monthLabel()} ran ${money(over)} over plan — ${worst.label} is ${money2(worst.diff)} over. Move ${money(Math.min(worst.diff, -best.diff))} of ${best.label}'s ${money2(-best.diff)} underspend to cover it.`;
  }
  if (over > 0) {
    return `<strong>Next step:</strong> ${monthLabel()} ran ${money(over)} over plan — ${worst.label} is ${money2(worst.diff)} over. Trim it back next month.`;
  }
  return `<strong>Next step:</strong> ${monthLabel()} came in ${money(-over)} under plan. Move the leftover into the emergency fund.`;
}

function sidebarGoalsBills() {
  const goalMinis = GOALS.map((g, i) => {
    const saved = g.saved + (goalExtra[i] || 0);
    const pctDone = Math.min(100, Math.round((saved / g.target) * 100));
    return `<div class="mini-goal"><div class="mini-head"><strong>${g.name}</strong><span class="num">${money(saved)} of ${money(g.target)}</span></div><div class="mini-bar"><div style="width:${pctDone}%"></div></div></div>`;
  }).join("");
  const unpaid = BILLS.map((b, i) => ({ ...b, paid: b.paid || paidExtra[i] }))
    .filter((b) => !b.paid)
    .slice(0, 3);
  const billMinis = unpaid
    .map((b) => `<div class="mini-bill"><span>${b.name}</span><span class="due soon num">${b.due} · ${money2(b.amount)}</span></div>`)
    .join("");
  const dueTotal = BILLS.map((b, i) => ({ ...b, paid: b.paid || paidExtra[i] }))
    .filter((b) => !b.paid)
    .reduce((s, b) => s + b.amount, 0);
  return `
    <div class="side-col">
      <h3>Savings goals</h3>
      <p class="side-note">${money(GOALS.reduce((s, g, i) => s + g.saved + (goalExtra[i] || 0), 0))} saved across four goals.</p>
      ${goalMinis}
      <a class="side-link" href="#/goals">All goals →</a>
      <h3 style="margin-top:22px">Bills due next</h3>
      <p class="side-note">${money(dueTotal)} still due in November.</p>
      ${billMinis}
      <a class="side-link" href="#/bills">All bills →</a>
    </div>`;
}

function pageStatement() {
  const f = figures(monthKey);
  const b = BENCHMARKS;
  const over = f.spent - f.planned;
  const catRows = CATEGORIES.map((c) => {
    const actual = f.byCategory[c.key];
    const p = plan[c.key];
    const diff = Math.round((actual - p) * 100) / 100;
    const flag =
      diff > 0
        ? `<span class="over">+${money2(diff)} over</span>`
        : diff < 0
          ? `<span class="under">${money2(diff)} under</span>`
          : "On plan";
    return `<tr><td>${c.label}</td><td class="amount num">${money2(p)}</td><td class="amount num">${money2(actual)}</td><td class="amount num">${flag}</td></tr>`;
  }).join("");
  return `
  <section>
    <h1>Statement — ${monthLabel()}</h1>
    <p class="lede">${FAMILY.name}, ${FAMILY.city}. Take-home pay <strong>${money(INCOME_MONTHLY)}</strong> a month, from Maya's nursing shifts and Daniel's teaching salary.</p>
    <div class="statement-strip">
      <div class="figure"><div class="label">Income</div><div class="value num">${money(INCOME_MONTHLY)}</div><div class="sub">Take-home pay</div></div>
      <div class="figure"><div class="label">Spent</div><div class="value num">${money(f.spent)}</div><div class="sub ${over > 0 ? "over" : ""}">${over > 0 ? money(over) + " over plan" : money(-over) + " under plan"}</div></div>
      <div class="figure"><div class="label">Saved</div><div class="value num green">${money(f.saved)}</div><div class="sub">Saving rate ${pct(f.savingRate)}</div></div>
      <div class="figure"><div class="label">Leftover</div><div class="value num">${money(f.leftover)}</div><div class="sub">Income minus spending</div></div>
    </div>
    <p class="next-step">${nextStep(f)}</p>
  </section>
  <section>
    <div class="two-col">
      <div>
        <h2>Six months</h2>
        <p class="lede">Spending has stayed under pay every month since June. The dashed line is take-home pay, ${money(INCOME_MONTHLY)}.</p>
        <div class="chart">${trendChart()}</div>
        <p class="cap chart">June ${money(TREND[0].spent)} · July ${money(TREND[1].spent)} · August ${money(TREND[2].spent)} · September ${money(TREND[3].spent)} · October ${money(TREND[4].spent)} · November ${money(TREND[5].spent)}</p>
        <p class="src">Source: Alvarez family records, Jun–Nov 2026.</p>
      </div>
      ${sidebarGoalsBills()}
    </div>
  </section>
  <section>
    <h2>Where the money went</h2>
    <p class="lede">${monthLabel()} spending by category, savings set aside.</p>
    <div class="ring-cols">
      <div class="chart">${spendingRing(f.byCategory)}</div>
      <div>
        <table>
          <thead><tr><th>Category</th><th class="amount">Plan</th><th class="amount">Actual</th><th class="amount">Variance</th></tr></thead>
          <tbody>${catRows}</tbody>
        </table>
        <p class="src">Source: Alvarez family spending log, ${monthLabel()} — ${f.rows.length} transactions.</p>
      </div>
    </div>
  </section>
  <section>
    <h2>How we compare</h2>
    <dl class="benchmarks">
      <dt>${b.bls.source}</dt>
      <dd>Average US household spending <strong>${money(b.bls.averageYearly)} a year</strong>. Housing ${b.bls.shares.housing}%, transport ${b.bls.shares.transport}%, food ${b.bls.shares.food}%, health ${b.bls.shares.health}% of spending. The Alvarez family spends ${pct((f.byCategory.housing / f.spent) * 100)} on housing and ${pct((f.byCategory.food / f.spent) * 100)} on food — close to the national shape, a little lighter on housing.</dd>
      <dt>${b.bea.source}</dt>
      <dd>Americans saved about <strong>${b.bea.savingRate}%</strong> of income on average in 2024. The Alvarez family saved <strong>${pct(f.savingRate)}</strong> in ${monthLabel()} — roughly three times the national rate.</dd>
    </dl>
    <p class="note">${b.bls.note}. Shares are of total household spending.</p>
  </section>`;
}

// ---------- Monthly budget ----------

function pageBudget() {
  const f = figures(monthKey);
  const rows = CATEGORIES.map((c) => {
    const actual = f.byCategory[c.key];
    const p = plan[c.key];
    const diff = Math.round((actual - p) * 100) / 100;
    const flag =
      diff > 0
        ? `<span class="over">+${money2(diff)}</span>`
        : diff < 0
          ? `<span class="under">${money2(diff)}</span>`
          : "On plan";
    return `<div class="budget-row" data-cat="${c.key}">
      <div class="cat">${c.label}<span class="sub">Actual ${money2(actual)}</span></div>
      <input type="range" min="0" max="${Math.max(3000, p * 2)}" step="5" value="${p}" data-plan-slider="${c.key}" aria-label="${c.label} plan slider">
      <input type="number" min="0" step="5" value="${p}" data-plan-number="${c.key}" aria-label="${c.label} plan amount">
      <div class="right num">${money2(actual)}</div>
      <div class="right num">${flag}</div>
    </div>`;
  }).join("");
  const over = f.spent - f.planned;
  return `
  <section>
    <h1>Monthly budget — ${monthLabel()}</h1>
    <p class="lede">Move a slider or type a number to change the plan. Totals and over/under flags move with it, and the plan is saved on this device.</p>
    <div class="chart">${planBars(plan, f.byCategory)}</div>
    <div class="budget-total"><span>Plan total</span><span class="num">${money(f.planned)}</span></div>
    <div class="budget-total"><span>Actual spending</span><span class="num">${money(f.spent)}</span></div>
    <div class="budget-total"><span>Difference</span><span class="num ${over > 0 ? "over" : "under"}">${over > 0 ? money(over) + " over plan" : money(-over) + " under plan"}</span></div>
    <div class="budget-row head"><div>Category</div><div>Plan</div><div class="right">Amount</div><div class="right hide-phone">Actual</div><div class="right hide-phone">Variance</div></div>
    ${rows}
    <p class="note">Plan is the same every month: ${money(Object.values(PLAN).reduce((a, b) => a + b, 0))} against take-home pay of ${money(INCOME_MONTHLY)}.</p>
    <p class="src">Source: Alvarez family plan and spending log, ${monthLabel()}.</p>
  </section>`;
}

function bindBudget() {
  document.querySelectorAll("[data-plan-slider]").forEach((slider) => {
    slider.addEventListener("input", () => {
      const cat = slider.dataset.planSlider;
      plan[cat] = Number(slider.value);
      save("alvarez-plan-v1", plan);
      const num = document.querySelector(`[data-plan-number="${cat}"]`);
      if (num) num.value = slider.value;
      renderPage();
    });
  });
  document.querySelectorAll("[data-plan-number]").forEach((num) => {
    num.addEventListener("change", () => {
      const cat = num.dataset.planNumber;
      const v = Math.max(0, Math.round(Number(num.value) || 0));
      plan[cat] = v;
      save("alvarez-plan-v1", plan);
      renderPage();
    });
  });
}

// ---------- Spending log ----------

function pageLog() {
  const f = figures(monthKey);
  const rows = [...f.rows].sort((a, b) => (a[0] < b[0] ? 1 : -1));
  const shown = logFilter === "all" ? rows : rows.filter((t) => t[3] === logFilter);
  const filters = ["all", ...CATEGORIES.map((c) => c.key)]
    .map((k) => {
      const label = k === "all" ? "All" : CATEGORIES.find((c) => c.key === k).label;
      return `<button type="button" data-filter="${k}" aria-pressed="${logFilter === k}">${label}</button>`;
    })
    .join("");
  const body = shown
    .map(
      (t) =>
        `<tr><td class="num">${t[0].slice(5)}</td><td>${t[1]}</td><td>${CATEGORIES.find((c) => c.key === t[3]).label}</td><td class="amount num">${money2(t[2])}</td></tr>`,
    )
    .join("");
  return `
  <section>
    <h1>Spending log — ${monthLabel()}</h1>
    <p class="lede">${f.rows.length} transactions · ${money(f.spent)} in total. Newest first.</p>
    <div class="filter-row">${filters}</div>
    <table>
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="amount">Amount</th></tr></thead>
      <tbody>${body || `<tr><td colspan="4">No spending in this category this month.</td></tr>`}</tbody>
    </table>
    <p class="src">Source: Alvarez family spending log, ${monthLabel()}.</p>
  </section>
  <section>
    <h2>Add spending</h2>
    <p class="lede">A new row appears in the log at once, and the budget page and the statement totals update with it.</p>
    <form class="add-spending" id="add-form">
      <div><label for="add-date">Date</label><input type="date" id="add-date" value="${monthKey}-15" min="${monthKey}-01" max="${monthKey}-30" required></div>
      <div><label for="add-what">What</label><input type="text" id="add-what" placeholder="Corner store — milk" required></div>
      <div><label for="add-amount">Amount</label><input type="number" id="add-amount" min="0.01" step="0.01" placeholder="12.50" required></div>
      <div><label for="add-cat">Category</label><select id="add-cat">${CATEGORIES.map((c) => `<option value="${c.key}">${c.label}</option>`).join("")}</select></div>
      <button type="submit">Add</button>
    </form>
    <p class="note">Added rows are kept on this device.</p>
  </section>`;
}

function bindLog() {
  document.querySelectorAll("[data-filter]").forEach((b) => {
    b.addEventListener("click", () => {
      logFilter = b.dataset.filter;
      renderPage();
    });
  });
  const form = $("#add-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const date = $("#add-date").value;
      const what = $("#add-what").value.trim();
      const amount = Math.round(Number($("#add-amount").value) * 100) / 100;
      const cat = $("#add-cat").value;
      if (!date || !what || !(amount > 0)) return;
      added.push([date, what, amount, cat]);
      save("alvarez-added-v1", added);
      renderPage();
    });
  }
}

// ---------- Savings goals ----------

function pageGoals() {
  const goals = GOALS.map((g, i) => {
    const saved = g.saved + (goalExtra[i] || 0);
    const pctDone = Math.min(100, Math.round((saved / g.target) * 100));
    return `<div class="goal" data-goal="${i}">
      <div class="goal-head"><h3>${g.name}</h3><span class="amounts num"><strong>${money(saved)}</strong> of ${money(g.target)}</span></div>
      <div class="progress"><div style="width:${pctDone}%"></div></div>
      <p class="note">${g.note} — ${pctDone}% there, ${money(g.target - saved)} to go.</p>
      <div class="goal-actions">
        <button type="button" class="ghost small" data-goal-add="${i}" data-amount="25">+$25</button>
        <button type="button" class="ghost small" data-goal-add="${i}" data-amount="50">+$50</button>
        <input type="number" min="1" step="1" placeholder="Custom $" data-goal-custom="${i}" aria-label="Custom amount for ${g.name}">
        <button type="button" class="small" data-goal-add-custom="${i}">Add</button>
      </div>
    </div>`;
  }).join("");
  const totalSaved = GOALS.reduce((s, g, i) => s + g.saved + (goalExtra[i] || 0), 0);
  const totalTarget = GOALS.reduce((s, g) => s + g.target, 0);
  return `
  <section>
    <h1>Savings goals</h1>
    <p class="lede">${money(totalSaved)} saved across four goals, of ${money(totalTarget)} in targets. Tap a button to move money in — the bar moves with it.</p>
    ${goals}
    <p class="src">Source: Alvarez family records, Nov 2026.</p>
  </section>`;
}

function bindGoals() {
  document.querySelectorAll("[data-goal-add]").forEach((b) => {
    b.addEventListener("click", () => {
      const i = Number(b.dataset.goalAdd);
      goalExtra[i] = (goalExtra[i] || 0) + Number(b.dataset.amount);
      save("alvarez-goals-v1", goalExtra);
      renderPage();
    });
  });
  document.querySelectorAll("[data-goal-add-custom]").forEach((b) => {
    b.addEventListener("click", () => {
      const i = Number(b.dataset.goalAddCustom);
      const input = document.querySelector(`[data-goal-custom="${i}"]`);
      const v = Math.round(Number(input.value) || 0);
      if (v <= 0) return;
      goalExtra[i] = (goalExtra[i] || 0) + v;
      save("alvarez-goals-v1", goalExtra);
      renderPage();
    });
  });
}

// ---------- Bills ----------

function pageBills() {
  const bills = BILLS.map((b, i) => {
    const isPaid = b.paid || paidExtra[i];
    return { ...b, paid: isPaid, index: i };
  });
  const paidCount = bills.filter((b) => b.paid).length;
  const dueTotal = bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
  const rows = bills
    .map(
      (b) =>
        `<tr><td>${b.name}</td><td class="num">${b.due}</td><td class="amount num">${money2(b.amount)}</td><td>${b.paid ? `<span class="paid-mark">Paid</span>` : `<button type="button" class="ghost small" data-mark-paid="${b.index}">Mark paid</button>`}</td></tr>`,
    )
    .join("");
  return `
  <section>
    <h1>Bills &amp; due dates — ${monthLabel()}</h1>
    <p class="lede"><strong>${paidCount} of ${bills.length} bills paid.</strong> ${money(dueTotal)} still due this month. Marking a bill paid updates the count at once.</p>
    <table>
      <thead><tr><th>Bill</th><th>Due</th><th class="amount">Amount</th><th>Status</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="note">Rent, HOA dues and insurance land in the first week; the credit card closes the month on Nov 28.</p>
    <p class="src">Source: Alvarez family records, Nov 2026.</p>
  </section>`;
}

function bindBills() {
  document.querySelectorAll("[data-mark-paid]").forEach((b) => {
    b.addEventListener("click", () => {
      paidExtra[b.dataset.markPaid] = true;
      save("alvarez-paid-v1", paidExtra);
      renderPage();
    });
  });
}

// ---------- Router ----------

const PAGES = {
  statement: { render: pageStatement, bind: null },
  budget: { render: pageBudget, bind: bindBudget },
  log: { render: pageLog, bind: bindLog },
  goals: { render: pageGoals, bind: bindGoals },
  bills: { render: pageBills, bind: bindBills },
};

function route() {
  // Deep links (?page=budget, ?page=log&filter=food) open a page
  // directly, so screenshots never need a #fragment URL.
  const q = new URLSearchParams(location.search);
  const qp = q.get("page");
  if (qp && PAGES[qp]) {
    const qf = q.get("filter");
    if (qf && CATEGORIES.some((c) => c.key === qf)) logFilter = qf;
    return qp;
  }
  const hash = location.hash.replace(/^#\/?/, "") || "statement";
  return PAGES[hash] ? hash : "statement";
}

function renderPage() {
  const r = route();
  setNav(r);
  $("#page").innerHTML = PAGES[r].render();
  if (PAGES[r].bind) PAGES[r].bind();
}

window.addEventListener("hashchange", renderPage);
renderShell();
renderPage();
