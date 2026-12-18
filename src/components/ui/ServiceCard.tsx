import { Link } from 'react-router-dom';
import {
  Globe,
  Megaphone,
  Share2,
  Mail,
  FileText,
  Video,
  Search,
  Plus,
  ArrowRight,
} from 'lucide-react';
import { Card } from './Card';
import type { ServiceNavItem } from '../../data/siteContent';

const iconMap = {
  Globe,
  Megaphone,
  Share2,
  Mail,
  FileText,
  Video,
  Search,
  Plus,
};

interface ServiceCardProps {
  service: ServiceNavItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.iconName];

  return (
    <Link
      to={service.href}
      className="group block h-full focus:outline-none rounded-[20px]"
    >
      <Card
        hoverable
        dashed={service.comingSoon}
        gradientHighlight={service.isCustomCta}
        className="h-full flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between gap-3 mb-5">
            <div
              className={
                service.isCustomCta
                  ? 'w-11 h-11 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-white'
                  : 'w-11 h-11 rounded-full bg-[#1C1654] border border-[#3A2E8A] flex items-center justify-center text-[#A78BFA] group-hover:border-[#FF941F]/60 group-hover:text-[#FFB35C] transition-colors'
              }
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>

            {service.number && (
              <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full text-xs font-semibold bg-[#1A1548] border border-[#3A2E8A]/80 text-[#B4BBD0]">
                {service.number}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap mb-2">
            <h3 className="font-heading text-lg font-bold text-[#F5F7FA]">
              {service.title}
            </h3>
            {service.comingSoon && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#2B1D14] text-[#FFB35C] border border-[#FF941F]/40">
                Coming Soon
              </span>
            )}
          </div>

          <p
            className={
              service.isCustomCta
                ? 'text-sm text-white/90 leading-relaxed'
                : 'text-sm text-[#B4BBD0] leading-relaxed'
            }
          >
            {service.shortDesc}
          </p>
        </div>

        <div className="mt-6 pt-2">
          {service.comingSoon ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#2B1D14] text-[#FFB35C] border border-[#FF941F]/40 group-hover:bg-[#FF941F] group-hover:text-[#070816] transition-colors">
              Notify me
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          ) : (
            <span
              className={
                service.isCustomCta
                  ? 'inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:translate-x-1 transition-transform'
                  : 'inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFB35C] group-hover:text-[#FF941F] group-hover:translate-x-1 transition-all'
              }
            >
              {service.ctaLabel}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          )}
        </div>
      </Card>
    </Link>
  );
}
