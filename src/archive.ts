import type { Host } from '@buzz/author';
import { collectAttachments, exportChannel, fetchChannelEvents, type AttachmentBlob, type CoverageManifest, type SessionReader } from './export.js';
import { MAX_SAVE_BYTES, mib, preflight, sha256Hex, storeArchive, type Log, type Network, type StoredArchive } from './pin.js';

export interface ArchiveSession extends SessionReader {
  media(url: string, size?: 'small', channel?: string | null): string | undefined;
}

export interface ArchiveChannelOptions {
  host: Host;
  session: ArchiveSession;
  channelId: string;
  encrypt?: boolean;
  network?: Network;
  log?: Log;
  fetchBytes?: (url: string) => Promise<Uint8Array>;
}

async function fetchMedia(url: string): Promise<Uint8Array> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return new Uint8Array(await response.arrayBuffer());
}

// Exports the channel into one archive file and stores it; throws before uploading if anything is missing or too big
export async function archiveChannel(options: ArchiveChannelOptions): Promise<{ stored: StoredArchive; coverage: CoverageManifest }> {
  const { host, session, channelId, log, fetchBytes = fetchMedia } = options;
  await preflight(host, options.network);

  log?.('Reading channel messages...\n');
  const events = await fetchChannelEvents(session, channelId);
  const metas = collectAttachments(events);

  const tooBig = metas.filter((m) => (m.size ?? 0) > MAX_SAVE_BYTES);
  if (tooBig.length > 0) {
    const names = tooBig.map((m) => `${m.name ?? m.sha256} (${mib(m.size!)})`).join(', ');
    throw new Error(
      `Too big to archive: ${names}. Buzz lets a plugin save at most 16 MiB, so this version cannot archive a channel holding these attachments. Nothing was uploaded.`
    );
  }

  const attachments: AttachmentBlob[] = [];
  for (const meta of metas) {
    const name = meta.name ?? meta.sha256;
    log?.(`Reading attachment ${name}...\n`);
    const source = meta.url && session.media(meta.url, undefined, channelId);
    let data: Uint8Array;
    try {
      if (!source) throw new Error('Buzz cannot read this address');
      data = await fetchBytes(source);
    } catch (error) {
      throw new Error(
        `Could not read attachment ${name} (${error instanceof Error ? error.message : String(error)}). Nothing was uploaded.`,
        { cause: error }
      );
    }
    if ((await sha256Hex(data)) !== meta.sha256) {
      throw new Error(`Attachment ${name} does not match the hash in its message. Nothing was uploaded.`);
    }
    attachments.push({ ...meta, data, path: `attachments/${meta.sha256}` });
  }

  const { carBytes, coverage } = await exportChannel({ channelId, events, attachments });
  log?.(`Archive is ${mib(carBytes.length)}: ${coverage.eventCount} messages, ${coverage.attachmentCount} attachments.\n\n`);
  return { stored: await storeArchive(host, carBytes, { encrypt: options.encrypt, network: options.network, log }), coverage };
}
