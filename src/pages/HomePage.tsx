import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { SITE } from '../config/site';
import { WEBSITE_PRICING } from '../data/pricing';
import {
  HOME_SERVICE_CARDS,
  HOW_IT_WORKS_STEPS,
  PORTFOLIO_PLACEHOLDERS,
  TRUST_POINTS,
} from '../data/siteContent';
import { whatsappLink } from '../lib/contact';
import { formatINR } from '../lib/format';
import { SeoMeta } from '../components/global/SeoMeta';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ServiceCard } from '../components/ui/ServiceCard';

const PLATFORM_STRIP_ITEMS = [
  'Google Ads',
  'Meta Ads',
  'Instagram',
  'YouTube',
  'Email',
  'AI Video',
];

const MINI_CALC_LINKS = [
  { label: 'Website Estimator', to: '/services/website-development' },
  { label: 'Ads Budget', to: '/services/google-meta-ads' },
  { label: 'Email Marketing', to: '/services/email-marketing' },
  { label: 'Content Marketing', to: '/services/content-marketing' },
];

const SAMPLE_ESTIMATE_LINES = [
  { label: 'Basic website', amount: 6000 },
  { label: 'Modern design', amount: 1500 },
  { label: 'Appointment request', amount: 1500 },
  { label: 'Google Maps', amount: 300 },
];

