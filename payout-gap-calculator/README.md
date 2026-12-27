# Payout gap calculator

Open index.html beside payout.js in a browser. Choose a currency and enter the gross sales, refunds and fees from one settlement report, then the corresponding bank deposit. No network or account required. Reset restores the fictional example.

Expected payout = gross sales − refunds − fees. Gap = expected payout − deposit. $4,800 − $200 − $140 − $4,400 = $60 to investigate. A negative gap means more arrived than expected. Negative expected balances can occur when refunds relate to earlier sales.

Use the actual statement deductions, not a guessed processor rate. Match the payout ID and currency and check reserves, timing, taxes and disputes separately. Do not count a transfer as new revenue. All four values use exact cents, with no rounding. Sub-cent or negative inputs are rejected. Currency selection changes labels only.

Run tests with `node --test payout.test.js`. MIT license.

[Online calculator](https://trydumree.com/tools/payout-gap-calculator/) · [Dumree Pro](https://trydumree.com/pricing/)
