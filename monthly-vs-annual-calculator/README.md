# Monthly vs annual subscription calculator

Open index.html locally with calculator.js and app.js in the same folder. No installation, requests or storage. Enter two actual prices for the same features, seat count and currency, then choose how many monthly bills you expect in the next year. Check the vendor's checkout and cancellation terms for comparable prices and refund rules.

With a $15 monthly plan and a $150 annual bill, eight monthly payments total $120. Monthly saves $30. Ten months tie. At eleven months the annual option saves $15.

Monthly cost equals rate times billed months. The first strictly cheaper annual month is floor(annual / monthly) + 1, if at most 12. All comparisons use whole cents without rounding. Both prices must be positive with at most two decimal places. The annual bill is paid in full without refunds. Monthly access ends after the last billed month. No interest, plan changes, extra tax, partial months or renewal charges are modeled.

Run node --test calculator.test.js for the examples, ties, cent boundaries and input errors.

[Online version](https://trydumree.com/tools/monthly-vs-annual-calculator/) · [Track actual expenses in Dumree Pro](https://trydumree.com/pricing/)

MIT licensed. See LICENSE.
