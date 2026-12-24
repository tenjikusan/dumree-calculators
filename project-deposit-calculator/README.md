# Project deposit calculator

Open index.html with deposit.js in the same folder. Works offline without installation. Enter the full price and the deposit and milestone percentages from your agreement. Both percentages apply to the original quote. Use zero for an unused stage.

Example: $2,500 at 30% upfront and 40% on approval produces invoices for $750, $1,000 and $750. The percentages illustrate a possible agreement and are not recommended terms.

Multiply the price by the cumulative percentage at each stage. Round to cents, ties up, then subtract previous invoices. The final balance is the original price less the cumulative amount. This avoids extra cents on small invoices. There is no tax calculation, fee adjustment, currency conversion or payment tracking.

Inputs allow ten whole digits and two decimal places. The function returns integer cents. Run node --test deposit.test.js here.

[Online calculator](https://trydumree.com/tools/project-deposit-calculator/) · [Track client income with Dumree Pro](https://trydumree.com/pricing/)

MIT licensed.
