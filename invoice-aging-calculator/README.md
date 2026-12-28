# Invoice aging calculator

Open `index.html` with `calculator.js` and `app.js` in the same folder. This calculator runs offline in your browser. It makes no network requests and does not save your invoices.

Choose **Clear** to start your own report. Pick an as-of date and one currency. Enter up to 50 invoices issued by that date. For each, enter the due date, full invoice amount and total payments received through that date. Leave payments blank for zero. Choose **Calculate aging**. Changing currency only changes the labels.

**Balance** = invoice amount − payments. **Days past due** = as-of date − due date in calendar days. A negative result means the payment is upcoming. Zero means it falls due on the report date. Positive results group unpaid balances into 1–30, 31–60, 61–90 and 91+ days overdue. Outstanding = upcoming + due on the report date + overdue.

The report follows the [due-date approach to aging receivables](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/customer-aging). The four overdue ranges are this tool’s display choices. Use the due date agreed with the client.

## Example

As of December 28, 2026, the first invoice below is 43 days overdue. Its $200 payment leaves $1,000 in the 31–60 day group.

| Due | Amount | Paid | Balance |
| --- | ---: | ---: | ---: |
| 2026-11-15 | $1,200 | $200 | $1,000 |
| 2026-12-12 | $450 | $0 | $450 |
| 2026-12-28 | $250 | $0 | $250 |
| 2027-01-05 | $300 | $0 | $300 |

Of $2,000 outstanding, $1,450 is overdue, $250 is due on December 28 and $300 is due later.

Use dates in years 1000–9999. Enter amounts from 0.01 to 999999999.99 with no grouping and up to two decimal places. Overpayments are rejected. The calculator uses integer cents and does not add penalties, grace periods or interest.

Run `node --test calculator.test.js` from this folder. [MIT license](LICENSE).

[Online calculator](https://trydumree.com/tools/invoice-aging-calculator/) · [Dumree Pro](https://trydumree.com/pricing/)
