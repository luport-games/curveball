import type { Theme } from '@luport/site-kit/Base.astro';

// Colours taken from the in-game captures: neon arena (magenta/cyan on near-black) and workshop hall (amber).
export const palette = {
  void: '#0a0614',
  paper: '#f6f1ff',
  magenta: '#ff2fb9',
  cyan: '#2ee6ff',
  amber: '#ffa21f',
  muted: '#a79fc2',
};

export const theme = {
  bg: palette.void,
  fg: palette.paper,
  accent: palette.magenta,
  muted: palette.muted,
  fontHeading: '"Arial Black", "Helvetica Neue", Impact, system-ui, sans-serif',
  fontBody: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
} satisfies Theme;
