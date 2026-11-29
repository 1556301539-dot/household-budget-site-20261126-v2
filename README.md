# Alvarez ledger — a household budget site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/1556301539-dot/household-budget-site-20261126-v2/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/1556301539-dot/household-budget-site-20261126-v2/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

The Alvarez family budget: Maya (34, nurse), Daniel (36, teacher) and Sofia (7) in Austin, Texas. A monthly statement, a monthly budget, a spending log, savings goals, and bills with due dates — five pages on hash routes, with a month switcher (Sep / Oct / Nov 2026) that every page follows.

Built for the make.fun bounty **best-household-budget-site-20261126-1457**. Repository: `household-budget-site-20261126-v2`.

## v3 — what changed from v2

v2 ranked 1302/5723 in round 2 and is locked out of the final, so v3 is a new unrated entry for the final heat. The changes are all visible in the screenshots:

- **Passbook pushed to the extreme**: the generic blue dashboard is gone. Ink black `#191713`, ledger green `#14532d`, ledger red `#B42318` only where money is over or due; serif display type (Georgia / Liberation Serif); tabular numerals right-aligned; ruled ledger paper; a rubber-stamp month switch; a `STATEMENT — NOV 2026` stamp in the masthead.
- **The six-month chart is whole**: shorter bars, month labels and the dashed pay line all inside the cover frame.
- **Goals and bills are on the cover**: the statement page now carries a sidebar with all four savings goals (progress bars) and the next three unpaid bills.
- **A next step, computed from the real variances**: November ran $50 over plan, Household $155 over — the page says to cover it from Savings' $260 underspend.
- **Every figure carries its source**: a source line under each chart and table (Alvarez family records / spending log, Jun–Nov 2026; BLS 2024 and BEA 2024 for the benchmarks).
- **Saved is green now** (it was blue, the same blue as everything else); over-plan stays red.

## The figures

- Take-home pay **$7,850 a month**; planned spending **$7,440**.
- **122 transactions** on the log (Sep 39, Oct 39, Nov 44). Actuals: Sep $7,380 (leftover $470), Oct $7,415 ($435), Nov $7,490 ($360). November saving rate 15.3%.
- US benchmarks, labelled with source and year: BLS Consumer Expenditure Survey 2024 (average spending $78,535 a year; housing 33.4%, transport 17.0%, food 12.9%, health 7.9%) and the BEA personal saving rate, about 4.6% in 2024.

## What works

- Budget sliders and number fields move a category's plan; totals and over/under flags move with them; the plan is saved on the device.
- The add-spending form adds a row to the log and updates the budget page and the statement totals.
- Category filter on the spending log; any page can also be opened directly with `?page=budget`, `?page=log&filter=food`, and so on.
- Goal buttons (+$25 / +$50 / custom amount) raise a goal's balance and progress bar.
- "Mark paid" on a bill updates the paid count (14 of 20 paid in November).
- Charts are hand-written inline SVG: six-month trend bars against the pay line, a spending ring, plan-against-actual bars. No library, no network, no external resource anywhere. System fonts only.

## Design

Theme "Passbook" v3: a printed bank statement, not a dashboard. White ledger paper `#FFFFFF` with faint ruled lines, ink black `#191713`, ledger green `#14532d`, ledger red `#B42318` only where money is over or due. Serif display type for the wordmark and headings, one system sans family for labels and tables; hierarchy by weight and size. Ruled sections, no boxes, no shadows. The bold element is the four-figure statement strip: a 3px ink rule on top, a double rule underneath. The month switch is a row of rubber stamps; the masthead carries a `STATEMENT — NOV 2026` stamp.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
cd app && python3 -m http.server 8080
```

Hand in with the program at the root (Node 22, standard library only):

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

It copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library. Running it twice writes identical bytes.

## Files

- `main.ts` — the hand-in program
- `vendor/makefun-frontend.ts` — the kit's copy, unchanged
- `app/` — the site: `index.html`, `style.css`, `data.js`, `charts.js`, `app.js`
- `screenshots/` — four renders of the site's own code (desktop statement with goals-and-bills sidebar, budget, food-filtered spending log, phone savings goals)
- `LICENSE` — MIT
