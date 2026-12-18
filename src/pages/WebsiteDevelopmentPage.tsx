import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SITE } from '../config/site';
import { WEBSITE_PRICING } from '../data/pricing';
import { formatINR } from '../lib/format';
import { SeoMeta } from '../components/global/SeoMeta';
import { Breadcrumb } from '../components/global/Breadcrumb';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { EstimateCard, type EstimateLineItem } from '../components/ui/EstimateCard';
import type { EnquiryCustomerDetails } from '../components/ui/EnquiryForm';

export function WebsiteDevelopmentPage() {
  const [categoryId, setCategoryId] = useState<string | null>('business');
  const [selectedPages, setSelectedPages] = useState<string[]>([
    'Home',
    'About Us',
    'Services',
    'Contact Us',
  ]);
  const [designId, setDesignId] = useState<string | null>('modern');
  const [selectedFeatureIds, setSelectedFeatureIds] = useState<string[]>([
    'google-maps',
    'social-media',
  ]);

  const togglePage = (page: string) => {
    setSelectedPages((prev) =>
      prev.includes(page) ? prev.filter((p) => p !== page) : [...prev, page]
    );
  };

  const toggleFeature = (id: string) => {
    setSelectedFeatureIds((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const handleClearAll = () => {
    setCategoryId(null);
    setSelectedPages([]);
    setDesignId(null);
    setSelectedFeatureIds([]);
  };

  const selectedCategory = useMemo(
    () => WEBSITE_PRICING.categories.find((c) => c.id === categoryId) ?? null,
    [categoryId]
  );

  const selectedDesign = useMemo(
    () => WEBSITE_PRICING.designs.find((d) => d.id === designId) ?? null,
    [designId]
  );

  const selectedFeatures = useMemo(
    () => WEBSITE_PRICING.features.filter((f) => selectedFeatureIds.includes(f.id)),
    [selectedFeatureIds]
  );

  const extraPagesCount = Math.max(
    0,
    selectedPages.length - WEBSITE_PRICING.includedPagesCount
  );
  const extraPagesCost = extraPagesCount * WEBSITE_PRICING.extraPagePrice;
  const baseCost = selectedCategory ? selectedCategory.basePrice : 0;
  const designCost = selectedDesign ? selectedDesign.price : 0;
  const featuresCost = selectedFeatures.reduce((acc, f) => acc + f.price, 0);
  const totalAmount = baseCost + extraPagesCost + designCost + featuresCost;

  // Suggested Build Level Badge
  const suggestedLevel = useMemo<'BASIC' | 'GO' | 'PRO'>(() => {
    const hasPro = selectedFeatures.some(
      (f) => f.id === 'payment-gateway' || f.id === 'cart-orders'
    );
    if (hasPro) return 'PRO';

    const goIds = [
      'login-system',
      'admin-dashboard',
      'supabase-db',
      'appointment',
      'blog-system',
      'product-catalog',
    ];
    const hasGo = selectedFeatures.some((f) => goIds.includes(f.id));
    if (hasGo) return 'GO';

    return 'BASIC';
  }, [selectedFeatures]);

  const lineItems = useMemo<EstimateLineItem[]>(() => {
    const items: EstimateLineItem[] = [];

    if (selectedCategory) {
      items.push({
        id: 'base',
        label: `${selectedCategory.label} website (base)`,
        valueText:
          selectedCategory.id === 'custom'
            ? `From ${formatINR(selectedCategory.basePrice)}`
            : formatINR(selectedCategory.basePrice),
      });
    }

    if (selectedPages.length > 0) {
      if (extraPagesCount > 0) {
        items.push({
          id: 'pages',
          label: `Additional ${extraPagesCount} page${extraPagesCount > 1 ? 's' : ''} (${selectedPages.length} total)`,
          valueText: formatINR(extraPagesCost),
        });
      } else {
        items.push({
          id: 'pages-included',
          label: `Pages (${selectedPages.length} selected · up to 3 included)`,
          valueText: 'Included',
        });
      }
    }

    if (selectedDesign) {
      items.push({
        id: 'design',
        label: `${selectedDesign.label} design`,
        valueText:
          selectedDesign.price === 0 ? 'Included' : formatINR(selectedDesign.price),
      });
    }

    selectedFeatures.forEach((feat) => {
      items.push({
        id: `feat-${feat.id}`,
        label: feat.label,
        valueText: formatINR(feat.price),
      });
    });

    items.push({
      id: 'maintenance',
      label: 'Maintenance',
      valueText: WEBSITE_PRICING.maintenanceNote,
      muted: true,
    });

    return items;
  }, [
    selectedCategory,
    selectedPages.length,
    extraPagesCount,
    extraPagesCost,
    selectedDesign,
    selectedFeatures,
  ]);

  const buildWhatsAppMessage = (customer: EnquiryCustomerDetails) => {
    const lines = [
      `Hi ${SITE.name}, I would like a Website Development quotation.`,
      '',
      `Customer: ${customer.fullName}`,
      `WhatsApp: ${customer.whatsapp}`,
      customer.businessName ? `Business: ${customer.businessName}` : null,
      '',
      '--- Website Selections ---',
      `Category: ${
        selectedCategory
          ? `${selectedCategory.label} (${formatINR(selectedCategory.basePrice)})`
          : 'Not selected'
      }`,
      `Pages (${selectedPages.length}): ${
        selectedPages.length > 0 ? selectedPages.join(', ') : 'None selected'
      }`,
      extraPagesCount > 0
        ? `Extra Pages Charge (${extraPagesCount} × ₹500): ${formatINR(extraPagesCost)}`
        : 'Extra Pages Charge: ₹0 (first 3 included)',
      `Design Tier: ${
        selectedDesign
          ? `${selectedDesign.label} (${
              selectedDesign.price === 0 ? 'Included' : formatINR(selectedDesign.price)
            })`
          : 'Not selected'
      }`,
      `Additional Features: ${
        selectedFeatures.length > 0
          ? selectedFeatures
              .map((f) => `${f.label} (${formatINR(f.price)})`)
              .join(', ')
          : 'None'
      }`,
      `Suggested Build Level: ${suggestedLevel}`,
      `Maintenance: ${WEBSITE_PRICING.maintenanceNote}`,
      '',
      `Illustrative Total: ${formatINR(totalAmount)}`,
      '(Final quote after scope review)',
      customer.notes ? `\nNotes: ${customer.notes}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  };

  const levelBadgeStyles: Record<'BASIC' | 'GO' | 'PRO', string> = {
    BASIC: 'bg-[#1C1654] text-[#A78BFA] border-[#3A2E8A]',
    GO: 'bg-[#2B1D14] text-[#FFB35C] border-[#FF941F]/50',
    PRO: 'bg-gradient-to-r from-[#7C3AED] to-[#DB2777] text-white border-transparent',
  };

  return (
    <>
      <SeoMeta
        title="Website Development Estimator"
        description="Build your website package across 11 categories, custom pages, design tiers, and features with a live INR estimate."
        path="/services/website-development"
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
              { label: 'Website Development' },
            ]}
          />

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF941F]">
                Website Development
              </p>
              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F5F7FA] leading-tight">
                Build your website.{' '}
                <span className="text-gradient">Your way.</span>
              </h1>
              <p className="text-base text-[#B4BBD0]">
                Choose a category, pick pages and design, add features, and see a
                live estimate before you enquire.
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
              {/* Step 1: Website Category */}
              <Card className="space-y-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    1. Website category
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    11 starting points. Base version {formatINR(WEBSITE_PRICING.basePrice)};
                    custom scope approved before pricing.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {WEBSITE_PRICING.categories.map((cat) => {
                    const isSelected = categoryId === cat.id;
                    return (
                      <Chip
                        key={cat.id}
                        selected={isSelected}
                        onClick={() =>
                          setCategoryId((prev) => (prev === cat.id ? null : cat.id))
                        }
                      >
                        {cat.label}
                      </Chip>
                    );
                  })}
                </div>

                {selectedCategory?.note && (
                  <p className="text-xs text-[#FFB35C] bg-[#2B1D14]/60 border border-[#FF941F]/30 rounded-xl px-3.5 py-2">
                    <span className="font-semibold">{selectedCategory.label}:</span>{' '}
                    {selectedCategory.note}
                  </p>
                )}
              </Card>

              {/* Step 2: Pages */}
              <Card className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                      2. Choose pages
                    </h2>
                    <p className="text-xs text-[#B4BBD0] mt-1">
                      First {WEBSITE_PRICING.includedPagesCount} pages included. Each
                      additional page + {formatINR(WEBSITE_PRICING.extraPagePrice)}.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#A78BFA] shrink-0">
                    {selectedPages.length} selected
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {WEBSITE_PRICING.pages.map((page) => (
                    <Chip
                      key={page}
                      selected={selectedPages.includes(page)}
                      onClick={() => togglePage(page)}
                    >
                      {page}
                    </Chip>
                  ))}
                </div>
              </Card>

              {/* Step 3: Design */}
              <Card className="space-y-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    3. Set the look
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    Mobile responsive design is included in every package, and Basic
                    SEO setup is included.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {WEBSITE_PRICING.designs.map((design) => (
                    <Chip
                      key={design.id}
                      selected={designId === design.id}
                      sublabel={`· ${design.badgeText}`}
                      onClick={() =>
                        setDesignId((prev) =>
                          prev === design.id ? null : design.id
                        )
                      }
                    >
                      {design.label}
                    </Chip>
                  ))}
                </div>
              </Card>

              {/* Step 4: Additional Features */}
              <Card className="space-y-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    4. Additional features
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    Basic SEO setup included. Complex integrations quoted separately.
                  </p>
                </div>

                <div className="divide-y divide-[#3A2E8A]/40">
                  {WEBSITE_PRICING.features.map((feat) => {
                    const checked = selectedFeatureIds.includes(feat.id);
                    return (
                      <label
                        key={feat.id}
                        className="py-3 flex items-center justify-between gap-3 cursor-pointer group"
                      >
                        <span className="flex items-center gap-3 text-sm text-[#F5F7FA] group-hover:text-[#FFB35C] transition-colors">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleFeature(feat.id)}
                            className="w-4 h-4 rounded border-[#3A2E8A] bg-[#070816] accent-[#DB2777]"
                          />
                          <span>{feat.label}</span>
                        </span>
                        <span className="text-sm font-semibold text-[#F5F7FA]">
                          {formatINR(feat.price)}
                        </span>
                      </label>
                    );
                  })}
                </div>

                {/* Maintenance row */}
                <div className="pt-3 border-t border-[#3A2E8A]/50 flex items-center justify-between text-xs text-[#B4BBD0]">
                  <span className="font-medium text-[#F5F7FA]">Maintenance</span>
                  <span className="text-[#FFB35C] font-medium">
                    {WEBSITE_PRICING.maintenanceNote}
                  </span>
                </div>
              </Card>
            </div>

            {/* RIGHT STICKY ESTIMATE CARD */}
            <div className="lg:col-span-5">
              <EstimateCard
                title="Live estimate"
                serviceName="Website Development"
                lineItems={lineItems}
                totalAmount={totalAmount}
                topContent={
                  <div className="rounded-xl bg-[#070816]/80 border border-[#3A2E8A]/70 p-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-[#B4BBD0]">
                        Suggested build level
                      </span>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${levelBadgeStyles[suggestedLevel]}`}
                      >
                        {suggestedLevel}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#B4BBD0] leading-relaxed">
                      Basic ₹6,000 onwards · Go ₹12,000 to ₹20,000 · Pro ₹20,000
                      onwards. Final quote after scope review.
                    </p>
                  </div>
                }
                note="Illustrative estimate. Final quote after scope review."
                submitLabel="Submit Enquiry"
                buildWhatsAppMessage={buildWhatsAppMessage}
              />
            </div>
          </div>

          {/* Bottom Reference Build Tiers */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {WEBSITE_PRICING.plans.map((plan) => (
              <Card
                key={plan.level}
                className={
                  suggestedLevel === plan.level
                    ? 'border-[#FF941F] shadow-cardHover'
                    : undefined
                }
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#FF941F]">
                    {plan.name}
                  </span>
                  {suggestedLevel === plan.level && (
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#2B1D14] text-[#FFB35C] border border-[#FF941F]/40">
                      Suggested for selection
                    </span>
                  )}
                </div>
                <p className="font-heading text-2xl font-bold text-[#F5F7FA] mb-1.5">
                  {plan.priceRange}
                </p>
                <p className="text-xs text-[#B4BBD0] leading-relaxed">
                  {plan.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
