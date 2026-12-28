import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import UnderwritingWorkbench from '@/components/mockups/UnderwritingWorkbench';

export default function HeroEditorial() {
  return (
    <section className="pt-28 pb-20 md:pt-36 md:pb-28 bg-white border-b border-[#E5E7EB]" aria-labelledby="hero-title">
      <div className="container-site">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col justify-center pt-2">
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#0047FF]" aria-hidden="true" />
              <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF]">
                Cyber Risk Intelligence · Africa
              </span>
            </div>

            <h1
              id="hero-title"
              className="text-[40px] sm:text-[52px] lg:text-[60px] font-bold text-[#0A0A0A] tracking-[-0.03em] leading-[1.05] mb-6 text-balance"
            >
              Underwriting infrastructure for cyber risk in Africa.
            </h1>

            <p className="text-[17px] sm:text-[18.5px] text-[#404040] leading-[1.65] mb-8 max-w-[540px]">
              Barbon Insurance Technologies builds cyber risk intelligence, AI risk assurance, and professional underwriting infrastructure — enabling insurers, reinsurers, brokers, and industry stakeholders to underwrite modern technology with measurable confidence.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
              <Link
                href="/demo"
                id="hero-cta-primary"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors"
              >
                <span>Request a Briefing</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/platform"
                id="hero-cta-secondary"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 text-[15px] font-semibold text-[#0A0A0A] hover:text-[#0047FF] transition-colors group"
              >
                <span>Explore Cyber Risk Intelligence</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
            </div>

            {/* Factual Posture Baseline */}
            <div className="pt-6 border-t border-[#E5E7EB]">
              <p className="text-[12px] font-mono text-[#6B7280] tracking-wide uppercase leading-relaxed">
                Independent &amp; Vendor-Neutral · Continuous Read-Only Telemetry · Africa &amp; Global
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6">
            <UnderwritingWorkbench />
          </div>
        </div>
      </div>
    </section>
  );
}
