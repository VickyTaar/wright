import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CTAEditorial from '@/components/sections/home/CTAEditorial';
import { ArrowRight, FileText, BookOpen, BarChart3, Newspaper } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Insights — Barbon Insurance Technologies',
  description:
    'Frameworks, guides, and technical intelligence from Barbon — covering cyber risk underwriting, AI risk assurance, vendor assurance methodology, and continuous monitoring.',
  alternates: {
    canonical: 'https://barbon.tech/resources',
  },
  openGraph: {
    url: 'https://barbon.tech/resources',
  },
};

const resources = [
  {
    type: 'Program',
    icon: Newspaper,
    title: 'Introducing the Barbon BCI Program',
    description:
      'Barbon BCI, the Barbon Cyber Insurance Program, gives insurance brokers a structured way to identify clients with meaningful technology exposure and turn cyber risk into cyber insurance opportunities.',
    href: '/resources/barbon-bci-program',
  },
  {
    type: 'Guide',
    icon: BookOpen,
    title: 'Cyber Insurance Underwriting in the Age of Continuous Risk',
    description:
      'How continuous technical assessment changes the underwriting model — and why annual questionnaires are no longer sufficient for modern cyber risk.',
    href: '/resources/cyber-underwriting-guide',
  },
  {
    type: 'Framework',
    icon: FileText,
    title: 'AI Risk Assurance Framework',
    description:
      "Barbon's structured methodology for independently evaluating autonomous AI systems — covering security, governance, reliability, and financial exposure.",
    href: '/resources/ai-risk-framework',
  },
  {
    type: 'Guide',
    icon: BookOpen,
    title: 'Vendor Assurance Methodology',
    description:
      'How Barbon independently validates whether cybersecurity vendors are reducing organizational risk — not just fulfilling contractual requirements.',
    href: '/resources/vendor-assurance',
  },
  {
    type: 'Overview',
    icon: BarChart3,
    title: 'Continuous Monitoring: What We Collect and Why',
    description:
      "A technical overview of the signal sources, monitoring cadence, and intelligence transformations that power Barbon's risk scoring engine.",
    href: '/resources/continuous-monitoring',
  },
  {
    type: 'Framework',
    icon: FileText,
    title: 'Cyber Risk Scoring Methodology',
    description:
      "The technical specification behind Barbon's proprietary Cyber Risk Score — inputs, weightings, model assumptions, and interpretation guidance.",
    href: '/resources/risk-scoring',
  },
  {
    type: 'Guide',
    icon: BookOpen,
    title: 'AI Governance for Insurance Underwriters',
    description:
      'A practical guide for underwriters evaluating AI risk — covering governance frameworks, regulatory landscape, and assessment criteria.',
    href: '/resources/ai-governance-guide',
  },
  {
    type: 'Article',
    icon: Newspaper,
    title: "Cyber Insurance in Africa: The CISO's Guide to Cyber Risk Insurance",
    description:
      'Cyber insurance is becoming critical across Africa. Learn what CISOs need to know about choosing the right provider — and why technology risk intelligence matters.',
    href: '/resources/cyber-insurance-africa',
  },
  {
    type: 'Article',
    icon: Newspaper,
    title: "Cyber Insurance in Kenya: A CISO's Guide to Choosing the Right Provider",
    description:
      "Kenya's digital economy is creating new forms of cyber risk. Choosing the right cyber insurance provider requires a deeper understanding of technology risk.",
    href: '/resources/cyber-insurance-kenya',
  },
  {
    type: 'Article',
    icon: Newspaper,
    title: 'How CISOs Should Choose Cyber Insurance in 2026',
    description:
      'A practical eight-step guide for CISOs on evaluating cyber insurance providers — from attack surface mapping to incident response and underwriting expertise.',
    href: '/resources/ciso-cyber-insurance-guide-2026',
  },
  {
    type: 'Article',
    icon: Newspaper,
    title: 'Cyber Insurance for Intellectual Property: Protecting Your Most Valuable Digital Assets',
    description:
      'Source code, AI models, trade secrets — your most valuable assets may be digital. Learn how cyber insurance and technology risk intelligence can protect them.',
    href: '/resources/cyber-insurance-intellectual-property',
  },
  {
    type: 'Article',
    icon: Newspaper,
    title: 'Best Cyber Insurance Providers in Kenya: What CISOs Should Look For',
    description:
      'Searching for the best cyber insurance in Kenya? Start by looking beyond the premium. A guide for CISOs and risk executives on evaluating providers.',
    href: '/resources/best-cyber-insurance-kenya',
  },
];

export default function ResourcesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-16 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site">
            <p className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] mb-4">
              Insights
            </p>
            <h1 className="text-[40px] md:text-[54px] font-bold tracking-[-0.03em] leading-[1.06] text-[#0A0A0A] mb-5 max-w-2xl">
              Frameworks &amp; intelligence.
            </h1>
            <p className="text-[18px] text-[#404040] leading-[1.65] max-w-xl">
              Guides, methodologies, and technical frameworks for insurers, reinsurers, brokers, and organizations navigating technology risk and insurance.
            </p>
          </div>
        </div>

        <section className="section-spacing bg-white border-b border-[#E5E7EB]" aria-labelledby="resources-list">
          <div className="container-site">
            <h2 id="resources-list" className="sr-only">All insights</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources.map((res) => (
                <article
                  key={res.title}
                  className="bg-white border border-[#E5E7EB] rounded-[8px] p-6 flex flex-col justify-between hover:border-[#0047FF] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-mono font-semibold uppercase px-2.5 py-1 rounded-[4px] bg-[#F0F5FF] text-[#0047FF] border border-[#C7D7FF]">
                        {res.type}
                      </span>
                      <res.icon size={16} className="text-[#0047FF]" aria-hidden="true" />
                    </div>
                    <h3 className="text-[17px] font-bold text-[#0A0A0A] mb-2.5 leading-snug">
                      {res.title}
                    </h3>
                    <p className="text-[14px] text-[#404040] leading-[1.65] mb-6">
                      {res.description}
                    </p>
                  </div>
                  <div>
                    <Link
                      href={res.href}
                      className="inline-flex items-center gap-2 px-4 py-2 text-[13.5px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
                    >
                      <span>Read more</span>
                      <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CTAEditorial />
      </main>
      <Footer />
    </>
  );
}
