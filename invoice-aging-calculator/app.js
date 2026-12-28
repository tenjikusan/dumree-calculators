"use strict";

const form = document.querySelector("#report");
const rows = document.querySelector("#rows");
const add = document.querySelector("#add");
const summary = document.querySelector("#summary");
const error = document.querySelector("#error");

function invalidate() {
  error.textContent = "";
  if (!summary.dataset.pending) {
    summary.textContent = "Choose Calculate aging to see your updated balances.";
    summary.dataset.pending = "true";
  }
}

function renumber() {
  Array.from(rows.children).forEach((row, index) => {
    row.querySelector("legend").textContent = "Invoice " + (index + 1);
    const remove = row.querySelector("button");
    remove.setAttribute("aria-label", "Remove invoice " + (index + 1));
    remove.disabled = rows.childElementCount === 1;
  });
  add.disabled = rows.childElementCount >= 50;
  invalidate();
}

function appendInvoice(due = "", amount = "", paid = "") {
  const row = document.querySelector("#invoice").content.firstElementChild.cloneNode(true);
  row.elements.due.value = due;
  row.elements.amount.value = amount;
  row.elements.paid.value = paid;
  row.querySelector("button").onclick = () => {
    const next = row.nextElementSibling || row.previousElementSibling;
    row.remove();
    renumber();
    next.elements.due.focus();
  };
  rows.append(row);
  renumber();
  return row;
}

function calculate() {
  const entries = Array.from(rows.children, row => ({
    due: row.elements.due.value,
    amount: row.elements.amount.value,
    paid: row.elements.paid.value
  }));
  invalidate();
  let report;
  try {
    report = invoiceAging(form.elements.asOf.value, entries);
  } catch (exception) {
    error.textContent = exception.message;
    error.focus();
    return;
  }
  const format = new Intl.NumberFormat("en", {style: "currency", currency: form.elements.currency.value});
  function line(label, cents) {
    const div = document.createElement("div");
    div.className = "line";
    const value = document.createElement("strong");
    value.textContent = format.format(cents / 100);
    div.append(label, value);
    summary.append(div);
  }
  function heading(text) {
    const title = document.createElement("h3");
    title.textContent = text;
    summary.append(title);
  }
  delete summary.dataset.pending;
  const total = document.createElement("strong");
  total.className = "total";
  total.textContent = format.format(report.outstanding / 100);
  summary.replaceChildren(total);
  line("Overdue", report.overdue);
  line("Due on " + form.elements.asOf.value, report.dueToday);
  line("Upcoming", report.upcoming);
  heading("Overdue by age");
  line("1–30 days", report.days1to30);
  line("31–60 days", report.days31to60);
  line("61–90 days", report.days61to90);
  line("91+ days", report.days91plus);
  heading("Remaining by invoice");
  report.items.forEach(({ days, balance }, index) => {
    const duration = Math.abs(days) + (Math.abs(days) === 1 ? " day" : " days");
    const status = !balance ? "paid" : days > 0 ? duration + " late"
      : days < 0 ? "due in " + duration : "due on report date";
    line("Invoice " + (index + 1) + " · " + status, balance);
  });
}

function example() {
  rows.replaceChildren();
  form.elements.currency.value = "USD";
  form.elements.asOf.value = "2026-12-28";
  appendInvoice("2026-11-15", "1200", "200");
  appendInvoice("2026-12-12", "450");
  appendInvoice("2026-12-28", "250");
  appendInvoice("2027-01-05", "300");
  calculate();
}

form.addEventListener("input", invalidate);
form.onsubmit = event => {
  event.preventDefault();
  calculate();
  if (!error.textContent) summary.focus();
};
add.onclick = () => appendInvoice().elements.due.focus();
document.querySelector("#clear").onclick = () => {
  rows.replaceChildren();
  form.elements.asOf.value = "";
  appendInvoice();
  form.elements.asOf.focus();
};
document.querySelector("#example").onclick = example;
example();
