// Types for security-headers.mjs, so next.config.ts can import it with allowJs off.
export interface HeaderEntry {
  key: string;
  value: string;
}

export function contentSecurityPolicy(options?: { dev?: boolean }): string;
export function securityHeaders(options?: { dev?: boolean }): HeaderEntry[];
export const cacheRules: { path: string; value: string }[];
export function cloudflareHeadersFile(): string;
