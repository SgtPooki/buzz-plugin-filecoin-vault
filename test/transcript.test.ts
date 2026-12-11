import { describe, expect, it } from 'vitest';
import { exportChannel } from '../src/export.js';
import { openCar } from '../src/read-car.js';
import { renderTranscript } from '../src/transcript.js';

const sha = 'c'.repeat(64);
const events = [
  { id: '1'.repeat(64), pubkey: 'a'.repeat(64), created_at: 1765000000, kind: 9, tags: [], content: 'hi <script>alert(1)</script> & bye', sig: 'b'.repeat(128) },
  { id: '2'.repeat(64), pubkey: 'd'.repeat(64), created_at: 1765000060, kind: 9, tags: [['imeta', `x ${sha}`, 'm image/png', 'name cat".png']], content: 'look', sig: 'b'.repeat(128) },
];

describe('transcript', () => {
  it('shows each message with author, date and attachment, and never lets message text become markup', () => {
    const html = renderTranscript(events, { channelId: 'ch<1>', exportedAt: 1765000100000 });
    expect(html).toContain('<b title="' + 'a'.repeat(64) + '">aaaaaaaa…</b> <time>2025-12-06 05:46 UTC</time>');
    expect(html).not.toContain('<script>');
    expect(html).toContain('hi &#60;script&#62;alert(1)&#60;/script&#62; &#38; bye');
    expect(html).toContain(`<img src="attachments/${sha}" alt="cat&#34;.png">`);
    expect(html).toContain('Channel ch&#60;1&#62;');
    expect(html).toContain('2 messages');
  });

  it('is packed into the archive and named in the manifest', async () => {
    const { carBytes, coverage } = await exportChannel({ channelId: 'c', events, attachments: [{ sha256: sha, data: new Uint8Array([1]), path: `attachments/${sha}` }] });
    expect(coverage.transcript).toBe('transcript.html');
    const read = await openCar(carBytes);
    expect(new TextDecoder().decode(await read('transcript.html'))).toBe(renderTranscript(events, coverage));
    expect(await read(`attachments/${sha}`)).toEqual(new Uint8Array([1]));
  });
});
