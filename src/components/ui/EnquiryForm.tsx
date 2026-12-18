import React, { useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { SITE } from '../../config/site';
import { mailtoLink, telegramLink, whatsappLink } from '../../lib/contact';
import { validateIndianPhone } from '../../lib/format';
import { Button } from './Button';

export interface EnquiryCustomerDetails {
  fullName: string;
  whatsapp: string;
  businessName: string;
  notes: string;
}

interface EnquiryFormProps {
  serviceName: string;
  submitLabel?: string;
  onEditRequirements?: () => void;
  buildMessageBody: (customer: EnquiryCustomerDetails) => string;
  idPrefix?: string;
}

export function EnquiryForm({
  serviceName,
  submitLabel = 'Submit Enquiry',
  onEditRequirements,
  buildMessageBody,
  idPrefix = 'enquiry',
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [notes, setNotes] = useState('');
  const [showOptional, setShowOptional] = useState(false);

  const [errors, setErrors] = useState<{ fullName?: string; whatsapp?: string }>({});
  const [submittedChannel, setSubmittedChannel] = useState<'whatsapp' | 'telegram' | 'email' | null>(
    null
  );

  const validate = (): { ok: boolean; customer?: EnquiryCustomerDetails } => {
    const nextErrors: { fullName?: string; whatsapp?: string } = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const phoneCheck = validateIndianPhone(whatsapp);
    if (!phoneCheck.isValid) {
      nextErrors.whatsapp = phoneCheck.error || 'Enter a valid 10-digit WhatsApp number.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return { ok: false };
    }

    return {
      ok: true,
      customer: {
        fullName: fullName.trim(),
        whatsapp: `+91 ${phoneCheck.normalized10}`,
        businessName: businessName.trim(),
        notes: notes.trim(),
      },
    };
  };

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validate();
    if (!res.ok || !res.customer) return;

    const message = buildMessageBody(res.customer);
    const url = whatsappLink(message);
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmittedChannel('whatsapp');
  };

  const handleSendTelegram = () => {
    const res = validate();
    if (!res.ok || !res.customer) return;
    const message = buildMessageBody(res.customer);
    const url = telegramLink(message);
    if (!url) return;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmittedChannel('telegram');
  };

  const handleSendEmail = () => {
    const res = validate();
    if (!res.ok || !res.customer) return;
    const message = buildMessageBody(res.customer);
    const subject = `${SITE.name} Enquiry — ${serviceName} (${res.customer.fullName})`;
    window.location.href = mailtoLink(subject, message);
    setSubmittedChannel('email');
  };

  const hasTelegram = Boolean(SITE.telegramUsername.trim());

  return (
    <form onSubmit={handleSubmitWhatsApp} noValidate className="space-y-3.5">
      <div>
        <label
          htmlFor={`${idPrefix}-fullname`}
          className="block text-xs font-medium text-[#B4BBD0] mb-1.5"
        >
          Full name <span className="text-[#FF941F]">*</span>
        </label>
        <input
          id={`${idPrefix}-fullname`}
          type="text"
          required
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
          }}
          placeholder="Your name"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? `${idPrefix}-fullname-err` : undefined}
          className="w-full rounded-xl bg-[#070816] border border-[#3A2E8A] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder-[#B4BBD0]/50 focus:border-[#FF941F] focus:outline-none transition-colors"
        />
        {errors.fullName && (
          <p id={`${idPrefix}-fullname-err`} className="mt-1 text-xs text-rose-400" role="alert">
            {errors.fullName}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-whatsapp`}
          className="block text-xs font-medium text-[#B4BBD0] mb-1.5"
        >
          WhatsApp number (10-digit India) <span className="text-[#FF941F]">*</span>
        </label>
        <input
          id={`${idPrefix}-whatsapp`}
          type="tel"
          inputMode="tel"
          required
          value={whatsapp}
          onChange={(e) => {
            setWhatsapp(e.target.value);
            if (errors.whatsapp) setErrors((prev) => ({ ...prev, whatsapp: undefined }));
          }}
          placeholder="+91 98765 43210"
          aria-invalid={Boolean(errors.whatsapp)}
          aria-describedby={errors.whatsapp ? `${idPrefix}-whatsapp-err` : undefined}
          className="w-full rounded-xl bg-[#070816] border border-[#3A2E8A] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder-[#B4BBD0]/50 focus:border-[#FF941F] focus:outline-none transition-colors"
        />
        {errors.whatsapp && (
          <p id={`${idPrefix}-whatsapp-err`} className="mt-1 text-xs text-rose-400" role="alert">
            {errors.whatsapp}
          </p>
        )}
      </div>

      {/* Collapsible or direct optional fields */}
      <div>
        <button
          type="button"
          onClick={() => setShowOptional((prev) => !prev)}
          className="text-xs font-medium text-[#A78BFA] hover:text-[#FFB35C] underline underline-offset-4 transition-colors"
        >
          {showOptional
            ? 'Hide business name & custom notes'
            : '+ Add business name or custom requirements (optional)'}
        </button>

        {showOptional && (
          <div className="mt-3 space-y-3">
            <div>
              <label
                htmlFor={`${idPrefix}-business`}
                className="block text-xs font-medium text-[#B4BBD0] mb-1"
              >
                Business name (optional)
              </label>
              <input
                id={`${idPrefix}-business`}
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Your company or brand"
                className="w-full rounded-xl bg-[#070816] border border-[#3A2E8A] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder-[#B4BBD0]/50 focus:border-[#FF941F] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-notes`}
                className="block text-xs font-medium text-[#B4BBD0] mb-1"
              >
                Requirements / Notes (optional)
              </label>
              <textarea
                id={`${idPrefix}-notes`}
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any specific goals, timeline or references..."
                className="w-full rounded-xl bg-[#070816] border border-[#3A2E8A] px-3.5 py-2 text-sm text-[#F5F7FA] placeholder-[#B4BBD0]/50 focus:border-[#FF941F] focus:outline-none transition-colors resize-y"
              />
            </div>
          </div>
        )}
      </div>

      <div className="pt-1 space-y-2.5">
        <Button type="submit" variant="accent" className="w-full">
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          {submitLabel}
        </Button>

        {onEditRequirements && (
          <Button
            type="button"
            variant="secondary"
            onClick={onEditRequirements}
            className="w-full"
          >
            Edit Requirements
          </Button>
        )}
      </div>

      {/* Secondary channels */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-1 text-xs text-[#B4BBD0]">
        {hasTelegram && (
          <button
            type="button"
            onClick={handleSendTelegram}
            className="inline-flex items-center gap-1.5 hover:text-[#FFB35C] transition-colors"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            Send on Telegram
          </button>
        )}
        <button
          type="button"
          onClick={handleSendEmail}
          className="inline-flex items-center gap-1.5 hover:text-[#FFB35C] transition-colors"
        >
          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
          Send by Email
        </button>
      </div>

      {submittedChannel && (
        <div
          role="status"
          className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3 flex items-start gap-2.5 text-xs text-emerald-200"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold text-emerald-100">Enquiry prepared!</p>
            <p className="mt-0.5 text-emerald-200/90">
              {submittedChannel === 'whatsapp' &&
                'Your prefilled selection was opened in WhatsApp. Send the message there and our team will reply shortly.'}
              {submittedChannel === 'telegram' &&
                'Your prefilled selection was opened in Telegram. Send the message and our team will reply shortly.'}
              {submittedChannel === 'email' &&
                'Your email app was opened with all selected details prefilled.'}
            </p>
          </div>
        </div>
      )}
    </form>
  );
}
