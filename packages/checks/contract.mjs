import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { marked } from 'marked';

export const read = file => readFileSync(file, 'utf8');
const json = file => JSON.parse(read(file));

export function checkConfig(server, cursor, vscode) {
  const remote = server.remotes.find(r => r.type === 'streamable-http');
  assert(remote, 'Missing Streamable HTTP endpoint');
  const url = new URL(remote.url);
  assert(url.protocol === 'https:' && !url.username && !url.password && !url.search && !url.hash,
    'Use a public HTTPS endpoint without credentials or parameters');
  assert.deepEqual(cursor.mcpServers.i40pilot, { url: remote.url }, 'Cursor config differs from server.json');
  assert.deepEqual(vscode.servers.i40pilot, { type: 'http', url: remote.url }, 'VS Code config differs from server.json');
}

export function checkCall(request) {
  assert.equal(request.jsonrpc, '2.0', 'Expected JSON-RPC 2.0');
  assert.equal(request.method, 'tools/call', 'Expected tools/call');
  assert(request.id != null && typeof request.params?.name === 'string' && request.params.name.trim(),
    'Specify an id and tool name');
  const args = request.params.arguments;
  assert(args && typeof args === 'object' && !Array.isArray(args), 'Tool arguments must be an object');
}

export function checkGuide() {
  checkConfig(json('server.json'), json('examples/cursor-mcp.json'), json('examples/vscode-mcp.json'));
  const refs = [];
  const anchors = new Map();
  for (const dir of ['.', 'docs', 'examples']) {
    for (const name of readdirSync(dir)) {
      const file = join(dir, name);
      if (dir === 'examples' && name.endsWith('.json') && !name.endsWith('-mcp.json')) checkCall(json(file));
      if (!name.endsWith('.md')) continue;
      const ids = new Set();
      anchors.set(file, ids);
      marked.walkTokens(marked.lexer(read(file)), token => {
        if (token.type === 'heading') {
          ids.add(token.text.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/ /g, '-'));
        }
        if (token.type === 'link' || token.type === 'image') refs.push([file, token.href]);
      });
    }
  }
  for (const [file, href] of refs) {
    if (/^(https:\/\/|mailto:)/i.test(href)) continue;
    // GitHub resolves these relative routes against the repository.
    if (/^\.\.\/\.\.\/(issues|pulls)(\/|$)/.test(href)) continue;
    const [path, anchor] = decodeURIComponent(href).split('#');
    const target = path ? relative(process.cwd(), resolve(dirname(file), path)) : file;
    assert(!target.startsWith('..') && existsSync(target), file + ': missing ' + href);
    if (anchor) assert(anchors.get(target)?.has(anchor), file + ': missing heading ' + href);
  }
  return { pages: anchors.size, references: refs.length };
}
