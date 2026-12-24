// Run: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QuantumWow, mothRequestBits } from '../quantum-wow/quantum-wow.js';

const reply = (body) => ({ ok: true, json: async () => body });

function fakeMoth(random) {
  return async (url) => {
    if (url.endsWith('/process')) return reply({ job_id: 'j' });
    if (url.endsWith('/status')) return reply({ status: 'completed' });
    return reply({ result: { output: { random } } });
  };
}

test('a hex byte made only of 0 and 1 digits is still read as hex', async () => {
  const bits = await mothRequestBits('k', 8, { fetchImpl: fakeMoth({ hex: '10', bytes: 1 }) });
  assert.equal(bits, '00010000');
});

test('simulated mode needs no key and returns the requested width', async () => {
  const r = await new QuantumWow().quantumSeed(32);
  assert.equal(r.mode, 'simulated');
  assert.match(r.bits, /^[01]{32}$/);
});
