import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SITE } from '../../config/site';
import { SERVICE_DROPDOWN_LINKS } from '../../data/siteContent';
import { Button } from '../ui/Button';
import { cn } from '../../lib/cn';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  }, [location.pathname, location.hash]);

  // Close desktop dropdown on click outside or Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isServicesActive = location.pathname.startsWith('/services');

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'text-sm font-medium transition-colors py-2',
      isActive ? 'text-[#FF941F]' : 'text-[#F5F7FA]/90 hover:text-[#FFB35C]'
    );

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070816]/85 backdrop-blur-xl border-b border-[#3A2E8A]/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          className="inline-flex items-center shrink-0 focus:outline-none rounded-lg"
          aria-label={`${SITE.name} Home`}
        >
          <img
            src="/logo.png"
            alt={`${SITE.name} — Digital Marketing Agency`}
            className="h-11 sm:h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-7">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={cn(
                'inline-flex items-center gap-1 text-sm font-medium transition-colors py-2',
                isServicesActive
                  ? 'text-[#FF941F]'
                  : 'text-[#F5F7FA]/90 hover:text-[#FFB35C]'
              )}
            >
              Services
              <ChevronDown
                className={cn(
                  'w-4 h-4 transition-transform duration-200',
                  servicesOpen && 'rotate-180'
                )}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full pt-2 w-80 z-50">
                <div className="rounded-[20px] bg-[#0E1030] border border-[#3A2E8A] p-2.5 shadow-2xl divide-y divide-[#3A2E8A]/30">
                  {SERVICE_DROPDOWN_LINKS.map((item) => (
                    <Link
                      key={item.title}
                      to={item.href}
                      onClick={() => setServicesOpen(false)}
                      className="block px-3.5 py-2.5 rounded-xl hover:bg-[#1A1648] transition-colors group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#F5F7FA] group-hover:text-[#FFB35C] transition-colors">
                          {item.title}
                        </span>
                        {item.comingSoon && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#2B1D14] text-[#FFB35C] border border-[#FF941F]/40">
                            Soon
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#B4BBD0] mt-0.5">{item.subtitle}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/calculators" className={navLinkClass}>
            Calculators
          </NavLink>
          <NavLink to="/pricing" className={navLinkClass}>
            Pricing
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <Button to="/contact" variant="accent">
            Get Free Consultation
          </Button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden w-11 h-11 rounded-full bg-[#0E1030] border border-[#3A2E8A] inline-flex items-center justify-center text-[#F5F7FA] hover:border-[#FF941F]"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#0A0B24] border-b border-[#3A2E8A] px-4 pt-3 pb-6 space-y-2 max-h-[calc(100vh-5rem)] overflow-y-auto"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              cn(
                'block px-4 py-2.5 rounded-xl text-sm font-medium',
                isActive ? 'bg-[#17134A] text-[#FF941F]' : 'text-[#F5F7FA]'
              )
            }
          >
            Home
          </NavLink>

          {/* Mobile Services Accordion */}
          <div className="rounded-xl border border-[#3A2E8A]/60 bg-[#0E1030]/60 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              aria-expanded={mobileServicesOpen}
              className="w-full px-4 py-2.5 flex items-center justify-between text-sm font-medium text-[#F5F7FA]"
            >
              <span className={isServicesActive ? 'text-[#FF941F]' : undefined}>
                Services
              </span>
              <ChevronDown
                className={cn(
                  'w-4 h-4 transition-transform',
                  mobileServicesOpen && 'rotate-180'
                )}
                aria-hidden="true"
              />
            </button>

            {mobileServicesOpen && (
              <div className="px-2 pb-2 space-y-1 border-t border-[#3A2E8A]/40 pt-1.5">
                {SERVICE_DROPDOWN_LINKS.map((item) => (
                  <Link
                    key={item.title}
                    to={item.href}
                    className="block px-3 py-2 rounded-lg text-sm text-[#B4BBD0] hover:bg-[#1A1648] hover:text-white"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink
            to="/calculators"
            className={({ isActive }) =>
              cn(
                'block px-4 py-2.5 rounded-xl text-sm font-medium',
                isActive ? 'bg-[#17134A] text-[#FF941F]' : 'text-[#F5F7FA]'
              )
            }
          >
            Calculators
          </NavLink>
          <NavLink
            to="/pricing"
            className={({ isActive }) =>
              cn(
                'block px-4 py-2.5 rounded-xl text-sm font-medium',
                isActive ? 'bg-[#17134A] text-[#FF941F]' : 'text-[#F5F7FA]'
              )
            }
          >
            Pricing
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              cn(
                'block px-4 py-2.5 rounded-xl text-sm font-medium',
                isActive ? 'bg-[#17134A] text-[#FF941F]' : 'text-[#F5F7FA]'
              )
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              cn(
                'block px-4 py-2.5 rounded-xl text-sm font-medium',
                isActive ? 'bg-[#17134A] text-[#FF941F]' : 'text-[#F5F7FA]'
              )
            }
          >
            Contact
          </NavLink>

          <div className="pt-3">
            <Button to="/contact" variant="accent" className="w-full">
              Get Free Consultation
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
