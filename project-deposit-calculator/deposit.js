function schedule(price, deposit, milestone) {
  const [total, first, second] = [price,deposit,milestone].map(text => {
    if (typeof text !== 'string' || !/^\d{1,10}(\.\d{1,2})?$/.test(text))
      throw Error('Use positive numbers or zero, with up to two decimal places.')
    const [whole, fraction=''] = text.split('.')
    return BigInt(whole + fraction.padEnd(2,'0'))
  })
  if (!total) throw Error('Enter a project price greater than zero.')
  if (first + second > 10000n) throw Error('Deposit and milestone together cannot exceed 100%.')
  const due = percent => (total * percent + 5000n) / 10000n
  const upfront = due(first)
  const throughMilestone = due(first + second)
  return {upfront, interim:throughMilestone-upfront, final:total-throughMilestone}
}
if (typeof module !== 'undefined') module.exports = schedule
if (typeof document !== 'undefined') {
  const inputs = [...document.querySelectorAll('input')]
  const select = document.querySelector('select')
  const output = document.querySelector('output')
  function money(n) {
    return select.value+' '+(n/100n).toLocaleString('en-US')+'.'+String(n%100n).padStart(2,'0')
  }
  function render() {
    output.replaceChildren()
    try {
      const amounts = schedule(...inputs.map(input=>input.value))
      for (const [tag,text] of [['small','DEPOSIT'],['strong',money(amounts.upfront)],
        ['span','Milestone: '+money(amounts.interim)],['span','Final balance: '+money(amounts.final)]]) {
        const el=document.createElement(tag)
        el.textContent=text
        output.append(el)
      }
    } catch (error) { output.textContent=error.message }
  }
  document.addEventListener('input',render)
  document.querySelector('button').onclick=()=>{
    inputs.forEach(input=>input.value=input.defaultValue)
    select.selectedIndex=0
    render()
  }
  render()
}
