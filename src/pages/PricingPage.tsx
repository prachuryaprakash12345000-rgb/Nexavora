import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { WEBSITE_PRICING } from '../data/pricing';
import { CALCULATOR_HUB_CARDS } from '../data/siteContent';
import { SeoMeta } from '../components/global/SeoMeta';
import { Breadcrumb } from '../components/global/Breadcrumb';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';

export function PricingPage() {
  return (
    <>
      <SeoMeta
        title="Pricing & Service Estimators"
        description="Illustrative website build tiers (Basic, Go, Pro) and direct links to all interactive NEXAVORA digital marketing calculators."
        path="/pricing"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Pricing' }]} />

          <SectionHeading
            align="left"
            eyebrow="Transparent Pricing"
            title={
              <>
                Three website levels &amp;{' '}
                <span className="text-gradient">live service calculators</span>
              </>
            }
            subtitle="Illustrative pricing, final quote after scope review. Ad spend always stays separate from NEXAVORA service fees."
          />

          {/* Website Tiers */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {WEBSITE_PRICING.plans.map((plan) => (
              <Card key={plan.level} hoverable className="flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#FF941F]">
                      {plan.name}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#2B1D14] text-[#FFB35C] border border-[#FF941F]/40">
                      Illustrative
                    </span>
                  </div>

                  <p className="font-heading text-3xl sm:text-4xl font-bold text-[#F5F7FA]">
                    {plan.priceRange}
                  </p>

                  <p className="text-sm text-[#B4BBD0] leading-relaxed">
                    {plan.description}
                  </p>

                  <div className="rounded-xl bg-[#070816]/80 border border-[#3A2E8A]/60 px-3.5 py-2.5 text-xs text-[#A78BFA] font-medium">
                    {plan.skills}
                  </div>

                  <div className="pt-2 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]/80">
                      Suitable projects:
                    </p>
                    <ul className="space-y-2 text-sm text-[#B4BBD0]">
                      {plan.suitableFor.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className="w-4 h-4 text-[#FF941F] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8">
                  <Button
                    to="/services/website-development"
                    variant={plan.level === 'GO' ? 'accent' : 'secondary'}
                    className="w-full"
                  >
                    Customize {plan.name} Website
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#B4BBD0]">
            Note: Mobile responsive design and Basic SEO setup are included in every
            website package. Maintenance is discussed in quotation. Illustrative
            pricing, final quote after scope review.
          </p>

          {/* Links to Every Calculator */}
          <div className="mt-16 pt-12 border-t border-[#3A2E8A]/45">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F5F7FA] mb-2">
              Calculate your exact service package
            </h2>
            <p className="text-sm text-[#B4BBD0] mb-8">
              Open any calculator below to configure deliverables and see a live INR
              estimate.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {CALCULATOR_HUB_CARDS.map((calc) => (
                <Link
                  key={calc.id}
                  to={calc.href}
                  className="group block rounded-[20px] focus:outline-none"
                >
                  <Card hoverable className="h-full flex flex-col justify-between">
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#F5F7FA] mb-1.5">
                        {calc.title}
                      </h3>
                      <p className="text-sm text-[#B4BBD0] leading-relaxed">
                        {calc.description}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFB35C] group-hover:text-[#FF941F]">
                      Open calculator
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
