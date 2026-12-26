# Customer churn calculator

Open index.html with churn.js in the same folder. Works offline without installation. Compare paying account IDs from two billing snapshots for the same product and period. Enter counts only. Count each account once and exclude trials.

1. Count active paying accounts at the start.
2. Count those missing from the closing list.
3. Count accounts on the closing list absent at the start, including returning customers who were inactive at the start.

For 200 starting customers, 12 departures and 20 additions, churn is 12 / 200 × 100 = 6%. Retention is 94%. The closing count is 200 − 12 + 20 = 208, a gain of eight. Customers present at both dates count as retained even if they paused in between. These figures cannot estimate revenue churn or cancellations between snapshots.

Run node --test churn.test.js here. Counts are whole numbers up to nine digits. Churn is rounded half up to hundredths of a percent. Displayed retention is the complement so the percentages total 100%. Counts stay exact.

[Online calculator](https://trydumree.com/tools/customer-churn-calculator/) · [Track monthly income with Dumree Pro](https://trydumree.com/pricing/)

MIT licensed.
