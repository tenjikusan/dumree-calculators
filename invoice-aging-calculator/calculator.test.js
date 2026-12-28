const test = require("node:test");
const assert = require("node:assert/strict");
const invoiceAging = require("./calculator.js");

const date = "2026-12-28";
const invoice = { due: date, amount: "1.00" };

test("partial receipt, blank and omitted payments, today and future", () => {
  const result = invoiceAging(" 2026-12-28 ", [
    { due: "2026-11-15", amount: " 1200 ", paid: "200" },
    { due: "2026-12-12", amount: "450", paid: " " },
    { due: "2026-12-28", amount: "250" },
    { due: "2027-01-05 ", amount: "300" }
  ]);
  assert.deepEqual(result, {
    outstanding: 200000, overdue: 145000, dueToday: 25000, upcoming: 30000,
    days1to30: 45000, days31to60: 100000, days61to90: 0, days91plus: 0,
    items: [
      { days: 43, balance: 100000 }, { days: 16, balance: 45000 },
      { days: 0, balance: 25000 }, { days: -8, balance: 30000 }
    ]
  });
});

test("each overdue boundary belongs to exactly one group", () => {
  const dates = ["04-01", "03-03", "03-02", "02-01", "01-31", "01-02", "01-01"];
  const result = invoiceAging("2026-04-02", dates.map((day, i) => ({
    due: "2026-" + day, amount: String(2 ** i)
  })));
  assert.deepEqual(result.items.map(item => item.days), [1, 30, 31, 60, 61, 90, 91]);
  assert.equal(result.days1to30, 300);
  assert.equal(result.days31to60, 1200);
  assert.equal(result.days61to90, 4800);
  assert.equal(result.days91plus, 6400);
  assert.equal(result.overdue, 12700);
  assert.equal(result.outstanding, result.overdue);
});

test("leap year, clock changes, exact cents and a fully paid invoice", () => {
  const result = invoiceAging("2024-03-11", [
    { due: "2024-02-29", amount: "0.3", paid: " 0.29 " },
    { due: "2024-03-10", amount: "1", paid: "1.00" }
  ]);
  assert.deepEqual(result.items, [{ days: 11, balance: 1 }, { days: 1, balance: 0 }]);
  assert.equal(result.overdue, 1);
  assert.equal(invoiceAging("2000-03-01", [{ ...invoice, due: "2000-02-28" }]).items[0].days, 2);
});

test("all 50 rows at the maximum amount still give exact cents", () => {
  const rows = Array(50).fill({ due: "1000-01-01", amount: "999999999.99" });
  assert.equal(invoiceAging("9999-12-31", rows).days91plus, 4999999999950);
});

test("rejects malformed dates and invalid row counts", () => {
  for (const bad of ["1900-02-29", "2026-04-31", "2026-2-01", "2026-00-00", "0999-12-31", "10000-01-01", "", null]) {
    assert.throws(() => invoiceAging(bad, [invoice]), /As-of date/);
    assert.throws(() => invoiceAging(date, [invoice, { ...invoice, due: bad }]), /Invoice 2 due date/);
  }
  for (const rows of [null, {}, [], Array(51).fill(invoice)]) {
    assert.throws(() => invoiceAging(date, rows), /1 and 50/);
  }
  assert.throws(() => invoiceAging(date, Array(1)), /Invoice 1/);
});

test("rejects invalid amounts, payments and overpayments", () => {
  for (const value of ["-1", "1e2", "1,000", "0.001", "1.", "1000000000", null, 1]) {
    assert.throws(() => invoiceAging(date, [{ ...invoice, amount: value }]), /amount/);
    assert.throws(() => invoiceAging(date, [{ ...invoice, paid: value }]), /payment/);
  }
  for (const amount of ["0", "0.00", "", " "]) {
    assert.throws(() => invoiceAging(date, [{ ...invoice, amount }]), /amount/);
  }
  assert.throws(() => invoiceAging(date, [{ ...invoice, paid: "1.01" }]), /exceed/);
});
