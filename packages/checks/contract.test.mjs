import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkCall, checkConfig } from './contract.mjs';

const config = (url = 'https://example.org/mcp') => [
  { remotes: [{ type: 'streamable-http', url }] },
  { mcpServers: { i40pilot: { url } } },
  { servers: { i40pilot: { type: 'http', url } } },
];

test('the endpoint comes from the registry file', () => {
  for (const host of ['one.example.org', 'two.example.org']) checkConfig(...config('https://' + host + '/mcp'));
});
test('rejects credentials in the endpoint', () => {
  assert.throws(() => checkConfig(...config('https://example.org/mcp?private=value')), /public HTTPS/);
});
test('rejects a stale client endpoint', () => {
  const values = config();
  values[1].mcpServers.i40pilot.url += '/old';
  assert.throws(() => checkConfig(...values), /Cursor config/);
});
test('rejects extra headers in the distributed example', () => {
  const values = config();
  Object.assign(values[2].servers.i40pilot, { headers: {} });
  assert.throws(() => checkConfig(...values), /VS Code config/);
});
test('validates a tool request independently of its domain', () => {
  const request = { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'example', arguments: {} } };
  checkCall(request);
  assert.throws(() => checkCall({ ...request, method: 'tools/list' }), /Expected tools\/call/);
  assert.throws(() => checkCall({ ...request, params: { ...request.params, arguments: [] } }), /arguments must/);
});
