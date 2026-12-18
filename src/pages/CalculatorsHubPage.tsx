import { Link } from 'react-router-dom';
import {
  ArrowRight,
  FileText,
  Globe,
  Mail,
  Megaphone,
  Share2,
} from 'lucide-react';
import { CALCULATOR_HUB_CARDS } from '../data/siteContent';
import { SeoMeta } from '../components/global/SeoMeta';
import { Breadcrumb } from '../components/global/Breadcrumb';
import { Card } from '../components/ui/Card';
import { SectionHeading } from '../components/ui/SectionHeading';

const iconMap = {
  Globe,
  Megaphone,
  Mail,
  FileText,
  Share2,
};

export function CalculatorsHubPage() {
  return (
    <>
      <SeoMeta
        title="Digital Marketing Budget & Service Calculators"
        description="Interactive INR calculators for Website Development, Google & Meta Ads, Email Marketing, Content Packages, and Monthly Digital Marketing Budgets."
        path="/calculators"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: 'Home', to: '/' }, { label: 'Calculators' }]}
          />

          <SectionHeading
            align="left"
            eyebrow="Interactive Estimators"
            title={
              <>
                See your estimate{' '}
                <span className="text-gradient">before you enquire</span>
              </>
            }
            subtitle="Pick any service calculator below, adjust features or quantities in real time, and send your selection directly to our team on WhatsApp."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CALCULATOR_HUB_CARDS.map((calc, index) => {
              const Icon = iconMap[calc.iconName];
              return (
                <Link
                  key={calc.id}
                  to={calc.href}
                  className="group block h-full focus:outline-none rounded-[20px]"
                >
                  <Card hoverable className="h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-11 h-11 rounded-full bg-[#1C1654] border border-[#3A2E8A] flex items-center justify-center text-[#A78BFA] group-hover:border-[#FF941F]/60 group-hover:text-[#FFB35C] transition-colors">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-[#1A1548] border border-[#3A2E8A]/80 text-[#B4BBD0]">
                          0{index + 1}
                        </span>
                      </div>

                      <h2 className="font-heading text-xl font-bold text-[#F5F7FA] mb-2">
                        {calc.title}
                      </h2>
                      <p className="text-sm text-[#B4BBD0] leading-relaxed">
                        {calc.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFB35C] group-hover:text-[#FF941F] group-hover:translate-x-1 transition-all">
                        Open calculator
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
