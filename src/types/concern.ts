export interface ConcernSubmissionPayload {
  fullName: string;
  mobile: string;
  sector: string;
  category: string;
  description: string;
  consent: boolean;
  hasAttachment: boolean;
  attachmentMeta?: {
    name: string;
    type: string;
    size: number;
  };
  /** Hidden anti-spam honeypot field — must remain empty */
  website?: string;
  /** Client form mount timestamp for bot-timing protection */
  formLoadedAt: number;
}

export type ConcernApiResponse =
  | {
      ok: true;
      referenceId: string;
      receivedAt: string;
    }
  | {
      ok: false;
      code:
        | 'VALIDATION_ERROR'
        | 'RATE_LIMITED'
        | 'BACKEND_NOT_CONFIGURED'
        | 'SPAM_REJECTED'
        | 'SERVER_ERROR';
      error: string;
      validated?: boolean;
      retryAfterSeconds?: number;
      fieldErrors?: Record<string, string>;
    };
