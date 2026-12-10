import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getValidatedConcernWebhookConfig } from '@/config/env';
import { checkRateLimit } from '@/lib/rate-limit';
import {
  ALLOWED_CATEGORIES,
  ALLOWED_IMAGE_MIME_TYPES,
  ALLOWED_SECTORS,
  MAX_IMAGE_BYTES,
  isValidIndianMobile,
  normalizeIndianMobile,
  sanitizePlainText,
} from '@/lib/sanitize';
import type { ConcernApiResponse, ConcernSubmissionPayload } from '@/types/concern';

const MAX_BODY_BYTES = 16 * 1024; // 16 KB JSON body cap
const MIN_HUMAN_SUBMIT_MS = 1500;

function jsonResponse(
  body: ConcernApiResponse,
  status: number,
  extraHeaders?: Record<string, string>
): NextResponse<ConcernApiResponse> {
  return NextResponse.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function getClientKey(req: NextRequest): string {
  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const firstHop = forwardedFor.split(',')[0]?.trim();
    if (firstHop) return firstHop;
  }
  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  return 'unknown-client';
}

function generateReferenceId(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `W35-${y}${m}${d}-${suffix}`;
}

export async function POST(req: NextRequest): Promise<NextResponse<ConcernApiResponse>> {
  const contentType = req.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Request content type must be application/json.',
      },
      415
    );
  }

  const clientKey = getClientKey(req);
  const rateLimit = checkRateLimit(clientKey);
  if (!rateLimit.allowed) {
    return jsonResponse(
      {
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Too many submissions from this connection. Please wait before trying again.',
        retryAfterSeconds: rateLimit.retryAfterSeconds,
      },
      429,
      {
        'Retry-After': String(rateLimit.retryAfterSeconds),
      }
    );
  }

  let rawBody: string;
  try {
    rawBody = await req.text();
  } catch {
    return jsonResponse(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Unable to read request body.',
      },
      400
    );
  }

  if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
    return jsonResponse(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Submission payload exceeds the allowed size limit.',
      },
      413
    );
  }

  let parsed: Partial<ConcernSubmissionPayload>;
  try {
    parsed = JSON.parse(rawBody) as Partial<ConcernSubmissionPayload>;
  } catch {
    return jsonResponse(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Malformed JSON payload.',
      },
      400
    );
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return jsonResponse(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Invalid submission structure.',
      },
      400
    );
  }

  // Anti-spam: hidden honeypot field must be blank
  if (typeof parsed.website === 'string' && parsed.website.trim().length > 0) {
    return jsonResponse(
      {
        ok: false,
        code: 'SPAM_REJECTED',
        error: 'Automated submission rejected.',
      },
      400
    );
  }

  // Anti-spam: reject instantaneous bot submissions
  const loadedAt = typeof parsed.formLoadedAt === 'number' ? parsed.formLoadedAt : 0;
  const elapsedMs = Date.now() - loadedAt;
  if (!Number.isFinite(loadedAt) || loadedAt <= 0 || elapsedMs < MIN_HUMAN_SUBMIT_MS) {
    return jsonResponse(
      {
        ok: false,
        code: 'SPAM_REJECTED',
        error: 'Please take a moment to review your concern before submitting.',
      },
      400
    );
  }

  const fullName = sanitizePlainText(parsed.fullName, 100);
  const mobile = normalizeIndianMobile(parsed.mobile);
  const sector = sanitizePlainText(parsed.sector, 32);
  const category = sanitizePlainText(parsed.category, 32);
  const description = sanitizePlainText(parsed.description, 2000);
  const consent = parsed.consent === true;

  const fieldErrors: Record<string, string> = {};

  if (fullName.length < 2) {
    fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!isValidIndianMobile(mobile)) {
    fieldErrors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
  }
  if (!ALLOWED_SECTORS.has(sector)) {
    fieldErrors.sector = 'Please select a valid sector in Ward No. 35.';
  }
  if (!ALLOWED_CATEGORIES.has(category)) {
    fieldErrors.category = 'Please select a valid concern category.';
  }
  if (description.length < 15) {
    fieldErrors.description = 'Please describe your concern in at least 15 characters.';
  }
  if (!consent) {
    fieldErrors.consent = 'Privacy notice consent is required before submission.';
  }

  let safeAttachmentMeta:
    | {
        name: string;
        type: string;
        size: number;
      }
    | undefined;

  if (parsed.hasAttachment && parsed.attachmentMeta) {
    const meta = parsed.attachmentMeta;
    const mimeType = typeof meta.type === 'string' ? meta.type.toLowerCase() : '';
    const size = typeof meta.size === 'number' ? meta.size : 0;
    const safeName = sanitizePlainText(meta.name, 120);

    if (!ALLOWED_IMAGE_MIME_TYPES.has(mimeType)) {
      fieldErrors.attachment = 'Only JPG, PNG, or WebP images are accepted.';
    } else if (!Number.isFinite(size) || size <= 0 || size > MAX_IMAGE_BYTES) {
      fieldErrors.attachment = 'Attached image must be 5 MB or smaller.';
    } else {
      safeAttachmentMeta = {
        name: safeName || 'attachment',
        type: mimeType,
        size,
      };
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return jsonResponse(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      },
      400
    );
  }

  const webhook = getValidatedConcernWebhookConfig();

  if (!webhook) {
    // Honest production behavior: never fabricate a successful backend save
    // when no persistent delivery destination is configured.
    return jsonResponse(
      {
        ok: false,
        code: 'BACKEND_NOT_CONFIGURED',
        validated: true,
        error:
          'Automated online intake is not yet connected for this deployment. Your details have been validated — please send them directly via WhatsApp or telephone.',
      },
      503
    );
  }

  const referenceId = generateReferenceId();
  const receivedAt = new Date().toISOString();

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'User-Agent': 'jj-singh-ward35-website/1.0',
    };
    if (webhook.secret) {
      headers['X-Concern-Secret'] = webhook.secret;
    }

    const upstream = await fetch(webhook.url, {
      method: 'POST',
      headers,
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        referenceId,
        receivedAt,
        ward: 'Ward No. 35, Chandigarh',
        fullName,
        mobile,
        sector,
        category,
        description,
        consent: true,
        attachmentMeta: safeAttachmentMeta ?? null,
      }),
    });

    if (!upstream.ok) {
      return jsonResponse(
        {
          ok: false,
          code: 'SERVER_ERROR',
          error:
            'Unable to deliver your concern to the intake desk right now. Please contact +91 98551 33646 directly.',
        },
        502
      );
    }

    return jsonResponse(
      {
        ok: true,
        referenceId,
        receivedAt,
      },
      201
    );
  } catch {
    return jsonResponse(
      {
        ok: false,
        code: 'SERVER_ERROR',
        error:
          'Unable to reach the intake service right now. Please send your concern via WhatsApp or call +91 98551 33646.',
      },
      502
    );
  }
}
