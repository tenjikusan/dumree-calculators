const test = require('node:test')
const assert = require('node:assert/strict')
const schedule = require('./deposit.js')
test('split and balance invoices',()=>{
  assert.deepEqual(schedule('2500','30','40'),{upfront:75000n,interim:100000n,final:75000n})
  assert.deepEqual(schedule('0.01','50','50'),{upfront:1n,interim:0n,final:0n})
  assert.equal(schedule('123.45','20','0').final,9876n)
})
test('no lost cents across percentage boundaries',()=>{
  for(let i=0;i<=10000;i++){
    const {upfront,interim,final}=schedule('9999999999.99',(i/100).toFixed(2),((10000-i)/100).toFixed(2))
    assert.equal(upfront+interim,999999999999n)
    assert.equal(final,0n)
  }
})
test('reject impossible quotes',()=>{
  assert.throws(()=>schedule('1','60','40.01'))
  for(const bad of ['0','','-1','1.234','1e2','10000000000']) assert.throws(()=>schedule(bad,'0','0'))
})
