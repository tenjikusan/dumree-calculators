const {test} = require('node:test')
const assert = require('node:assert/strict')
const {hourly} = require('./hourly.js')
test('annual pay plus overhead, rounded up',()=>{
  assert.deepEqual(hourly('60000','6000','46','25'),{rate:5740n,revenue:6600000n})
  assert.equal(hourly('0.01','0','52','168').rate,1n)
  assert.equal(hourly('0','0','1','1').rate,0n)
  assert.equal(hourly('1.10','0.90','2','2').rate,50n)
})
test('rejects invalid time and money',()=>{
  for(const row of [['','0','1','1'],['1','-1','1','1'],['1.234','0','1','1'],['1','0','53','1'],['1','0','0','1'],['1','0','1','169'],['1','0','1','1.5']])
    assert.throws(()=>hourly(...row))
})
