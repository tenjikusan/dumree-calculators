const test = require('node:test')
const assert = require('node:assert/strict')
const calc = require('./client.js')
test('extra hours and costs change the quote',()=>{
  assert.deepEqual(calc('2400','300','30','5','50'),{hourly:6000n,net:210000n,minimum:205000n,difference:35000n})
  assert.equal(calc('2400','300','30','0','50').hourly,7000n)
})
test('fractional time, losses and half cents',()=>{
  assert.equal(calc('0','0.01','2','0','0').hourly,-1n)
  assert.equal(calc('0.01','0','0','2','0').hourly,1n)
  assert.equal(calc('1','0','0.25','0.25','0.01').minimum,1n)
  assert.equal(calc('0','0','0','1','0').hourly,0n)
})
test('invalid times and amounts',()=>{
  assert.throws(()=>calc('1','0','0','0','10'))
  for(const bad of ['','-1','0.001','1e3','1,000','10000000000']) assert.throws(()=>calc(bad,'0','1','0','10'))
})
