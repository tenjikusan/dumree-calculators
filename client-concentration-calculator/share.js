function exposure(client, total, costs) {
  const [part, all, bills] = [client,total,costs].map(s => {
    if (typeof s !== 'string' || !/^\d{1,10}(\.\d{1,2})?$/.test(s))
      throw Error('Use positive numbers or zero, with up to two decimal places.')
    const [d,f=''] = s.split('.')
    return 100n * BigInt(d) + BigInt(f.padEnd(2,'0'))
  })
  if (!all) throw Error('Total revenue must be greater than zero.')
  if (part > all) throw Error('Include the selected client in total revenue.')
  const remaining = all - part
  return {share:(part*10000n + all/2n)/all, remaining, balance:remaining-bills}
}
if (typeof module !== 'undefined') module.exports = exposure
if (typeof document !== 'undefined') {
  const fields = [...document.querySelectorAll('input')]
  const unit = document.querySelector('select')
  const output = document.querySelector('output')
  const decimal = n => (n/100n).toLocaleString('en-US')+'.'+String(n%100n).padStart(2,'0')
  const money = n => (n<0n?'−':'')+unit.value+' '+decimal(n<0n?-n:n)
  function render() {
    output.replaceChildren()
    try {
      const x = exposure(...fields.map(el=>el.value))
      for (const [tag,text] of [['small','CLIENT SHARE'],['strong',decimal(x.share)+'%'],
        ['span','Remaining revenue: '+money(x.remaining)],['span','Balance after costs: '+money(x.balance)]]) {
        const el=document.createElement(tag)
        el.textContent=text
        output.append(el)
      }
    } catch (e) { output.textContent=e.message }
  }
  document.addEventListener('input',render)
  document.querySelector('button').onclick=()=>{
    fields.forEach(el=>el.value=el.defaultValue)
    unit.selectedIndex=0
    render()
  }
  render()
}
