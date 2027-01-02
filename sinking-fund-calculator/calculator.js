function sinkingFund({bill,saved,periods,budget}) {
  function cents(value) {
    if(typeof value!=='string'||!/^\d{1,9}(\.\d{1,2})?$/.test(value))
      throw Error('Enter amounts from 0 to 999999999.99 with up to two decimal places.')
    const [whole,part='']=value.split('.')
    return BigInt(whole+part.padEnd(2,'0'))
  }
  const target=cents(bill), held=cents(saved), planned=cents(budget)
  if(!target) throw Error('Enter a bill greater than zero.')
  if(typeof periods!=='string'||!/^[1-9]\d{0,2}$/.test(periods))
    throw Error('Enter 1 to 999 whole deposits before the bill is due.')
  const count=BigInt(periods), gap=target>held?target-held:0n
  const low=gap/count, extra=gap%count, balance=held+planned*count-target
  const label=n=>n===1n?'deposit':'deposits'
  const schedule=gap===0n?{'Already covered':0n}:extra===0n?
    {[count===1n?'Single deposit':'Each of '+count+' deposits']:low}:
    {['First '+extra+' '+label(extra)+' (each)']:low+1n,
     ['Remaining '+(count-extra)+' '+label(count-extra)+' (each)']:low}
  return {
    'Amount left to fund':gap,
    ...schedule,
    [balance<=0n?'Shortfall at current pace':'Surplus at current pace']:balance<0n?-balance:balance
  }
}
if(typeof module!=='undefined') module.exports=sinkingFund
