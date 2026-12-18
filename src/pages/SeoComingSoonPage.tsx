import React, { useState } from 'react';
import { CheckCircle2, Search, FileSearch, BarChart3, Sparkles } from 'lucide-react';
import { SITE } from '../config/site';
import { whatsappLink } from '../lib/contact';
import { validateIndianPhone } from '../lib/format';
import { SeoMeta } from '../components/global/SeoMeta';
import { Breadcrumb } from '../components/global/Breadcrumb';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const SEO_TOPICS = [
  {
    icon: Search,
    title: 'Keyword research',
    description: 'Discovering high-intent search queries your customers actually type on Google.',
  },
  {
    icon: FileSearch,
    title: 'On-page SEO',
    description: 'Structuring titles, meta tags, headings, internal links, and page technical health.',
  },
  {
    icon: Sparkles,
    title: 'Content optimization',
    description: 'Refining service pages and articles so they answer user intent clearly.',
  },
  {
    icon: BarChart3,
    title: 'Reporting',
    description: 'Clear monthly search visibility, impressions, and click tracking.',
  },
];

export function SeoComingSoonPage() {
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [errors, setErrors] = useState<{ fullName?: string; whatsapp?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { fullName?: string; whatsapp?: string } = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const phoneCheck = validateIndianPhone(whatsapp);
    if (!phoneCheck.isValid) {
      nextErrors.whatsapp = phoneCheck.error || 'Enter a valid 10-digit WhatsApp number.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const message = [
      'Please notify me when NEXAVORA SEO services launch.',
      '',
      `Name: ${fullName.trim()}`,
      `WhatsApp: +91 ${phoneCheck.normalized10}`,
    ].join('\n');

    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <>
      <SeoMeta
        title="SEO Services (Coming Soon)"
        description="NEXAVORA SEO services are launching soon — covering keyword research, on-page SEO, content optimization, and transparent reporting."
        path="/services/seo"
      />

      <section className="relative overflow-hidden py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-[480px] h-[480px] rounded-full bg-[#7C3AED]/20 blur-[130px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/#services' },
              { label: 'SEO' },
            ]}
          />

          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF941F]">
              SEO Services
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F5F7FA] leading-tight">
              Rank higher on Google.{' '}
              <span className="text-gradient">Coming soon.</span>
            </h1>
            <p className="text-base text-[#B4BBD0] leading-relaxed">
              We are preparing our SEO services. Leave your details and we will
              message you at launch.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Notify Me Card */}
            <div className="lg:col-span-5">
              <Card>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#2B1D14] text-[#FFB35C] border border-[#FF941F]/40 mb-4">
                  Coming Soon
                </span>
                <h2 className="font-heading text-xl font-bold text-[#F5F7FA] mb-5">
                  Get notified at launch
                </h2>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="seo-name"
                      className="block text-xs font-medium text-[#B4BBD0] mb-1.5"
                    >
                      Full name <span className="text-[#FF941F]">*</span>
                    </label>
                    <input
                      id="seo-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName)
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full rounded-xl bg-[#070816] border border-[#3A2E8A] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder-[#B4BBD0]/50 focus:border-[#FF941F] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-400" role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="seo-whatsapp"
                      className="block text-xs font-medium text-[#B4BBD0] mb-1.5"
                    >
                      WhatsApp number <span className="text-[#FF941F]">*</span>
                    </label>
                    <input
                      id="seo-whatsapp"
                      type="tel"
                      inputMode="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => {
                        setWhatsapp(e.target.value);
                        if (errors.whatsapp)
                          setErrors((prev) => ({ ...prev, whatsapp: undefined }));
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

                  <Button type="submit" variant="primary" className="w-full">
                    Notify Me
                  </Button>

                  {submitted && (
                    <div
                      role="status"
                      className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3 flex items-start gap-2.5 text-xs text-emerald-200"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <p>
                        WhatsApp opened with your launch notification request for{' '}
                        {SITE.name} SEO services.
                      </p>
                    </div>
                  )}
                </form>
              </Card>
            </div>

            {/* What SEO will cover */}
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-heading text-xl font-bold text-[#F5F7FA]">
                What our SEO service will cover
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SEO_TOPICS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Card key={item.title} className="p-5">
                      <div className="w-10 h-10 rounded-full bg-[#1C1654] border border-[#3A2E8A] flex items-center justify-center text-[#A78BFA] mb-3.5">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading text-base font-bold text-[#F5F7FA] mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#B4BBD0] leading-relaxed">
                        {item.description}
                      </p>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
