import type { Context } from '@buzz/author';
import type { CoverageManifest } from './export.js';

// What a receipt shows; the optional fields come from only one of the upload paths
export interface ReceiptUpload {
  pieceCid: string;
  rootCid?: string;
  providers: string[];
  dataSetIds?: string[];
  dataSetId?: string;
  sha256?: string;
  network?: string;
  encrypted?: boolean;
  txHash?: string;
  retrievalUrls?: string[];
  proofStatus?: string;
}

export interface PostReceiptOptions {
  channelId: string;
  coverage: CoverageManifest;
  rootCid?: string;
  upload: ReceiptUpload;
}

const day = (secs: number | null, fallback: string): string =>
  secs ? new Date(secs * 1000).toISOString().split('T')[0] : fallback;

// Formats a verified receipt from real upload results
export function formatReceiptMessage(options: PostReceiptOptions): string {
  const { coverage, rootCid, upload } = options;
  // One line: a nested list swallows the lines after it in Buzz's markdown
  const providers = upload.providers.map((p) => `Provider ${p}`).join(', ');
  const dataSetIds = upload.dataSetIds ?? (upload.dataSetId ? [upload.dataSetId] : []);
  return [
    '**Filecoin Vault: channel archive saved to Filecoin**',
    '',
    upload.network && upload.network !== 'mainnet' ? `**TEST ARCHIVE.** Stored on the ${upload.network} test network, which is not permanent storage. Do not rely on it.` : '',
    `• **Root CID:** \`${upload.rootCid ?? rootCid}\``,
    `• **Piece CID:** \`${upload.pieceCid}\``,
    upload.network ? `• **Network:** ${upload.network}` : '',
    upload.encrypted === undefined ? '' : `• **Access:** ${upload.encrypted ? 'encrypted' : 'public'}`,
    dataSetIds.length > 0 ? `• **Data Set IDs:** ${dataSetIds.join(', ')}` : '',
    upload.txHash ? `• **Transaction Hash:** \`${upload.txHash}\`` : '',
    `• **Coverage:** ${coverage.eventCount} messages (${day(coverage.oldestCreatedAt, 'start')} to ${day(coverage.newestCreatedAt, 'now')}), ${coverage.attachmentCount} attachments`,
    providers ? `• **Providers (${upload.providers.length} copies):** ${providers}` : '',
    `• **PDP Proof Status:** ${upload.proofStatus ?? 'upload accepted, proving pending'}`,
    upload.retrievalUrls && upload.retrievalUrls[0] ? `• **Retrieval:** ${upload.retrievalUrls[0]}` : '',
    upload.sha256 ? `• **Archive SHA-256:** \`${upload.sha256}\`` : '',
    '',
    upload.encrypted === false
      ? '_Not encrypted. Anyone with this receipt can read it._'
      : '_Encrypted by filecoin-pin under the Filecoin account of the person who archived it. That account can restore it from the Filecoin Vault panel._',
  ]
    .filter(Boolean)
    .join('\n');
}

// Reads back what Restore needs from a receipt message
export function parseReceiptMessage(text: string): { rootCid: string; sha256: string; network: string; encrypted: boolean } {
  const rootCid = /Root CID:\W*(\w+)/.exec(text)?.[1];
  const sha256 = /Archive SHA-256:\W*([0-9a-f]{64})/.exec(text)?.[1];
  const network = /Network:\W*(\w+)/.exec(text)?.[1];
  if (!rootCid || !sha256 || !network) {
    throw new Error('This is not a Filecoin Vault receipt: it needs a Root CID, a Network and an Archive SHA-256 line.');
  }
  // Receipts from before the Access line are all encrypted
  return { rootCid, sha256, network, encrypted: !/Access:\W*public/.test(text) };
}

export async function postReceipt(ctx: Context, options: PostReceiptOptions): Promise<string> {
  const session = ctx.relay?.snapshot?.()?.session;
  if (!session?.messages?.send) {
    throw new Error('Relay messaging session is not available');
  }
  return session.messages.send(options.channelId, formatReceiptMessage(options));
}
