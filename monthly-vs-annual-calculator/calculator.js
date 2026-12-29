function compare({monthly,annual,months}) {
  function cents(input) {
    if(typeof input==='string' && /^\d{1,9}(\.\d{1,2})?$/.test(input)) {
      const [units,fraction='']=input.split('.')
      const amount=BigInt(units+fraction.padEnd(2,'0'))
      if(amount>0n) return amount
    }
    throw Error('Enter positive prices up to 999999999.99 with at most two decimals.')
  }
  const m=cents(monthly), y=cents(annual)
  if(typeof months!=='string'||!/^([1-9]|1[0-2])$/.test(months))
    throw Error('Enter 1 to 12 whole months.')
  const cost=m*BigInt(months), first=y/m+1n
  return {
    'Monthly plan total':cost,
    'Annual upfront cost':y,
    [cost===y?'Equal cost':cost>y?'Annual plan saves':'Monthly plan saves']:cost>y?cost-y:y-cost,
    'Annual is cheaper from':first>12n?'Never in year one':'Month '+first
  }
}
if(typeof module!=='undefined') module.exports=compare
