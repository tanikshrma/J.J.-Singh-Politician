import type {
  ConcernApiResponse,
  ConcernSubmissionPayload,
} from '@/types/concern';
import { SITE_CONFIG } from '@/config/site';

/**
 * Submits a validated citizen concern to the Next.js API route with timeout protection.
 */
export async function submitCitizenConcern(
  payload: ConcernSubmissionPayload
): Promise<ConcernApiResponse> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch('/api/concerns', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = (await response.json()) as ConcernApiResponse;
    return data;
  } catch {
    return {
      ok: false,
      code: 'SERVER_ERROR',
      error: 'Unable to reach the submission service.',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Builds a pre-filled WhatsApp message link so citizens can send their validated
 * concern directly to the official Public Information & Enquiries desk when
 * automated webhook delivery is not yet configured.
 */
export function buildConcernWhatsAppUrl(details: {
  fullName: string;
  mobile: string;
  sectorLabel: string;
  categoryLabel: string;
  description: string;
}): string {
  const lines = [
    `Ward No. 35 Citizen Concern`,
    `Name: ${details.fullName}`,
    `Mobile: ${details.mobile}`,
    `Sector: ${details.sectorLabel}`,
    `Category: ${details.categoryLabel}`,
    `Details: ${details.description}`,
  ];
  return `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
}
