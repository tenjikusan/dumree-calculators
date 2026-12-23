# Client profitability calculator

Open index.html with client.js beside it. Everything works offline. Use one project and currency. Take payments after refunds from your invoices and receipts, costs from expense records, and hours from your time log. Include meetings, email and revisions once. Enter 1.5 for 90 minutes.

A $2,400 project with $300 in costs leaves $2,100. Divide by 30 delivery hours plus five admin hours to get $60 per hour. At a $50 target, the minimum price is $300 + 35 × $50 = $2,050. You earned $350 more than the target.

The hourly rate rounds to cents with ties away from zero. The minimum fee rounds up to cover your target. The gap compares receipts with that minimum. Costs are held fixed. Recalculate percentage fees if the quote changes. This is a pre-tax estimate before any unallocated overhead.

Run node --test client.test.js here. Inputs use up to ten whole digits and two decimals. Outputs are integer cents.

[Online calculator](https://trydumree.com/tools/client-profitability-calculator/) · [Track expenses with Dumree Pro](https://trydumree.com/pricing/)

MIT licensed.
