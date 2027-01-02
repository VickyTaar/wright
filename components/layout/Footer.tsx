import { Mail, Phone } from 'lucide-react';
import Logo from '@/components/ui/Logo';

const footerNav = {
  platform: {
    label: 'Platform',
    links: [
      { label: 'Cyber Insurance & Risk Analytics', href: '/platform' },
      { label: 'AI Risk Assurance', href: '/ai' },
      { label: 'Our Approach', href: '/security' },
      { label: 'Barbon Risk Index', href: '/risky-tech' },
      { label: 'Request a Briefing', href: '/demo' },
    ],
  },
  solutions: {
    label: 'Market Solutions',
    links: [
      { label: 'Insurers', href: '/solutions/insurers' },
      { label: 'Reinsurers', href: '/solutions/reinsurers' },
      { label: 'Insurance brokers', href: '/solutions/insurance-brokers' },
      { label: 'Managing general agents', href: '/solutions/managing-general-agents' },
      { label: 'All Market Solutions', href: '/solutions' },
    ],
  },
  company: {
    label: 'Company & Education',
    links: [
      { label: 'About Barbon', href: '/about' },
      { label: 'Barbon CIA (Cyber Insurance Academy)', href: '/cyber-insurance-academy' },
      { label: 'Barbon BCI Program', href: '/resources/barbon-bci-program' },
      { label: 'Insights & Research', href: '/resources' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  legal: {
    label: 'Legal & Governance',
    links: [
      { label: 'Privacy Policy', href: '/legal/privacy' },
      { label: 'Terms of Service', href: '/legal/terms' },
      { label: 'Cookie Policy', href: '/legal/cookies' },
      { label: 'Data Processing Agreement', href: '/legal/dpa' },
    ],
  },
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer role="contentinfo" className="border-t border-[#E5E7EB] bg-white">
      <div className="container-site py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="sm:col-span-2">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className="inline-block mb-4">
              <Logo size={28} />
            </a>
            <p className="text-[14.5px] text-[#404040] leading-relaxed max-w-[300px] mb-6">
              Cyber insurance, risk analytics, and underwriting infrastructure for Africa. Enabling insurers, reinsurers, brokers, and industry stakeholders to underwrite modern technology with confidence.
            </p>
            <div className="flex flex-col gap-2.5 text-[14px] text-[#0A0A0A]">
              <a
                href="mailto:hello@barbon.tech"
                className="hover:text-[#0047FF] transition-colors inline-flex items-center gap-2.5 font-medium"
              >
                <Mail size={15} className="text-[#0047FF]" aria-hidden="true" />
                hello@barbon.tech
              </a>
              <a
                href="tel:+254706906363"
                className="hover:text-[#0047FF] transition-colors inline-flex items-center gap-2.5 font-medium"
              >
                <Phone size={15} className="text-[#0047FF]" aria-hidden="true" />
                +254706906363
              </a>
              <a
                href="https://linkedin.com/company/barbon-insurance-technologies"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0047FF] transition-colors mt-1 inline-flex items-center gap-2.5 text-[13.5px] text-[#404040]"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-[#0047FF]" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>

          {/* Navigation columns */}
          {Object.values(footerNav).map((section) => (
            <div key={section.label} className="col-span-1">
              <h3 className="text-[12px] font-mono font-semibold uppercase tracking-wider text-[#0A0A0A] mb-4">
                {section.label}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[14px] text-[#404040] hover:text-[#0047FF] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[#E5E7EB]">
        <div className="container-site py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#6B7280]">
          <p>
            © {currentYear} Barbon Insurance Technologies. All rights reserved.
          </p>
          <p>
            Cyber Insurance &amp; Risk Analytics Infrastructure for Africa.
          </p>
        </div>
      </div>
    </footer>
  );
}
