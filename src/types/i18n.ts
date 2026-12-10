export type Language = 'en' | 'hi' | 'pa';

export interface SiteCopy {
  topBar: {
    ward: string;
    sectors: string;
    instagram: string;
    contact: string;
    skipToContent: string;
  };
  nav: {
    brandName: string;
    brandSub: string;
    home: string;
    about: string;
    ward35: string;
    publicIssues: string;
    activities: string;
    gallery: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    party: string;
    name: string;
    ward: string;
    statement: string;
    subtext: string;
    knowMore: string;
    shareConcern: string;
    stripText: string;
    portraitCaption: string;
  };
  about: {
    kicker: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    factWardLabel: string;
    factWardValue: string;
    factSectorsLabel: string;
    factSectorsValue: string;
    factAffiliationLabel: string;
    factAffiliationValue: string;
    cta: string;
    figureCaption: string;
  };
  ward: {
    kicker: string;
    heading: string;
    subtitle: string;
    sectorPrefix: string;
    city: string;
    selectedPrompt: string;
    reportInSector: string;
    sectors: Record<
      '48' | '49' | '50' | '63',
      {
        name: string;
        character: string;
        overview: string;
        civicFocus: string;
      }
    >;
  };
  issues: {
    kicker: string;
    heading: string;
    subtitle: string;
    disclaimer: string;
    reportLink: string;
    items: Record<
      string,
      {
        title: string;
        description: string;
      }
    >;
  };
  activities: {
    kicker: string;
    heading: string;
    subtitle: string;
    viewPhoto: string;
    archivalNote: string;
    items: Record<
      string,
      {
        title: string;
        category: string;
        caption: string;
      }
    >;
  };
  updates: {
    kicker: string;
    heading: string;
    subtitle: string;
    followInstagram: string;
    viewUpdate: string;
    verificationNotice: string;
    slots: {
      id: string;
      slotLabel: string;
      datePlaceholder: string;
      title: string;
      description: string;
    }[];
  };
  gallery: {
    kicker: string;
    heading: string;
    subtitle: string;
    filters: {
      all: string;
      meetings: string;
      visits: string;
      events: string;
      videos: string;
    };
    videoLabel: string;
    archivalPlaceholderLabel: string;
    emptyState: string;
    closeLightbox: string;
    prevItem: string;
    nextItem: string;
    videoModalNote: string;
    watchOnInstagram: string;
  };
  concern: {
    kicker: string;
    heading: string;
    description: string;
    guidanceTitle: string;
    guidancePoints: string[];
    privacyAssurance: string;
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      mobile: string;
      mobilePlaceholder: string;
      sector: string;
      sectorPlaceholder: string;
      category: string;
      categoryPlaceholder: string;
      description: string;
      descriptionPlaceholder: string;
      image: string;
      imageHelper: string;
      imageChoose: string;
      imageRemove: string;
      consentPrefix: string;
      consentLink: string;
      consentSuffix: string;
      submit: string;
      submitting: string;
    };
    errors: {
      fullName: string;
      mobile: string;
      sector: string;
      category: string;
      description: string;
      consent: string;
      imageType: string;
      imageSize: string;
      rateLimit: string;
      serverError: string;
    };
    success: {
      title: string;
      message: string;
      referenceLabel: string;
      submitAnother: string;
    };
    backendPending: {
      title: string;
      message: string;
      whatsappCta: string;
      callCta: string;
      editForm: string;
      configNote: string;
    };
  };
  contact: {
    kicker: string;
    heading: string;
    subtitle: string;
    profileName: string;
    party: string;
    ward: string;
    sectors: string;
    enquiriesHeading: string;
    placeholderBanner: string;
    phoneLabel: string;
    phoneValue: string;
    phoneStatus: string;
    whatsappLabel: string;
    whatsappValue: string;
    whatsappStatus: string;
    instagramLabel: string;
    instagramValue: string;
    instagramStatus: string;
    callNow: string;
    messageWhatsApp: string;
    openInstagram: string;
  };
  footer: {
    tagline: string;
    quickNav: string;
    connect: string;
    legal: string;
    privacyPolicy: string;
    disclaimer: string;
    copyright: string;
  };
  legalModals: {
    privacyTitle: string;
    privacyParagraphs: string[];
    disclaimerTitle: string;
    disclaimerParagraphs: string[];
    close: string;
  };
}
