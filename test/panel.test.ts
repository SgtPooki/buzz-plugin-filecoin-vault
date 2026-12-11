import { describe, expect, it, vi } from 'vitest';

// Fake React: state survives between renders, elements are plain objects
async function panel() {
  const { createVaultPanelComponent } = await import('../src/ui/VaultPanel.js');
  const state: unknown[] = [];
  let cursor = 0;
  const react = {
    useState(initial: unknown) {
      const i = cursor++;
      if (!(i in state)) state[i] = initial;
      return [state[i], (next: unknown) => (state[i] = typeof next === 'function' ? next(state[i]) : next)];
    },
    createElement: (type: unknown, props: unknown, ...children: unknown[]) => ({ type, props: props ?? {}, children: children.flat() }),
  };
  const component = createVaultPanelComponent({ react } as any);
  const render = () => ((cursor = 0), component({}) as any);
  const find = (node: any, test: (n: any) => boolean): any => (node?.type && test(node) ? node : (node?.children ?? []).map((c: any) => find(c, test)).find(Boolean));
  const text = (node: any): string => (node?.children ? node.children.map(text).join('') : String(node ?? ''));
  return {
    toggle: () => find(render(), (n) => n.props.type === 'checkbox'),
    banner: () => text(find(render(), (n) => n.props.role === 'alert')),
    all: () => text(render()),
    switchBack: () => find(render(), (n) => n.type === 'button' && text(n).includes('Switch to mainnet')),
  };
}

describe('test network switch', () => {
  it('is off by default, shows a banner while on, and is off again after a restart', async () => {
    const setItem = vi.fn();
    vi.stubGlobal('localStorage', { setItem, getItem: () => null });
    const first = await panel();
    expect(first.toggle().props.checked).toBe(false);
    expect(first.banner()).toBe('');
    expect(first.all()).toContain('on Filecoin mainnet');

    first.toggle().props.onChange({ target: { checked: true } });
    expect(first.toggle().props.checked).toBe(true);
    expect(first.banner()).toBe('TEST MODE. Archives go to the Calibration test network and are not permanent storage. Use mainnet for anything you want to keep. This turns off when Buzz restarts. Switch to mainnet');
    expect(first.all()).toContain('on Filecoin calibration');
    // Reopening the panel keeps it; nothing was saved
    expect((await panel()).toggle().props.checked).toBe(true);
    expect(setItem).not.toHaveBeenCalled();

    // A restart loads the plugin again
    vi.resetModules();
    const second = await panel();
    expect(second.toggle().props.checked).toBe(false);

    // The banner's button is the way out of test mode
    second.toggle().props.onChange({ target: { checked: true } });
    second.switchBack().props.onClick();
    expect(second.toggle().props.checked).toBe(false);
    expect(second.banner()).toBe('');
  });
});
