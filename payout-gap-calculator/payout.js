function payout(sales, refunds, fees, deposit) {
  const cents = [sales, refunds, fees, deposit].map(value => {
    if (typeof value !== 'string' || !/^\d{1,10}(\.\d{1,2})?$/.test(value))
      throw Error('Enter 0 to 9,999,999,999.99 without commas, using up to two decimal places.')
    const [whole, fraction=''] = value.split('.')
    return BigInt(whole)*100n + BigInt(fraction.padEnd(2,'0'))
  })
  const [gross, returned, cost, paid] = cents
  const expected = gross - returned - cost
  return {'Payout gap':expected-paid, 'Expected payout':expected, 'Total deductions':returned+cost}
}
if (typeof module !== 'undefined') module.exports=payout
if (typeof document !== 'undefined') {
  const inputs=[...document.querySelectorAll('input')]
  const unit=document.querySelector('select')
  const output=document.querySelector('output')
  function format(value) {
    const n=value<0n ? -value : value
    return (value<0n?'−':'')+unit.value+' '+(n/100n).toLocaleString('en-US')+'.'+String(n%100n).padStart(2,'0')
  }
  function render() {
    output.replaceChildren()
    try {
      for (const [label,value] of Object.entries(payout(...inputs.map(field=>field.value)))) {
        const row=document.createElement('div')
        const number=document.createElement('strong')
        number.textContent=format(value)
        row.append(label,number)
        output.append(row)
      }
    } catch(e) { output.textContent=e.message }
  }
  document.addEventListener('input',render)
  document.querySelector('button').onclick=()=>{
    inputs.forEach(field=>field.value=field.defaultValue)
    unit.selectedIndex=0
    render()
  }
  render()
}
