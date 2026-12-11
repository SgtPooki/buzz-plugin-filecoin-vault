import { readFileSync } from 'node:fs';
import { CarReader } from '@ipld/car';
import { describe, expect, it, vi } from 'vitest';
import { exportChannel, serializeEventsToNdjson } from '../src/export.js';
import { renderTranscript } from '../src/transcript.js';
import { MAX_SAVE_BYTES, parseAddOutput, preflight, restoreArchive, sha256Hex, storeArchive } from '../src/pin.js';

const ADD_OUTPUT = readFileSync(new URL('./fixtures/add-output.txt', import.meta.url), 'utf8');
const GET_OUTPUT = readFileSync(new URL('./fixtures/get-output.txt', import.meta.url), 'utf8');

type Reply = { code: number; out: string };

// Fake Buzz host: records spawn calls and answers them from a script, no process and no network
function fakeHost(reply: (args: readonly string[]) => Reply, files: Record<string, Uint8Array> = {}, version = '3.0.0') {
  const spawn = vi.fn(async (_id: string, options: any) => {
    const { code, out } = options.args[0] === '--version' && version ? { code: 0, out: `${version}\n` } : reply(options.args);
    options.onStdout?.(out);
    return { end: async () => {}, exited: Promise.resolve(code) };
  });
  const saveBytes = vi.fn(async (bytes: Uint8Array, input: { sha256: string }) => ({
    path: '/managed/archive-1.car',
    size: bytes.length,
    sha256: input.sha256,
    expiresAt: 0,
  }));
  const readFile = vi.fn(async (path: string) => {
    if (!files[path]) throw new Error('No such file');
    return files[path];
  });
  const deleteManagedFile = vi.fn(async () => {});
  return { spawn, saveBytes, readFile, deleteManagedFile } as any;
}

describe('parseAddOutput', () => {
  it('reads CIDs, providers and data set ids from real filecoin-pin output', () => {
    expect(parseAddOutput(ADD_OUTPUT)).toEqual({
      rootCid: 'bafkreiggwcsbkgbjjdwqcymrlojgzh25i72heejrqdpzi3k5hcjgpxumbu',
      pieceCid: 'bafkzcibdtmbqkx5p6yxml4qpohhfrgigipakji37etcgd2hpuro7g4zatyjrdub2',
      providers: ['9', '2'],
      dataSetIds: ['49615', '49616'],
    });
  });

  it('throws when the output has no completed upload', () => {
    expect(() => parseAddOutput('Filecoin Pin Add\n✗ failed')).toThrow(/did not report/);
  });
});

describe('preflight', () => {
  it('passes when the status command exits 0', async () => {
    const host = fakeHost(() => ({ code: 0, out: 'Status check complete' }));
    await preflight(host);
    expect(host.spawn.mock.calls[1][1].args).toEqual(['balance', '--network', 'mainnet', '--no-update-check']);
  });

  it('says how to install when filecoin-pin cannot start', async () => {
    const host = fakeHost(() => ({ code: 0, out: '' }));
    host.spawn.mockRejectedValue(new Error('program not found'));
    await expect(preflight(host)).rejects.toThrow(/npm install -g filecoin-pin/);
  });

  it('says how to log in when there are no credentials', async () => {
    const host = fakeHost(() => ({ code: 1, out: 'Error: No credentials found.\n  Log in to your Filecoin account:  filecoin-pin login' }));
    await expect(preflight(host)).rejects.toThrow(/filecoin-pin login --scopes createDataSet,addPieces,encrypt/);
  });

  it('stops when the saved login is for another network, though the status command exits 0', async () => {
    // Warning text as filecoin-pin 2.4.0 prints it
    const out = '⚠ The saved login is for othernet, but this command runs on mainnet. Pass --network othernet, or run `filecoin-pin login --network mainnet`.\nStatus check complete';
    const host = fakeHost(() => ({ code: 0, out }));
    await expect(preflight(host)).rejects.toThrow(/login is for othernet.*set to store on mainnet.*filecoin-pin login --fresh --network mainnet --scopes createDataSet,addPieces,encrypt/s);
  });

  it('refuses a filecoin-pin older than 3.0.0 and says how to upgrade', async () => {
    const host = fakeHost(() => ({ code: 0, out: 'Status check complete' }), {}, '2.4.0');
    await expect(preflight(host)).rejects.toThrow(/needs filecoin-pin 3\.0\.0 or later, and this is 2\.4\.0.*npm install -g filecoin-pin@latest/s);
  });

  it('says to update Buzz when the host lacks saveBytes or spawn', async () => {
    await expect(preflight({} as any)).rejects.toThrow(/Update Buzz/);
  });
});

