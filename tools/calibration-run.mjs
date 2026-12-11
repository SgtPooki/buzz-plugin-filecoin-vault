// Drives the built plugin outside Buzz, with the test network switch on: Archive, then Restore, on the Calibration testnet.
// The Buzz host, relay session and React are fakes; filecoin-pin and the network are real.
// Usage: pnpm build && node tools/calibration-run.mjs <scratch-dir>
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const scratch = resolve(process.argv[2] ?? '');
if (!process.argv[2]) throw new Error('Pass a scratch directory');
const bundle = new URL('../dist/plugin.js', import.meta.url);
const { apply } = await import(bundle.href);

const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
const home = (path) => path.replace(/^~/, join(scratch, 'home'));
const saved = [];

const host = {
  async saveBytes(bytes, input) {
    if (bytes.length > 16 * 1024 * 1024 || sha256(bytes) !== input.sha256) throw new Error('fake host refused the save');
    const path = join(scratch, 'managed', `${input.sha256}.car`);
    await mkdir(join(scratch, 'managed'), { recursive: true });
    await writeFile(path, bytes);
    saved.push({ path, sha256: input.sha256, size: bytes.length });
    return { path, size: bytes.length, sha256: input.sha256, expiresAt: Date.now() + 86_400_000 };
  },
  deleteManagedFile: (path) => rm(path),
  readFile: (path, options) => readFile(join(home(options.cwd), path)),
  async spawn(id, options) {
    if (id !== 'pin') throw new Error(`undeclared process ${id}`);
    if (options.cwd) await mkdir(home(options.cwd), { recursive: true });
    const child = spawn('filecoin-pin', options.args, { cwd: options.cwd && home(options.cwd), env: { ...process.env, ...options.env } });
    child.stdout.on('data', (data) => options.onStdout?.(String(data)));
    child.stderr.on('data', (data) => options.onStderr?.(String(data)));
    const exited = new Promise((done, fail) => child.on('error', fail).on('close', done));
    return { end: async () => child.stdin.end(), exited };
  },
};

const attachment = new TextEncoder().encode(`fake attachment ${new Date().toISOString()}`);
const event = (n, tags = []) => ({ id: String(n).repeat(64), pubkey: 'a'.repeat(64), created_at: 1765000000 + n, kind: 9, tags, content: `fake message ${n}`, sig: 'b'.repeat(128) });
const events = [event(1), event(2, [['imeta', `url https://relay.invalid/media/${sha256(attachment)}.txt`, `x ${sha256(attachment)}`, `size ${attachment.length}`, 'name note.txt']])];
const posted = [];
const session = {
  readPage: async () => ({ events, relayCount: events.length }),
  media: (url) => url.replace('https://relay.invalid', 'fake-media://relay'),
  messages: { send: async (channelId, text) => (posted.push({ channelId, text }), 'fake-event-id') },
};
globalThis.fetch = async (url) => {
  if (!String(url).startsWith('fake-media://')) throw new Error(`unexpected fetch ${url}`);
  return new Response(attachment);
};

// Fake React: state survives between render() calls, elements are plain objects
const state = [];
let cursor = 0;
const react = {
  useState(initial) {
    const i = cursor++;
    if (!(i in state)) state[i] = typeof initial === 'function' ? initial() : initial;
    return [state[i], (next) => (state[i] = typeof next === 'function' ? next(state[i]) : next)];
  },
  createElement: (type, props, ...children) => ({ type, props: props ?? {}, children: children.flat() }),
};
let panel;
apply({ react, host, relay: { snapshot: () => ({ session }) }, panels: { register: (p) => (panel = p) } });

const find = (node, test) => (node?.type && test(node) ? node : (node?.children ?? []).map((c) => find(c, test)).find(Boolean));
const render = () => ((cursor = 0), panel.component({ channelContext: { channelId: 'fake-channel', channelName: 'fake-channel' } }));
const click = (label) => find(render(), (n) => n.type === 'button' && n.children.join('').startsWith(label)).props.onClick();
const output = () => find(render(), (n) => n.type === 'pre').children.join('');

find(render(), (n) => n.type === 'input' && n.props.type === 'checkbox').props.onChange({ target: { checked: true } });
// PUBLIC=1 archives without encryption, which restores as a folder holding transcript.html
const isPublic = process.env.PUBLIC === '1';
if (isPublic) find(render(), (n) => n.type === 'input' && n.props.type === 'radio' && !n.props.checked).props.onChange();
await click('Archive');
console.log(output());
if (posted.length !== 1) throw new Error('no receipt was posted');
console.log('--- receipt posted to the fake channel ---\n' + posted[0].text + '\n');

await click('Restore');
console.log(output());
const name = /Saved as .*\/(.+)$/m.exec(output())?.[1];
if (!name) throw new Error('restore did not finish');
const shown = find(render(), (n) => n.props['aria-label'] === 'Restored messages')?.children.flat().length;
console.log(`messages shown in the panel: ${shown}`);
if (shown !== events.length) throw new Error('the panel did not show every restored message');
if (isPublic) {
  const page = await readFile(join(scratch, 'home', 'filecoin-vault-restores', name, 'transcript.html'), 'utf8');
  if (!page.includes('fake message 2') || !page.includes('note.txt')) throw new Error('transcript.html is missing a message or attachment');
  console.log(`transcript.html on disk: ${page.length} characters, holds every message`);
  process.exit(0);
}
const restored = await readFile(join(scratch, 'home', 'filecoin-vault-restores', name));
console.log(`archive handed to filecoin-pin: ${saved[0].size} bytes, sha256 ${saved[0].sha256}`);
console.log(`restored file on disk:          ${restored.length} bytes, sha256 ${sha256(restored)}`);
if (sha256(restored) !== saved[0].sha256) throw new Error('MISMATCH');
console.log('BYTE-IDENTICAL');
