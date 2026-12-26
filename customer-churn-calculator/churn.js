function churn(opening, lost, added) {
  const [start, left, joined] = [opening, lost, added].map(s => {
    if (typeof s !== 'string' || !/^\d{1,9}$/.test(s))
      throw Error('Enter whole customer counts from 0 to 999999999.')
    return BigInt(s)
  })
  if (!start) throw Error('Start with at least one paying customer.')
  if (left > start) throw Error('Lost customers cannot exceed the starting count.')
  const rate = (left * 10000n + start / 2n) / start
  return {rate, retained:10000n-rate, closing:start-left+joined, change:joined-left}
}
if (typeof module !== 'undefined') module.exports = churn
if (typeof document !== 'undefined') {
  const fields = [...document.querySelectorAll('input')]
  const output = document.querySelector('output')
  const percent = n => (n/100n)+'.'+String(n%100n).padStart(2,'0')+'%'
  function render() {
    output.replaceChildren()
    try {
      const x = churn(...fields.map(el=>el.value))
      for (const [tag,text] of [['small','CUSTOMER CHURN'],['strong',percent(x.rate)],
        ['span','Retention: '+percent(x.retained)],['span','Closing customers: '+x.closing.toLocaleString('en-US')],
        ['span','Net change: '+x.change.toLocaleString('en-US')]]) {
        const el=document.createElement(tag)
        el.textContent=text
        output.append(el)
      }
    } catch (e) { output.textContent=e.message }
  }
  document.addEventListener('input',render)
  document.querySelector('button').onclick=()=>{
    fields.forEach(el=>el.value=el.defaultValue)
    render()
  }
  render()
}
