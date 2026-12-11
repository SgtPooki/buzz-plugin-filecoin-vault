import type { ChannelLauncherProps, ChannelPanelContext, Context } from '@buzz/author';
import { archiveChannel, type ArchiveSession } from '../archive.js';
import { MAINNET_COST_NOTE, RESTORE_DIR, preflight, restoreArchive } from '../pin.js';
import { parseEvents } from '../read-car.js';
import { formatReceiptMessage, parseReceiptMessage, postReceipt } from '../receipt.js';
import { attachmentsOf, shortKey, when } from '../transcript.js';
import { verifyEvent } from '../verify.js';
import type { NostrEvent } from '../export.js';

export interface VaultPanelProps {
  channelContext?: ChannelPanelContext;
}

export function createVaultChannelLauncher(ctx: Context) {
  const React = ctx.react;

  return function VaultLauncher({ context, toggle, pressed }: ChannelLauncherProps) {
    return (
      <button
        type="button"
        aria-pressed={pressed}
        title="Filecoin Vault: archive this channel to Filecoin"
        onClick={() => toggle(`buzz://vault?channel=${context.channelId}`)}
      >
        Vault
      </button>
    );
  };
}

// The Advanced test switch. Held here in memory and saved nowhere, so it is off again when Buzz restarts.
let testNetwork = false;

export function createVaultPanelComponent(ctx: Context) {
  const React = ctx.react;

  return function VaultPanel({ channelContext }: VaultPanelProps) {
    const [busy, setBusy] = React.useState(false);
    const [output, setOutput] = React.useState('');
    const [receipt, setReceipt] = React.useState('');
    const [encrypt, setEncrypt] = React.useState(true);
    const [test, setTest] = React.useState(testNetwork);
    const [restored, setRestored] = React.useState<Array<{ event: NostrEvent; signed: boolean }> | null>(null);
    const network = test ? 'calibration' : 'mainnet';
    const log = (text: string) => setOutput((prev) => prev + text);

    const guard = (action: () => Promise<void>) => async () => {
      setBusy(true);
      setOutput('');
      try {
        await action();
      } catch (error) {
        log(`\nFAILED: ${error instanceof Error ? error.message : String(error)}\n`);
      } finally {
        setBusy(false);
      }
    };

    const archive = guard(async () => {
      const session = ctx.relay?.snapshot?.()?.session as ArchiveSession | undefined;
      if (!channelContext || !session) throw new Error('Open Filecoin Vault from a channel to archive it.');
      const { channelId } = channelContext;
      const { stored, coverage } = await archiveChannel({ host: ctx.host, session, channelId, encrypt, network, log });
      const options = { channelId, coverage, upload: stored };
      setReceipt(formatReceiptMessage(options));
      try {
        await postReceipt(ctx, options);
        log('\nARCHIVED. The receipt is posted in the channel.\n');
      } catch (error) {
        log(`\nARCHIVED, but the receipt could not be posted (${error instanceof Error ? error.message : String(error)}). Copy it from the box below and keep it: Restore needs it.\n`);
      }
      if (network !== 'mainnet') log(`\n${MAINNET_COST_NOTE}\n`);
    });

    const restore = guard(async () => {
      const parsed = parseReceiptMessage(receipt);
      await preflight(ctx.host, parsed.network === 'calibration' ? 'calibration' : 'mainnet');
      setRestored(null);
      const { bytes, name, matched, read } = await restoreArchive(ctx.host, parsed, log);
      log(`\nRESTORED. ${bytes.length} bytes, ${matched} matches the receipt.\nSaved as ${RESTORE_DIR}/${name}\n`);
      const messages = parseEvents(new TextDecoder().decode(await read('events.ndjson'))).map((event) => {
        const check = verifyEvent(event);
        return { event, signed: check.idMatches && check.signatureValid };
      });
      const signed = messages.filter((m) => m.signed).length;
      log(`${signed} of ${messages.length} messages carry a valid signature from their author.\n`);
      // Only a public archive comes back as a folder, and only newer archives hold the page
      if (!parsed.encrypted && (await read('transcript.html').then(() => true, () => false))) {
        log(`To read it outside Buzz, open ${RESTORE_DIR}/${name}/transcript.html\n`);
      }
      setRestored(messages);
    });

    return (
      <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', padding: 'var(--space-panel-inset)' }}>
        {test && (
          <p role="alert">
            <strong>TEST MODE.</strong> Archives go to the Calibration test network and are not permanent storage. Use
            mainnet for anything you want to keep. This turns off when Buzz restarts.{' '}
            <button type="button" disabled={busy} onClick={() => setTest((testNetwork = false))}>
              Switch to mainnet
            </button>
          </p>
        )}
        <p>
          Saves this channel's messages and attachments as one archive on Filecoin {network}, paid for by your own
          filecoin-pin login, and posts a receipt here.
        </p>
        <label>
          <input type="radio" name="vault-access" checked={encrypt} disabled={busy} onChange={() => setEncrypt(true)} />{' '}
          Encrypted: only your filecoin-pin login can restore it
        </label>
        <label>
          <input type="radio" name="vault-access" checked={!encrypt} disabled={busy} onChange={() => setEncrypt(false)} />{' '}
          Public: anyone with the receipt can read it, with no login. This cannot be undone.
        </label>
        <button type="button" disabled={busy || !channelContext} onClick={archive}>
          Archive{channelContext ? ` #${channelContext.channelName}` : ''}
        </button>
        <label htmlFor="vault-receipt">Receipt to restore</label>
        <textarea
          id="vault-receipt"
          rows={6}
          value={receipt}
          placeholder="Paste a Filecoin Vault receipt from the channel"
          onChange={(event) => setReceipt(event.target.value)}
        />
        <button type="button" disabled={busy || !receipt.trim()} onClick={restore}>
          Restore
        </button>
        <details>
          <summary>Advanced</summary>
          <label>
            <input
              type="checkbox"
              checked={test}
              disabled={busy}
              onChange={(event) => setTest((testNetwork = event.target.checked))}
            />{' '}
            Use Calibration test network
          </label>
        </details>
        <pre aria-live="polite" style={{ whiteSpace: 'pre-wrap', userSelect: 'text' }}>{output}</pre>
        {restored && (
          <section aria-label="Restored messages" style={{ userSelect: 'text' }}>
            {restored.map(({ event, signed }) => (
              <article key={event.id}>
                <strong title={event.pubkey}>{shortKey(event.pubkey)}</strong> <small>{when(event.created_at)}</small>
                {!signed && <small> SIGNATURE NOT VALID</small>}
                <p style={{ whiteSpace: 'pre-wrap' }}>{event.content}</p>
                {attachmentsOf(event).map((a) => (
                  <p key={a.sha256}>Attachment: {a.name ?? a.sha256}</p>
                ))}
              </article>
            ))}
          </section>
        )}
      </section>
    );
  };
}
