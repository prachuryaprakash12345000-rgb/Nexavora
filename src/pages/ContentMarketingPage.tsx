import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SITE } from '../config/site';
import { CONTENT_PRICING, type VideoProductionType } from '../data/pricing';
import { formatINR } from '../lib/format';
import { SeoMeta } from '../components/global/SeoMeta';
import { Breadcrumb } from '../components/global/Breadcrumb';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { QuantityInput } from '../components/ui/QuantityInput';
import { EstimateCard, type EstimateLineItem } from '../components/ui/EstimateCard';
import type { EnquiryCustomerDetails } from '../components/ui/EnquiryForm';
import { cn } from '../lib/cn';

export function ContentMarketingPage() {
  const [selectedGoals, setSelectedGoals] = useState<string[]>([
    'Brand Awareness',
    'Generate Leads',
  ]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([
    'Instagram',
    'Facebook',
    'YouTube',
  ]);

  // Written quantities (default matches sample check: Blog 500w x1, Captions x4, Edu Post x4)
  const [writtenQty, setWrittenQty] = useState<Record<string, number>>({
    caption: 4,
    'edu-post': 4,
    'blog-500': 1,
  });

  // Graphic quantities
  const [graphicQty, setGraphicQty] = useState<Record<string, number>>({});

  // Additional services quantities (toggle items store 1 or 0, qty items store 0..N)
  const [additionalQty, setAdditionalQty] = useState<Record<string, number>>({
    strategy: 1,
    calendar: 1,
  });

  // Video section (default matches sample check: AI Reels 30s x4 + Text & Captions)
  const [videoFormats, setVideoFormats] = useState<string[]>(['Reels / Shorts']);
  const [videoProdType, setVideoProdType] = useState<VideoProductionType>('ai');
  const [videoDurationId, setVideoDurationId] = useState<string>('30s');
  const [videoQty, setVideoQty] = useState<number>(4);
  const [selectedVideoAddons, setSelectedVideoAddons] = useState<string[]>([
    'text-captions',
  ]);

  const toggleList = (
    val: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter((prev) =>
      prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]
    );
  };

  const handleClearAll = () => {
    setSelectedGoals([]);
    setSelectedPlatforms([]);
    setWrittenQty({});
    setGraphicQty({});
    setAdditionalQty({});
    setVideoFormats([]);
    setVideoQty(0);
    setSelectedVideoAddons([]);
  };

  const selectedDurationRow = useMemo(
    () =>
      CONTENT_PRICING.videoDurations.find((d) => d.id === videoDurationId) ??
      CONTENT_PRICING.videoDurations[1],
    [videoDurationId]
  );

  const selectedProdTypeLabel = useMemo(
    () =>
      CONTENT_PRICING.videoProductionTypes.find((p) => p.id === videoProdType)
        ?.label ?? 'AI Generated',
    [videoProdType]
  );

  // Compute line items & numeric total
  const { lineItems, totalAmount, hasCustomLongForm } = useMemo(() => {
    const items: EstimateLineItem[] = [];
    let runningTotal = 0;
    let customLongForm = false;

    // 1. Written
    CONTENT_PRICING.written.forEach((w) => {
      const qty = writtenQty[w.id] ?? 0;
      if (qty > 0) {
        const sub = qty * w.price;
        runningTotal += sub;
        items.push({
          id: `w-${w.id}`,
          label: `${w.label} (${qty} × ${formatINR(w.price)})`,
          valueText: formatINR(sub),
        });
      }
    });

    // 2. Graphic
    CONTENT_PRICING.graphic.forEach((g) => {
      const qty = graphicQty[g.id] ?? 0;
      if (qty > 0) {
        const sub = qty * g.price;
        runningTotal += sub;
        items.push({
          id: `g-${g.id}`,
          label: `${g.label} (${qty} × ${formatINR(g.price)})`,
          valueText: formatINR(sub),
        });
      }
    });

    // 3. Additional
    CONTENT_PRICING.additional.forEach((a) => {
      const qty = additionalQty[a.id] ?? 0;
      if (qty > 0) {
        const sub = qty * a.price;
        runningTotal += sub;
        items.push({
          id: `a-${a.id}`,
          label:
            a.mode === 'toggle'
              ? a.label
              : `${a.label} (${qty} × ${formatINR(a.price)})`,
          valueText: formatINR(sub),
        });
      }
    });

    // 4. Video production
    if (videoQty > 0) {
      if (selectedDurationRow.isLongForm) {
        customLongForm = true;
        items.push({
          id: 'video-longform',
          label: `${selectedProdTypeLabel} Video (${selectedDurationRow.label} × ${videoQty})`,
          valueText: 'Custom quotation',
          highlight: true,
        });
      } else {
        const unitPrice = selectedDurationRow.prices[videoProdType] ?? 0;
        const sub = unitPrice * videoQty;
        runningTotal += sub;
        items.push({
          id: 'video-main',
          label: `${selectedProdTypeLabel} Video ${selectedDurationRow.label} (${videoQty} × ${formatINR(unitPrice)})`,
          valueText: formatINR(sub),
        });
      }

      // Video Add-ons per video
      CONTENT_PRICING.videoAddons.forEach((addon) => {
        if (selectedVideoAddons.includes(addon.id)) {
          const sub = addon.price * videoQty;
          runningTotal += sub;
          items.push({
            id: `va-${addon.id}`,
            label: `${addon.label} (${videoQty} × ${
              addon.fromPrefix ? 'from ' : ''
            }${formatINR(addon.price)})`,
            valueText: `${addon.fromPrefix ? 'From ' : ''}${formatINR(sub)}`,
          });
        }
      });
    }

    return {
      lineItems: items,
      totalAmount: runningTotal,
      hasCustomLongForm: customLongForm,
    };
  }, [
    writtenQty,
    graphicQty,
    additionalQty,
    videoQty,
    selectedDurationRow,
    selectedProdTypeLabel,
    videoProdType,
    selectedVideoAddons,
  ]);

  const buildWhatsAppMessage = (customer: EnquiryCustomerDetails) => {
    const itemLines = lineItems.map(
      (li) => `• ${li.label}: ${li.valueText}`
    );

    const lines = [
      `Hi ${SITE.name}, I would like a Content Marketing quotation.`,
      '',
      `Customer: ${customer.fullName}`,
      `WhatsApp: ${customer.whatsapp}`,
      customer.businessName ? `Business: ${customer.businessName}` : null,
      '',
      `Goals: ${selectedGoals.length > 0 ? selectedGoals.join(', ') : 'Not specified'}`,
      `Platforms: ${
        selectedPlatforms.length > 0
          ? selectedPlatforms.join(', ')
          : 'Not specified'
      }`,
      videoQty > 0 && videoFormats.length > 0
        ? `Video Formats: ${videoFormats.join(', ')}`
        : null,
      '',
      '--- Selected Deliverables ---',
      ...(itemLines.length > 0 ? itemLines : ['No items selected yet']),
      '',
      `Illustrative Total: ${formatINR(totalAmount)}${
        hasCustomLongForm ? ' + Long-form video (Custom quotation)' : ''
      }`,
      '(Final quotation after complexity & scope review)',
      customer.notes ? `\nNotes: ${customer.notes}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  };

  return (
    <>
      <SeoMeta
        title="Content Marketing Package Builder"
        description="Build a tailored content marketing package combining written articles, social graphics, strategy, and AI/Manual/Hybrid video production."
        path="/services/content-marketing"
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
              { label: 'Content Marketing' },
            ]}
          />

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF941F]">
                Content Marketing
              </p>
              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F5F7FA] leading-tight">
                Content that{' '}
                <span className="text-gradient">attracts, engages</span> and
                converts
              </h1>
              <p className="text-base text-[#B4BBD0]">
                Create the right content, choose your platforms, and build a
                package around your business.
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
            {/* LEFT OPTIONS */}
            <div id="calculator-options" className="lg:col-span-7 space-y-6 scroll-mt-24">
              {/* 1. Business Goals */}
              <Card className="space-y-4">
                <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                  1. Business goals
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {CONTENT_PRICING.goals.map((goal) => (
                    <Chip
                      key={goal}
                      selected={selectedGoals.includes(goal)}
                      onClick={() => toggleList(goal, setSelectedGoals)}
                    >
                      {goal}
                    </Chip>
                  ))}
                </div>
              </Card>

              {/* 2. Platforms */}
              <Card className="space-y-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    2. Platforms
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    Choose where your customers spend time.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {CONTENT_PRICING.platforms.map((plat) => (
                    <Chip
                      key={plat}
                      selected={selectedPlatforms.includes(plat)}
                      onClick={() => toggleList(plat, setSelectedPlatforms)}
                    >
                      {plat}
                    </Chip>
                  ))}
                </div>
              </Card>

              {/* 3. Written Content */}
              <Card className="space-y-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    3. Written content
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    Proposed introductory rates. Adjust quantities per item.
                  </p>
                </div>

                <div className="divide-y divide-[#3A2E8A]/40">
                  {CONTENT_PRICING.written.map((item) => {
                    const qty = writtenQty[item.id] ?? 0;
                    return (
                      <div
                        key={item.id}
                        className="py-3 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#F5F7FA]">
                            {item.label}
                          </p>
                          <p className="text-xs text-[#B4BBD0]">
                            {formatINR(item.price)} / {item.unitLabel}
                          </p>
                        </div>
                        <QuantityInput
                          value={qty}
                          onChange={(val) =>
                            setWrittenQty((prev) => ({ ...prev, [item.id]: val }))
                          }
                          label={item.label}
                        />
                      </div>
                    );
                  })}
                </div>
              </Card>

              {/* 4. Graphic Content */}
              <Card className="space-y-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    4. Graphic content
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    Carousel designs are priced per slide.
                  </p>
                </div>

                <div className="divide-y divide-[#3A2E8A]/40">
                  {CONTENT_PRICING.graphic.map((item) => {
                    const qty = graphicQty[item.id] ?? 0;
                    return (
                      <div
                        key={item.id}
                        className="py-3 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#F5F7FA]">
                            {item.label}
                          </p>
                          <p className="text-xs text-[#B4BBD0]">
                            {formatINR(item.price)} / {item.unitLabel}
                          </p>
                        </div>
                        <QuantityInput
                          value={qty}
                          onChange={(val) =>
                            setGraphicQty((prev) => ({ ...prev, [item.id]: val }))
                          }
                          label={item.label}
                        />
                      </div>
                    );
                  })}
                </div>
              </Card>

              {/* 5. Additional Services */}
              <Card className="space-y-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    5. Additional services
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    Strategy, SEO optimization, publishing, proofreading and
                    reporting.
                  </p>
                </div>

                <div className="divide-y divide-[#3A2E8A]/40">
                  {CONTENT_PRICING.additional.map((srv) => {
                    const qty = additionalQty[srv.id] ?? 0;

                    if (srv.mode === 'toggle') {
                      const checked = qty > 0;
                      return (
                        <label
                          key={srv.id}
                          className="py-3 flex items-center justify-between gap-3 cursor-pointer group"
                        >
                          <span className="flex items-center gap-3 text-sm text-[#F5F7FA] group-hover:text-[#FFB35C] transition-colors">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                setAdditionalQty((prev) => ({
                                  ...prev,
                                  [srv.id]: checked ? 0 : 1,
                                }))
                              }
                              className="w-4 h-4 rounded border-[#3A2E8A] bg-[#070816] accent-[#DB2777]"
                            />
                            <span>
                              {srv.label}{' '}
                              <span className="text-xs text-[#B4BBD0]">
                                (per {srv.unitLabel})
                              </span>
                            </span>
                          </span>
                          <span className="text-sm font-semibold text-[#F5F7FA]">
                            {formatINR(srv.price)}
                          </span>
                        </label>
                      );
                    }

                    return (
                      <div
                        key={srv.id}
                        className="py-3 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#F5F7FA]">
                            {srv.label}
                          </p>
                          <p className="text-xs text-[#B4BBD0]">
                            {formatINR(srv.price)} / {srv.unitLabel}
                          </p>
                        </div>
                        <QuantityInput
                          value={qty}
                          onChange={(val) =>
                            setAdditionalQty((prev) => ({ ...prev, [srv.id]: val }))
                          }
                          label={srv.label}
                        />
                      </div>
                    );
                  })}
                </div>
              </Card>

              {/* 6. Video Production */}
              <Card className="space-y-5">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    6. Video production
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    Pick formats, production type (AI, Manual or Hybrid), duration,
                    quantity, and add-ons. Long-form 3–10 min is quoted separately.
                  </p>
                </div>

                {/* Video Format Chips */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B4BBD0]">
                    Video formats
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {CONTENT_PRICING.videoFormats.map((fmt) => (
                      <Chip
                        key={fmt}
                        selected={videoFormats.includes(fmt)}
                        onClick={() => toggleList(fmt, setVideoFormats)}
                      >
                        {fmt}
                      </Chip>
                    ))}
                  </div>
                </div>

                {/* Production Type */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B4BBD0]">
                    Production type
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {CONTENT_PRICING.videoProductionTypes.map((pt) => (
                      <Chip
                        key={pt.id}
                        selected={videoProdType === pt.id}
                        onClick={() => setVideoProdType(pt.id)}
                      >
                        {pt.label}
                      </Chip>
                    ))}
                  </div>
                </div>

                {/* Duration & Reference Price Table */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B4BBD0]">
                    Select duration (click any row)
                  </p>
                  <div className="overflow-x-auto rounded-2xl border border-[#3A2E8A]/60">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-[#070816] text-[#FF941F] text-xs">
                        <tr>
                          <th className="py-2.5 px-3 font-semibold">Duration</th>
                          <th className="py-2.5 px-3 font-semibold">AI</th>
                          <th className="py-2.5 px-3 font-semibold">Manual</th>
                          <th className="py-2.5 px-3 font-semibold">Hybrid</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#3A2E8A]/40">
                        {CONTENT_PRICING.videoDurations.map((row) => {
                          const isSelectedRow = videoDurationId === row.id;
                          return (
                            <tr
                              key={row.id}
                              onClick={() => setVideoDurationId(row.id)}
                              tabIndex={0}
                              role="button"
                              aria-pressed={isSelectedRow}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  setVideoDurationId(row.id);
                                }
                              }}
                              className={cn(
                                'cursor-pointer transition-colors',
                                isSelectedRow
                                  ? 'bg-[#211A5E] text-white'
                                  : 'hover:bg-[#151142]/70 text-[#B4BBD0]'
                              )}
                            >
                              <td className="py-2.5 px-3 font-medium text-[#F5F7FA]">
                                <span className="inline-flex items-center gap-2">
                                  <span
                                    className={cn(
                                      'w-2.5 h-2.5 rounded-full border',
                                      isSelectedRow
                                        ? 'bg-[#FF941F] border-[#FF941F]'
                                        : 'border-[#3A2E8A]'
                                    )}
                                  />
                                  {row.label}
                                </span>
                              </td>
                              {(['ai', 'manual', 'hybrid'] as const).map((col) => {
                                const val = row.prices[col];
                                const rangeStr = row.displayRanges?.[col];
                                return (
                                  <td
                                    key={col}
                                    className={cn(
                                      'py-2.5 px-3',
                                      videoProdType === col && isSelectedRow
                                        ? 'font-bold text-[#FFB35C]'
                                        : undefined
                                    )}
                                  >
                                    {val !== null
                                      ? formatINR(val)
                                      : rangeStr
                                        ? `${rangeStr} (Custom quotation)`
                                        : 'Custom quotation'}
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Video Quantity */}
                <div className="flex items-center justify-between gap-4 rounded-2xl bg-[#070816]/70 border border-[#3A2E8A]/60 px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-[#F5F7FA]">
                      Number of videos ({selectedDurationRow.label})
                    </p>
                    <p className="text-xs text-[#B4BBD0]">
                      {selectedDurationRow.isLongForm
                        ? 'Long-form (3–10 min) listed as Custom quotation'
                        : `${selectedProdTypeLabel} · ${formatINR(
                            selectedDurationRow.prices[videoProdType] ?? 0
                          )} per video`}
                    </p>
                  </div>
                  <QuantityInput
                    value={videoQty}
                    onChange={setVideoQty}
                    min={0}
                    max={100}
                    label="video quantity"
                  />
                </div>

                {/* Video Add-ons per video */}
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B4BBD0]">
                    Video add-ons (priced per video)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {CONTENT_PRICING.videoAddons.map((addon) => {
                      const checked = selectedVideoAddons.includes(addon.id);
                      return (
                        <label
                          key={addon.id}
                          className={cn(
                            'rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer text-xs sm:text-sm transition-colors',
                            checked
                              ? 'bg-[#1B1550] border-[#7C3AED] text-[#F5F7FA]'
                              : 'bg-[#070816]/60 border-[#3A2E8A]/60 text-[#B4BBD0] hover:border-[#FF941F]/60'
                          )}
                        >
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                toggleList(addon.id, setSelectedVideoAddons)
                              }
                              className="w-4 h-4 rounded border-[#3A2E8A] bg-[#070816] accent-[#DB2777]"
                            />
                            <span>{addon.label}</span>
                          </span>
                          <span className="font-semibold text-[#F5F7FA] shrink-0">
                            {addon.fromPrefix ? 'from ' : ''}
                            {formatINR(addon.price)}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </Card>

              {/* Footer Disclaimer */}
              <p className="text-xs text-[#B4BBD0] leading-relaxed px-1">
                {CONTENT_PRICING.disclaimer}
              </p>
            </div>

            {/* RIGHT STICKY ESTIMATE CARD */}
            <div className="lg:col-span-5">
              <EstimateCard
                title="Sample quotation"
                serviceName="Content Marketing"
                lineItems={lineItems}
                totalAmount={totalAmount}
                totalDisplayOverride={
                  hasCustomLongForm
                    ? totalAmount > 0
                      ? `${formatINR(totalAmount)} + Custom`
                      : 'Custom quotation'
                    : undefined
                }
                note="Illustrative estimate. Final price confirmed after consultation. Taxes and paid third-party services may be charged separately."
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
