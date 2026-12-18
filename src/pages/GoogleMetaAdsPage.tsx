import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SITE } from '../config/site';
import { ADS_PRICING } from '../data/pricing';
import { formatINR } from '../lib/format';
import { SeoMeta } from '../components/global/SeoMeta';
import { Breadcrumb } from '../components/global/Breadcrumb';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { Stepper, type StepItem } from '../components/ui/Stepper';
import { EstimateCard, type EstimateLineItem } from '../components/ui/EstimateCard';
import type { EnquiryCustomerDetails } from '../components/ui/EnquiryForm';
import { cn } from '../lib/cn';

const ADS_STEPS: StepItem[] = [
  { id: 'ads-step-1', number: 1, label: 'Goal' },
  { id: 'ads-step-2', number: 2, label: 'Platform' },
  { id: 'ads-step-3', number: 3, label: 'Audience' },
  { id: 'ads-step-4', number: 4, label: 'Budget' },
];

export function GoogleMetaAdsPage() {
  const [activeStep, setActiveStep] = useState(1);

  // Step 1: Goal (single select)
  const [goalId, setGoalId] = useState<string | null>('leads-enquiries');

  // Step 2: Platform groups & formats inside
  const [enabledGroups, setEnabledGroups] = useState<string[]>([
    'google',
    'facebook',
    'instagram',
  ]);
  const [selectedFormats, setSelectedFormats] = useState<Record<string, string[]>>({
    google: ['Search Ads'],
    facebook: ['Lead Form'],
    instagram: ['Stories & Reels'],
  });

  // Step 3: Audience
  const [audienceScope, setAudienceScope] = useState<string | null>('Local Customers');
  const [targetLocation, setTargetLocation] = useState('');
  const [ageGroup, setAgeGroup] = useState('');
  const [interests, setInterests] = useState('');

  // Step 4: Budgets & duration
  const [googleDaily, setGoogleDaily] = useState<number>(ADS_PRICING.defaultGoogleDaily);
  const [metaDaily, setMetaDaily] = useState<number>(ADS_PRICING.defaultMetaDaily);
  const [days, setDays] = useState<number>(ADS_PRICING.defaultDays);

  const handleStepJump = (stepNum: number) => {
    setActiveStep(stepNum);
    const el = document.getElementById(`ads-section-${stepNum}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const togglePlatformGroup = (groupId: string) => {
    setActiveStep(2);
    setEnabledGroups((prev) => {
      if (prev.includes(groupId)) {
        return prev.filter((g) => g !== groupId);
      }
      // If turning on and no format selected yet, auto-pick first format
      const groupObj = ADS_PRICING.platformGroups.find((g) => g.id === groupId);
      if (groupObj && (!selectedFormats[groupId] || selectedFormats[groupId].length === 0)) {
        setSelectedFormats((sf) => ({
          ...sf,
          [groupId]: [groupObj.formats[0]],
        }));
      }
      return [...prev, groupId];
    });
  };

  const toggleFormatChip = (groupId: string, format: string) => {
    setActiveStep(2);
    const current = selectedFormats[groupId] ?? [];
    const exists = current.includes(format);
    const next = exists ? current.filter((f) => f !== format) : [...current, format];

    setSelectedFormats((prev) => ({
      ...prev,
      [groupId]: next,
    }));

    // Auto-enable platform group if user selects a chip inside it
    if (!exists && !enabledGroups.includes(groupId)) {
      setEnabledGroups((prev) => [...prev, groupId]);
    }
  };

  const handleClearAll = () => {
    setGoalId(null);
    setEnabledGroups([]);
    setSelectedFormats({ google: [], facebook: [], instagram: [] });
    setAudienceScope(null);
    setTargetLocation('');
    setAgeGroup('');
    setInterests('');
    setActiveStep(1);
  };

  const isGoogleEnabled = enabledGroups.includes('google');
  const isMetaEnabled =
    enabledGroups.includes('facebook') || enabledGroups.includes('instagram');

  const safeDays = Math.max(
    ADS_PRICING.minDays,
    Math.min(ADS_PRICING.maxDays, Math.round(days) || 1)
  );
  const safeGoogleDaily = Math.max(
    ADS_PRICING.minDailyBudget,
    Math.min(ADS_PRICING.maxDailyBudget, Math.round(googleDaily) || ADS_PRICING.minDailyBudget)
  );
  const safeMetaDaily = Math.max(
    ADS_PRICING.minDailyBudget,
    Math.min(ADS_PRICING.maxDailyBudget, Math.round(metaDaily) || ADS_PRICING.minDailyBudget)
  );

  const googleSpend = isGoogleEnabled ? safeGoogleDaily * safeDays : 0;
  const metaSpend = isMetaEnabled ? safeMetaDaily * safeDays : 0;
  const totalAdSpend = googleSpend + metaSpend;

  const selectedGoal = useMemo(
    () => ADS_PRICING.goals.find((g) => g.id === goalId) ?? null,
    [goalId]
  );

  const completedSteps = useMemo(() => {
    const done: number[] = [];
    if (goalId) done.push(1);
    if (enabledGroups.length > 0) done.push(2);
    if (audienceScope) done.push(3);
    if (totalAdSpend > 0) done.push(4);
    return done;
  }, [goalId, enabledGroups.length, audienceScope, totalAdSpend]);

  const lineItems = useMemo<EstimateLineItem[]>(() => {
    const items: EstimateLineItem[] = [];

    if (selectedGoal) {
      items.push({
        id: 'goal',
        label: 'Campaign goal',
        valueText: selectedGoal.label,
      });
    }

    if (isGoogleEnabled) {
      items.push({
        id: 'google-spend',
        label: `Google Ads (${formatINR(safeGoogleDaily)} × ${safeDays} day${safeDays > 1 ? 's' : ''})`,
        valueText: formatINR(googleSpend),
      });
    }

    if (isMetaEnabled) {
      items.push({
        id: 'meta-spend',
        label: `Meta Ads (${formatINR(safeMetaDaily)} × ${safeDays} day${safeDays > 1 ? 's' : ''})`,
        valueText: formatINR(metaSpend),
      });
    }

    items.push({
      id: 'mgmt-fee',
      label: `${SITE.name} management fee`,
      valueText: 'Quoted separately',
      highlight: true,
    });

    return items;
  }, [
    selectedGoal,
    isGoogleEnabled,
    safeGoogleDaily,
    safeDays,
    googleSpend,
    isMetaEnabled,
    safeMetaDaily,
    metaSpend,
  ]);

  const buildWhatsAppMessage = (customer: EnquiryCustomerDetails) => {
    const platformDetails = ADS_PRICING.platformGroups
      .filter((g) => enabledGroups.includes(g.id))
      .map((g) => {
        const fmts = selectedFormats[g.id] ?? [];
        return `${g.label}: ${fmts.length > 0 ? fmts.join(', ') : 'General'}`;
      });

    const lines = [
      `Hi ${SITE.name}, I would like a Google & Meta Ads campaign plan.`,
      '',
      `Customer: ${customer.fullName}`,
      `WhatsApp: ${customer.whatsapp}`,
      customer.businessName ? `Business: ${customer.businessName}` : null,
      '',
      '--- Campaign Plan ---',
      `Goal: ${selectedGoal ? selectedGoal.label : 'Not selected'}`,
      `Platforms: ${platformDetails.length > 0 ? platformDetails.join(' | ') : 'None selected'}`,
      `Audience Scope: ${audienceScope ?? 'Not selected'}`,
      targetLocation.trim() ? `Target Location: ${targetLocation.trim()}` : null,
      ageGroup.trim() ? `Age Group: ${ageGroup.trim()}` : null,
      interests.trim() ? `Interests: ${interests.trim()}` : null,
      '',
      '--- Estimated Ad Spend ---',
      `Duration: ${safeDays} days`,
      isGoogleEnabled
        ? `Google Ads Spend (${formatINR(safeGoogleDaily)}/day × ${safeDays}d): ${formatINR(googleSpend)}`
        : null,
      isMetaEnabled
        ? `Meta Ads Spend (${formatINR(safeMetaDaily)}/day × ${safeDays}d): ${formatINR(metaSpend)}`
        : null,
      `Estimated Ad Spend Total: ${formatINR(totalAdSpend)}`,
      `${SITE.name} Management Fee: Quoted separately (not included in ad spend)`,
      customer.notes ? `\nNotes: ${customer.notes}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  };

  return (
    <>
      <SeoMeta
        title="Google & Meta Ads Budget Planner"
        description="Plan your Google, YouTube, Facebook, and Instagram ad campaigns with separate daily budgets and clear objectives."
        path="/services/google-meta-ads"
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
              { label: 'Google & Meta Ads' },
            ]}
          />

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF941F]">
                Google &amp; Meta Ads
              </p>
              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F5F7FA] leading-tight">
                Reach the right people with{' '}
                <span className="text-gradient">Google &amp; Meta Ads</span>
              </h1>
              <p className="text-base text-[#B4BBD0]">
                Reach people when they search, scroll or watch, with a clear plan
                for your goal and budget.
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

          {/* 4-Step Progress Stepper */}
          <div className="mb-8">
            <Stepper
              steps={ADS_STEPS}
              activeStep={activeStep}
              completedSteps={completedSteps}
              onStepClick={handleStepJump}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT STEPS */}
            <div id="calculator-options" className="lg:col-span-7 space-y-6 scroll-mt-24">
              {/* 1. Goal */}
              <Card id="ads-section-1" className="space-y-4 scroll-mt-28">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    1. Choose the outcome
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    What should your ads achieve?
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {ADS_PRICING.goals.map((goal) => {
                    const selected = goalId === goal.id;
                    return (
                      <button
                        key={goal.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setActiveStep(1);
                          setGoalId((prev) => (prev === goal.id ? null : goal.id));
                        }}
                        className={cn(
                          'text-left rounded-2xl p-4 border transition-all duration-200',
                          selected
                            ? 'bg-[#1A154A] border-[#FF941F] shadow-cardHover'
                            : 'bg-[#0B0C28]/80 border-[#3A2E8A] hover:border-[#FF941F]/60'
                        )}
                      >
                        <p className="font-heading text-sm font-bold text-[#F5F7FA]">
                          {goal.label}
                        </p>
                        <p className="text-xs text-[#B4BBD0] mt-1 leading-relaxed">
                          {goal.example}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </Card>

              {/* 2. Platform */}
              <Card id="ads-section-2" className="space-y-5 scroll-mt-28">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    2. Select platforms
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    Google and Meta can be planned together; budgets stay separate.
                  </p>
                </div>

                <div className="space-y-5">
                  {ADS_PRICING.platformGroups.map((group) => {
                    const isGroupOn = enabledGroups.includes(group.id);
                    const groupSelectedFormats = selectedFormats[group.id] ?? [];

                    return (
                      <div
                        key={group.id}
                        className={cn(
                          'rounded-2xl border p-4 transition-colors',
                          isGroupOn
                            ? 'bg-[#120F38]/80 border-[#4C3DB5]'
                            : 'bg-[#08091E]/60 border-[#3A2E8A]/50'
                        )}
                      >
                        <label className="flex items-center justify-between gap-3 cursor-pointer mb-3">
                          <span className="flex items-center gap-2.5">
                            <input
                              type="checkbox"
                              checked={isGroupOn}
                              onChange={() => togglePlatformGroup(group.id)}
                              className="w-4 h-4 rounded border-[#3A2E8A] bg-[#070816] accent-[#DB2777]"
                            />
                            <span className="text-xs font-bold uppercase tracking-wider text-[#F5F7FA]">
                              {group.label}
                            </span>
                          </span>
                          <span className="text-[11px] text-[#B4BBD0]">
                            {isGroupOn ? 'Enabled' : 'Off'}
                          </span>
                        </label>

                        <div className="flex flex-wrap gap-2">
                          {group.formats.map((fmt) => {
                            const chipSelected =
                              isGroupOn && groupSelectedFormats.includes(fmt);
                            return (
                              <Chip
                                key={fmt}
                                selected={chipSelected}
                                onClick={() => toggleFormatChip(group.id, fmt)}
                                className={!isGroupOn ? 'opacity-65' : undefined}
                              >
                                {fmt}
                              </Chip>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>

              {/* 3. Audience */}
              <Card id="ads-section-3" className="space-y-4 scroll-mt-28">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    3. Audience
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    Set a broad area, then add targeting details.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {ADS_PRICING.audienceScopes.map((scope) => (
                    <Chip
                      key={scope}
                      selected={audienceScope === scope}
                      onClick={() => {
                        setActiveStep(3);
                        setAudienceScope((prev) => (prev === scope ? null : scope));
                      }}
                    >
                      {scope}
                    </Chip>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                  <div>
                    <label
                      htmlFor="ads-location"
                      className="block text-xs font-medium text-[#B4BBD0] mb-1.5"
                    >
                      Target location
                    </label>
                    <input
                      id="ads-location"
                      type="text"
                      value={targetLocation}
                      onFocus={() => setActiveStep(3)}
                      onChange={(e) => setTargetLocation(e.target.value)}
                      placeholder="e.g. Bengaluru, Karnataka"
                      className="w-full rounded-xl bg-[#070816] border border-[#3A2E8A] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder-[#B4BBD0]/45 focus:border-[#FF941F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ads-age"
                      className="block text-xs font-medium text-[#B4BBD0] mb-1.5"
                    >
                      Age group
                    </label>
                    <input
                      id="ads-age"
                      type="text"
                      value={ageGroup}
                      onFocus={() => setActiveStep(3)}
                      onChange={(e) => setAgeGroup(e.target.value)}
                      placeholder="e.g. 24–45 years"
                      className="w-full rounded-xl bg-[#070816] border border-[#3A2E8A] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder-[#B4BBD0]/45 focus:border-[#FF941F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ads-interests"
                      className="block text-xs font-medium text-[#B4BBD0] mb-1.5"
                    >
                      Interests
                    </label>
                    <input
                      id="ads-interests"
                      type="text"
                      value={interests}
                      onFocus={() => setActiveStep(3)}
                      onChange={(e) => setInterests(e.target.value)}
                      placeholder="e.g. Fitness, wellness"
                      className="w-full rounded-xl bg-[#070816] border border-[#3A2E8A] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder-[#B4BBD0]/45 focus:border-[#FF941F] focus:outline-none"
                    />
                  </div>
                </div>
              </Card>

              {/* 4. Budget */}
              <Card id="ads-section-4" className="space-y-5 scroll-mt-28">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">
                    4. Daily budget &amp; duration
                  </h2>
                  <p className="text-xs text-[#B4BBD0] mt-1">
                    Daily sliders from {formatINR(ADS_PRICING.minDailyBudget)} to{' '}
                    {formatINR(ADS_PRICING.maxDailyBudget)}. Enabled only for selected
                    platforms.
                  </p>
                </div>

                {/* Google Daily Budget */}
                <div
                  className={cn(
                    'space-y-2 rounded-2xl border border-[#3A2E8A]/60 bg-[#070816]/60 p-4',
                    !isGoogleEnabled && 'opacity-50'
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="google-daily-input"
                      className="text-sm font-semibold text-[#F5F7FA]"
                    >
                      Google Ads daily budget (₹/day)
                    </label>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm text-[#B4BBD0]">₹</span>
                      <input
                        id="google-daily-input"
                        type="number"
                        min={ADS_PRICING.minDailyBudget}
                        max={ADS_PRICING.maxDailyBudget}
                        step={ADS_PRICING.dailyStep}
                        disabled={!isGoogleEnabled}
                        value={googleDaily}
                        onFocus={() => setActiveStep(4)}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          setGoogleDaily(
                            Number.isNaN(val) ? ADS_PRICING.minDailyBudget : Math.max(0, val)
                          );
                        }}
                        className="w-24 rounded-lg bg-[#0E1030] border border-[#3A2E8A] px-2.5 py-1 text-right text-sm font-bold text-[#FFB35C] focus:border-[#FF941F] focus:outline-none disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <input
                    type="range"
                    aria-label="Google Ads daily budget slider"
                    min={ADS_PRICING.minDailyBudget}
                    max={ADS_PRICING.maxDailyBudget}
                    step={ADS_PRICING.dailyStep}
                    disabled={!isGoogleEnabled}
                    value={safeGoogleDaily}
                    onChange={(e) => {
                      setActiveStep(4);
                      setGoogleDaily(parseInt(e.target.value, 10));
                    }}
                    className="w-full nexavora-slider"
                  />
                  {!isGoogleEnabled && (
                    <p className="text-[11px] text-[#B4BBD0]">
                      Enable Google Ads in Step 2 to adjust Google daily budget.
                    </p>
                  )}
                </div>

                {/* Meta Daily Budget */}
                <div
                  className={cn(
                    'space-y-2 rounded-2xl border border-[#3A2E8A]/60 bg-[#070816]/60 p-4',
                    !isMetaEnabled && 'opacity-50'
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="meta-daily-input"
                      className="text-sm font-semibold text-[#F5F7FA]"
                    >
                      Meta Ads daily budget (₹/day)
                    </label>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm text-[#B4BBD0]">₹</span>
                      <input
                        id="meta-daily-input"
                        type="number"
                        min={ADS_PRICING.minDailyBudget}
                        max={ADS_PRICING.maxDailyBudget}
                        step={ADS_PRICING.dailyStep}
                        disabled={!isMetaEnabled}
                        value={metaDaily}
                        onFocus={() => setActiveStep(4)}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          setMetaDaily(
                            Number.isNaN(val) ? ADS_PRICING.minDailyBudget : Math.max(0, val)
                          );
                        }}
                        className="w-24 rounded-lg bg-[#0E1030] border border-[#3A2E8A] px-2.5 py-1 text-right text-sm font-bold text-[#FFB35C] focus:border-[#FF941F] focus:outline-none disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <input
                    type="range"
                    aria-label="Meta Ads daily budget slider"
                    min={ADS_PRICING.minDailyBudget}
                    max={ADS_PRICING.maxDailyBudget}
                    step={ADS_PRICING.dailyStep}
                    disabled={!isMetaEnabled}
                    value={safeMetaDaily}
                    onChange={(e) => {
                      setActiveStep(4);
                      setMetaDaily(parseInt(e.target.value, 10));
                    }}
                    className="w-full nexavora-slider"
                  />
                  {!isMetaEnabled && (
                    <p className="text-[11px] text-[#B4BBD0]">
                      Enable Facebook Ads or Instagram Ads in Step 2 to adjust Meta
                      daily budget.
                    </p>
                  )}
                </div>

                {/* Campaign Duration */}
                <div className="space-y-2 rounded-2xl border border-[#3A2E8A]/60 bg-[#070816]/60 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="campaign-days-input"
                      className="text-sm font-semibold text-[#F5F7FA]"
                    >
                      Campaign duration (1–90 days)
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        id="campaign-days-input"
                        type="number"
                        min={ADS_PRICING.minDays}
                        max={ADS_PRICING.maxDays}
                        value={safeDays}
                        onFocus={() => setActiveStep(4)}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          setDays(
                            Number.isNaN(val)
                              ? 1
                              : Math.max(ADS_PRICING.minDays, Math.min(ADS_PRICING.maxDays, val))
                          );
                        }}
                        className="w-20 rounded-lg bg-[#0E1030] border border-[#3A2E8A] px-2.5 py-1 text-right text-sm font-bold text-[#FFB35C] focus:border-[#FF941F] focus:outline-none"
                      />
                      <span className="text-xs text-[#B4BBD0]">days</span>
                    </div>
                  </div>

                  <input
                    type="range"
                    aria-label="Campaign duration in days"
                    min={ADS_PRICING.minDays}
                    max={ADS_PRICING.maxDays}
                    value={safeDays}
                    onChange={(e) => {
                      setActiveStep(4);
                      setDays(parseInt(e.target.value, 10));
                    }}
                    className="w-full nexavora-slider"
                  />
                </div>
              </Card>
            </div>

            {/* RIGHT STICKY ESTIMATE CARD */}
            <div className="lg:col-span-5">
              <EstimateCard
                title={`Ad budget (${safeDays} day${safeDays > 1 ? 's' : ''})`}
                serviceName="Google & Meta Ads"
                lineItems={lineItems}
                totalLabel="Estimated ad spend"
                totalAmount={totalAdSpend}
                note="Illustrative estimate. Service fee is not included in the ad spend estimate. Final price confirmed after consultation."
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
