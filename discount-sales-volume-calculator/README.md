# Discount sales volume calculator

Open index.html offline with app.js and calculator.js beside it. No setup, network requests or saved inputs. Use your sales records for typical units sold, the regular selling price and the costs incurred with each unit. Use one currency and exclude fixed overhead. Enter a discount from 0 to 100 percent. Prices and percentages accept up to two decimal places.

At $50 per sale with $20 in variable costs, 100 sales contribute $3,000 toward fixed costs and profit. A 20% discount cuts the price to $40 and contribution to $20. You need 150 sales to match $3,000. At 100 sales you give up $1,000.

Round the discounted unit price to cents, half up. Subtract variable cost. Divide the original total contribution by this new contribution per unit and round up to whole units. A zero or negative contribution cannot recover the original positive amount. See [OpenStax on contribution margin](https://openstax.org/books/principles-managerial-accounting/pages/3-1-explain-contribution-margin-and-calculate-contribution-margin-per-unit-contribution-margin-ratio-and-total-contribution-margin).

Assumes every unit gets the same discount and costs stay fixed per unit. Compare one period with unchanged overhead. Excludes extra marketing costs, returns and changes to percentage fees. This is a sales target, not a demand forecast.

Run node --test calculator.test.js for rounding, whole units, large values and invalid cases.

[Online calculator](https://trydumree.com/tools/discount-sales-volume-calculator/) · [Review actual sales in Dumree Pro](https://trydumree.com/pricing/)

MIT licensed. See LICENSE.
