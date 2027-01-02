# Sinking fund calculator

Open index.html offline beside calculator.js and app.js. Enter the bill, funds already reserved, number of remaining deposits and your usual amount per deposit. Use zero if you have no current plan. No network requests or stored inputs.

A $1,200 software renewal is six paydays away. With $200 saved, another $150 per payday leaves you $100 short. Set aside $166.67 on each of the first four paydays and $166.66 on each of the last two to cover the bill exactly.

Subtract savings from the bill, stopping at zero. Divide the remaining cents by the number of deposits. Give the first deposits one extra cent each until the remainder is used. Compare savings plus planned deposits with the bill to find the shortfall or surplus.

Use the renewal notice or supplier quote and the balance reserved for this bill alone. Count only deposits that will clear before payment. Assume a fixed bill in one currency, no interest, withdrawals or fees. This estimates a savings schedule and does not move money.

Run node --test calculator.test.js to check exact allocation, overfunding and invalid entries.

[Online version](https://trydumree.com/tools/sinking-fund-calculator/) · [Track recurring costs in Dumree Pro](https://trydumree.com/pricing/)

MIT licensed. See LICENSE.
