function runway(funds, receipts, spending) {
  const [balance, inflow, outflow] = [funds, receipts, spending].map(value => {
    if (typeof value !== 'string' || !/^\d{1,10}(\.\d{1,2})?$/.test(value))
      throw Error('Enter 0 to 9,999,999,999.99 without commas, using up to two decimal places.')
    const [whole, fraction = ''] = value.split('.')
    return BigInt(whole + fraction.padEnd(2, '0'))
  })
  const burn = outflow - inflow
  return {months: burn > 0n ? balance * 100n / burn : null, burn: burn > 0n ? burn : 0n,
    surplus: burn < 0n ? -burn : 0n}
}
if (typeof module !== 'undefined') module.exports = runway
if (typeof document !== 'undefined') {
  const inputs = [...document.querySelectorAll('input')]
  const currency = document.querySelector('select')
  const output = document.querySelector('output')
  const decimal = n => (n/100n).toLocaleString('en-US') + '.' + String(n%100n).padStart(2,'0')
  function render() {
    output.replaceChildren()
    try {
      const {months, burn, surplus} = runway(...inputs.map(i=>i.value))
      const money = n => currency.value + ' ' + decimal(n)
      for (const [tag, text] of [['small','ESTIMATED RUNWAY'],['strong', months === null ? 'No net burn' : decimal(months)+' months'],
        ['span','Monthly net burn: '+money(burn)],['span','Monthly surplus: '+money(surplus)]]) {
        const el = document.createElement(tag)
        el.textContent = text
        output.append(el)
      }
    } catch (e) { output.textContent = e.message }
  }
  document.addEventListener('input',render)
  document.querySelector('button').onclick = () => {
    inputs.forEach(i=>i.value=i.defaultValue)
    currency.selectedIndex=0
    render()
  }
  render()
}
