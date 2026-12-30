function discountVolume({price,cost,discount,units}) {
  function hundredths(input) {
    if(typeof input!=='string'||!/^\d{1,9}(\.\d{1,2})?$/.test(input))
      throw Error('Use nonnegative numbers up to 999999999.99 with at most two decimal places.')
    const [whole,part='']=input.split('.')
    return BigInt(whole+part.padEnd(2,'0'))
  }
  const full=hundredths(price), expense=hundredths(cost), rate=hundredths(discount)
  if(full<=expense) throw Error('Regular price must exceed variable cost.')
  if(rate>10000n) throw Error('Discount must be between 0 and 100 percent.')
  if(typeof units!=='string'||!/^[1-9]\d{0,8}$/.test(units))
    throw Error('Enter 1 to 999999999 whole units.')
  const original=BigInt(units)
  const sale=(full*(10000n-rate)+5000n)/10000n
  const margin=sale-expense
  if(margin<=0n) throw Error('No sales volume can recover the original contribution. Lower the discount or cost.')
  const target=(full-expense)*original
  const required=(target+margin-1n)/margin
  return {
    'Units needed at sale price':required,
    'Units above usual sales':required-original,
    'Sale price':sale,
    'Contribution per sale':margin,
    'Contribution at risk at usual sales':target-margin*original
  }
}
if(typeof module!=='undefined') module.exports=discountVolume
