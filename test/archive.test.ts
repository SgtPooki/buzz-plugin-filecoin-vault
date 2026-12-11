import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { archiveChannel } from '../src/archive.js';
import { MAX_SAVE_BYTES, sha256Hex } from '../src/pin.js';
import { readSealCar } from '../src/read-car.js';

const ADD_OUTPUT = readFileSync(new URL('./fixtures/add-output.txt', import.meta.url), 'utf8');
const IMAGE = new TextEncoder().encode('fake image bytes');

const event = (id: string, tags: string[][] = []) => ({ id, pubkey: 'p'.repeat(64), created_at: 1731200000, kind: 9, tags, content: `message ${id}`, sig: 's'.repeat(128) });

// Fakes for the Buzz host, relay session and media fetch: no process, relay or network
async function fakes(options: { imageSize?: number; loggedIn?: boolean } = {}) {
  const hash = await sha256Hex(IMAGE);
  const imeta = ['imeta', 'url https://relay.example/media/' + hash + '.png', 'x ' + hash, `size ${options.imageSize ?? IMAGE.length}`, 'name cat.png'];
  const saved: Uint8Array[] = [];
  const host = {
    spawn: vi.fn(async (_id: string, o: any) => {
      const add = o.args[0] === 'add';
      o.onStdout?.(add ? ADD_OUTPUT : o.args[0] === '--version' ? '3.0.0' : 'Status check complete');
      return { end: async () => {}, exited: Promise.resolve(add || options.loggedIn !== false ? 0 : 1) };
    }),
    saveBytes: vi.fn(async (bytes: Uint8Array, input: { sha256: string }) => {
      saved.push(bytes);
      return { path: '/managed/a.car', size: bytes.length, sha256: input.sha256, expiresAt: 0 };
    }),
  } as any;
  const session = {
    readPage: vi.fn(async () => ({ events: [event('a'.repeat(64)), event('b'.repeat(64), [imeta])], relayCount: 2 })),
    media: vi.fn((url: string) => url.replace('https://relay.example', 'buzz-media://relay')),
  };
  const fetchBytes = vi.fn(async () => IMAGE);
  return { host, session, fetchBytes, saved, hash };
}

describe('archiveChannel', () => {
  it('checks filecoin-pin before reading the channel', async () => {
    const f = await fakes({ loggedIn: false });
    await expect(archiveChannel({ ...f, channelId: 'ch1' })).rejects.toThrow(/filecoin-pin/);
    expect(f.session.readPage).not.toHaveBeenCalled();
  });

  it('stops before downloading when an attachment is over the save limit', async () => {
    const f = await fakes({ imageSize: MAX_SAVE_BYTES + 1 });
    await expect(archiveChannel({ ...f, channelId: 'ch1' })).rejects.toThrow(/cat\.png.*16\.0 MiB/);
    expect(f.fetchBytes).not.toHaveBeenCalled();
    expect(f.host.saveBytes).not.toHaveBeenCalled();
  });

  it('fails when an attachment cannot be read instead of leaving it out', async () => {
    const f = await fakes();
    f.fetchBytes.mockRejectedValue(new Error('blocked'));
    await expect(archiveChannel({ ...f, channelId: 'ch1' })).rejects.toThrow(/cat\.png/);
    expect(f.host.saveBytes).not.toHaveBeenCalled();
  });

  it('fails when attachment bytes do not match the hash the message signed', async () => {
    const f = await fakes();
    f.fetchBytes.mockResolvedValue(new TextEncoder().encode('other bytes'));
    await expect(archiveChannel({ ...f, channelId: 'ch1' })).rejects.toThrow(/does not match/);
  });

  it('stores one archive holding every message and attachment', async () => {
    const f = await fakes();
    const { stored, coverage } = await archiveChannel({ ...f, channelId: 'ch1' });
    expect(f.fetchBytes).toHaveBeenCalledWith('buzz-media://relay/media/' + f.hash + '.png');
    expect(coverage.eventCount).toBe(2);
    expect(coverage.attachmentCount).toBe(1);
    expect(stored.dataSetIds).toEqual(['49615', '49616']);
    expect(f.saved).toHaveLength(1);
    expect(stored.sha256).toBe(await sha256Hex(f.saved[0]));
    const { events } = await readSealCar(f.saved[0]);
    expect(events.map((e) => e.id)).toEqual(['a'.repeat(64), 'b'.repeat(64)]);
  });
});
