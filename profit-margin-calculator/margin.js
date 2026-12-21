function margin(sales, expenses) {
  function cents(input) {
    if (!/^\d{1,10}(\.\d{1,2})?$/.test(input))
      throw Error('Use positive numbers or zero, with up to two decimal places.')
    const [whole, part = ''] = input.split('.')
    return BigInt(whole) * 100n + BigInt(part.padEnd(2, '0'))
  }
  const revenue = cents(sales)
  const profit = revenue - cents(expenses)
  if (!revenue) throw Error('Revenue must be greater than zero.')
  const magnitude = profit < 0n ? -profit : profit
  const rounded = (magnitude * 10000n + revenue / 2n) / revenue
  return [profit < 0n ? -rounded : rounded, profit]
}
if (typeof module !== 'undefined') module.exports = margin
