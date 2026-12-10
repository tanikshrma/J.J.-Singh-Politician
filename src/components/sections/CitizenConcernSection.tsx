'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ImagePlus,
  Info,
  Loader2,
  Lock,
  MessageCircle,
  Phone,
  Trash2,
} from 'lucide-react';
import type { SiteCopy } from '@/types/i18n';
import { SITE_CONFIG } from '@/config/site';
import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_IMAGE_BYTES,
  isValidIndianMobile,
  normalizeIndianMobile,
} from '@/lib/sanitize';
import {
  buildConcernWhatsAppUrl,
  submitCitizenConcern,
} from '@/services/concerns';
import SectionHeader from '@/components/common/SectionHeader';
import congressConcernTexture from '@/assets/images/congress_concern_texture_1796881495634.jpg';

interface CitizenConcernSectionProps {
  copy: SiteCopy;
  sector: string;
  onSectorChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  onOpenPrivacyPolicy: () => void;
}

interface FormErrors {
  fullName?: string;
  mobile?: string;
  sector?: string;
  category?: string;
  description?: string;
  consent?: string;
  image?: string;
  server?: string;
}

interface PendingSubmissionDetails {
  fullName: string;
  mobile: string;
  sectorLabel: string;
  categoryLabel: string;
  description: string;
}

