'use strict'
function hourly(pay, costs, weeks, hours) {
  function cents(s) {
    if (!/^\d{1,10}(\.\d{1,2})?$/.test(s)) throw Error('Use nonnegative amounts with up to two decimals.')
    const [units, part=''] = s.split('.')
    return BigInt(units + part.padEnd(2,'0'))
  }
  if (![weeks,hours].every(v=>/^\d{1,9}$/.test(v) && Number(v)>0)
      || Number(weeks)>52 || Number(hours)>168) throw Error('Use 1–52 whole weeks and 1–168 whole billable hours per week.')
  const revenue = cents(pay) + cents(costs)
  const time = BigInt(weeks) * BigInt(hours)
  return { rate: (revenue + time - 1n) / time, revenue }
}
if (typeof module !== 'undefined') module.exports = { hourly }
