const assert=require('node:assert/strict')
const compare=require('./calculator.js')
const examples=[
  ['15','150','8',12000n,'Monthly plan saves',3000n,'Month 11'],
  ['15','150','10',15000n,'Equal cost',0n,'Month 11'],
  ['15','150','12',18000n,'Annual plan saves',3000n,'Month 11'],
  ['0.10','0.29','3',30n,'Annual plan saves',1n,'Month 3'],
  ['0.01','0.12','12',12n,'Equal cost',0n,'Never in year one'],
  ['10','9.99','1',1000n,'Annual plan saves',1n,'Month 1']
]
for(const [monthly,annual,months,total,label,gap,when] of examples){
  const result=compare({monthly,annual,months})
  assert.equal(result['Monthly plan total'],total)
  assert.equal(result[label],gap)
  assert.equal(result['Annual is cheaper from'],when)
}
for(const monthly of ['','-1','0','1.234','1e3','1,000','1000000000',undefined])
  assert.throws(()=>compare({monthly,annual:'10',months:'1'}),/positive prices/)
for(const months of ['0','13','2.5','','-1','2e0'])
  assert.throws(()=>compare({monthly:'1',annual:'12',months}),/whole months/)
