import { describe, expect, it, vi } from 'vitest';
import { formatReceiptMessage, parseReceiptMessage, postReceipt } from '../src/receipt.js';
import type { RealUploadResult } from '../src/upload.js';

describe('receipt module', () => {
  const mockCoverage = {
    channelId: 'ch_test_123',
    exportedAt: 1731276000,
    eventCount: 42,
    oldestCreatedAt: 1731200000,
    newestCreatedAt: 1731275000,
    attachmentCount: 3,
    attachments: [],
    auditHead: 'audit_head_abc',
  };

  const mockUploadResult: RealUploadResult = {
    pieceCid: 'baga6ea4seaqtestpiececid123',
    rootCid: 'bafybeirootcid456',
    dataSetId: '10042',
    txHash: '0x99887766554433221100aabbccddeeff99887766554433221100aabbccddeeff',
    providers: ['12', '14'],
    retrievalUrls: ['https://sp12.filcloud.io/pdp/piece/baga6ea4seaqtestpiececid123'],
    proofStatus: 'upload accepted, proving pending',
  };

  it('formats receipt message with real Piece CID, Root CID, SPs, and coverage', () => {
    const message = formatReceiptMessage({
      channelId: 'ch_test_123',
      coverage: mockCoverage,
      rootCid: 'bafybeirootcid456',
      upload: mockUploadResult,
    });

    expect(message).toContain('baga6ea4seaqtestpiececid123');
    expect(message).toContain('bafybeirootcid456');
    expect(message).toContain('10042');
    expect(message).toContain('0x99887766554433221100aabbccddeeff99887766554433221100aabbccddeeff');
    expect(message).toContain('42 messages');
    expect(message).toContain('3 attachments');
    expect(message).toContain('Provider 12');
    expect(message).toContain('Provider 14');
    expect(message).toContain('upload accepted, proving pending');
  });

  it('never contains placeholder or mocked strings in formatted receipt', () => {
    const message = formatReceiptMessage({
      channelId: 'ch_test_123',
      coverage: mockCoverage,
      rootCid: 'bafybeirootcid456',
      upload: mockUploadResult,
    });

    const forbiddenPlaceholders = [
      /bafk2bzaceunknown/i,
      /bafkzcibdemo/i,
      /\bf01234\b/i,
      /\bf05678\b/i,
      /\bdemo\b/i,
      /\bunknown\b/i,
    ];

    for (const pattern of forbiddenPlaceholders) {
      expect(message).not.toMatch(pattern);
    }
  });

  it('posts receipt using ctx.relay session messages.send', async () => {
    const sendFn = vi.fn().mockResolvedValue('event_id_receipt');
    const mockCtx = {
      relay: {
        snapshot: () => ({
          session: {
            messages: {
              send: sendFn,
            },
          },
        }),
      },
    };

    const res = await postReceipt(mockCtx as any, {
      channelId: 'ch_test_123',
      coverage: mockCoverage,
      rootCid: 'bafybeirootcid456',
      upload: mockUploadResult,
    });

    expect(res).toBe('event_id_receipt');
    expect(sendFn).toHaveBeenCalledWith('ch_test_123', expect.stringContaining('baga6ea4seaqtestpiececid123'));
  });

  const stored = {
    rootCid: 'bafkreiggwcsbkgbjjdwqcymrlojgzh25i72heejrqdpzi3k5hcjgpxumbu',
    pieceCid: 'bafkzcibdtmbqkx5p6yxml4qpohhfrgigipakji37etcgd2hpuro7g4zatyjrdub2',
    providers: ['9', '2'],
    dataSetIds: ['49615', '49616'],
    sha256: '7665fa06c936009d742b151583b2bf0f041f5f7464e91958e0889f16086900c3',
    network: 'mainnet',
  };

  it('lists every data set id, the network and the archive hash', () => {
    const message = formatReceiptMessage({ channelId: 'ch_test_123', coverage: mockCoverage, upload: stored });
    expect(message).toContain('**Data Set IDs:** 49615, 49616');
    expect(message).toContain('**Network:** mainnet');
    expect(message).toContain(stored.sha256);
    expect(message).toContain('**Providers (2 copies):** Provider 9, Provider 2');
  });

  it('marks a test network receipt as a test archive, and still parses it', () => {
    const options = { channelId: 'ch_test_123', coverage: mockCoverage };
    expect(formatReceiptMessage({ ...options, upload: stored })).not.toContain('TEST ARCHIVE');
    const test = formatReceiptMessage({ ...options, upload: { ...stored, network: 'calibration' } });
    expect(test).toContain('**TEST ARCHIVE.** Stored on the calibration test network, which is not permanent storage. Do not rely on it.');
    expect(parseReceiptMessage(test)).toMatchObject({ rootCid: stored.rootCid, network: 'calibration' });
  });

  it('says who can read the archive: only the archiver when encrypted, anyone when public', () => {
    const options = { channelId: 'ch_test_123', coverage: mockCoverage };
    const encrypted = formatReceiptMessage({ ...options, upload: { ...stored, encrypted: true } });
    expect(encrypted).toContain('**Access:** encrypted');
    expect(encrypted).toContain('Encrypted by filecoin-pin');
    const open = formatReceiptMessage({ ...options, upload: { ...stored, encrypted: false } });
    expect(open).toContain('**Access:** public');
    expect(open).toContain('Anyone with this receipt can read it');
    expect(open).not.toContain('Encrypted by');
    expect(parseReceiptMessage(open).encrypted).toBe(false);
  });

  it('parses a receipt back, as markdown or as text copied from the chat', () => {
    const message = formatReceiptMessage({ channelId: 'ch_test_123', coverage: mockCoverage, upload: stored });
    const want = { rootCid: stored.rootCid, sha256: stored.sha256, network: 'mainnet', encrypted: true };
    expect(parseReceiptMessage(message)).toEqual(want);
    expect(parseReceiptMessage(message.replace(/[*`]/g, ''))).toEqual(want);
  });

  it('rejects text that is not a receipt', () => {
    expect(() => parseReceiptMessage('hello')).toThrow(/not a Filecoin Vault receipt/);
  });
});
