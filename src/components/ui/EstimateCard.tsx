import React, { useEffect, useState } from 'react';
import { X, ChevronUp } from 'lucide-react';
import { formatINR } from '../../lib/format';
import { Card } from './Card';
import { Button } from './Button';
import { EnquiryForm, type EnquiryCustomerDetails } from './EnquiryForm';

export interface EstimateLineItem {
  id: string;
  label: string;
  valueText: string;
  highlight?: boolean;
  muted?: boolean;
}

interface EstimateCardProps {
  title?: string;
  serviceName: string;
  lineItems: EstimateLineItem[];
  totalLabel?: string;
  totalAmount: number;
  totalDisplayOverride?: string;
  secondaryTotals?: {
    label: string;
    valueText: string;
  }[];
  topContent?: React.ReactNode;
  note?: string;
  submitLabel?: string;
  optionsAnchorId?: string;
  buildWhatsAppMessage: (customer: EnquiryCustomerDetails) => string;
}

export function EstimateCard({
  title = 'Live estimate',
  serviceName,
  lineItems,
  totalLabel = 'Estimated total',
  totalAmount,
  totalDisplayOverride,
  secondaryTotals,
  topContent,
  note = 'Illustrative estimate. Final price confirmed after consultation.',
  submitLabel = 'Submit Enquiry',
  optionsAnchorId = 'calculator-options',
  buildWhatsAppMessage,
}: EstimateCardProps) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const formattedTotal = totalDisplayOverride ?? formatINR(totalAmount);

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileDrawerOpen]);

  const scrollToOptions = () => {
    setMobileDrawerOpen(false);
    const el = document.getElementById(optionsAnchorId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderCardBody = (idPrefix: string) => (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-heading text-lg font-bold text-[#F5F7FA]">{title}</h2>
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#2B1D14] text-[#FFB35C] border border-[#FF941F]/40">
          Illustrative
        </span>
      </div>

      {topContent && <div>{topContent}</div>}

      {/* Line items */}
      <div className="divide-y divide-[#3A2E8A]/45 border-t border-b border-[#3A2E8A]/45">
        {lineItems.length === 0 ? (
          <p className="py-3 text-sm text-[#B4BBD0]">
            Select options on the left to build your estimate.
          </p>
        ) : (
          lineItems.map((item) => (
            <div
              key={item.id}
              className="py-2.5 flex items-start justify-between gap-3 text-sm"
            >
              <span
                className={
                  item.highlight
                    ? 'font-semibold text-[#F5F7FA]'
                    : item.muted
                      ? 'text-[#B4BBD0]/80'
                      : 'text-[#B4BBD0]'
                }
              >
                {item.label}
              </span>
              <span
                className={
                  item.highlight
                    ? 'font-semibold text-[#FFB35C] text-right shrink-0'
                    : 'font-semibold text-[#F5F7FA] text-right shrink-0'
                }
              >
                {item.valueText}
              </span>
            </div>
          ))
        )}
      </div>

      {secondaryTotals && secondaryTotals.length > 0 && (
        <div className="space-y-1.5 text-sm">
          {secondaryTotals.map((st) => (
            <div key={st.label} className="flex items-center justify-between gap-2">
              <span className="text-[#B4BBD0]">{st.label}</span>
              <span className="font-semibold text-[#F5F7FA]">{st.valueText}</span>
            </div>
          ))}
        </div>
      )}

      {/* Total Highlight Box */}
      <div className="rounded-2xl bg-[#1D1856]/90 border border-[#4C3DB5] px-4 py-3.5 flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-[#F5F7FA]">{totalLabel}</span>
        <span className="font-heading text-2xl font-bold text-[#FFB35C]">
          {formattedTotal}
        </span>
      </div>

      <p className="text-xs text-[#B4BBD0] leading-relaxed">{note}</p>

      <div className="pt-1">
        <EnquiryForm
          idPrefix={idPrefix}
          serviceName={serviceName}
          submitLabel={submitLabel}
          onEditRequirements={scrollToOptions}
          buildMessageBody={buildWhatsAppMessage}
        />
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Right-Side Card */}
      <div className="hidden lg:block lg:sticky lg:top-24">
        <Card>{renderCardBody('desktop-enquiry')}</Card>
      </div>

      {/* Mobile Inline Summary Preview (above bottom bar, for users scrolling all the way down) */}
      <div className="lg:hidden mt-6">
        <Card>{renderCardBody('mobile-inline-enquiry')}</Card>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0A0B24]/95 backdrop-blur-md border-t border-[#3A2E8A] px-4 py-3 shadow-[0_-8px_30px_rgba(7,8,22,0.85)]">
        <div className="max-w-xl mx-auto flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#B4BBD0]">
              {totalLabel}
            </p>
            <p className="font-heading text-xl font-bold text-[#FFB35C]">
              {formattedTotal}
            </p>
          </div>

          <Button
            type="button"
            variant="accent"
            onClick={() => setMobileDrawerOpen(true)}
            className="px-5 min-h-[44px]"
          >
            Review
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {/* Mobile Drawer Modal */}
      {mobileDrawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${serviceName} Estimate Review`}
        >
          <div
            className="fixed inset-0"
            onClick={() => setMobileDrawerOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 max-h-[88vh] overflow-y-auto rounded-t-[24px] bg-[#0E1030] border-t border-[#3A2E8A] p-5 pb-8 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FF941F]">
                Estimate &amp; Enquiry
              </span>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close estimate drawer"
                className="w-9 h-9 rounded-full bg-[#141040] border border-[#3A2E8A] inline-flex items-center justify-center text-[#F5F7FA] hover:border-[#FF941F]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {renderCardBody('drawer-enquiry')}
          </div>
        </div>
      )}
    </>
  );
}
