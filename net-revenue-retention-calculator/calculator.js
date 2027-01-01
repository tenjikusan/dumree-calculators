function retention({opening,expansion,contraction,churned}) {
  function cents(value) {
    if(typeof value!=='string'||!/^\d{1,9}(\.\d{1,2})?$/.test(value))
      throw Error('Enter amounts from 0 to 999999999.99 with up to two decimal places.')
    const [whole,part='']=value.split('.')
    return BigInt(whole+part.padEnd(2,'0'))
  }
  const start=cents(opening), growth=cents(expansion), lost=cents(contraction)+cents(churned)
  if(!start) throw Error('Starting recurring revenue must be positive.')
  if(lost>start) throw Error('Combined losses cannot exceed starting revenue. Check for double counting.')
  if(lost===start && growth) throw Error('Expansion requires at least one retained starting account.')
  const gross=start-lost, net=gross+growth
  const percent=amount=>(amount*10000n+start/2n)/start
  return {
    'Net revenue retention':percent(net),
    'Gross revenue retention':percent(gross),
    'Ending MRR from starting customers':net,
    'Lost MRR before expansion':lost
  }
}
if(typeof module!=='undefined') module.exports=retention
