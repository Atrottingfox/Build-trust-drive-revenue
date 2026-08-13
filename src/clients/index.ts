import type { ClientConfig } from './types';
import { rhys } from './rhys';

// ── Client registry ──────────────────────────────────────────────────────────
// To run the Authority Engine page for a new person:
//   1. Copy _template.ts to <name>.ts and fill in their content.
//   2. Import it here and add one line to CLIENTS, keyed by URL slug.
// Their hub goes live at /c/<slug>. No route editing required.
export const CLIENTS: Record<string, ClientConfig> = {
  undeniable: rhys,
};

export function getClient(slug: string): ClientConfig | undefined {
  return CLIENTS[slug];
}

export const CLIENT_SLUGS = Object.keys(CLIENTS);

export type { ClientConfig } from './types';
