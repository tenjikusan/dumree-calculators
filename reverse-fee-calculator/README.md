# Reverse payment fee calculator

What should I invoice to keep $100 after fees? For an illustrative **2.9% + $0.30**, charge **$103.30**. The fee rounds to $3.30. Charging $103.29 would leave $99.99.

## Use offline

Download and extract this repository. Keep index.html and fee.js together and open index.html in a modern browser. Enter your desired take-home amount, the percentage and fixed fee for one payment. The result updates as you type. Reset example restores the starting values.

No build step, accounts, network requests, telemetry or dependencies. The currency selector changes labels only.

## Reuse in Node.js

~~~js
const { quote } = require("./fee.js");
console.log(quote("100", "2.90", "0.30"));
// { gross: 10330n, fee: 330n, net: 10000n }
~~~

Inputs are decimal strings with up to 12 whole digits and two fractional digits. Target must be positive, rate must be at least zero and below 100%, and fixed fee must be nonnegative. Outputs are BigInt hundredths of a currency unit.

The calculator rounds the percentage charge half up per transaction, then adds the fixed fee. Binary search finds the first gross amount that meets the target, including cases where two adjacent prices produce the same net. Check your processor’s terms for minimums, caps, currency conversions or taxes outside this model.

## Tests

Run `node --test fee.test.js` with Node.js 22 or newer. Tests include rounding ties and 8,982 combinations checked against a forward calculation.

For a side-by-side comparison of two fee schedules, try the [Dumree payment processor comparison](https://trydumree.com/tools/payment-fee-comparison/).

MIT licensed. See LICENSE.

## Online tools

[Use the reverse payment fee calculator online](https://trydumree.com/tools/reverse-fee-calculator/) without signing up. To compare actual monthly results and export reports, [explore Dumree Pro](https://trydumree.com/pricing/).
