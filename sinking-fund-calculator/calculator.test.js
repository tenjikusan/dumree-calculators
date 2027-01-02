const assert=require('node:assert/strict')
const sinkingFund=require('./calculator.js')
const example={bill:'1200',saved:'200',periods:'6',budget:'150'}
const run=patch=>sinkingFund({...example,...patch})
assert.deepEqual(Object.values(run({})),[100000n,16667n,16666n,10000n])
assert.equal(run({periods:'1'})['Single deposit'],100000n)
assert.equal(run({saved:'1201',budget:'0'})['Surplus at current pace'],100n)
assert.equal(run({saved:'1200'})['Already covered'],0n)
assert.equal(run({saved:'300'})['Shortfall at current pace'],0n)
for(let i=1;i<=60;i++){
  const [gap,first,rest]=Object.values(run({bill:'0.07',saved:'0',periods:String(i),budget:'0'}))
  const count=BigInt(i), extra=gap%count
  assert.equal(extra?first*extra+rest*(count-extra):first*count,7n)
}
for(const periods of ['','-2','0','1.5','1000',null])assert.throws(()=>run({periods}),/whole deposits/)
for(const bill of ['0','-1','2.555','1e3',undefined])assert.throws(()=>run({bill}))
