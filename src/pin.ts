import type { Host } from '@buzz/author';
import { buildCar, type CoverageManifest } from './export.js';
import { openCar } from './read-car.js';

// Mainnet, unless the Advanced test switch in the panel is on
export type Network = 'mainnet' | 'calibration';

// Buzz saves at most 16 MiB per managed file
export const MAX_SAVE_BYTES = 16 * 1024 * 1024;
// Shown after a test archive, so the person knows what the same archive costs for real.
// ponytail: prices copied from FWSS 1.7.0 mainnet on 2026-12-11 (two copies, add-pieces fees); read them from filecoin-pin if they start to drift
export const MAINNET_COST_NOTE =
  'On mainnet this archive would cost about 0.022 USDFC in upload fees, plus storage at mainnet rates (2.5 USDFC per TiB a month, and 0.12 USDFC a month per data set).';
export const RESTORE_DIR = '~/filecoin-vault-restores';

export interface StoredArchive {
  rootCid: string;
  pieceCid: string;
  providers: string[];
  dataSetIds: string[];
  sha256: string;
  network: string;
  encrypted: boolean;
}

export type Log = (text: string) => void;

export const mib = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MiB`;

export async function sha256Hex(bytes: Uint8Array): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', bytes as BufferSource);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

const networkArgs = (network: Network) => ['--network', network, '--no-update-check'];
const tail = (out: string) => out.trim().split('\n').slice(-6).join('\n');

async function run(host: Host, args: string[], log?: Log, cwd?: string): Promise<{ code: number | null; out: string }> {
  let out = '';
  const on = (data: string) => {
    const text = data.replace(/\x1b\[[0-9;]*m/g, '');
    out += text;
    log?.(text);
  };
  const child = await host.spawn!('pin', { args, env: { NO_COLOR: '1' }, onStdout: on, onStderr: on, ...(cwd ? { cwd } : {}) });
  await child.end();
  return { code: await child.exited, out };
}

// Fails with the fix when filecoin-pin is missing or not logged in
export async function preflight(host: Host, network: Network = 'mainnet'): Promise<void> {
  const networkFlag = network === 'mainnet' ? '' : ` --network ${network}`;
  if (!host?.spawn || !host.saveBytes) {
    throw new Error('This Buzz does not offer saved files or processes to plugins. Update Buzz to 1.0 or later.');
  }
  let result: { code: number | null; out: string };
  let version: string;
  try {
    version = (await run(host, ['--version'])).out.trim();
    result = await run(host, ['balance', ...networkArgs(network)]);
  } catch (error) {
    throw new Error(
      `Could not start filecoin-pin (${error instanceof Error ? error.message : String(error)}). Install it with \`npm install -g filecoin-pin\`, then restart Buzz.`,
      { cause: error }
    );
  }
  // 3.0 changed the encryption format: it cannot use a login or open an encrypted archive made by 2.x
  if (!(Number.parseInt(version) >= 3)) {
    throw new Error(
      `Filecoin Vault needs filecoin-pin 3.0.0 or later, and this is ${version || 'an unknown version'}. Run \`npm install -g filecoin-pin@latest\`, then \`filecoin-pin login --scopes createDataSet,addPieces,encrypt${networkFlag}\` again, because a login from an older version cannot encrypt.`
    );
  }
  // filecoin-pin compares the saved login's network with --network and prints this warning itself
  const saved = /The saved login is for (\w+), but this command runs on/.exec(result.out)?.[1];
  if (saved) {
    throw new Error(
      `Your filecoin-pin login is for ${saved}, but Filecoin Vault is set to store on ${network}. Run \`filecoin-pin login --fresh --network ${network} --scopes createDataSet,addPieces,encrypt\` in a terminal (it replaces the ${saved} login), then try again.`
    );
  }
  if (result.code === 0) return;
  if (/No credentials found/.test(result.out)) {
    throw new Error(
      `filecoin-pin is not logged in. Run \`filecoin-pin login --scopes createDataSet,addPieces,encrypt${networkFlag}\` in a terminal, then try again.`
    );
  }
  throw new Error(`filecoin-pin could not check your account on ${network}:\n${tail(result.out)}`);
}

// ponytail: parses the CLI's human-readable summary; switch to JSON output when filecoin-pin has one
export function parseAddOutput(out: string): Pick<StoredArchive, 'rootCid' | 'pieceCid' | 'providers' | 'dataSetIds'> {
  const summary = out.slice(Math.max(out.lastIndexOf('Add Complete'), out.lastIndexOf('Import Complete')));
  const rootCid = /Root CID:\s*(\S+)/.exec(summary)?.[1];
  const pieceCid = /Piece CID:\s*(\S+)/.exec(summary)?.[1];
  if (!rootCid || !pieceCid) throw new Error('filecoin-pin did not report a finished upload');
  return {
    rootCid,
    pieceCid,
    providers: [...summary.matchAll(/\] Provider (\d+)/g)].map((m) => m[1]),
    dataSetIds: [...summary.matchAll(/Data Set ID:\s*(\d+)/g)].map((m) => m[1]),
  };
}

