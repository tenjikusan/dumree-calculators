const test = require('node:test')
const assert = require('node:assert/strict')
const exposure = require('./share.js')
test('shortfall, single client and zero share',()=>{
  assert.deepEqual(exposure('3500','10000','7200'),{share:3500n,remaining:650000n,balance:-70000n})
  assert.deepEqual(exposure('1','1','2'),{share:10000n,remaining:0n,balance:-200n})
  assert.deepEqual(exposure('0','1','0'),{share:0n,remaining:100n,balance:100n})
})
test('half points round up without changing funds',()=>{
  assert.deepEqual(exposure('1','32','30.99'),{share:313n,remaining:3100n,balance:1n})
  assert.equal(exposure('1','3','0').share,3333n)
})
test('reject inconsistent and malformed figures',()=>{
  assert.throws(()=>exposure('1','0','0'))
  assert.throws(()=>exposure('2','1','0'))
  for(const bad of ['','-1','1.234','1e2','10000000000']) assert.throws(()=>exposure('1','2',bad))
})
