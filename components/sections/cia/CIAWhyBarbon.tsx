import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const pillars = [
  {
    heading: 'At the intersection of three disciplines',
    body: 'Barbon operates where technology risk, cybersecurity, and insurance meet. This position informs the Barbon CIA curriculum: grounded in how technology risk actually behaves, not just how it appears on an application form.',
  },
  {
    heading: 'Designed for agents, brokers & underwriters',
    body: 'The Barbon CIA curriculum is not a generic technology awareness course. It is built for people working in insurance — with the terminology, client advisory skills, and practical focus needed to win clients and underwrite cyber risk.',
  },
  {
    heading: 'Focused on practical knowledge',
    body: 'The goal of Barbon CIA is practical impact: equipping professionals to assess cyber risk, structure policies, handle claims, and lead confident conversations with commercial clients.',
  },
  {
    heading: 'A long-term commitment to Africa’s market',
    body: 'Sustainable cyber insurance development across Africa requires investment in people as well as underwriting infrastructure. Barbon CIA is part of that commitment.',
  },
];

export default function CIAWhyBarbon() {
  return (
    <section
      className="section-spacing bg-white border-b border-[#E5E7EB]"
      aria-labelledby="cia-why-barbon-heading"
    >
      <div className="container-site">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <p className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] mb-3">
              Why Barbon CIA
            </p>
            <h2
              id="cia-why-barbon-heading"
              className="text-[32px] md:text-[40px] font-bold tracking-[-0.025em] leading-[1.1] text-[#0A0A0A] mb-6 text-balance"
            >
              Cyber risk and insurance education built by practitioners.
            </h2>
            <div className="space-y-4 text-[16px] text-[#404040] leading-[1.7]">
              <p>
                Barbon Insurance Technologies works continuously with cyber risk, threat intelligence, and insurance underwriting across African and emerging markets.
              </p>
              <p>
                That work gives us a clear view of where knowledge gaps exist in the market. Barbon CIA exists to close those gaps so agents, brokers, and insurers can grow cyber insurance sustainably.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-[#E5E7EB]">
              <p className="text-[13px] font-mono font-semibold uppercase tracking-wider text-[#0A0A0A] mb-4">
                Related from Barbon
              </p>
              <ul className="space-y-2.5">
                {[
                  { label: 'Cyber Risk Intelligence Platform', href: '/platform' },
                  { label: 'AI Risk Assurance', href: '/ai' },
                  { label: 'Cyber Risk Solutions for Every Part of the Market', href: '/solutions' },
                  { label: 'Barbon BCI Program', href: '/resources/barbon-bci-program' },
                  { label: 'Cyber Insurance in Africa', href: '/resources/cyber-insurance-africa' },
                ].map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0047FF] hover:underline"
                    >
                      <ArrowRight size={13} aria-hidden="true" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-5">
            {pillars.map((p, i) => (
              <div key={p.heading} className="border border-[#E5E7EB] rounded-[8px] p-6 bg-white">
                <p className="text-[11.5px] font-mono font-semibold text-[#0047FF] mb-1.5">0{i + 1}</p>
                <h3 className="text-[17px] font-bold text-[#0A0A0A] mb-2 leading-[1.35]">
                  {p.heading}
                </h3>
                <p className="text-[14.5px] text-[#404040] leading-[1.65]">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
