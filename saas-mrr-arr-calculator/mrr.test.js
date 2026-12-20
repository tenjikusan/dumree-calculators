const test = require('node:test')
const assert = require('node:assert/strict')
const recurring = require('./mrr.js')
test('mixed plans preserve exact ARR and round MRR once', () => {
  assert.deepEqual(recurring('600','995'), [68292n,819500n])
  assert.deepEqual(recurring('0','0.06'), [1n,6n])
  assert.deepEqual(recurring('0','0.05'), [0n,5n])
  assert.deepEqual(recurring('1.5','0'), [150n,1800n])
  for (const bad of ['', '-1', '1e3', '2.999', '12345678901', '1,000']) {
    assert.throws(() => recurring(bad,'0'))
    assert.throws(() => recurring('0',bad))
  }
})
