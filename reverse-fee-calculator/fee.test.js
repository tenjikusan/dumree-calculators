const test = require("node:test");
const assert = require("node:assert/strict");
const { quote } = require("./fee.js");

test("example charge", () => {
  assert.deepEqual(quote("100", "2.9", "0.30"), { gross: 10330n, fee: 330n, net: 10000n });
});

test("half-cent ties round up and a plateau returns the lower price", () => {
  assert.equal(quote("0.01", "50", "0").gross, 2n);
  assert.equal(quote("0.01", "25", "0").gross, 1n);
});

test("large invoices remain exact", () => {
  assert.equal(quote("999999999999.99", "99.99", "0").net, 99999999999999n);
});

test("minimal charge agrees with independent forward calculation", () => {
  for (const rate of [0, 1, 290, 4999, 5000, 9999]) {
    for (const fixed of [0, 30, 100]) {
      for (let cents = 1; cents < 500; cents++) {
        const { gross } = quote(String(cents / 100), String(rate / 100), String(fixed / 100));
        const net = n => n - Math.round(n * rate / 10000) - fixed;
        assert.equal(net(Number(gross)), cents);
        assert.ok(net(Number(gross) - 1) < cents);
      }
    }
  }
});

test("rejects unsupported precision, invalid rates and invalid amounts", () => {
  for (const v of ["", "-1", "1.111", "NaN", "1e5", "1234567890123"]) {
    for (const i of [0, 1, 2]) assert.throws(() => quote(...["1","1","1"].with(i, v)));
  }
  assert.throws(() => quote("0", "2", "0"));
  assert.throws(() => quote("1", "100", "0"));
});
