const DEFAULT_PRODUCTION_URL = 'https://jjsinghward35.in';

/**
 * Resolves the canonical public site URL safely across local dev, Vercel,
 * and Cloud Run environments without hardcoding localhost or preview URLs.
 */
export function getSiteUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.APP_URL?.trim();

  if (configured) {
    try {
      const parsed = new URL(configured);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // Fall back to default canonical origin if malformed
    }
  }

  return DEFAULT_PRODUCTION_URL;
}

/**
 * Validates that a server-configured webhook URL uses HTTPS and does not target
 * loopback, link-local, or private internal network ranges.
 */
export function getValidatedConcernWebhookConfig(): {
  url: string;
  secret: string | undefined;
} | null {
  const rawUrl = process.env.CONCERN_WEBHOOK_URL?.trim();
  if (!rawUrl) return null;

  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return null;

    const host = parsed.hostname.toLowerCase();
    const isBlockedHost =
      host === 'localhost' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      /^127\./.test(host) ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^169\.254\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host);

    if (isBlockedHost) return null;

    return {
      url: parsed.toString(),
      secret: process.env.CONCERN_WEBHOOK_SECRET?.trim() || undefined,
    };
  } catch {
    return null;
  }
}
