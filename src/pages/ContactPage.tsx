import React, { useState } from 'react';
import {
  CheckCircle2,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { SITE } from '../config/site';
import { mailtoLink, phoneHref, telegramLink, whatsappLink } from '../lib/contact';
import { validateIndianPhone } from '../lib/format';
import { SeoMeta } from '../components/global/SeoMeta';
import { Breadcrumb } from '../components/global/Breadcrumb';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const SERVICE_OPTIONS = [
  'Website Development',
  'Google & Meta Ads',
  'Social Media Marketing',
  'Email Marketing',
  'Content Marketing',
  'AI Video Ads',
  'Digital Marketing Budget Plan',
  'SEO (Launch Waitlist)',
  'Custom Requirement',
];

export function ContactPage() {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<{
    name?: string;
    whatsapp?: string;
    email?: string;
    message?: string;
  }>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: {
      name?: string;
      whatsapp?: string;
      email?: string;
      message?: string;
    } = {};

    if (!name.trim()) nextErrors.name = 'Please enter your name.';

    const phoneCheck = validateIndianPhone(whatsapp);
    if (!phoneCheck.isValid) {
      nextErrors.whatsapp = phoneCheck.error || 'Enter a valid 10-digit WhatsApp number.';
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!message.trim()) {
      nextErrors.message = 'Please share a brief note about your goal or project.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return null;

    const lines = [
      `Hi ${SITE.name}, I would like a free consultation.`,
      '',
      `Name: ${name.trim()}`,
      `WhatsApp: +91 ${phoneCheck.normalized10}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Service Interested In: ${service}`,
      '',
      `Message:`,
      message.trim(),
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = validate();
    if (!formatted) return;
    window.open(whatsappLink(formatted), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const handleEmailFallback = () => {
    const formatted = validate();
    if (!formatted) return;
    window.location.href = mailtoLink(
      `${SITE.name} Consultation Request — ${service}`,
      formatted
    );
    setSubmitted(true);
  };

  const handleTelegramFallback = () => {
    const formatted = validate();
    if (!formatted) return;
    const url = telegramLink(formatted);
    if (!url) return;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const hasTelegram = Boolean(SITE.telegramUsername.trim());

  const socials = [
    { label: 'Facebook', url: SITE.facebookUrl.trim(), icon: Facebook },
    { label: 'Instagram', url: SITE.instagramUrl.trim(), icon: Instagram },
    { label: 'LinkedIn', url: SITE.linkedinUrl.trim(), icon: Linkedin },
  ].filter((s) => s.url.length > 0);

  return (
    <>
      <SeoMeta
        title={`Contact ${SITE.name} — Get a Free Consultation`}
        description="Talk to NEXAVORA about website development, Google & Meta ads, social media, email marketing, and content production."
        path="/contact"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />

          <div className="max-w-2xl space-y-3 mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF941F]">
              Contact Us
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F5F7FA] leading-tight">
              Let&apos;s plan your{' '}
              <span className="text-gradient">digital growth</span>
            </h1>
            <p className="text-base text-[#B4BBD0] leading-relaxed">
              Send us your requirements on WhatsApp or email and our team will get
              back with a clear plan and quotation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <Card>
                <h2 className="font-heading text-xl font-bold text-[#F5F7FA] mb-5">
                  Request a free consultation
                </h2>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#B4BBD0] mb-1.5"
                      >
                        Full name <span className="text-[#FF941F]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        className="w-full rounded-xl bg-[#070816] border border-[#3A2E8A] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder-[#B4BBD0]/50 focus:border-[#FF941F] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-400" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-whatsapp"
                        className="block text-xs font-medium text-[#B4BBD0] mb-1.5"
                      >
                        WhatsApp number (10-digit) <span className="text-[#FF941F]">*</span>
                      </label>
                      <input
                        id="contact-whatsapp"
                        type="tel"
                        inputMode="tel"
                        required
                        value={whatsapp}
                        onChange={(e) => {
                          setWhatsapp(e.target.value);
                          if (errors.whatsapp)
                            setErrors((p) => ({ ...p, whatsapp: undefined }));
                        }}
                        placeholder="+91 98765 43210"
                        aria-invalid={Boolean(errors.whatsapp)}
                        className="w-full rounded-xl bg-[#070816] border border-[#3A2E8A] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder-[#B4BBD0]/50 focus:border-[#FF941F] focus:outline-none"
                      />
                      {errors.whatsapp && (
                        <p className="mt-1 text-xs text-rose-400" role="alert">
                          {errors.whatsapp}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#B4BBD0] mb-1.5"
                      >
                        Email address (optional)
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email)
                            setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full rounded-xl bg-[#070816] border border-[#3A2E8A] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder-[#B4BBD0]/50 focus:border-[#FF941F] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-400" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-medium text-[#B4BBD0] mb-1.5"
                      >
                        Service interested in
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl bg-[#070816] border border-[#3A2E8A] px-3.5 py-2.5 text-sm text-[#F5F7FA] focus:border-[#FF941F] focus:outline-none"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#0E1030]">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#B4BBD0] mb-1.5"
                    >
                      Project details / Message <span className="text-[#FF941F]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message)
                          setErrors((p) => ({ ...p, message: undefined }));
                      }}
                      placeholder="Tell us about your business, goals, and timeline..."
                      aria-invalid={Boolean(errors.message)}
                      className="w-full rounded-xl bg-[#070816] border border-[#3A2E8A] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder-[#B4BBD0]/50 focus:border-[#FF941F] focus:outline-none resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-400" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Button type="submit" variant="accent">
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Send on WhatsApp
                    </Button>

                    {hasTelegram && (
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={handleTelegramFallback}
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        Send on Telegram
                      </Button>
                    )}

                    <Button
                      type="button"
                      variant="secondary"
                      onClick={handleEmailFallback}
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      Send by Email
                    </Button>
                  </div>

                  {submitted && (
                    <div
                      role="status"
                      className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3.5 flex items-start gap-2.5 text-xs text-emerald-200"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <p>
                        Your prefilled consultation message is ready. Complete sending
                        it in the opened app and our team will respond promptly.
                      </p>
                    </div>
                  )}
                </form>
              </Card>
            </div>

            {/* Direct Contact Details Card (no embedded map) */}
            <div className="lg:col-span-5 space-y-6">
              <Card className="space-y-5">
                <h2 className="font-heading text-xl font-bold text-[#F5F7FA]">
                  Direct contact channels
                </h2>

                <div className="space-y-4 text-sm">
                  {SITE.phone && (
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#1C1654] border border-[#3A2E8A] flex items-center justify-center text-[#FF941F] shrink-0">
                        <Phone className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs text-[#B4BBD0]">Phone</p>
                        <a
                          href={phoneHref()}
                          className="font-semibold text-[#F5F7FA] hover:text-[#FFB35C] transition-colors"
                        >
                          {SITE.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {SITE.email && (
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#1C1654] border border-[#3A2E8A] flex items-center justify-center text-[#FF941F] shrink-0">
                        <Mail className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs text-[#B4BBD0]">Email</p>
                        <a
                          href={`mailto:${SITE.email}`}
                          className="font-semibold text-[#F5F7FA] hover:text-[#FFB35C] transition-colors break-all"
                        >
                          {SITE.email}
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1C1654] border border-[#3A2E8A] flex items-center justify-center text-[#25D366] shrink-0">
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-[#B4BBD0]">WhatsApp</p>
                      <a
                        href={whatsappLink(
                          `Hi ${SITE.name}, I want to know more about your services.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#FFB35C] hover:underline"
                      >
                        Start WhatsApp Chat
                      </a>
                    </div>
                  </div>

                  {hasTelegram && (
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#1C1654] border border-[#3A2E8A] flex items-center justify-center text-[#38BDF8] shrink-0">
                        <Send className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs text-[#B4BBD0]">Telegram</p>
                        <a
                          href={telegramLink(
                            `Hi ${SITE.name}, I want to know more about your services.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#F5F7FA] hover:text-[#FFB35C]"
                        >
                          @{SITE.telegramUsername.replace(/^@/, '')}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {socials.length > 0 && (
                  <div className="pt-4 border-t border-[#3A2E8A]/45">
                    <p className="text-xs font-medium text-[#B4BBD0] mb-3">
                      Follow {SITE.name}
                    </p>
                    <div className="flex items-center gap-3">
                      {socials.map((s) => {
                        const Icon = s.icon;
                        return (
                          <a
                            key={s.label}
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={s.label}
                            className="w-10 h-10 rounded-full bg-[#070816] border border-[#3A2E8A] inline-flex items-center justify-center text-[#B4BBD0] hover:border-[#FF941F] hover:text-[#FFB35C] transition-colors"
                          >
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
