import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SITE } from '../config/site';
import { EMAIL_PRICING } from '../data/pricing';
import { formatINR, formatNumberIN } from '../lib/format';
import { SeoMeta } from '../components/global/SeoMeta';
import { Breadcrumb } from '../components/global/Breadcrumb';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { QuantityInput } from '../components/ui/QuantityInput';
import { EstimateCard, type EstimateLineItem } from '../components/ui/EstimateCard';
import type { EnquiryCustomerDetails } from '../components/ui/EnquiryForm';

export function EmailMarketingPage() {
  const [selectedAudiences, setSelectedAudiences] = useState<string[]>([
    'Existing Customers',
    'Website Subscribers',
  ]);
  const [contactTierId, setContactTierId] = useState<string | null>('1000');
  const [selectedContentTypes, setSelectedContentTypes] = useState<string[]>([
    'Promotional Offers & Discounts',
  ]);
  const [schedule, setSchedule] = useState<string | null>('One-time Campaign');
  const [campaignQty, setCampaignQty] = useState<number>(
    EMAIL_PRICING.defaultCampaignQty
  );
  const [selectedExtras, setSelectedExtras] = useState<string[]>([
    'design',
    'management',
    'report',
  ]);

  const toggleItem = (
    item: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleClearAll = () => {
    setSelectedAudiences([]);
    setContactTierId(null);
    setSelectedContentTypes([]);
    setSchedule(null);
    setCampaignQty(0);
    setSelectedExtras([]);
  };

  const selectedTier = useMemo(
    () => EMAIL_PRICING.contactTiers.find((t) => t.id === contactTierId) ?? null,
    [contactTierId]
  );

  const selectedExtraObjs = useMemo(
    () =>
      EMAIL_PRICING.additionalServices.filter((s) =>
        selectedExtras.includes(s.id)
      ),
    [selectedExtras]
  );

  const contactCost =
    selectedTier && selectedTier.price !== null ? selectedTier.price : 0;

  // Content price = ₹250 × number of campaigns (flat, regardless of how many types chosen)
  const contentCost =
    selectedContentTypes.length > 0 && campaignQty > 0
      ? EMAIL_PRICING.contentPricePerCampaign * campaignQty
      : 0;

  const extrasCost = selectedExtraObjs.reduce((sum, e) => sum + e.price, 0);
  const totalAmount = contactCost + contentCost + extrasCost;

  const deliveriesText = useMemo(() => {
    if (!selectedTier || campaignQty <= 0) {
      return 'Select contact quantity and campaign count to calculate total deliveries.';
    }
    if (selectedTier.contacts === null) {
      return `Custom contact list × ${campaignQty} campaign${campaignQty > 1 ? 's' : ''} — contact fee quoted separately.`;
    }
    const deliveries = selectedTier.contacts * campaignQty;
    return `${formatNumberIN(selectedTier.contacts)} contacts × ${campaignQty} campaign${campaignQty > 1 ? 's' : ''} = up to ${formatNumberIN(deliveries)} email deliveries.`;
  }, [selectedTier, campaignQty]);

  const lineItems = useMemo<EstimateLineItem[]>(() => {
    const items: EstimateLineItem[] = [];

    if (selectedTier) {
      items.push({
        id: 'contacts',
        label: `Contact quantity (${selectedTier.label})`,
        valueText:
          selectedTier.price === null
            ? 'Quoted separately'
            : formatINR(selectedTier.price),
      });
    }

    if (selectedContentTypes.length > 0 && campaignQty > 0) {
      items.push({
        id: 'content',
        label: `Email content (${campaignQty} campaign${campaignQty > 1 ? 's' : ''} × ₹250)`,
        valueText: formatINR(contentCost),
      });
    }

    selectedExtraObjs.forEach((ext) => {
      items.push({
        id: `extra-${ext.id}`,
        label: ext.label,
        valueText: formatINR(ext.price),
      });
    });

    if (selectedTier && campaignQty > 0 && selectedTier.contacts !== null) {
      items.push({
        id: 'deliveries',
        label: 'Estimated deliveries',
        valueText: `Up to ${formatNumberIN(selectedTier.contacts * campaignQty)}`,
        muted: true,
      });
    }

    return items;
  }, [selectedTier, selectedContentTypes.length, campaignQty, contentCost, selectedExtraObjs]);

  const buildWhatsAppMessage = (customer: EnquiryCustomerDetails) => {
    const lines = [
      `Hi ${SITE.name}, I would like an Email Marketing quotation.`,
      '',
      `Customer: ${customer.fullName}`,
      `WhatsApp: ${customer.whatsapp}`,
      customer.businessName ? `Business: ${customer.businessName}` : null,
      '',
      '--- Email Campaign Selections ---',
      `Target Audience: ${
        selectedAudiences.length > 0 ? selectedAudiences.join(', ') : 'None selected'
      }`,
      `Contact Quantity: ${
        selectedTier
          ? `${selectedTier.label} (${
              selectedTier.price === null
                ? 'Quoted separately'
                : formatINR(selectedTier.price)
            })`
          : 'Not selected'
      }`,
      `Email Content Types: ${
        selectedContentTypes.length > 0
          ? selectedContentTypes.join(', ')
          : 'None selected'
      }`,
      `Sending Schedule: ${schedule ?? 'Not selected'}`,
      `Campaign Quantity: ${campaignQty} (${formatINR(contentCost)})`,
      `Deliveries: ${deliveriesText}`,
      `Additional Services: ${
        selectedExtraObjs.length > 0
          ? selectedExtraObjs
              .map((e) => `${e.label} (${formatINR(e.price)})`)
              .join(', ')
          : 'None'
      }`,
      '',
      `Illustrative Service Fee Total: ${formatINR(totalAmount)}${
        selectedTier?.price === null ? ' + Custom Contact Tier' : ''
      }`,
      '(Email platform/software charges and applicable taxes are separate)',
      customer.notes ? `\nNotes: ${customer.notes}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  };

  return (
    <>
      <SeoMeta
        title="Email Marketing Campaign Calculator"
        description="Estimate your email marketing service fees by audience, contact list size, campaign count, and automation or design extras."
        path="/services/email-marketing"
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
              { label: 'Email Marketing' },
            ]}
          />

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF941F]">
                Email Marketing
              </p>
              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F5F7FA] leading-tight">
                Turn subscribers into{' '}
                <span className="text-gradient">loyal customers</span>
              </h1>
              <p className="text-base text-[#B4BBD0]">
                Build your campaign around your audience, volume and support. Get
                a clear service estimate before you speak with our team.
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
              {/* 1. Target Audience */}
              <Card className="space-y-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    1. Target audience
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    Choose one or more recipient groups.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {EMAIL_PRICING.audiences.map((aud) => (
                    <Chip
                      key={aud}
                      selected={selectedAudiences.includes(aud)}
                      onClick={() => toggleItem(aud, setSelectedAudiences)}
                    >
                      {aud}
                    </Chip>
                  ))}
                </div>
              </Card>

              {/* 2. Contact Quantity */}
              <Card className="space-y-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    2. Contact quantity
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    Number of recipients on your email list.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {EMAIL_PRICING.contactTiers.map((tier) => (
                    <Chip
                      key={tier.id}
                      selected={contactTierId === tier.id}
                      sublabel={
                        tier.price === null
                          ? '· Quoted separately'
                          : `· ${formatINR(tier.price)}`
                      }
                      onClick={() =>
                        setContactTierId((prev) =>
                          prev === tier.id ? null : tier.id
                        )
                      }
                    >
                      {tier.label}
                    </Chip>
                  ))}
                </div>
              </Card>

              {/* 3. Email Content Types */}
              <Card className="space-y-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    3. Email content
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    Select all that apply. Flat{' '}
                    {formatINR(EMAIL_PRICING.contentPricePerCampaign)} per campaign
                    regardless of how many content types are chosen.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {EMAIL_PRICING.contentTypes.map((ct) => (
                    <Chip
                      key={ct}
                      selected={selectedContentTypes.includes(ct)}
                      onClick={() => toggleItem(ct, setSelectedContentTypes)}
                    >
                      {ct}
                    </Chip>
                  ))}
                </div>
              </Card>

              {/* 4. Sending Schedule */}
              <Card className="space-y-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    4. Sending schedule
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    How often should campaigns go out?
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {EMAIL_PRICING.schedules.map((sch) => (
                    <Chip
                      key={sch}
                      selected={schedule === sch}
                      onClick={() =>
                        setSchedule((prev) => (prev === sch ? null : sch))
                      }
                    >
                      {sch}
                    </Chip>
                  ))}
                </div>
              </Card>

              {/* 5. Campaign Quantity */}
              <Card className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                      5. Campaign quantity
                    </h2>
                    <p className="text-xs text-[#FFB35C] mt-1">{deliveriesText}</p>
                  </div>

                  <QuantityInput
                    value={campaignQty}
                    onChange={setCampaignQty}
                    min={0}
                    max={100}
                    label="campaign quantity"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {EMAIL_PRICING.quickCampaignChips.map((count) => (
                    <Chip
                      key={count}
                      selected={campaignQty === count}
                      onClick={() => setCampaignQty(count)}
                    >
                      {count} {count === 1 ? 'Email' : 'Emails'}
                    </Chip>
                  ))}
                </div>
              </Card>

              {/* 6. Additional Services */}
              <Card className="space-y-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    6. Additional services
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    Add design, management, automation or reporting where you need
                    it.
                  </p>
                </div>

                <div className="divide-y divide-[#3A2E8A]/40">
                  {EMAIL_PRICING.additionalServices.map((srv) => {
                    const checked = selectedExtras.includes(srv.id);
                    return (
                      <label
                        key={srv.id}
                        className="py-3 flex items-center justify-between gap-3 cursor-pointer group"
                      >
                        <span className="flex items-center gap-3 text-sm text-[#F5F7FA] group-hover:text-[#FFB35C] transition-colors">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleItem(srv.id, setSelectedExtras)}
                            className="w-4 h-4 rounded border-[#3A2E8A] bg-[#070816] accent-[#DB2777]"
                          />
                          <span>{srv.label}</span>
                        </span>
                        <span className="text-sm font-semibold text-[#F5F7FA]">
                          {formatINR(srv.price)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </Card>
            </div>

            {/* RIGHT STICKY ESTIMATE CARD */}
            <div className="lg:col-span-5">
              <EstimateCard
                title="Your live estimate"
                serviceName="Email Marketing"
                lineItems={lineItems}
                totalAmount={totalAmount}
                totalDisplayOverride={
                  selectedTier?.price === null && totalAmount === 0
                    ? 'Quoted separately'
                    : selectedTier?.price === null
                      ? `${formatINR(totalAmount)} + Custom`
                      : undefined
                }
                note="Service fee estimate only. Email platform/software charges and applicable taxes are separate. Final price confirmed after consultation."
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
