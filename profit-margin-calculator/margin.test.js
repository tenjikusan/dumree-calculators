const test = require('node:test')
const assert = require('node:assert/strict')
const margin = require('./margin.js')
test('margin uses revenue, rounds ties away from zero and supports losses', () => {
  assert.deepEqual(margin('800','600'), [2500n,20000n])
  assert.deepEqual(margin('32','31.96'), [13n,4n])
  assert.deepEqual(margin('32','32.04'), [-13n,-4n])
  assert.deepEqual(margin('3','8'), [-16667n,-500n])
  assert.deepEqual(margin('1','1'), [0n,0n])
  assert.deepEqual(margin('1','0'), [10000n,100n])
  assert.throws(() => margin('0','1'), /Revenue/)
  for (const bad of ['', '-1', '1e3', '2.999', '12345678901', '1,000']) {
    assert.throws(() => margin(bad,'0'))
    assert.throws(() => margin('1',bad))
  }
})
