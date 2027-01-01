const output=document.querySelector('output')
const controls=[...document.querySelectorAll('[name]:is(select,input)')]
function update(){
  const inputs=Object.fromEntries(controls.map(el=>[el.name,el.value]))
  output.replaceChildren()
  try{
    for(const [label,value] of Object.entries(retention(inputs))){
      const row=document.createElement('span'), result=document.createElement('strong')
      const percentage=label.endsWith('retention')
      result.textContent=(percentage?'':inputs.currency+' ')+(value/100n).toLocaleString('en-US')+'.'+String(value%100n).padStart(2,'0')+(percentage?'%':'')
      row.append(label,result)
      output.append(row)
    }
  }catch(error){output.textContent=error.message}
}
document.querySelector('fieldset').addEventListener('input',update)
document.querySelector('button').onclick=()=>{
  for(const el of controls) el.value=el.defaultValue??'USD'
  update()
}
update()