export function HomePage() {
  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SeoMeta
        title={`${SITE.name} — Full-Service Digital Marketing Agency in India`}
        description="Websites, Google & Meta ads, email, content and social media for small businesses, startups and growing brands. Calculate a transparent estimate online."
        path="/"
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24">
        {/* Radial purple/pink glow background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#7C3AED]/25 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-[#DB2777]/15 blur-[120px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Hero Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#241918] border border-[#FF941F]/40 text-xs font-semibold text-[#FFB35C]">
                Full-service Digital Marketing Agency · India
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-[#F5F7FA] leading-[1.12]">
                Grow your business digitally with{' '}
                <span className="text-gradient">NEXAVORA</span>
              </h1>

              <p className="text-base sm:text-lg text-[#B4BBD0] leading-relaxed max-w-xl">
                Websites, ads, email, content and social media for small businesses,
                startups and growing brands. Pick your services, see a clear estimate,
                then talk to our team.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Button to="/calculators" variant="accent">
                  Calculate Your Estimate
                </Button>
                <Button type="button" variant="secondary" onClick={scrollToServices}>
                  Explore Services
                </Button>
              </div>

              {/* Three tick points */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-3 text-xs sm:text-sm text-[#F5F7FA]/90">
                {[
                  'Data-Driven Strategy',
                  'Clear Pricing',
                  'Dedicated Support',
                ].map((point) => (
                  <div key={point} className="inline-flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#A78BFA] via-[#F472B6] to-[#FFA94D] inline-flex items-center justify-center text-[#070816]">
                      <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Right Illustration: Laptop SVG + 4 Floating Cards */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg py-8 px-4 sm:px-8">
                {/* Glow behind laptop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#7C3AED]/30 via-[#DB2777]/25 to-[#FF941F]/20 blur-3xl"
                />

                {/* SVG Laptop with Growth Bar Chart & Upward Orange Arrow */}
                <div className="relative z-10">
                  <svg
                    viewBox="0 0 520 360"
                    role="img"
                    aria-label="Laptop displaying business growth bar chart with an upward trend arrow"
                    className="w-full h-auto drop-shadow-[0_24px_48px_rgba(124,58,237,0.3)]"
                  >
                    <defs>
                      <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F472B6" />
                        <stop offset="55%" stopColor="#A855F7" />
                        <stop offset="100%" stopColor="#6D28D9" />
                      </linearGradient>
                      <linearGradient id="arrowGrad" x1="0" y1="1" x2="1" y2="0">
                        <stop offset="0%" stopColor="#F472B6" />
                        <stop offset="55%" stopColor="#FF941F" />
                        <stop offset="100%" stopColor="#FFB35C" />
                      </linearGradient>
                      <linearGradient id="screenBg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#151142" />
                        <stop offset="100%" stopColor="#090A22" />
                      </linearGradient>
                    </defs>

                    {/* Base shadow ellipse */}
                    <ellipse
                      cx="260"
                      cy="335"
                      rx="185"
                      ry="14"
                      fill="#1B1452"
                      opacity="0.7"
                    />

                    {/* Laptop Screen Frame */}
                    <rect
                      x="85"
                      y="55"
                      width="350"
                      height="225"
                      rx="16"
                      fill="url(#screenBg)"
                      stroke="#5B46C6"
                      strokeWidth="3"
                    />

                    {/* Subtle Grid Lines */}
                    <line x1="120" y1="115" x2="400" y2="115" stroke="#282064" strokeWidth="1" />
                    <line x1="120" y1="165" x2="400" y2="165" stroke="#282064" strokeWidth="1" />
                    <line x1="120" y1="215" x2="400" y2="215" stroke="#282064" strokeWidth="1" />

                    {/* Growth Bars */}
                    <rect x="145" y="195" width="36" height="55" rx="7" fill="url(#barGrad)" opacity="0.85" />
                    <rect x="205" y="170" width="36" height="80" rx="7" fill="url(#barGrad)" opacity="0.9" />
                    <rect x="265" y="140" width="36" height="110" rx="7" fill="url(#barGrad)" opacity="0.95" />
                    <rect x="325" y="105" width="36" height="145" rx="7" fill="url(#barGrad)" />

                    {/* Upward Trend Line & Orange Arrow */}
                    <path
                      d="M 140 182 L 210 142 L 260 156 L 385 52"
                      fill="none"
                      stroke="url(#arrowGrad)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <polygon points="396,42 365,48 386,73" fill="#FF941F" />

                    {/* Laptop Keyboard Deck */}
                    <path
                      d="M 55 284 L 465 284 L 448 300 L 72 300 Z"
                      fill="#2B2270"
                      stroke="#4C3DB5"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>

                {/* Floating Card 1: Web Design / Stand Out */}
                <div className="animate-float-slow sm:absolute sm:top-2 sm:left-0 z-20 mb-2.5 sm:mb-0">
                  <div className="rounded-2xl bg-[#0E1030]/95 backdrop-blur-md border border-[#3A2E8A] px-4 py-2.5 shadow-card">
                    <p className="font-heading text-xs sm:text-sm font-bold text-[#F5F7FA]">
                      Web Design
                    </p>
                    <p className="text-[11px] text-[#B4BBD0]">Stand Out</p>
                  </div>
                </div>

                {/* Floating Card 2: Social Media / Grow Faster */}
                <div className="animate-float-delayed sm:absolute sm:top-0 sm:right-0 z-20 mb-2.5 sm:mb-0">
                  <div className="rounded-2xl bg-[#0E1030]/95 backdrop-blur-md border border-[#3A2E8A] px-4 py-2.5 shadow-card">
                    <p className="font-heading text-xs sm:text-sm font-bold text-[#F5F7FA]">
                      Social Media
                    </p>
                    <p className="text-[11px] text-[#B4BBD0]">Grow Faster</p>
                  </div>
                </div>

                {/* Floating Card 3: SEO / Coming Soon */}
                <div className="animate-float-delayed sm:absolute sm:bottom-8 sm:left-1 z-20 mb-2.5 sm:mb-0">
                  <div className="rounded-2xl bg-[#0E1030]/95 backdrop-blur-md border border-dashed border-[#3A2E8A] px-4 py-2.5 shadow-card">
                    <p className="font-heading text-xs sm:text-sm font-bold text-[#F5F7FA]">
                      SEO
                    </p>
                    <p className="text-[11px] text-[#FFB35C]">Coming Soon</p>
                  </div>
                </div>

                {/* Floating Card 4: Email Marketing / Get More Leads */}
                <div className="animate-float-slow sm:absolute sm:bottom-10 sm:right-0 z-20">
                  <div className="rounded-2xl bg-[#0E1030]/95 backdrop-blur-md border border-[#3A2E8A] px-4 py-2.5 shadow-card">
                    <p className="font-heading text-xs sm:text-sm font-bold text-[#F5F7FA]">
                      Email Marketing
                    </p>
                    <p className="text-[11px] text-[#B4BBD0]">Get More Leads</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PLATFORM STRIP */}
      <section
        aria-label="Supported Platforms"
        className="bg-[#0A0B24] border-y border-[#3A2E8A]/35 py-5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-12 gap-y-3 text-sm sm:text-base font-semibold text-[#B4BBD0]/75">
            {PLATFORM_STRIP_ITEMS.map((platform) => (
              <li key={platform}>{platform}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section id="services" className="py-16 sm:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Services"
            title={
              <>
                Complete <span className="text-gradient">Digital Marketing</span>{' '}
                Solutions
              </>
            }
            subtitle="Choose one service or combine them in a single plan."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOME_SERVICE_CARDS.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. CALCULATORS SECTION */}
      <section className="py-16 sm:py-24 bg-[#0A0B24] border-y border-[#3A2E8A]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left text & mini links */}
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                align="left"
                eyebrow="Budget Calculators"
                title={
                  <>
                    See your estimate{' '}
                    <span className="text-gradient">before you enquire</span>
                  </>
                }
                subtitle="Select services, set quantities and watch the estimate update. Ad spend always stays separate from service fees."
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {MINI_CALC_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="rounded-2xl bg-[#0E1030] border border-[#3A2E8A] px-4 py-3.5 text-sm font-medium text-[#F5F7FA] flex items-center justify-between hover:border-[#FF941F] hover:-translate-y-0.5 transition-all"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#FFB35C]" aria-hidden="true" />
                  </Link>
                ))}
              </div>

              <div>
                <Button to="/calculators" variant="primary">
                  Open Calculators
                </Button>
              </div>
            </div>

            {/* Right live-looking Sample Estimate card */}
            <div className="lg:col-span-6">
              <Card className="max-w-lg mx-auto lg:ml-auto">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    Sample Estimate
                  </h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#2B1D14] text-[#FFB35C] border border-[#FF941F]/40">
                    Illustrative
                  </span>
                </div>

                <div className="divide-y divide-[#3A2E8A]/45 border-y border-[#3A2E8A]/45">
                  {SAMPLE_ESTIMATE_LINES.map((line) => (
                    <div
                      key={line.label}
                      className="py-3 flex items-center justify-between text-sm"
                    >
                      <span className="text-[#B4BBD0]">{line.label}</span>
                      <span className="font-semibold text-[#F5F7FA]">
                        {formatINR(line.amount)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl bg-[#1D1856]/90 border border-[#4C3DB5] px-4 py-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#F5F7FA]">
                    Estimated total
                  </span>
                  <span className="font-heading text-2xl font-bold text-[#FFB35C]">
                    {formatINR(9300)}
                  </span>
                </div>

                <p className="mt-3.5 text-xs text-[#B4BBD0]">
                  Final quote is confirmed after scope review.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WEBSITE PLANS */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Website Plans"
            title={
              <>
                Three levels,{' '}
                <span className="text-gradient">matched to your project</span>
              </>
            }
            subtitle="Illustrative starting prices. Final quote after scope review."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {WEBSITE_PRICING.plans.map((plan) => (
              <Link
                key={plan.level}
                to="/services/website-development"
                className="block h-full group focus:outline-none rounded-[20px]"
              >
                <Card hoverable className="h-full flex flex-col justify-between">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#FF941F]">
                      {plan.name}
                    </p>
                    <p className="font-heading text-3xl font-bold text-[#F5F7FA]">
                      {plan.priceRange}
                    </p>
                    <p className="text-sm text-[#B4BBD0] leading-relaxed">
                      {plan.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#3A2E8A]/40">
                    <p className="text-xs text-[#B4BBD0]/90">{plan.skills}</p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section className="py-16 sm:py-24 bg-[#0A0B24] border-y border-[#3A2E8A]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            title={
              <>
                A simple <span className="text-gradient">4-step</span> process
              </>
            }
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <Card key={step.number} hoverable>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1C1654] border border-[#3A2E8A] text-xs font-bold text-[#A78BFA] mb-5">
                  {step.number}
                </span>
                <h3 className="font-heading text-lg font-bold text-[#F5F7FA] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#B4BBD0] leading-relaxed">
                  {step.description}
                </p>
              </Card>
            ))}
          </div>

          {/* 4 Trust Points */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
            {TRUST_POINTS.map((tp) => (
              <div
                key={tp.title}
                className="border-l-2 border-[#FF941F] pl-4 py-1"
              >
                <h4 className="font-heading text-sm font-bold text-[#F5F7FA]">
                  {tp.title}
                </h4>
                <p className="text-xs text-[#B4BBD0] mt-1">{tp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PORTFOLIO (PLACEHOLDER TILES) */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF941F] mb-2">
                Our Work
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F5F7FA]">
                Portfolio
              </h2>
            </div>

            {/* Owner note badge */}
            <span className="inline-flex self-start sm:self-auto items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#2B1D14] text-[#FFB35C] border border-[#FF941F]/40">
              Demo placeholders · add real projects
            </span>
          </div>

          {/* TODO: Replace PORTFOLIO_PLACEHOLDERS in src/data/siteContent.ts with real client projects once ready. Do not invent client names or fake metrics. */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PORTFOLIO_PLACEHOLDERS.map((tile) => (
              <Card
                key={tile.id}
                hoverable
                className="min-h-[180px] flex flex-col items-center justify-center text-center"
              >
                <p className="font-heading text-base font-semibold text-[#F5F7FA]">
                  {tile.title}
                </p>
                <p className="text-xs text-[#B4BBD0] mt-1">{tile.category}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA BANNER */}
      <section className="pb-20 pt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[24px] bg-cta-banner p-8 sm:p-12 lg:p-14 shadow-purpleGlow relative overflow-hidden">
            <div className="relative z-10 max-w-2xl space-y-5">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
                Ready to grow your business online?
              </h2>
              <p className="text-base text-white/90 leading-relaxed">
                Share your goal, audience and budget. We will reply with a clear plan.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Button to="/contact" variant="white">
                  Get Free Consultation
                </Button>
                <Button
                  href={whatsappLink(
                    `Hi ${SITE.name}, I would like to discuss growing my business online.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlineWhite"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp Enquiry
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
