import { useMemo, useState } from 'react';
import { ChevronDown, RotateCcw } from 'lucide-react';
import { SITE } from '../config/site';
import { DM_BUDGET_PRICING } from '../data/pricing';
import { formatINR } from '../lib/format';
import { SeoMeta } from '../components/global/SeoMeta';
import { Breadcrumb } from '../components/global/Breadcrumb';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { QuantityInput } from '../components/ui/QuantityInput';
import { EstimateCard, type EstimateLineItem } from '../components/ui/EstimateCard';
import type { EnquiryCustomerDetails } from '../components/ui/EnquiryForm';
import { cn } from '../lib/cn';

export function DigitalMarketingBudgetPage() {
  // Collapsible block state
  const [openBlocks, setOpenBlocks] = useState({
    social: true,
    paid: true,
    video: true,
  });

  // 1. Social Media Marketing (default: 2 platforms + 4 posts/wk = 16 monthly posts = ₹3,000)
  const [socialPlatforms, setSocialPlatforms] = useState<string[]>([
    'Instagram',
    'Facebook',
  ]);
  const [socialFormats, setSocialFormats] = useState<string[]>([
    'Graphics',
    'Reels / Videos',
  ]);
  const [postsPerWeek, setPostsPerWeek] = useState<number>(4);
  const [accountMgmt, setAccountMgmt] = useState<string[]>([
    'Content Calendar',
    'Content Publishing',
    'Monthly Performance Report',
  ]);

  // 2. Paid Advertising (default: 3 channels = ₹1,500 management fee, ₹3,000 separate ad budget)
  const [paidChannels, setPaidChannels] = useState<string[]>([
    'Facebook',
    'Instagram',
    'Google',
  ]);
  const [paidServices, setPaidServices] = useState<string[]>([
    'Campaign Setup',
    'Campaign Management',
    'Performance Reports',
  ]);
  const [customerAdBudget, setCustomerAdBudget] = useState<number>(3000);

  // 3. AI Video Ads (₹60 / second)
  const [durationMode, setDurationMode] = useState<number | 'custom'>(35);
  const [customSeconds, setCustomSeconds] = useState<number>(30);
  const [videoQty, setVideoQty] = useState<number>(1);

  const toggleItem = (
    val: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter((prev) =>
      prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]
    );
  };

  const toggleBlock = (key: 'social' | 'paid' | 'video') => {
    setOpenBlocks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleClearAll = () => {
    setSocialPlatforms([]);
    setSocialFormats([]);
    setPostsPerWeek(0);
    setAccountMgmt([]);
    setPaidChannels([]);
    setPaidServices([]);
    setCustomerAdBudget(0);
    setVideoQty(0);
  };

  // Calculations
  const monthlyPosts = postsPerWeek * DM_BUDGET_PRICING.social.weeksPerMonth;
  const socialFee =
    socialPlatforms.length * DM_BUDGET_PRICING.social.pricePerPlatform +
    monthlyPosts * DM_BUDGET_PRICING.social.pricePerMonthlyPost;

  const paidMgmtFee =
    paidChannels.length * DM_BUDGET_PRICING.paidAds.managementFeePerChannel;

  const activeVideoSeconds =
    durationMode === 'custom'
      ? Math.max(0, Math.round(customSeconds) || 0)
      : durationMode;

  const aiVideoFee =
    activeVideoSeconds *
    DM_BUDGET_PRICING.aiVideo.pricePerSecond *
    Math.max(0, videoQty);

  const totalServiceFee = socialFee + paidMgmtFee + aiVideoFee;
  const safeCustomerAdBudget = Math.max(0, Math.round(customerAdBudget) || 0);
  const totalCustomerBudget = totalServiceFee + safeCustomerAdBudget;

  const lineItems = useMemo<EstimateLineItem[]>(() => {
    return [
      {
        id: 'social-fee',
        label: `Social Media (${socialPlatforms.length} platform${
          socialPlatforms.length === 1 ? '' : 's'
        }, ${monthlyPosts} posts/mo)`,
        valueText: formatINR(socialFee),
      },
      {
        id: 'paid-mgmt',
        label: `Paid Ads management fee (${paidChannels.length} channel${
          paidChannels.length === 1 ? '' : 's'
        })`,
        valueText: formatINR(paidMgmtFee),
      },
      {
        id: 'ai-video',
        label:
          videoQty > 0
            ? `AI Video Ads (${activeVideoSeconds}s × ₹60 × ${videoQty})`
            : 'AI Video Ads (0 videos)',
        valueText: formatINR(aiVideoFee),
      },
      {
        id: 'nexavora-service-total',
        label: `${SITE.name} total service fee`,
        valueText: formatINR(totalServiceFee),
        highlight: true,
      },
      {
        id: 'customer-ad-budget',
        label: 'Customer advertising budget (separate)',
        valueText: formatINR(safeCustomerAdBudget),
      },
    ];
  }, [
    socialPlatforms.length,
    monthlyPosts,
    socialFee,
    paidChannels.length,
    paidMgmtFee,
    videoQty,
    activeVideoSeconds,
    aiVideoFee,
    totalServiceFee,
    safeCustomerAdBudget,
  ]);

  const buildWhatsAppMessage = (customer: EnquiryCustomerDetails) => {
    const lines = [
      `Hi ${SITE.name}, I would like a Digital Marketing Budget quotation.`,
      '',
      `Customer: ${customer.fullName}`,
      `WhatsApp: ${customer.whatsapp}`,
      customer.businessName ? `Business: ${customer.businessName}` : null,
      '',
      '--- 1. Social Media Marketing ---',
      `Platforms (${socialPlatforms.length}): ${
        socialPlatforms.length > 0 ? socialPlatforms.join(', ') : 'None'
      }`,
      `Content Formats: ${
        socialFormats.length > 0 ? socialFormats.join(', ') : 'None'
      }`,
      `Posting Frequency: ${postsPerWeek}/week (${monthlyPosts}/month)`,
      `Account Management: ${
        accountMgmt.length > 0 ? accountMgmt.join(', ') : 'None'
      }`,
      `Social Media Fee: ${formatINR(socialFee)}`,
      '',
      '--- 2. Paid Advertising ---',
      `Channels (${paidChannels.length}): ${
        paidChannels.length > 0 ? paidChannels.join(', ') : 'None'
      }`,
      `Included Services: ${
        paidServices.length > 0 ? paidServices.join(', ') : 'None'
      }`,
      `Paid Ads Management Fee: ${formatINR(paidMgmtFee)}`,
      `Customer Advertising Budget (Separate): ${formatINR(safeCustomerAdBudget)}`,
      '',
      '--- 3. AI Video Ads ---',
      videoQty > 0
        ? `AI Videos: ${videoQty} × ${activeVideoSeconds} sec @ ₹60/sec = ${formatINR(
            aiVideoFee
          )}`
        : 'AI Videos: None (₹0)',
      '',
      '--- Budget Summary ---',
      `${SITE.name} Total Service Fee: ${formatINR(totalServiceFee)}`,
      `Customer Advertising Budget (Separate): ${formatINR(safeCustomerAdBudget)}`,
      `Total Estimated Customer Budget: ${formatINR(totalCustomerBudget)}`,
      customer.notes ? `\nNotes: ${customer.notes}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  };

  return (
    <>
      <SeoMeta
        title="Digital Marketing Budget Calculator — Social, Paid Ads & AI Video"
        description="Plan your monthly social media marketing, paid advertising management, separate ad budget, and AI video ads at ₹60/second."
        path="/services/digital-marketing-budget"
      />

      <section className="relative overflow-hidden py-10 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-[460px] h-[460px] rounded-full bg-[#7C3AED]/20 blur-[130px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/#services' },
              { label: 'Digital Marketing Budget' },
            ]}
          />

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF941F]">
                Digital Marketing Budget Calculator
              </p>
              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F5F7FA] leading-tight">
                Build a plan{' '}
                <span className="text-gradient">that fits your goals</span>
              </h1>
              <p className="text-base text-[#B4BBD0]">
                Select services, enter quantity, and see your budget. Ad spend
                always stays separate from service fees.
              </p>
            </div>

            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex self-start sm:self-auto items-center gap-1.5 text-xs font-medium text-[#B4BBD0] hover:text-[#FFB35C] px-3.5 py-2 rounded-full border border-[#3A2E8A] bg-[#0E1030]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Clear selections
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT 3 COLLAPSIBLE BLOCKS */}
            <div id="calculator-options" className="lg:col-span-7 space-y-6 scroll-mt-24">
              {/* BLOCK 1: SOCIAL MEDIA MARKETING */}
              <Card className="p-0 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleBlock('social')}
                  aria-expanded={openBlocks.social}
                  className="w-full p-6 flex items-center justify-between gap-4 text-left hover:bg-white/[0.02] transition-colors"
                >
                  <div>
                    <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                      1. Social Media Marketing
                    </h2>
                    <p className="text-xs text-[#B4BBD0] mt-0.5">
                      ₹500 per platform + ₹125 per monthly post · Current:{' '}
                      <span className="text-[#FFB35C] font-semibold">
                        {formatINR(socialFee)}
                      </span>
                    </p>
                  </div>
                  <ChevronDown
                    className={cn(
                      'w-5 h-5 text-[#B4BBD0] transition-transform',
                      openBlocks.social && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>

                {openBlocks.social && (
                  <div className="px-6 pb-6 pt-2 space-y-5 border-t border-[#3A2E8A]/40">
                    {/* Platforms */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B4BBD0]">
                        Platforms (₹500 each)
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {DM_BUDGET_PRICING.social.platforms.map((p) => (
                          <Chip
                            key={p}
                            selected={socialPlatforms.includes(p)}
                            onClick={() => toggleItem(p, setSocialPlatforms)}
                          >
                            {p}
                          </Chip>
                        ))}
                      </div>
                    </div>

                    {/* Content Formats */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B4BBD0]">
                        Content formats
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {DM_BUDGET_PRICING.social.formats.map((f) => (
                          <Chip
                            key={f}
                            selected={socialFormats.includes(f)}
                            onClick={() => toggleItem(f, setSocialFormats)}
                          >
                            {f}
                          </Chip>
                        ))}
                      </div>
                    </div>

                    {/* Posts per week stepper */}
                    <div className="rounded-2xl bg-[#070816]/70 border border-[#3A2E8A]/60 px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-[#F5F7FA]">
                          Posts per week
                        </p>
                        <p className="text-xs text-[#FFB35C]">
                          Monthly posts: {postsPerWeek} × 4 = {monthlyPosts} posts
                          ({formatINR(monthlyPosts * 125)})
                        </p>
                      </div>
                      <QuantityInput
                        value={postsPerWeek}
                        onChange={setPostsPerWeek}
                        min={0}
                        max={30}
                        label="posts per week"
                      />
                    </div>

                    {/* Account management checkboxes */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B4BBD0]">
                        Account management support
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {DM_BUDGET_PRICING.social.accountManagement.map((item) => {
                          const checked = accountMgmt.includes(item);
                          return (
                            <label
                              key={item}
                              className="rounded-xl border border-[#3A2E8A]/60 bg-[#070816]/50 px-3.5 py-2.5 flex items-center gap-2.5 text-xs sm:text-sm text-[#F5F7FA] cursor-pointer hover:border-[#FF941F]/60"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleItem(item, setAccountMgmt)}
                                className="w-4 h-4 rounded border-[#3A2E8A] bg-[#070816] accent-[#DB2777]"
                              />
                              <span>{item}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </Card>

              {/* BLOCK 2: PAID ADVERTISING */}
              <Card className="p-0 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleBlock('paid')}
                  aria-expanded={openBlocks.paid}
                  className="w-full p-6 flex items-center justify-between gap-4 text-left hover:bg-white/[0.02] transition-colors"
                >
                  <div>
                    <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                      2. Paid Advertising
                    </h2>
                    <p className="text-xs text-[#B4BBD0] mt-0.5">
                      Management fee ₹500/channel ({formatINR(paidMgmtFee)}) · Ad
                      budget separate ({formatINR(safeCustomerAdBudget)})
                    </p>
                  </div>
                  <ChevronDown
                    className={cn(
                      'w-5 h-5 text-[#B4BBD0] transition-transform',
                      openBlocks.paid && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>

                {openBlocks.paid && (
                  <div className="px-6 pb-6 pt-2 space-y-5 border-t border-[#3A2E8A]/40">
                    {/* Channels */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B4BBD0]">
                        Advertising channels (₹500 management fee each)
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {DM_BUDGET_PRICING.paidAds.channels.map((ch) => (
                          <Chip
                            key={ch}
                            selected={paidChannels.includes(ch)}
                            onClick={() => toggleItem(ch, setPaidChannels)}
                          >
                            {ch}
                          </Chip>
                        ))}
                      </div>
                    </div>

                    {/* Services */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B4BBD0]">
                        Services needed
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {DM_BUDGET_PRICING.paidAds.services.map((srv) => (
                          <Chip
                            key={srv}
                            selected={paidServices.includes(srv)}
                            onClick={() => toggleItem(srv, setPaidServices)}
                          >
                            {srv}
                          </Chip>
                        ))}
                      </div>
                    </div>

                    {/* Separate Customer Advertising Budget */}
                    <div className="rounded-2xl bg-[#070816]/80 border border-[#3A2E8A] p-4 space-y-2">
                      <label
                        htmlFor="customer-ad-budget-input"
                        className="block text-sm font-semibold text-[#F5F7FA]"
                      >
                        Your advertising budget (₹) — paid to ad platforms
                      </label>
                      <p className="text-xs text-[#B4BBD0]">
                        Kept separate from {SITE.name} service fees. Enter 0 if you
                        are not running paid ads yet.
                      </p>
                      <div className="relative max-w-xs pt-1">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-[#B4BBD0]">
                          ₹
                        </span>
                        <input
                          id="customer-ad-budget-input"
                          type="number"
                          inputMode="numeric"
                          min={0}
                          step={500}
                          value={safeCustomerAdBudget}
                          onChange={(e) => {
                            const val = parseInt(e.target.value, 10);
                            setCustomerAdBudget(
                              Number.isNaN(val) ? 0 : Math.max(0, val)
                            );
                          }}
                          className="w-full rounded-xl bg-[#0E1030] border border-[#3A2E8A] pl-8 pr-3.5 py-2.5 text-sm font-bold text-[#FFB35C] focus:border-[#FF941F] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </Card>

              {/* BLOCK 3: AI VIDEO ADS */}
              <Card id="ai-video" className="p-0 overflow-hidden scroll-mt-24">
                <button
                  type="button"
                  onClick={() => toggleBlock('video')}
                  aria-expanded={openBlocks.video}
                  className="w-full p-6 flex items-center justify-between gap-4 text-left hover:bg-white/[0.02] transition-colors"
                >
                  <div>
                    <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                      3. AI Video Ads
                    </h2>
                    <p className="text-xs text-[#B4BBD0] mt-0.5">
                      ₹60 per second · Current:{' '}
                      <span className="text-[#FFB35C] font-semibold">
                        {formatINR(aiVideoFee)}
                      </span>
                    </p>
                  </div>
                  <ChevronDown
                    className={cn(
                      'w-5 h-5 text-[#B4BBD0] transition-transform',
                      openBlocks.video && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>

                {openBlocks.video && (
                  <div className="px-6 pb-6 pt-2 space-y-5 border-t border-[#3A2E8A]/40">
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B4BBD0]">
                        Video duration (₹60 / second)
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {DM_BUDGET_PRICING.aiVideo.durationChips.map((sec) => (
                          <Chip
                            key={sec}
                            selected={durationMode === sec}
                            sublabel={`· ${formatINR(sec * 60)}`}
                            onClick={() => setDurationMode(sec)}
                          >
                            {sec} sec
                          </Chip>
                        ))}
                        <Chip
                          selected={durationMode === 'custom'}
                          onClick={() => setDurationMode('custom')}
                        >
                          Custom seconds
                        </Chip>
                      </div>
                    </div>

                    {durationMode === 'custom' && (
                      <div className="max-w-xs">
                        <label
                          htmlFor="custom-ai-seconds"
                          className="block text-xs font-medium text-[#B4BBD0] mb-1.5"
                        >
                          Enter custom duration (seconds)
                        </label>
                        <input
                          id="custom-ai-seconds"
                          type="number"
                          inputMode="numeric"
                          min={1}
                          max={600}
                          value={customSeconds}
                          onChange={(e) => {
                            const val = parseInt(e.target.value, 10);
                            setCustomSeconds(
                              Number.isNaN(val) ? 0 : Math.max(0, Math.min(600, val))
                            );
                          }}
                          className="w-full rounded-xl bg-[#070816] border border-[#3A2E8A] px-3.5 py-2 text-sm font-semibold text-[#F5F7FA] focus:border-[#FF941F] focus:outline-none"
                        />
                      </div>
                    )}

                    <div className="rounded-2xl bg-[#070816]/70 border border-[#3A2E8A]/60 px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-[#F5F7FA]">
                          Number of AI video ads
                        </p>
                        <p className="text-xs text-[#B4BBD0]">
                          {activeVideoSeconds} sec × ₹60 × {videoQty} ={' '}
                          <span className="text-[#FFB35C] font-semibold">
                            {formatINR(aiVideoFee)}
                          </span>
                        </p>
                      </div>
                      <QuantityInput
                        value={videoQty}
                        onChange={setVideoQty}
                        min={0}
                        max={100}
                        label="AI video quantity"
                      />
                    </div>
                  </div>
                )}
              </Card>
            </div>

            {/* RIGHT STICKY SUMMARY CARD */}
            <div className="lg:col-span-5">
              <EstimateCard
                title="Budget summary"
                serviceName="Digital Marketing Budget"
                lineItems={lineItems}
                totalLabel="Total estimated customer budget"
                totalAmount={totalCustomerBudget}
                note="Illustrative estimate. Service fee and customer advertising budget are shown separately. Final price confirmed after consultation."
                submitLabel="Submit Enquiry"
                buildWhatsAppMessage={buildWhatsAppMessage}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
