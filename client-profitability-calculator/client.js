function clientProfit(payments, costs, delivery, admin, target) {
  const [received, spent, work, extra, rate] = [payments, costs, delivery, admin, target].map(text => {
    if (typeof text !== 'string' || !/^\d{1,10}(\.\d{1,2})?$/.test(text))
      throw Error('Enter 0 to 9,999,999,999.99 without commas, using up to two decimal places.')
    const [whole, decimals = ''] = text.split('.')
    return BigInt(whole + decimals.padEnd(2, '0'))
  })
  const hours = work + extra
  if (!hours) throw Error('Enter at least 0.01 total hours.')
  const net = received - spent
  const absolute = net < 0n ? -net : net
  const hourly = (absolute * 100n + hours / 2n) / hours
  const minimum = spent + (rate * hours + 99n) / 100n
  return {hourly: net < 0n ? -hourly : hourly, net, minimum, difference: received - minimum}
}
if (typeof module !== 'undefined') module.exports = clientProfit
if (typeof document !== 'undefined') {
  const inputs = [...document.querySelectorAll('input')]
  const select = document.querySelector('select')
  const output = document.querySelector('output')
  function money(value) {
    const n = value < 0n ? -value : value
    return (value < 0n ? '−' : '') + select.value + ' ' +
      (n / 100n).toLocaleString('en-US') + '.' + String(n % 100n).padStart(2, '0')
  }
  function render() {
    output.replaceChildren()
    try {
      const result = clientProfit(...inputs.map(input => input.value))
      for (const [tag, text] of [['small','EFFECTIVE HOURLY RATE'],['strong',money(result.hourly)],
        ['span','After costs: '+money(result.net)],['span','Minimum fee at target: '+money(result.minimum)],
        ['span','Above or below target: '+money(result.difference)]]) {
        const el = document.createElement(tag)
        el.textContent = text
        output.append(el)
      }
    } catch (e) { output.textContent = e.message }
  }
  document.addEventListener('input',render)
  document.querySelector('button').onclick = () => {
    inputs.forEach(i => i.value=i.defaultValue)
    select.selectedIndex=0
    render()
  }
  render()
}