// Hands the archive to filecoin-pin, which uploads it under the person's own login, encrypted unless told otherwise
export async function storeArchive(
  host: Host,
  bytes: Uint8Array,
  { encrypt = true, log, network = 'mainnet' }: { encrypt?: boolean; log?: Log; network?: Network } = {}
): Promise<StoredArchive> {
  if (bytes.length > MAX_SAVE_BYTES) {
    throw new Error(
      `The archive is ${mib(bytes.length)}. Buzz lets a plugin save at most 16 MiB, so this version cannot archive this channel. Nothing was uploaded.`
    );
  }
  const sha256 = await sha256Hex(bytes);
  const saved = await host.saveBytes!(bytes, { sha256 });
  try {
    // The archive is a CAR file, which `add` only takes to encrypt; `import` stores it as it is, so its files open on IPFS
    const args = encrypt ? ['add', saved.path, ...networkArgs(network), '--encrypt'] : ['import', saved.path, ...networkArgs(network)];
    const { code, out } = await run(host, args, log);
    if (code !== 0) throw new Error(`filecoin-pin could not upload the archive:\n${tail(out)}`);
    return { ...parseAddOutput(out), sha256, network, encrypted: encrypt };
  } finally {
    // Frees the shared 64 MiB quota; the host may refuse while other reads are active
    await host.deleteManagedFile?.(saved.path).catch(() => {});
  }
}

// A public archive comes back as its files. Packing them again gives the same Root CID, but not the same
// archive file: the order of its blocks varies, so the receipt's SHA-256 cannot be checked from the files.
async function repack(read: (path: string) => Promise<Uint8Array>): Promise<{ carBytes: Uint8Array; rootCid: string }> {
  const manifest: CoverageManifest = JSON.parse(new TextDecoder().decode(await read('manifest.json')));
  const paths = ['events.ndjson', 'manifest.json', ...(manifest.transcript ? [manifest.transcript] : []), ...manifest.attachments.map((a) => `attachments/${a.sha256}`)];
  const files = await Promise.all(paths.map(async (path) => ({ path, content: await read(path) })));
  return buildCar(files);
}

// Fetches an archive, decrypting it if needed, and proves it matches its receipt
export async function restoreArchive(
  host: Host,
  receipt: Pick<StoredArchive, 'rootCid' | 'sha256' | 'network'> & { encrypted?: boolean },
  log?: Log
): Promise<{ bytes: Uint8Array; name: string; matched: 'SHA-256' | 'Root CID'; read: (path: string) => Promise<Uint8Array> }> {
  // The receipt says where the archive is, whatever the test switch is set to
  const { network } = receipt;
  if (network !== 'mainnet' && network !== 'calibration') {
    throw new Error(`This receipt is for ${network}, and Filecoin Vault only reads mainnet and calibration.`);
  }
  const { code, out } = await run(host, ['get', receipt.rootCid, '.', ...networkArgs(network)], log, RESTORE_DIR);
  const name = /^Saved to (.+)$/m.exec(out)?.[1];
  if (code !== 0 || !name) throw new Error(`filecoin-pin could not fetch the archive:\n${tail(out)}`);
  if (receipt.encrypted === false) {
    const read = (path: string) => host.readFile!(`${name}/${path}`, { cwd: RESTORE_DIR });
    const { carBytes, rootCid } = await repack(read);
    if (rootCid !== receipt.rootCid) {
      throw new Error(`The restored files do not match their receipt: they pack to Root CID ${rootCid}, expected ${receipt.rootCid}.`);
    }
    return { bytes: carBytes, name, matched: 'Root CID', read };
  }
  const bytes = await host.readFile!(name, { cwd: RESTORE_DIR });
  const sha256 = await sha256Hex(bytes);
  if (sha256 !== receipt.sha256) {
    throw new Error(`The restored archive does not match its receipt: got SHA-256 ${sha256}, expected ${receipt.sha256}.`);
  }
  // Opened on first read, so a file that is not an archive still fails on the checksum above, not here
  let car: ReturnType<typeof openCar> | undefined;
  return { bytes, name, matched: 'SHA-256', read: async (path) => (await (car ??= openCar(bytes)))(path) };
}
