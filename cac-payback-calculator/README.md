# CAC payback calculator

Open index.html offline beside calculator.js and app.js. Enter the total acquisition spend, number of newly paying customers, monthly revenue and monthly delivery costs per customer. No network requests or saved inputs.

Spend $2,500 to acquire 20 paying customers and each costs $125 to acquire. At $30 monthly revenue and $5 monthly delivery cost per customer, the group generates $500 of gross profit per month. It takes five full months to recover $2,500.

Divide sales and marketing spend by new paying customers for average acquisition cost (CAC). Round this display to cents, half up. For payback, divide total spend by the group’s monthly gross profit and round up to whole months, without rounding CAC first. Monthly gross profit per customer equals revenue minus direct service costs. See [Stripe on CAC payback](https://stripe.com/resources/more/what-is-the-cac-payback-period).

Match expenses to the customers they acquired, including sales labor. Exclude free signups. Use average monthly revenue and direct service costs per customer. Assumes stable prices, costs and customer count. Cancellations can delay recovery. This measures gross profit, not bank deposit timing.

Run node --test calculator.test.js to check cent rounding, recovery boundaries and input errors.

[Online version](https://trydumree.com/tools/cac-payback-calculator/) · [Track monthly results in Dumree Pro](https://trydumree.com/pricing/)

MIT licensed. See LICENSE.