export default function CitizenConcernSection({
  copy,
  sector,
  onSectorChange,
  category,
  onCategoryChange,
  onOpenPrivacyPolicy,
}: CitizenConcernSectionProps) {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [description, setDescription] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [formLoadedAt] = useState<number>(() => Date.now());

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [backendPendingDetails, setBackendPendingDetails] =
    useState<PendingSubmissionDetails | null>(null);

  useEffect(() => {
    return () => {
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
    };
  }, [imagePreviewUrl]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
      setErrors((prev) => ({ ...prev, image: copy.concern.errors.imageType }));
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setErrors((prev) => ({ ...prev, image: copy.concern.errors.imageSize }));
      return;
    }

    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
    }
    setImageFile(file);
    setImagePreviewUrl(URL.createObjectURL(file));
    setErrors((prev) => ({ ...prev, image: undefined }));
  };

  const removeImage = () => {
    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
    }
    setImageFile(null);
    setImagePreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getSectorDisplayLabel = (sectorVal: string): string => {
    if (
      sectorVal === '48' ||
      sectorVal === '49' ||
      sectorVal === '50' ||
      sectorVal === '63'
    ) {
      return copy.ward.sectors[sectorVal].name;
    }
    return copy.topBar.ward;
  };

  const getCategoryDisplayLabel = (catVal: string): string => {
    return copy.issues.items[catVal]?.title ?? catVal;
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = copy.concern.errors.fullName;
    }
    const cleanedMobile = normalizeIndianMobile(mobile);
    if (!isValidIndianMobile(cleanedMobile)) {
      next.mobile = copy.concern.errors.mobile;
    }
    if (!sector) {
      next.sector = copy.concern.errors.sector;
    }
    if (!category) {
      next.category = copy.concern.errors.category;
    }
    if (description.trim().length < 15) {
      next.description = copy.concern.errors.description;
    }
    if (!consent) {
      next.consent = copy.concern.errors.consent;
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const normalizedMobile = normalizeIndianMobile(mobile);
      const result = await submitCitizenConcern({
        fullName: fullName.trim(),
        mobile: normalizedMobile,
        sector,
        category,
        description: description.trim(),
        consent,
        hasAttachment: Boolean(imageFile),
        attachmentMeta: imageFile
          ? {
              name: imageFile.name,
              type: imageFile.type,
              size: imageFile.size,
            }
          : undefined,
        website: honeypot,
        formLoadedAt,
      });

      if (result.ok) {
        setSubmittedRef(result.referenceId);
        setBackendPendingDetails(null);
        setFullName('');
        setMobile('');
        setDescription('');
        setConsent(false);
        removeImage();
        return;
      }

      if (result.code === 'BACKEND_NOT_CONFIGURED' && result.validated) {
        setBackendPendingDetails({
          fullName: fullName.trim(),
          mobile: normalizedMobile,
          sectorLabel: getSectorDisplayLabel(sector),
          categoryLabel: getCategoryDisplayLabel(category),
          description: description.trim(),
        });
        return;
      }

      if (result.code === 'RATE_LIMITED') {
        setErrors({ server: copy.concern.errors.rateLimit });
        return;
      }

      setErrors({ server: copy.concern.errors.serverError });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="share-concern"
      className="bg-[#0B4F24] text-white py-16 sm:py-24 relative overflow-hidden"
      aria-labelledby="concern-heading"
    >
      {/* Bespoke Indian National Congress Khadi & Tricolour Silk Background Texture */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <Image
          src={congressConcernTexture}
          alt=""
          fill
          quality={78}
          placeholder="blur"
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#041E0E]/86 via-[#072E16]/76 to-[#041E0E]/88" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#041E0E]/78 via-[#072E16]/25 to-[#041E0E]/72" />
      </div>

      {/* Exact Congress Tricolour Top Hairline */}
      <div className="absolute top-0 inset-x-0 h-[3px] flex z-10" aria-hidden="true">
        <span className="w-1/3 bg-[#F16A21]" />
        <span className="w-1/3 bg-white" />
        <span className="w-1/3 bg-[#0F8A3B]" />
      </div>

      <div
        data-reveal
        className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Guidance Column */}
          <div className="lg:col-span-5">
            <SectionHeader
              id="concern-heading"
              kicker={copy.concern.kicker}
              heading={copy.concern.heading}
              subtitle={copy.concern.description}
              theme="dark"
              className="max-w-md"
            />

            {/* Structured Guidance List */}
            <div className="mt-8 pt-7 border-t border-white/15">
              <h3 className="font-heading text-sm font-bold text-white tracking-wide">
                {copy.concern.guidanceTitle}
              </h3>
              <ol className="mt-4 space-y-3">
                {copy.concern.guidancePoints.map((point, index) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-white/85 leading-relaxed"
                  >
                    <span className="text-xs font-semibold text-[#FF9E5E] tabular-nums mt-0.5 shrink-0">
                      0{index + 1}.
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 flex items-start gap-2.5 text-xs text-white/75 leading-relaxed">
              <Lock
                className="w-4 h-4 text-[#FF9E5E] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>{copy.concern.privacyAssurance}</p>
            </div>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7 bg-white text-[#161A1D] p-5 sm:p-8 lg:p-10 border border-white/15 shadow-[0_20px_48px_rgba(4,30,14,0.34)]">
            {submittedRef ? (
              <div className="py-4" role="status" aria-live="polite">
                <div className="flex items-center gap-3 text-[#0F8A3B]">
                  <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
                  <h3 className="font-heading text-2xl font-extrabold text-[#161A1D]">
                    {copy.concern.success.title}
                  </h3>
                </div>

                <p className="mt-3 text-[15px] text-[#161A1D] leading-relaxed">
                  {copy.concern.success.message}
                </p>

                <div className="mt-6 p-4 bg-[#F9F8F5] border border-[#E4E6E8] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5A626A]">
                    {copy.concern.success.referenceLabel}
                  </span>
                  <span className="font-heading text-lg font-extrabold text-[#0B4F24] tabular-nums">
                    {submittedRef}
                  </span>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F8A3B] hover:bg-[#0B6E2E] rounded-[4px] transition-colors cursor-pointer"
                  >
                    <span>{copy.concern.success.submitAnother}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : backendPendingDetails ? (
              <div className="py-4" role="status" aria-live="polite">
                <div className="flex items-start gap-3">
                  <Info
                    className="w-6 h-6 text-[#0F8A3B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#161A1D]">
                      {copy.concern.backendPending.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] text-[#161A1D] leading-relaxed">
                      {copy.concern.backendPending.message}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">
                  <a
                    href={buildConcernWhatsAppUrl(backendPendingDetails)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F8A3B] hover:bg-[#0B6E2E] rounded-[4px] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.concern.backendPending.whatsappCta}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href={SITE_CONFIG.contact.phoneTel}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B4F24] hover:bg-[#072E16] rounded-[4px] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.concern.backendPending.callCta}</span>
                  </a>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E4E6E8] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="text-xs text-[#5A626A] leading-relaxed">
                    {copy.concern.backendPending.configNote}
                  </p>
                  <button
                    type="button"
                    onClick={() => setBackendPendingDetails(null)}
                    className="text-xs font-semibold text-[#0B4F24] underline underline-offset-4 hover:text-[#F16A21] shrink-0 self-start sm:self-center cursor-pointer"
                  >
                    {copy.concern.backendPending.editForm}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Hidden Honeypot Anti-Spam Field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="concern-website">Website</label>
                  <input
                    id="concern-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {errors.server && (
                  <div
                    role="alert"
                    className="p-3.5 bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5"
                  >
                    <AlertCircle
                      className="w-4 h-4 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{errors.server}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="concern-fullname"
                      className="block text-xs font-semibold text-[#161A1D] uppercase tracking-[0.06em]"
                    >
                      {copy.concern.fields.fullName} *
                    </label>
                    <input
                      id="concern-fullname"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      maxLength={100}
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) {
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }
                      }}
                      placeholder={copy.concern.fields.fullNamePlaceholder}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? 'err-fullname' : undefined
                      }
                      className={`mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border rounded-[4px] text-[#161A1D] placeholder:text-[#5A626A]/70 focus:outline-none focus:border-[#0F8A3B] focus:ring-2 focus:ring-[#0F8A3B]/25 ${
                        errors.fullName ? 'border-red-600' : 'border-[#D1D5DB]'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="err-fullname"
                        className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
                      >
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label
                      htmlFor="concern-mobile"
                      className="block text-xs font-semibold text-[#161A1D] uppercase tracking-[0.06em]"
                    >
                      {copy.concern.fields.mobile} *
                    </label>
                    <input
                      id="concern-mobile"
                      name="mobile"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      maxLength={14}
                      value={mobile}
                      onChange={(e) => {
                        setMobile(e.target.value);
                        if (errors.mobile) {
                          setErrors((prev) => ({ ...prev, mobile: undefined }));
                        }
                      }}
                      placeholder={copy.concern.fields.mobilePlaceholder}
                      aria-invalid={Boolean(errors.mobile)}
                      aria-describedby={
                        errors.mobile ? 'err-mobile' : undefined
                      }
                      className={`mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border rounded-[4px] text-[#161A1D] placeholder:text-[#5A626A]/70 tabular-nums focus:outline-none focus:border-[#0F8A3B] focus:ring-2 focus:ring-[#0F8A3B]/25 ${
                        errors.mobile ? 'border-red-600' : 'border-[#D1D5DB]'
                      }`}
                    />
                    {errors.mobile && (
                      <p
                        id="err-mobile"
                        className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
                      >
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.mobile}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Select Sector */}
                  <div>
                    <label
                      htmlFor="concern-sector"
                      className="block text-xs font-semibold text-[#161A1D] uppercase tracking-[0.06em]"
                    >
                      {copy.concern.fields.sector} *
                    </label>
                    <select
                      id="concern-sector"
                      name="sector"
                      value={sector}
                      onChange={(e) => {
                        onSectorChange(e.target.value);
                        if (errors.sector) {
                          setErrors((prev) => ({ ...prev, sector: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.sector)}
                      aria-describedby={
                        errors.sector ? 'err-sector' : undefined
                      }
                      className={`mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border rounded-[4px] text-[#161A1D] focus:outline-none focus:border-[#0F8A3B] focus:ring-2 focus:ring-[#0F8A3B]/25 ${
                        errors.sector ? 'border-red-600' : 'border-[#D1D5DB]'
                      }`}
                    >
                      <option value="">
                        {copy.concern.fields.sectorPlaceholder}
                      </option>
                      <option value="48">{copy.ward.sectors['48'].name}</option>
                      <option value="49">{copy.ward.sectors['49'].name}</option>
                      <option value="50">{copy.ward.sectors['50'].name}</option>
                      <option value="63">{copy.ward.sectors['63'].name}</option>
                      <option value="ward-general">{copy.topBar.ward}</option>
                    </select>
                    {errors.sector && (
                      <p
                        id="err-sector"
                        className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
                      >
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.sector}</span>
                      </p>
                    )}
                  </div>

                  {/* Concern Category */}
                  <div>
                    <label
                      htmlFor="concern-category"
                      className="block text-xs font-semibold text-[#161A1D] uppercase tracking-[0.06em]"
                    >
                      {copy.concern.fields.category} *
                    </label>
                    <select
                      id="concern-category"
                      name="category"
                      value={category}
                      onChange={(e) => {
                        onCategoryChange(e.target.value);
                        if (errors.category) {
                          setErrors((prev) => ({ ...prev, category: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.category)}
                      aria-describedby={
                        errors.category ? 'err-category' : undefined
                      }
                      className={`mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border rounded-[4px] text-[#161A1D] focus:outline-none focus:border-[#0F8A3B] focus:ring-2 focus:ring-[#0F8A3B]/25 ${
                        errors.category ? 'border-red-600' : 'border-[#D1D5DB]'
                      }`}
                    >
                      <option value="">
                        {copy.concern.fields.categoryPlaceholder}
                      </option>
                      <option value="roads">{copy.issues.items.roads.title}</option>
                      <option value="safety">
                        {copy.issues.items.safety.title}
                      </option>
                      <option value="parks">{copy.issues.items.parks.title}</option>
                      <option value="sanitation">
                        {copy.issues.items.sanitation.title}
                      </option>
                      <option value="water">{copy.issues.items.water.title}</option>
                      <option value="welfare">
                        {copy.issues.items.welfare.title}
                      </option>
                    </select>
                    {errors.category && (
                      <p
                        id="err-category"
                        className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
                      >
                        <AlertCircle
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.category}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Describe Your Concern */}
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="concern-description"
                      className="block text-xs font-semibold text-[#161A1D] uppercase tracking-[0.06em]"
                    >
                      {copy.concern.fields.description} *
                    </label>
                    <span className="text-[11px] text-[#5A626A] tabular-nums">
                      {description.length} / 2000
                    </span>
                  </div>
                  <textarea
                    id="concern-description"
                    name="description"
                    rows={4}
                    maxLength={2000}
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      if (errors.description) {
                        setErrors((prev) => ({
                          ...prev,
                          description: undefined,
                        }));
                      }
                    }}
                    placeholder={copy.concern.fields.descriptionPlaceholder}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={
                      errors.description ? 'err-description' : undefined
                    }
                    className={`mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border rounded-[4px] text-[#161A1D] placeholder:text-[#5A626A]/70 resize-y focus:outline-none focus:border-[#0F8A3B] focus:ring-2 focus:ring-[#0F8A3B]/25 ${
                      errors.description ? 'border-red-600' : 'border-[#D1D5DB]'
                    }`}
                  />
                  {errors.description && (
                    <p
                      id="err-description"
                      className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
                    >
                      <AlertCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.description}</span>
                    </p>
                  )}
                </div>

                {/* Optional Supporting Image Upload */}
                <div>
                  <span className="block text-xs font-semibold text-[#161A1D] uppercase tracking-[0.06em]">
                    {copy.concern.fields.image}
                  </span>

                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <input
                      ref={fileInputRef}
                      id="concern-image"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageChange}
                      className="sr-only"
                    />
                    <label
                      htmlFor="concern-image"
                      className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#161A1D] bg-[#F9F8F5] border border-[#D1D5DB] hover:border-[#0F8A3B] hover:text-[#0B4F24] rounded-[4px] cursor-pointer transition-colors"
                    >
                      <ImagePlus className="w-4 h-4 text-[#0F8A3B]" aria-hidden="true" />
                      <span>{copy.concern.fields.imageChoose}</span>
                    </label>
                    <span className="text-xs text-[#5A626A]">
                      {copy.concern.fields.imageHelper}
                    </span>
                  </div>

                  {imageFile && imagePreviewUrl && (
                    <div className="mt-3 p-2.5 bg-[#F9F8F5] border border-[#E4E6E8] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imagePreviewUrl}
                          alt="Selected supporting upload preview"
                          className="w-12 h-12 object-cover border border-[#E4E6E8] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[#161A1D] truncate">
                            {imageFile.name}
                          </p>
                          <p className="text-[11px] text-[#5A626A] tabular-nums">
                            {(imageFile.size / 1024).toFixed(0)} KB
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={removeImage}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 rounded-[4px] cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copy.concern.fields.imageRemove}</span>
                      </button>
                    </div>
                  )}

                  {errors.image && (
                    <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                      <AlertCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.image}</span>
                    </p>
                  )}
                </div>

                {/* Privacy Consent Checkbox */}
                <div className="pt-1">
                  <div className="flex items-start gap-2.5">
                    <input
                      id="concern-consent"
                      name="consent"
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (errors.consent) {
                          setErrors((prev) => ({ ...prev, consent: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.consent)}
                      className="mt-0.5 w-4 h-4 accent-[#0F8A3B] rounded-[2px] cursor-pointer shrink-0"
                    />
                    <label
                      htmlFor="concern-consent"
                      className="text-xs text-[#4B5560] leading-relaxed cursor-pointer"
                    >
                      {copy.concern.fields.consentPrefix}
                      <button
                        type="button"
                        onClick={onOpenPrivacyPolicy}
                        className="text-[#0B4F24] font-semibold underline underline-offset-2 hover:text-[#F16A21] cursor-pointer"
                      >
                        {copy.concern.fields.consentLink}
                      </button>
                      {copy.concern.fields.consentSuffix}
                    </label>
                  </div>
                  {errors.consent && (
                    <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                      <AlertCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.consent}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-bold text-white bg-[#F16A21] hover:bg-[#D95814] disabled:opacity-65 rounded-[4px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A3B]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="w-4 h-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>{copy.concern.fields.submitting}</span>
                      </>
                    ) : (
                      <>
                        <span>{copy.concern.fields.submit}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
