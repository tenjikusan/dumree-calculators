// Copyright (c) 2026 Dumree. MIT licensed.
"use strict";

function invoiceAging(asOf, rows) {
  // UTC midnight gives each calendar day the same length, even across clock changes.
  function day(value, label) {
    const date = typeof value === "string" ? value.trim() : "";
    if (/^[1-9]\d{3}-\d{2}-\d{2}$/.test(date)) {
      const [year, month, number] = date.split("-").map(Number);
      const timestamp = Date.UTC(year, month - 1, number);
      if (new Date(timestamp).toISOString().slice(0, 10) === date) {
        return timestamp / 86400000;
      }
    }
    throw new Error(label + " must be a valid date in YYYY-MM-DD format (years 1000 to 9999).");
  }

  function cents(value, label) {
    const text = typeof value === "string" ? value.trim() : "";
    const parts = /^(\d+)(?:\.(\d{1,2}))?$/.exec(text);
    if (!parts || Number(parts[1]) > 999999999) {
      throw new Error(label + " must be between 0 and 999999999.99 with no commas and up to two decimal places.");
    }
    return Number(parts[1]) * 100 + Number((parts[2] || "").padEnd(2, "0"));
  }

  const reference = day(asOf, "As-of date");
  if (!Array.isArray(rows) || rows.length < 1 || rows.length > 50) {
    throw new Error("Enter between 1 and 50 invoices.");
  }
  const result = {
    outstanding: 0, overdue: 0, dueToday: 0, upcoming: 0,
    days1to30: 0, days31to60: 0, days61to90: 0, days91plus: 0, items: []
  };

  for (const [index, row] of rows.entries()) {
    const label = "Invoice " + (index + 1);
    const days = reference - day(row?.due, label + " due date");
    const amount = cents(row.amount, label + " amount");
    if (!amount) throw new Error(label + " amount must be at least 0.01.");
    const paid = row.paid === undefined || (typeof row.paid === "string" && !row.paid.trim())
      ? 0 : cents(row.paid, label + " payment");
    if (paid > amount) throw new Error(label + " payment cannot exceed the invoice amount.");

    const balance = amount - paid;
    result.items.push({ days, balance });
    result.outstanding += balance;
    if (days < 0) result.upcoming += balance;
    else if (days === 0) result.dueToday += balance;
    else {
      result.overdue += balance;
      if (days <= 30) result.days1to30 += balance;
      else if (days <= 60) result.days31to60 += balance;
      else if (days <= 90) result.days61to90 += balance;
      else result.days91plus += balance;
    }
  }
  return result;
}

if (typeof module !== "undefined" && module.exports) module.exports = invoiceAging;
else globalThis.invoiceAging = invoiceAging;