describe('storeArchive', () => {
  it('refuses an archive over the host save limit before saving anything', async () => {
    const host = fakeHost(() => ({ code: 0, out: ADD_OUTPUT }));
    await expect(storeArchive(host, new Uint8Array(MAX_SAVE_BYTES + 1))).rejects.toThrow(/16\.0 MiB.*at most 16 MiB/);
    expect(host.saveBytes).not.toHaveBeenCalled();
    expect(host.spawn).not.toHaveBeenCalled();
  });

  it('saves the bytes, runs an encrypted add on the build network and returns the receipt facts', async () => {
    const host = fakeHost(() => ({ code: 0, out: ADD_OUTPUT }));
    const bytes = new TextEncoder().encode('archive');
    const stored = await storeArchive(host, bytes);
    expect(host.spawn.mock.calls[0][0]).toBe('pin');
    expect(host.spawn.mock.calls[0][1].args).toEqual(['add', '/managed/archive-1.car', '--network', 'mainnet', '--no-update-check', '--encrypt']);
    expect(stored).toEqual({
      ...parseAddOutput(ADD_OUTPUT),
      sha256: await sha256Hex(bytes),
      network: 'mainnet',
      encrypted: true,
    });
    expect(host.deleteManagedFile).toHaveBeenCalledWith('/managed/archive-1.car');
  });

  it('stores a real public archive with import, and restores it from the files get writes', async () => {
    const data = new TextEncoder().encode('attachment');
    const sha = await sha256Hex(data);
    const events = [{ id: '1'.repeat(64), pubkey: 'a'.repeat(64), created_at: 1, kind: 9, tags: [['imeta', `x ${sha}`]], content: 'hi', sig: 'b'.repeat(128) }];
    const { carBytes, rootCid, coverage } = await exportChannel({ channelId: 'c', events, attachments: [{ sha256: sha, data, path: `attachments/${sha}` }] });
    const text = (value: string) => new TextEncoder().encode(value);
    const host = fakeHost(
      (args) => {
        if (args[0] === 'get') return { code: 0, out: `Saved to ${rootCid}` };
        // As filecoin-pin 2.4.0: add takes a CAR file only to encrypt it
        return args[0] === 'add' && !args.includes('--encrypt')
          ? { code: 1, out: "Input appears to be a CAR file. Use 'filecoin-pin import' to upload it as-is." }
          : { code: 0, out: ADD_OUTPUT.replace('Add Complete', 'Import Complete') };
      },
      {
        [`${rootCid}/events.ndjson`]: text(serializeEventsToNdjson(events)),
        [`${rootCid}/manifest.json`]: text(JSON.stringify(coverage, null, 2)),
        [`${rootCid}/transcript.html`]: text(renderTranscript(events, coverage)),
        [`${rootCid}/attachments/${sha}`]: data,
      }
    );
    await CarReader.fromBytes(carBytes); // throws unless the archive really is a CAR file
    const stored = await storeArchive(host, carBytes, { encrypt: false });
    expect(host.spawn.mock.calls[0][1].args).toEqual(['import', '/managed/archive-1.car', '--network', 'mainnet', '--no-update-check']);
    expect(stored).toMatchObject({ encrypted: false, sha256: await sha256Hex(carBytes) });
    expect(await restoreArchive(host, { ...stored, rootCid })).toMatchObject({ name: rootCid, matched: 'Root CID' });
    host.readFile.mockImplementation(async () => text('{"attachments":[]}'));
    await expect(restoreArchive(host, { ...stored, rootCid })).rejects.toThrow(/do not match their receipt/);
  });

  it('gives a test archive the same 16 MiB limit as mainnet', async () => {
    const host = fakeHost(() => ({ code: 0, out: ADD_OUTPUT }));
    await expect(storeArchive(host, new Uint8Array(MAX_SAVE_BYTES + 1), { network: 'calibration' })).rejects.toThrow(/at most 16 MiB/);
    expect(host.saveBytes).not.toHaveBeenCalled();
    const stored = await storeArchive(host, new Uint8Array(MAX_SAVE_BYTES), { network: 'calibration' });
    expect(host.spawn.mock.calls[0][1].args).toEqual(['add', '/managed/archive-1.car', '--network', 'calibration', '--no-update-check', '--encrypt']);
    expect(stored.network).toBe('calibration');
  });

  it('fails with the end of the CLI output when the upload exits non-zero', async () => {
    const host = fakeHost(() => ({ code: 1, out: 'Error: Insufficient funds. Top up at https://pay.filecoin.cloud' }));
    await expect(storeArchive(host, new Uint8Array(4))).rejects.toThrow(/Insufficient funds/);
  });
});

describe('restoreArchive', () => {
  const bytes = new TextEncoder().encode('archive');

  it('fetches by root CID and returns bytes that match the receipt hash', async () => {
    const host = fakeHost(() => ({ code: 0, out: GET_OUTPUT }), { 'sample.car': bytes });
    const restored = await restoreArchive(host, { rootCid: 'bafkroot', sha256: await sha256Hex(bytes), network: 'mainnet' });
    expect(host.spawn.mock.calls[0][1].args).toEqual(['get', 'bafkroot', '.', '--network', 'mainnet', '--no-update-check']);
    expect(restored.name).toBe('sample.car');
    expect(restored.bytes).toEqual(bytes);
  });

  it('fails when the restored bytes differ from the receipt hash', async () => {
    const host = fakeHost(() => ({ code: 0, out: GET_OUTPUT }), { 'sample.car': bytes });
    await expect(restoreArchive(host, { rootCid: 'bafkroot', sha256: 'ab'.repeat(32), network: 'mainnet' })).rejects.toThrow(/does not match/);
  });

  it('fetches from the network the receipt names', async () => {
    const host = fakeHost(() => ({ code: 0, out: GET_OUTPUT }), { 'sample.car': bytes });
    await restoreArchive(host, { rootCid: 'bafkroot', sha256: await sha256Hex(bytes), network: 'calibration' });
    expect(host.spawn.mock.calls[0][1].args).toEqual(['get', 'bafkroot', '.', '--network', 'calibration', '--no-update-check']);
  });

  it('refuses a receipt from another network before fetching', async () => {
    const host = fakeHost(() => ({ code: 0, out: GET_OUTPUT }));
    await expect(restoreArchive(host, { rootCid: 'bafkroot', sha256: 'ab'.repeat(32), network: 'othernet' })).rejects.toThrow(/othernet/);
    expect(host.spawn).not.toHaveBeenCalled();
  });
});
