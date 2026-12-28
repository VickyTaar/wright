'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from '@/components/ui/Logo';

const navLinks = [
  { label: 'Cyber Risk', href: '/platform' },
  { label: 'AI Assurance', href: '/ai' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Risk Index', href: '/risky-tech' },
  { label: 'Barbon CIA', href: '/cyber-insurance-academy' },
  { label: 'Approach', href: '/security' },
  { label: 'Insights', href: '/resources' },
  { label: 'About', href: '/about' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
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
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-colors duration-200 ${
        scrolled ? 'border-b border-[#D1D5DB]' : 'border-b border-[#E5E7EB]'
      }`}
    >
      <div className="container-site">
        <nav
          aria-label="Main navigation"
          className="flex items-center justify-between h-18"
        >
          {/* Brand mark */}
          <Link
            href="/"
            aria-label="Barbon Insurance Technologies - Home"
            className="flex items-center shrink-0 py-2"
          >
            <Logo size={28} />
          </Link>

          {/* Desktop links */}
          <div className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[14px] transition-colors py-1.5 whitespace-nowrap ${
                    isActive
                      ? 'text-[#0047FF] font-semibold'
                      : 'text-[#404040] hover:text-[#0A0A0A] font-medium'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Tablet / small-desktop links */}
          <div className="hidden lg:flex xl:hidden items-center gap-5">
            {navLinks.slice(0, 6).map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[13.5px] transition-colors py-1.5 whitespace-nowrap ${
                    isActive
                      ? 'text-[#0047FF] font-semibold'
                      : 'text-[#404040] hover:text-[#0A0A0A] font-medium'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <Link
              href="/contact"
              className={`text-[14px] transition-colors whitespace-nowrap ${
                pathname === '/contact'
                  ? 'text-[#0047FF] font-semibold'
                  : 'text-[#404040] hover:text-[#0A0A0A] font-medium'
              }`}
            >
              Contact
            </Link>
            <Link
              href="/demo"
              id="nav-cta"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[14px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors whitespace-nowrap"
            >
              <span>Request a Briefing</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile / Tablet Menu Button */}
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center p-2.5 text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="lg:hidden fixed inset-0 top-18 bg-white z-40 flex flex-col overflow-y-auto border-t border-[#E5E7EB]"
        >
          <nav className="flex flex-col p-6 space-y-1">
            {[...navLinks, { label: 'Contact', href: '/contact' }].map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-3.5 text-[16px] transition-colors border-b border-[#E5E7EB] ${
                    isActive
                      ? 'text-[#0047FF] font-semibold'
                      : 'text-[#0A0A0A] font-medium hover:text-[#0047FF]'
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-6 space-y-4">
              <Link
                href="/demo"
                className="flex items-center justify-center gap-2 w-full py-3.5 text-[15px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                <span>Request a Briefing</span>
                <ArrowRight size={15} />
              </Link>
              <div className="pt-4 border-t border-[#E5E7EB] flex flex-col gap-2 text-[14px] text-[#404040]">
                <a href="tel:+254706906363" className="hover:text-[#0047FF] font-medium">
                  0706 906 363
                </a>
                <a href="mailto:victor@barbon.tech" className="hover:text-[#0047FF] font-medium">
                  victor@barbon.tech
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
