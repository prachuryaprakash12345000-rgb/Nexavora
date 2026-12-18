import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { SITE } from '../../config/site';
import { phoneHref, telegramLink, whatsappLink } from '../../lib/contact';
import { Button } from '../ui/Button';

export function Footer() {
  const [quickGoal, setQuickGoal] = useState('');

  const handleQuickWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = quickGoal.trim()
      ? `Hi ${SITE.name}, I would like a quote for: ${quickGoal.trim()}`
      : `Hi ${SITE.name}, I would like to request a digital marketing quote.`;
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer');
    setQuickGoal('');
  };

  // Only render social links that are non-empty strings in SITE config
  const socialLinks = [
    {
      label: 'Facebook',
      url: SITE.facebookUrl.trim(),
      icon: Facebook,
    },
    {
      label: 'Instagram',
      url: SITE.instagramUrl.trim(),
      icon: Instagram,
    },
    {
      label: 'LinkedIn',
      url: SITE.linkedinUrl.trim(),
      icon: Linkedin,
    },
    {
      label: 'Telegram',
      url: SITE.telegramUsername.trim()
        ? telegramLink(`Hi ${SITE.name}, I want to know more about your services.`)
        : '',
      icon: Send,
    },
  ].filter((item) => item.url.length > 0);

  return (
    <footer className="bg-[#070816] border-t border-[#3A2E8A]/50 pt-14 pb-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#3A2E8A]/40">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block" aria-label={`${SITE.name} Home`}>
              <img
                src="/logo.png"
                alt={`${SITE.name} logo`}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#B4BBD0] leading-relaxed max-w-xs">
              {SITE.tagline}
              <br />
              <span className="text-[#F5F7FA]/80">{SITE.domain}</span>
            </p>

            {socialLinks.length > 0 && (
              <div className="flex items-center gap-3 pt-1">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="w-10 h-10 rounded-full bg-[#0E1030] border border-[#3A2E8A] inline-flex items-center justify-center text-[#B4BBD0] hover:border-[#FF941F] hover:text-[#FFB35C] transition-colors"
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-heading text-sm font-bold text-[#F5F7FA] uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-[#B4BBD0]">
              <li>
                <Link to="/" className="hover:text-[#FFB35C] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/calculators" className="hover:text-[#FFB35C] transition-colors">
                  Calculators
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-[#FFB35C] transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FFB35C] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FFB35C] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-heading text-sm font-bold text-[#F5F7FA] uppercase tracking-wider">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-[#B4BBD0]">
              <li>
                <Link
                  to="/services/website-development"
                  className="hover:text-[#FFB35C] transition-colors"
                >
                  Website Development
                </Link>
              </li>
              <li>
                <Link
                  to="/services/google-meta-ads"
                  className="hover:text-[#FFB35C] transition-colors"
                >
                  Google &amp; Meta Ads
                </Link>
              </li>
              <li>
                <Link
                  to="/services/digital-marketing-budget"
                  className="hover:text-[#FFB35C] transition-colors"
                >
                  Social Media &amp; AI Video
                </Link>
              </li>
              <li>
                <Link
                  to="/services/email-marketing"
                  className="hover:text-[#FFB35C] transition-colors"
                >
                  Email Marketing
                </Link>
              </li>
              <li>
                <Link
                  to="/services/content-marketing"
                  className="hover:text-[#FFB35C] transition-colors"
                >
                  Content Marketing
                </Link>
              </li>
              <li>
                <Link
                  to="/services/seo"
                  className="hover:text-[#FFB35C] transition-colors inline-flex items-center gap-1.5"
                >
                  SEO (Coming Soon)
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & WhatsApp Quote Box */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-sm font-bold text-[#F5F7FA] uppercase tracking-wider">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B4BBD0]">
              {SITE.phone && (
                <li>
                  <a
                    href={phoneHref()}
                    className="inline-flex items-center gap-2 hover:text-[#FFB35C] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#FF941F] shrink-0" aria-hidden="true" />
                    <span>{SITE.phone}</span>
                  </a>
                </li>
              )}
              {SITE.email && (
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#FFB35C] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#FF941F] shrink-0" aria-hidden="true" />
                    <span>{SITE.email}</span>
                  </a>
                </li>
              )}
            </ul>

            {/* Newsletter-style "Get a quote on WhatsApp" box */}
            <form
              onSubmit={handleQuickWhatsApp}
              className="rounded-2xl bg-[#0E1030] border border-[#3A2E8A] p-3.5 space-y-2.5"
            >
              <label
                htmlFor="footer-wa-quote"
                className="block text-xs font-semibold text-[#F5F7FA]"
              >
                Get a quote on WhatsApp
              </label>
              <input
                id="footer-wa-quote"
                type="text"
                value={quickGoal}
                onChange={(e) => setQuickGoal(e.target.value)}
                placeholder="e.g. Business website + Meta ads"
                className="w-full rounded-xl bg-[#070816] border border-[#3A2E8A] px-3 py-2 text-xs text-[#F5F7FA] placeholder-[#B4BBD0]/50 focus:border-[#FF941F] focus:outline-none"
              />
              <Button type="submit" variant="accent" className="w-full min-h-[40px] py-1.5 text-xs">
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                Chat on WhatsApp
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B4BBD0]">
          <p>© 2026 {SITE.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-[#FFB35C] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#FFB35C] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
