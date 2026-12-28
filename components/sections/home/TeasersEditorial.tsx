import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { RISKY_TECH_VENDORS } from '@/lib/riskyTechData';

export default function TeasersEditorial() {
  const topVendors = RISKY_TECH_VENDORS.slice(0, 5);

  return (
    <section className="section-spacing bg-white border-b border-[#E5E7EB]" aria-label="Barbon CIA and Barbon Risk Index">
      <div className="container-site">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* Card 1: Barbon CIA */}
          <div className="border border-[#E5E7EB] rounded-[8px] bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E5E7EB]">
                <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF]">
                  Training &amp; Certification
                </span>
                <span className="text-[11px] font-mono font-semibold px-2.5 py-1 bg-[#F0F5FF] text-[#0047FF] border border-[#C7D7FF] rounded-[4px]">
                  BARBON CIA
                </span>
              </div>

              <h2 className="text-[26px] sm:text-[30px] font-bold text-[#0A0A0A] tracking-[-0.02em] leading-tight mb-3">
                Barbon CIA
              </h2>

              <p className="text-[15px] text-[#404040] leading-[1.65] mb-6">
                Barbon CIA trains agents and brokers on insurance, cyber insurance, and winning clients — alongside structured pathways for underwriters, claims specialists, and risk professionals across Africa and emerging markets.
              </p>

              <div className="border border-[#E5E7EB] rounded-[6px] mb-8 divide-y divide-[#E5E7EB] text-[13.5px]">
                <div className="p-4">
                  <div className="font-mono text-[11px] font-semibold text-[#0047FF] uppercase mb-1">Level 01 · Foundation</div>
                  <div className="font-semibold text-[#0A0A0A]">Cyber Risk &amp; Insurance Coverage Fundamentals</div>
                </div>
                <div className="p-4">
                  <div className="font-mono text-[11px] font-semibold text-[#0047FF] uppercase mb-1">Level 02 · Professional</div>
                  <div className="font-semibold text-[#0A0A0A]">Underwriting, Risk Selection &amp; Winning Clients</div>
                </div>
                <div className="p-4">
                  <div className="font-mono text-[11px] font-semibold text-[#0047FF] uppercase mb-1">Level 03 · Advanced</div>
                  <div className="font-semibold text-[#0A0A0A]">Portfolio Accumulation, Reinsurance &amp; Emerging Tech</div>
                </div>
              </div>
            </div>

            <div>
              <Link
                href="/cyber-insurance-academy"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
              >
                <span>Explore Barbon CIA</span>
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Card 2: Barbon Risk Index */}
          <div className="border border-[#E5E7EB] rounded-[8px] bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E5E7EB]">
                <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF]">
                  Research &amp; Benchmark
                </span>
                <span className="text-[11px] font-mono font-semibold px-2.5 py-1 bg-[#F0F5FF] text-[#0047FF] border border-[#C7D7FF] rounded-[4px]">
                  2026 EDITION
                </span>
              </div>

              <h2 className="text-[26px] sm:text-[30px] font-bold text-[#0A0A0A] tracking-[-0.02em] leading-tight mb-3">
                Barbon Risk Index
              </h2>

              <p className="text-[15px] text-[#404040] leading-[1.65] mb-6">
                An empirical ranking of commercial technology providers scored by exploitability and vulnerability density using the Barbon Exploit Scoring System (BESS) and NIST CPE mapping.
              </p>

              <div className="border border-[#E5E7EB] rounded-[6px] mb-8 divide-y divide-[#E5E7EB] overflow-hidden">
                <div className="grid grid-cols-12 py-2.5 px-3.5 text-[11px] font-mono font-semibold text-[#6B7280] uppercase border-b border-[#E5E7EB]">
                  <div className="col-span-1">#</div>
                  <div className="col-span-6">Vendor</div>
                  <div className="col-span-3 text-right">Vulns</div>
                  <div className="col-span-2 text-right">Score</div>
                </div>
                {topVendors.map((v) => (
                  <div key={v.vendor} className="grid grid-cols-12 py-2.5 px-3.5 text-[13px] items-center">
                    <div className="col-span-1 font-mono text-[#6B7280]">{v.rank}</div>
                    <div className="col-span-6 font-semibold text-[#0A0A0A] truncate">{v.vendor}</div>
                    <div className="col-span-3 text-right font-mono text-[#404040]">{v.vulnerabilities.toLocaleString()}</div>
                    <div className="col-span-2 text-right font-mono font-semibold text-[#0047FF]">{v.weightedScore.toFixed(1)}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Link
                href="/risky-tech"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
              >
                <span>View Barbon Risk Index</span>
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
