function payback({spend,customers,revenue,delivery}) {
  function cents(value) {
    if(typeof value!=='string'||!/^\d{1,9}(\.\d{1,2})?$/.test(value))
      throw Error('Use amounts from 0 to 999999999.99 with up to two decimals.')
    const [whole,part='']=value.split('.')
    return BigInt(whole+part.padEnd(2,'0'))
  }
  if(typeof customers!=='string'||!/^[1-9]\d{0,8}$/.test(customers))
    throw Error('Enter 1 to 999999999 whole paying customers.')
  const count=BigInt(customers), cost=cents(spend), profit=cents(revenue)-cents(delivery)
  if(profit<=0n) throw Error('Monthly revenue must exceed delivery cost to model payback.')
  const group=profit*count
  return {
    'Acquisition cost per customer':(cost+count/2n)/count,
    'Monthly gross profit per customer':profit,
    'Monthly gross profit for group':group,
    'Full months to recover spend':String((cost+group-1n)/group)
  }
}
if(typeof module!=='undefined') module.exports=payback
