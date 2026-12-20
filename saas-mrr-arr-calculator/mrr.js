function recurring(monthly, annual) {
  function cents(input) {
    if (!/^\d{1,10}(\.\d{1,2})?$/.test(input))
      throw Error('Use positive numbers or zero, with up to two decimal places.')
    const [whole, part = ''] = input.split('.')
    return BigInt(whole) * 100n + BigInt(part.padEnd(2, '0'))
  }
  const arr = 12n * cents(monthly) + cents(annual)
  return [(arr + 6n) / 12n, arr]
}
if (typeof module !== 'undefined') module.exports = recurring
