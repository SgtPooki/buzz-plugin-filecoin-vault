import type { Context } from '@buzz/author';
import { createVaultChannelLauncher, createVaultPanelComponent } from './ui/VaultPanel.js';

export const inject = ['react', 'panels', 'host', 'relay'];

export function apply(ctx: Context) {
  ctx.panels.register({
    id: 'buzz-vault',
    title: 'Filecoin Vault',
    matches: (url: string) => url.startsWith('buzz://vault') || url === 'vault',
    channelPlacement: 'side',
    channelLauncher: createVaultChannelLauncher(ctx),
    component: createVaultPanelComponent(ctx),
  });
}
