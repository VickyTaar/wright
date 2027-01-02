'use client';

import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from '@/components/ui/Logo';

const navLinks = [
  { label: 'Cyber Insurance & Risk Analytics', href: '/platform' },
  { label: 'AI Assurance', href: '/ai' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Risk Index', href: '/risky-tech', badge: 'NEW' },
  { label: 'Barbon CIA', href: '/cyber-insurance-academy', badge: 'NEW' },
  { label: 'Approach', href: '/security' },
  { label: 'Insights', href: '/resources' },
  { label: 'About', href: '/about' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-200 ${
        scrolled ? 'border-b border-[#D1D5DB] shadow-xs' : 'border-b border-[#E5E7EB]'
      }`}
    >
      <div className="container-site">
        <nav
          aria-label="Main navigation"
          className="flex items-center gap-3 h-18"
        >
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            aria-label="Barbon Insurance Technologies - Home"
            className="flex items-center gap-2 shrink-0"
          >
            <Logo size={30} />
          </a>

          <div className="flex-1" />

          {/* Desktop Nav Links: centered pill with full browser page navigation */}
          <div className="hidden xl:flex items-center gap-0.5 bg-[#F9FAFB] border border-[#E5E7EB] rounded-full px-1.5 py-1.5">
            {navLinks.slice(0, 7).map((link) => {
              const isActive =
                pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-2.5 py-1.5 text-[12.5px] transition-all duration-150 rounded-full flex items-center gap-1.5 whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-[#0A0A0A] shadow-xs border border-[#E5E7EB] font-semibold'
                      : 'text-[#404040] hover:text-[#0A0A0A] hover:bg-white font-medium'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="px-1.5 py-0 text-[9px] font-bold tracking-wider text-white uppercase bg-[#0047FF] rounded-full leading-4">
                      {link.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </div>

          {/* Medium / Tablet screens: compact pill */}
          <div className="hidden md:flex xl:hidden items-center gap-0.5 bg-[#F9FAFB] border border-[#E5E7EB] rounded-full px-1.5 py-1">
            {navLinks.slice(0, 4).map((link) => {
              const isActive =
                pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-2.5 py-1 text-[12px] rounded-full transition-all whitespace-nowrap flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-white text-[#0A0A0A] shadow-xs border border-[#E5E7EB] font-semibold'
                      : 'text-[#404040] hover:text-[#0A0A0A] hover:bg-white font-medium'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="px-1.5 py-0 text-[9px] font-bold tracking-wider text-white uppercase bg-[#0047FF] rounded-full leading-4">
                      {link.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </div>

          <div className="flex-1" />

          {/* About (2xl), Contact + Pill CTA */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <a
              href="/about"
              className={`hidden 2xl:inline-flex px-3 py-2 text-[13px] font-medium rounded-full transition-colors whitespace-nowrap ${
                pathname === '/about'
                  ? 'text-[#0047FF] bg-[#F0F5FF] font-semibold'
                  : 'text-[#404040] hover:text-[#0A0A0A] hover:bg-[#F9FAFB]'
              }`}
            >
              About
            </a>
            <a
              href="/contact"
              className={`px-3 py-2 text-[13px] font-medium rounded-full transition-colors whitespace-nowrap ${
                pathname === '/contact'
                  ? 'text-[#0047FF] bg-[#F0F5FF] font-semibold'
                  : 'text-[#404040] hover:text-[#0A0A0A] hover:bg-[#F9FAFB]'
              }`}
            >
              Contact
            </a>
            <a
              href="/demo"
              id="nav-cta"
              className="group inline-flex items-center gap-2 px-4.5 py-2.5 text-[13px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-full transition-colors duration-150 whitespace-nowrap"
            >
              <span>Request a Briefing</span>
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center p-2.5 rounded-full text-white bg-[#0047FF] hover:bg-[#0038CC] transition-colors shrink-0 cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="md:hidden fixed inset-0 top-18 bg-white z-40 flex flex-col overflow-y-auto border-t border-[#E5E7EB]"
        >
          <nav className="flex flex-col gap-1 p-5">
            {[...navLinks, { label: 'Contact', href: '/contact' }].map((link) => {
              const isActive =
                pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between px-4 py-3 text-[15px] rounded-full transition-colors ${
                    isActive
                      ? 'bg-[#F0F5FF] text-[#0047FF] font-semibold'
                      : 'text-[#0A0A0A] hover:bg-[#F9FAFB] font-medium'
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase bg-[#0047FF] rounded-full">
                      {link.badge}
                    </span>
                  )}
                </a>
              );
            })}
            <div className="mt-4 pt-4 border-t border-[#E5E7EB] space-y-4">
              <a
                href="/demo"
                className="flex items-center justify-center gap-2 w-full px-5 py-3.5 text-[15px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-full transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                <span>Request a Briefing</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <div className="px-4 flex flex-col gap-2 text-[14px] text-[#404040]">
                <a href="tel:+254706906363" className="hover:text-[#0047FF] font-medium">
                  +254706906363
                </a>
                <a href="mailto:hello@barbon.tech" className="hover:text-[#0047FF] font-medium">
                  hello@barbon.tech
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
