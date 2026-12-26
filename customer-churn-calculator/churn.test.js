const test = require('node:test')
const assert = require('node:assert/strict')
const churn = require('./churn.js')
test('growth does not hide lost customers',()=>{
  assert.deepEqual(churn('200','12','20'),{rate:600n,retained:9400n,closing:208n,change:8n})
  assert.equal(churn('200','12','0').rate,600n)
  assert.equal(churn('3','3','0').change,-3n)
  assert.equal(churn('3','0','0').retained,10000n)
})
test('round half up and keep complementary percentages',()=>{
  assert.equal(churn('32','1','0').rate,313n)
  for(let i=0;i<=999;i++){
    const x=churn('999',String(i),'10')
    assert.equal(x.retained+x.rate,10000n)
    assert.equal(x.closing,999n+x.change)
  }
})
test('reject invalid snapshots',()=>{
  assert.throws(()=>churn('0','0','0'))
  assert.throws(()=>churn('1','2','0'))
  for(const bad of ['','-1','1.5','1e2','1000000000']) assert.throws(()=>churn('1','0',bad))
})
