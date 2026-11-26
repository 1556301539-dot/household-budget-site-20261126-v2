// Alvarez family budget data — every figure written for this entry.
// Income, plan and transactions for Sep, Oct and Nov 2026. Amounts are
// dollars; the checker in /tmp sums them in cents so no rounding drift
// can hide a mismatch.

export const FAMILY = {
  name: "Alvarez family",
  members: [
    { name: "Maya Alvarez", age: 34, job: "Registered nurse" },
    { name: "Daniel Alvarez", age: 36, job: "Middle school teacher" },
    { name: "Sofia Alvarez", age: 7, job: "Second grader" },
  ],
  city: "Austin, Texas",
};

export const INCOME_MONTHLY = 7850;

export const MONTHS = [
  { key: "2026-09", label: "Sep 2026", short: "Sep" },
  { key: "2026-10", label: "Oct 2026", short: "Oct" },
  { key: "2026-11", label: "Nov 2026", short: "Nov" },
];

// Monthly plan, the same every month. Totals $7,440.
export const PLAN = {
  housing: 2450,
  transport: 1050,
  food: 980,
  utilities: 320,
  health: 520,
  entertainment: 260,
  clothing: 180,
  education: 240,
  household: 340,
  savings: 1100,
};

export const CATEGORIES = [
  { key: "housing", label: "Housing" },
  { key: "transport", label: "Transport" },
  { key: "food", label: "Food" },
  { key: "utilities", label: "Utilities" },
  { key: "health", label: "Health" },
  { key: "entertainment", label: "Entertainment" },
  { key: "clothing", label: "Clothing" },
  { key: "education", label: "Education" },
  { key: "household", label: "Household" },
  { key: "savings", label: "Savings" },
];

// Six-month trend: actual spending Jun–Aug is a recorded summary; Sep–Nov
// must equal the transaction rows below, dollar for dollar.
export const TREND = [
  { month: "Jun", spent: 7210 },
  { month: "Jul", spent: 7340 },
  { month: "Aug", spent: 7295 },
  { month: "Sep", spent: 7380 },
  { month: "Oct", spent: 7415 },
  { month: "Nov", spent: 7490 },
];

