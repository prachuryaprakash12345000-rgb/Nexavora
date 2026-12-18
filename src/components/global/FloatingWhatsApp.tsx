import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { SITE } from '../../config/site';
import { whatsappLink } from '../../lib/contact';
import { cn } from '../../lib/cn';

const CALCULATOR_PATHS = [
  '/services/website-development',
  '/services/google-meta-ads',
  '/services/email-marketing',
  '/services/content-marketing',
  '/services/digital-marketing-budget',
];

export function FloatingWhatsApp() {
  const { pathname } = useLocation();
  const hasMobileBottomBar = CALCULATOR_PATHS.includes(pathname);

  const href = whatsappLink(`Hi ${SITE.name}, I want to know more about your services.`);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${SITE.name} on WhatsApp`}
      className={cn(
        'fixed right-4 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] text-[#070816] font-semibold px-4 min-h-[48px] shadow-[0_8px_28px_rgba(37,211,102,0.4)] hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200',
        hasMobileBottomBar ? 'bottom-20 lg:bottom-6' : 'bottom-5 sm:bottom-6'
      )}
    >
      <MessageCircle className="w-5 h-5 fill-[#070816]/15" aria-hidden="true" />
      <span className="hidden sm:inline text-sm">WhatsApp Us</span>
    </a>
  );
}
