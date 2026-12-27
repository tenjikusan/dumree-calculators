const test=require('node:test')
const assert=require('node:assert/strict')
const payout=require('./payout')
test('example and exact match',()=>{
  assert.deepEqual(Object.values(payout('4800','200','140','4400')),[6000n,446000n,34000n])
  assert.equal(payout('0.30','0.1','0.02','0.18')['Payout gap'],0n)
})
test('higher deposit and prior refunds',()=>{
  assert.equal(payout('100','0','0','100.01')['Payout gap'],-1n)
  assert.equal(payout('0','5','0','0')['Expected payout'],-500n)
})
test('invalid or incomplete statements',()=>{
  for(const v of ['','0.001','-2','2e3','10000000000','1,000',undefined]) assert.throws(()=>payout('1',v,'0','0'))
})