// Transactions: [date, merchant, amount, category]
// Sep: 39 rows, $7,380. Oct: 39 rows, $7,415. Nov: 44 rows, $7,490.
export const TRANSACTIONS = [
  // ---- September 2026 ----
  ["2026-09-01", "Rent — Maple Grove Apartments", 1850.0, "housing"],
  ["2026-09-01", "HOA dues — Maple Grove", 180.0, "housing"],
  ["2026-09-03", "Renter's insurance — State Farm", 95.0, "housing"],
  ["2026-09-14", "AC repair — Austin Air & Heat", 325.0, "housing"],
  ["2026-09-02", "Shell — gas", 62.4, "transport"],
  ["2026-09-09", "Chevron — gas", 58.75, "transport"],
  ["2026-09-16", "H-E-B — gas", 64.1, "transport"],
  ["2026-09-05", "Car insurance — Progressive", 412.0, "transport"],
  ["2026-09-21", "Brake pads — Firestone", 412.75, "transport"],
  ["2026-09-03", "H-E-B — weekly groceries", 142.35, "food"],
  ["2026-09-06", "Whole Foods — groceries", 128.6, "food"],
  ["2026-09-10", "H-E-B — weekly groceries", 156.8, "food"],
  ["2026-09-13", "Trader Joe's — groceries", 98.45, "food"],
  ["2026-09-17", "H-E-B — weekly groceries", 134.2, "food"],
  ["2026-09-20", "Costco — bulk groceries", 87.55, "food"],
  ["2026-09-24", "Whole Foods — groceries", 112.4, "food"],
  ["2026-09-08", "Taco truck — lunch", 45.3, "food"],
  ["2026-09-15", "Houndstooth Coffee", 32.1, "food"],
  ["2026-09-27", "Quack's Bakery", 22.25, "food"],
  ["2026-09-05", "Austin Energy — electric", 128.4, "utilities"],
  ["2026-09-08", "Austin Water", 64.2, "utilities"],
  ["2026-09-10", "Spectrum — internet", 79.99, "utilities"],
  ["2026-09-12", "T-Mobile — phone", 32.41, "utilities"],
  ["2026-09-07", "CVS — pharmacy", 48.6, "health"],
  ["2026-09-18", "Dentist — Dr. Patel", 210.0, "health"],
  ["2026-09-25", "Pediatrician — Sofia checkup", 246.4, "health"],
  ["2026-09-12", "Alamo Drafthouse — movie night", 42.0, "entertainment"],
  ["2026-09-07", "Netflix", 15.99, "entertainment"],
  ["2026-09-19", "Austin Zoo — family tickets", 182.01, "entertainment"],
  ["2026-09-11", "Target — Sofia's shoes", 98.5, "clothing"],
  ["2026-09-22", "Old Navy — Daniel's shirts", 66.5, "clothing"],
  ["2026-09-04", "Piano lessons — Sofia", 145.0, "education"],
  ["2026-09-04", "After-school program", 90.0, "education"],
  ["2026-09-06", "Target — cleaning supplies", 86.25, "household"],
  ["2026-09-13", "Home Depot — light bulbs", 74.5, "household"],
  ["2026-09-20", "Amazon — kitchen towels", 92.75, "household"],
  ["2026-09-27", "IKEA — storage bins", 76.5, "household"],
  ["2026-09-01", "Transfer — emergency fund", 680.0, "savings"],
  ["2026-09-15", "Transfer — college fund", 500.0, "savings"],
  // ---- October 2026 ----
  ["2026-10-01", "Rent — Maple Grove Apartments", 1850.0, "housing"],
  ["2026-10-01", "HOA dues — Maple Grove", 180.0, "housing"],
  ["2026-10-03", "Renter's insurance — State Farm", 95.0, "housing"],
  ["2026-10-16", "Plumber — kitchen leak fix", 325.0, "housing"],
  ["2026-10-03", "Shell — gas", 64.2, "transport"],
  ["2026-10-10", "Chevron — gas", 59.8, "transport"],
  ["2026-10-17", "H-E-B — gas", 66.4, "transport"],
  ["2026-10-05", "Car insurance — Progressive", 412.0, "transport"],
  ["2026-10-24", "New tires — Discount Tire", 427.6, "transport"],
  ["2026-10-02", "H-E-B — weekly groceries", 148.2, "food"],
  ["2026-10-05", "Whole Foods — groceries", 132.75, "food"],
  ["2026-10-09", "H-E-B — weekly groceries", 161.4, "food"],
  ["2026-10-12", "Trader Joe's — groceries", 104.6, "food"],
  ["2026-10-16", "H-E-B — weekly groceries", 138.9, "food"],
  ["2026-10-19", "Costco — bulk groceries", 92.35, "food"],
  ["2026-10-23", "Whole Foods — groceries", 118.25, "food"],
  ["2026-10-07", "Taco truck — lunch", 48.1, "food"],
  ["2026-10-14", "Houndstooth Coffee", 18.45, "food"],
  ["2026-10-28", "Quack's Bakery", 12.0, "food"],
  ["2026-10-05", "Austin Energy — electric", 132.6, "utilities"],
  ["2026-10-08", "Austin Water", 65.4, "utilities"],
  ["2026-10-10", "Spectrum — internet", 79.99, "utilities"],
  ["2026-10-12", "T-Mobile — phone", 32.01, "utilities"],
  ["2026-10-06", "CVS — pharmacy", 52.3, "health"],
  ["2026-10-13", "Dentist — Dr. Patel", 185.0, "health"],
  ["2026-10-20", "Vision exam — Daniel", 142.7, "health"],
  ["2026-10-27", "Pediatrician — Sofia flu check", 160.0, "health"],
  ["2026-10-10", "Alamo Drafthouse — movie night", 38.5, "entertainment"],
  ["2026-10-07", "Netflix", 15.99, "entertainment"],
  ["2026-10-17", "ACL festival — two tickets", 195.51, "entertainment"],
  ["2026-10-09", "Target — Maya's work shoes", 104.25, "clothing"],
  ["2026-10-21", "Old Navy — Sofia's jacket", 70.75, "clothing"],
  ["2026-10-02", "Piano lessons — Sofia", 150.0, "education"],
  ["2026-10-02", "After-school program", 90.0, "education"],
  ["2026-10-08", "Target — cleaning supplies", 118.4, "household"],
  ["2026-10-15", "Home Depot — air filters", 126.6, "household"],
  ["2026-10-22", "Amazon — batteries and bulbs", 100.0, "household"],
  ["2026-10-01", "Transfer — emergency fund", 600.0, "savings"],
  ["2026-10-15", "Transfer — college fund", 500.0, "savings"],
  // ---- November 2026 ----
  ["2026-11-01", "Rent — Maple Grove Apartments", 1850.0, "housing"],
  ["2026-11-01", "HOA dues — Maple Grove", 180.0, "housing"],
  ["2026-11-03", "Renter's insurance — State Farm", 95.0, "housing"],
  ["2026-11-15", "Garbage disposal — repair", 325.0, "housing"],
  ["2026-11-02", "Shell — gas", 66.8, "transport"],
  ["2026-11-07", "Chevron — gas", 61.45, "transport"],
  ["2026-11-14", "H-E-B — gas", 68.9, "transport"],
  ["2026-11-05", "Car insurance — Progressive", 412.0, "transport"],
  ["2026-11-10", "Oil change — Jiffy Lube", 89.95, "transport"],
  ["2026-11-25", "Car registration — Texas DMV", 380.9, "transport"],
  ["2026-11-02", "H-E-B — weekly groceries", 152.4, "food"],
  ["2026-11-05", "Whole Foods — groceries", 141.25, "food"],
  ["2026-11-09", "H-E-B — weekly groceries", 168.9, "food"],
  ["2026-11-12", "Trader Joe's — groceries", 112.35, "food"],
  ["2026-11-16", "H-E-B — weekly groceries", 146.8, "food"],
  ["2026-11-19", "Costco — bulk groceries", 98.6, "food"],
  ["2026-11-23", "Whole Foods — groceries", 76.45, "food"],
  ["2026-11-26", "H-E-B — Thanksgiving groceries", 54.2, "food"],
  ["2026-11-06", "Taco truck — lunch", 28.75, "food"],
  ["2026-11-13", "Houndstooth Coffee", 18.9, "food"],
  ["2026-11-20", "Quack's Bakery", 7.4, "food"],
  ["2026-11-25", "Corner store — milk", 4.0, "food"],
  ["2026-11-05", "Austin Energy — electric", 142.8, "utilities"],
  ["2026-11-08", "Austin Water", 68.9, "utilities"],
  ["2026-11-10", "Spectrum — internet", 79.99, "utilities"],
  ["2026-11-12", "T-Mobile — phone", 32.31, "utilities"],
  ["2026-11-06", "City of Austin — trash service", 11.0, "utilities"],
  ["2026-11-04", "CVS — pharmacy", 58.4, "health"],
  ["2026-11-07", "Flu shots — Walgreens", 96.0, "health"],
  ["2026-11-18", "Dentist — Dr. Patel", 205.6, "health"],
  ["2026-11-24", "Pediatrician — Sofia checkup", 200.0, "health"],
  ["2026-11-08", "Alamo Drafthouse — movie night", 44.0, "entertainment"],
  ["2026-11-07", "Netflix", 15.99, "entertainment"],
  ["2026-11-14", "Thinkery museum — family day", 86.01, "entertainment"],
  ["2026-11-21", "Board game — Ticket to Ride", 139.0, "entertainment"],
  ["2026-11-10", "Target — winter coats", 112.5, "clothing"],
  ["2026-11-22", "Old Navy — Sofia's jeans", 77.5, "clothing"],
  ["2026-11-03", "Piano lessons — Sofia", 155.0, "education"],
  ["2026-11-03", "After-school program", 90.0, "education"],
  ["2026-11-07", "Target — cleaning supplies", 198.75, "household"],
  ["2026-11-14", "Home Depot — vacuum bags", 176.25, "household"],
  ["2026-11-21", "Amazon — holiday lights", 120.0, "household"],
  ["2026-11-01", "Transfer — emergency fund", 540.0, "savings"],
  ["2026-11-15", "Transfer — college fund", 300.0, "savings"],
];

