# Net revenue retention calculator

Open index.html offline beside calculator.js and app.js. Enter starting monthly recurring revenue and positive amounts for upgrades, downgrades and cancellations. Enter zero for no change. No network requests or saved inputs.

Start with $10,000 in monthly recurring revenue (MRR). Cancellations remove $600 and downgrades remove $400. Gross retention is 90%. Upgrades add $1,500, so the same customers finish at $10,500, or 105% net retention.

Subtract cancellations and downgrades from opening MRR for gross retained revenue. Add expansion for net retained revenue. Divide each by opening MRR and multiply by 100. Percentages round half up to two decimals. See [Stripe on net and gross revenue retention](https://stripe.com/gb/resources/more/net-revenue-retention).

Compare each starting account at two dates in one currency. Count its net change once. A customer who downgraded and then left counts only as a cancellation at their opening MRR. Exclude new accounts, one-time fees and reactivations outside the starting group. Convert annual plans to monthly amounts first. The results measure recurring revenue retention, not customer counts or payments received.

Run node --test calculator.test.js to check rounding, loss boundaries and input errors.

[Online version](https://trydumree.com/tools/net-revenue-retention-calculator/) · [Review monthly income in Dumree Pro](https://trydumree.com/pricing/)

MIT licensed. See LICENSE.
