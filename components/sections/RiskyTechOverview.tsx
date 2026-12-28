import { ShieldCheck, AlertCircle, TrendingUp, Layers } from 'lucide-react';

export default function RiskyTechOverview() {
  return (
    <section className="section-spacing bg-white border-b border-[#E5E7EB]">
      <div className="container-site">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-[12px] font-mono font-semibold text-[#0047FF] tracking-wider uppercase mb-3">
            <Layers size={14} aria-hidden="true" />
            <span>Overview &amp; Key Metrics</span>
          </div>
          <h2 className="text-[28px] md:text-[38px] font-bold text-[#0A0A0A] tracking-[-0.025em]">
            Barbon Risk Index Overview
          </h2>
          <p className="text-[16px] text-[#404040] mt-2 leading-[1.65]">
            A snapshot of the technology providers highlighted in the Barbon Risk Index and the vulnerabilities assessed across global commercial exposures.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          <div className="p-8 bg-white border border-[#E5E7EB] rounded-[8px]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[12px] font-mono font-semibold tracking-wider text-[#6B7280] uppercase">
                Contributing Vulnerabilities
              </span>
              <div className="w-10 h-10 rounded-[6px] bg-[#F0F5FF] border border-[#C7D7FF] flex items-center justify-center text-[#0047FF]">
                <AlertCircle size={19} aria-hidden="true" />
              </div>
            </div>

            <div className="text-[44px] md:text-[54px] font-bold text-[#0A0A0A] tracking-tight font-mono mb-2">
              58,098
            </div>

            <p className="text-[15px] text-[#404040] leading-[1.65]">
              Total number of vulnerabilities evaluated by Barbon in the Barbon Risk Index during the current 12-month review period.
            </p>

            <div className="mt-6 pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-[13px]">
              <span className="text-[#6B7280]">Quarterly Change</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#0047FF]">
                <TrendingUp size={14} aria-hidden="true" />
                +18% vs previous quarter
              </span>
            </div>
          </div>

          <div className="p-8 bg-white border border-[#E5E7EB] rounded-[8px]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[12px] font-mono font-semibold tracking-wider text-[#6B7280] uppercase">
                Total Vendors Scored
              </span>
              <div className="w-10 h-10 rounded-[6px] bg-[#F0F5FF] border border-[#C7D7FF] flex items-center justify-center text-[#0047FF]">
                <ShieldCheck size={19} aria-hidden="true" />
              </div>
            </div>

            <div className="text-[44px] md:text-[54px] font-bold text-[#0A0A0A] tracking-tight font-mono mb-2">
              10,530
            </div>

            <p className="text-[15px] text-[#404040] leading-[1.65]">
              Total number of commercial technology software and hardware vendors scored using NIST CPE enrichment algorithms.
            </p>

            <div className="mt-6 pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-[13px]">
              <span className="text-[#6B7280]">Average Vendor Score Change</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#0047FF]">
                <TrendingUp size={14} aria-hidden="true" />
                +11% score increase
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
