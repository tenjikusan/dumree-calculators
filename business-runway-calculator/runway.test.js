const test = require('node:test')
const assert = require('node:assert/strict')
const runway = require('./runway.js')
test('months and money use hundredths',()=>{
  assert.deepEqual(runway('12000','3500','5500'),{months:600n,burn:200000n,surplus:0n})
  assert.equal(runway('2','0','3').months,66n)
  assert.equal(runway('0','0','1').months,0n)
  assert.equal(runway('9999999999.99','0','0.01').months,99999999999900n)
  assert.equal(runway('100','1','1').months,null)
  assert.deepEqual(runway('10','2','1'),{months:null,burn:0n,surplus:100n})
})
test('reject invalid entries',()=>{
  for(const bad of ['','-1','0.001','1e3','1,000','10000000000']) assert.throws(()=>runway('1',bad,'2'))
})
