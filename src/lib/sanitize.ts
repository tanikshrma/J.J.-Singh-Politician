const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const HTML_TAG_RE = /<[^>]*>/g;

export const ALLOWED_SECTORS = new Set(['48', '49', '50', '63', 'ward-general']);
export const ALLOWED_CATEGORIES = new Set([
  'roads',
  'safety',
  'parks',
  'sanitation',
  'water',
  'welfare',
]);
export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Strips control characters, HTML tags, and collapses excessive whitespace
 * without corrupting Devanagari or Gurmukhi Unicode scripts.
 */
export function sanitizePlainText(input: unknown, maxLength: number): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(CONTROL_CHARS_RE, '')
    .replace(HTML_TAG_RE, '')
    .replace(/[ \t]+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Extracts and validates a 10-digit Indian mobile number (starting with 6-9).
 */
export function normalizeIndianMobile(input: unknown): string {
  if (typeof input !== 'string') return '';
  const digits = input.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  return digits;
}

export function isValidIndianMobile(normalized: string): boolean {
  return /^[6-9]\d{9}$/.test(normalized);
}
