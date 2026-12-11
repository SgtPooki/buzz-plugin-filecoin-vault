import { parseImetaTag, type CoverageManifest, type NostrEvent } from './export.js';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const shortKey = (pubkey: string) => `${pubkey.slice(0, 8)}…`;
export const when = (createdAt: number) => `${new Date(createdAt * 1000).toISOString().replace('T', ' ').slice(0, 16)} UTC`;
export const attachmentsOf = (event: NostrEvent) => event.tags.map((tag) => parseImetaTag(tag)).filter((a) => a !== null);

// A page a person can open from the restored folder, with no script and nothing loaded from the network.
// ponytail: authors show as the start of their key; add display names when the archive carries them
export function renderTranscript(events: readonly NostrEvent[], manifest: Pick<CoverageManifest, 'channelId' | 'exportedAt'>): string {
  const rows = events.map((event) => {
    const files = attachmentsOf(event).map((a) => {
      const href = `attachments/${a.sha256}`;
      const name = esc(a.name ?? a.sha256);
      return a.mimeType?.startsWith('image/') ? `<p><a href="${href}"><img src="${href}" alt="${name}"></a></p>` : `<p><a href="${href}">${name}</a></p>`;
    });
    return `<article id="${esc(event.id)}"><header><b title="${esc(event.pubkey)}">${esc(shortKey(event.pubkey))}</b> <time>${when(event.created_at)}</time></header><p>${esc(event.content)}</p>${files.join('')}</article>`;
  });
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Channel ${esc(manifest.channelId)}</title>
<style>body{font:16px/1.5 system-ui,sans-serif;max-width:46rem;margin:2rem auto;padding:0 1rem}article{border-top:1px solid #ccc;padding:.5rem 0}time{color:#666;font-size:.85em}p{margin:.25rem 0;white-space:pre-wrap;overflow-wrap:anywhere}img{max-width:100%}</style></head><body>
<h1>Channel ${esc(manifest.channelId)}</h1>
<p>${events.length} messages, archived ${when(Math.floor(manifest.exportedAt / 1000))} by Filecoin Vault. Each message is stored with its author's signature in events.ndjson; Filecoin Vault checks them when you restore.</p>
${rows.join('\n')}
</body></html>
`;
}