// Bills for November 2026. 20 bills, 14 paid, 6 due.
export const BILLS = [
  { name: "Rent — Maple Grove Apartments", amount: 1850.0, due: "Nov 1", paid: true },
  { name: "HOA dues — Maple Grove", amount: 180.0, due: "Nov 1", paid: true },
  { name: "Renter's insurance — State Farm", amount: 95.0, due: "Nov 3", paid: true },
  { name: "Austin Energy — electric", amount: 142.8, due: "Nov 5", paid: true },
  { name: "City of Austin — trash service", amount: 11.0, due: "Nov 6", paid: true },
  { name: "Netflix", amount: 15.99, due: "Nov 7", paid: true },
  { name: "Austin Water", amount: 68.9, due: "Nov 8", paid: true },
  { name: "Dental plan — Delta Dental", amount: 42.0, due: "Nov 9", paid: true },
  { name: "Spectrum — internet", amount: 79.99, due: "Nov 10", paid: true },
  { name: "Life insurance — State Farm", amount: 58.0, due: "Nov 11", paid: true },
  { name: "T-Mobile — phone", amount: 32.31, due: "Nov 12", paid: false },
  { name: "Cloud storage — iCloud", amount: 2.99, due: "Nov 14", paid: true },
  { name: "Car insurance — Progressive", amount: 412.0, due: "Nov 15", paid: true },
  { name: "Health insurance — Blue Cross", amount: 486.0, due: "Nov 15", paid: true },
  { name: "School lunch — Sofia", amount: 48.0, due: "Nov 16", paid: true },
  { name: "Gym — Gold's Gym", amount: 39.0, due: "Nov 18", paid: false },
  { name: "Piano lessons — Sofia", amount: 90.0, due: "Nov 20", paid: false },
  { name: "After-school program", amount: 145.0, due: "Nov 22", paid: false },
  { name: "Car registration — Texas DMV", amount: 380.9, due: "Nov 25", paid: false },
  { name: "Credit card — Chase", amount: 620.0, due: "Nov 28", paid: false },
];

