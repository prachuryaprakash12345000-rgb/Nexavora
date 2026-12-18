import { Compass, Layers, Rocket, TrendingUp, ShieldCheck, Wallet, MessageSquare, CheckCircle } from 'lucide-react';
import { SITE } from '../config/site';
import { SeoMeta } from '../components/global/SeoMeta';
import { Breadcrumb } from '../components/global/Breadcrumb';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We understand your business model, audience, products, and practical growth priorities before suggesting any channel.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Strategize',
    description:
      'We define deliverables, platforms, content formats, and clear budget boundaries with ad spend kept separate from service fees.',
    icon: Layers,
  },
  {
    number: '03',
    title: 'Execute',
    description:
      'Our team builds your website, creatives, email flows, or ad campaigns and runs quality checks prior to launch.',
    icon: Rocket,
  },
  {
    number: '04',
    title: 'Optimize',
    description:
      'We review campaign responses and refine targeting, creatives, and messaging so your marketing keeps improving.',
    icon: TrendingUp,
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Upfront interactive estimates',
    description:
      'Use our public calculators to explore scope and illustrative pricing before starting a conversation.',
    icon: Wallet,
  },
  {
    title: 'Ad budgets stay in your control',
    description:
      'Platform ad spend on Google or Meta is never bundled into hidden agency markups.',
    icon: ShieldCheck,
  },
  {
    title: 'Modular services that scale',
    description:
      'Start with a focused landing page or social package and add automation, paid ads, or video production as you grow.',
    icon: CheckCircle,
  },
  {
    title: 'Direct communication',
    description:
      'Reach our team directly via WhatsApp, phone, or email for clear updates and scope discussions.',
    icon: MessageSquare,
  },
];

export function AboutPage() {
  return (
    <>
      <SeoMeta
        title={`About ${SITE.name}`}
        description="Learn how NEXAVORA helps Indian small businesses, startups, and growing brands build websites, run paid ads, and grow online with clear pricing."
        path="/about"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />

            {/* Company Story */}
            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF941F]">
                About {SITE.name}
              </p>
              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F5F7FA] leading-tight">
                Practical digital marketing built on{' '}
                <span className="text-gradient">clarity and execution</span>
              </h1>
              <p className="text-base text-[#B4BBD0] leading-relaxed">
                {SITE.name} is an Indian digital marketing agency focused on helping
                small businesses, startups, and growing brands establish a strong,
                measurable presence online. Many business owners hesitate to invest in
                digital marketing because scope and pricing often feel opaque.
              </p>
              <p className="text-base text-[#B4BBD0] leading-relaxed">
                We built {SITE.name} around a straightforward approach: pick the exact
                website features, ad platforms, email volume, or content formats you
                need, view an illustrative estimate upfront, and speak directly with
                our team to finalize a plan tailored to your goals.
              </p>
            </div>
          </div>

          {/* Our Process */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Process"
              title={
                <>
                  How we take projects from{' '}
                  <span className="text-gradient">idea to launch</span>
                </>
              }
            />

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <Card key={step.number} hoverable>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-full bg-[#1C1654] border border-[#3A2E8A] flex items-center justify-center text-[#A78BFA]">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#1A1548] border border-[#3A2E8A]/80 text-[#B4BBD0]">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#F5F7FA] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#B4BBD0] leading-relaxed">
                      {step.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Why Choose NEXAVORA */}
          <div>
            <SectionHeading
              align="left"
              eyebrow={`Why Choose ${SITE.name}`}
              title={
                <>
                  Designed for <span className="text-gradient">growing brands</span>
                </>
              }
            />

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {WHY_CHOOSE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <Card key={item.title} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#1C1654] border border-[#3A2E8A] flex items-center justify-center text-[#FFB35C] shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#F5F7FA] mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#B4BBD0] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Bottom CTA */}
          <Card className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#F5F7FA]">
                Want to explore an estimate right now?
              </h2>
              <p className="text-sm text-[#B4BBD0] mt-1">
                Try our interactive calculators or reach out for a free consultation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to="/calculators" variant="accent">
                Open Calculators
              </Button>
              <Button to="/contact" variant="secondary">
                Contact Team
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
