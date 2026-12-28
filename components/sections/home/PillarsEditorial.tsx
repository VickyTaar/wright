import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const pillars = [
  {
    num: '01',
    title: 'Cyber Risk Intelligence',
    description:
      'Continuous technical telemetry and an explainable 0–100 Cyber Risk Score that replace static annual questionnaires with real-time exposure monitoring across the policy lifecycle.',
    href: '/platform',
    linkLabel: 'Explore Cyber Risk',
  },
  {
    num: '02',
    title: 'AI Risk Assurance',
    description:
      'Independent pre-deployment evaluation and continuous operational monitoring for autonomous AI systems across security, governance, reliability, and financial loss boundaries.',
    href: '/ai',
    linkLabel: 'Explore AI Assurance',
  },
  {
    num: '03',
    title: 'Barbon CIA',
    description:
      'Structured training and certification that trains agents, brokers, and underwriters on insurance, cyber insurance, and winning clients across Africa and emerging markets.',
    href: '/cyber-insurance-academy',
    linkLabel: 'Explore Barbon CIA',
  },
];

export default function PillarsEditorial() {
  return (
    <section className="section-spacing bg-white border-b border-[#E5E7EB]" aria-labelledby="pillars-title">
      <div className="container-site">
        <div className="max-w-2xl mb-14">
          <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] block mb-3">
            Core Infrastructure
          </span>
          <h2
            id="pillars-title"
            className="text-[32px] sm:text-[42px] font-bold text-[#0A0A0A] tracking-[-0.025em] leading-[1.1]"
          >
            Three pillars of technology risk underwriting.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col justify-between border border-[#E5E7EB] rounded-[8px] p-7 bg-white"
            >
              <div>
                <div className="font-mono text-[12px] font-semibold text-[#0047FF] mb-4">
                  {pillar.num}
                </div>
                <h3 className="text-[22px] font-bold text-[#0A0A0A] tracking-[-0.015em] mb-3 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-[15px] text-[#404040] leading-[1.65] mb-8">
                  {pillar.description}
                </p>
              </div>
              <div>
                <Link
                  href={pillar.href}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-[14px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
                >
                  <span>{pillar.linkLabel}</span>
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