// Savings goals. Saved amounts are live: the goal buttons add to them.
export const GOALS = [
  { name: "Emergency fund", target: 10000, saved: 6400, note: "Six months of rent and bills" },
  { name: "Vacation fund", target: 2500, saved: 1850, note: "A week on the Gulf Coast next summer" },
  { name: "Sofia's college fund", target: 5000, saved: 2100, note: "Started the month Sofia was born" },
  { name: "New car fund", target: 8000, saved: 1200, note: "Replace the 2016 Civic in 2028" },
];

// US benchmarks, each labelled with its source and year.
export const BENCHMARKS = {
  bls: {
    source: "BLS Consumer Expenditure Survey 2024",
    note: "News release USDL-25-1586, 19 Dec 2025",
    averageYearly: 78535,
    shares: { housing: 33.4, transport: 17.0, food: 12.9, health: 7.9 },
  },
  bea: {
    source: "BEA personal saving rate, 2024",
    note: "Averaged about 4.6% through 2024",
    savingRate: 4.6,
  },
};

// Saving rate = (savings transfers + month leftover) / take-home pay.
// November: ($840 + $360) / $7,850 = 15.3%.
export function monthFigures(monthKey) {
  const rows = TRANSACTIONS.filter((t) => t[0].startsWith(monthKey));
  const byCategory = {};
  for (const c of CATEGORIES) byCategory[c.key] = 0;
  for (const [, , amount, cat] of rows) {
    byCategory[cat] = Math.round((byCategory[cat] + amount) * 100) / 100;
  }
  const spent = Math.round(rows.reduce((s, t) => s + t[2], 0) * 100) / 100;
  const planned = Object.values(PLAN).reduce((a, b) => a + b, 0);
  const leftover = Math.round((INCOME_MONTHLY - spent) * 100) / 100;
  const saved = Math.round((byCategory.savings + leftover) * 100) / 100;
  const savingRate = Math.round((saved / INCOME_MONTHLY) * 1000) / 10;
  return { rows, byCategory, spent, planned, leftover, saved, savingRate };
}
