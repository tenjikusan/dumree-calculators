"use strict";

// A hundredth of a percent is one basis point. Parse without floating point.
function hundredths(value, label) {
  const match = /^(\d{1,12})(?:\.(\d{1,2}))?$/.exec(value.trim());
  if (!match) throw new Error(label + " needs 1–12 digits and up to two decimals.");
  return BigInt(match[1]) * 100n + BigInt((match[2] || "").padEnd(2, "0"));
}

function quote(amount, percent, flat) {
  const target = hundredths(amount, "Target");
  const rate = hundredths(percent, "Rate");
  const fixed = hundredths(flat, "Fixed fee");
  if (!target) throw new Error("Enter a target above zero.");
  if (rate >= 10000n) throw new Error("Enter a rate below 100%.");

  const fee = gross => (gross * rate + 5000n) / 10000n + fixed;
  const covers = gross => gross - fee(gross) >= target;
  // Net is monotonic but can plateau when a fee rounds up.
  let low = target - 1n;
  let high = target + fixed;
  while (!covers(high)) high *= 2n;
  while (high - low > 1n) {
    const mid = (low + high) / 2n;
    if (covers(mid)) high = mid;
    else low = mid;
  }
  return { gross: high, fee: fee(high), net: high - fee(high) };
}

if (typeof module !== "undefined") module.exports = { quote };
