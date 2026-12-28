import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MARKET_SEGMENTS } from '@/lib/marketSolutions';

export default function MarketSolutionsSection() {
  return (
    <section
      id="market-solutions"
      className="section-spacing bg-white border-b border-[#E5E7EB]"
      aria-labelledby="market-solutions-title"
    >
      <div className="container-site">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] block mb-3">
              Market Coverage
            </span>
            <h2
              id="market-solutions-title"
              className="text-[32px] sm:text-[42px] font-bold text-[#0A0A0A] tracking-[-0.025em] leading-[1.1]"
            >
              Cyber risk solutions for every part of the market
            </h2>
          </div>
          <p className="text-[15.5px] text-[#404040] leading-[1.65] max-w-md">
            Purpose-built risk intelligence and underwriting infrastructure across the insurance, reinsurance, capital markets, and regulatory ecosystem.
          </p>
        </div>

        {/* Clean 10-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
          {MARKET_SEGMENTS.map((segment) => (
            <article
              key={segment.id}
              className="border border-[#E5E7EB] rounded-[8px] p-6 sm:p-7 bg-white flex flex-col justify-between hover:border-[#0047FF] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[12px] font-semibold text-[#0047FF]">
                    {segment.num}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0047FF]" aria-hidden="true" />
                </div>
                <h3 className="text-[20px] font-bold text-[#0A0A0A] tracking-[-0.015em] mb-2.5">
                  {segment.title}
                </h3>
                <p className="text-[14.5px] text-[#404040] leading-[1.65] mb-6">
                  {segment.summary}
                </p>
              </div>
              <div>
                <Link
                  href={`/solutions/${segment.id}`}
                  className="inline-flex items-center gap-2 px-4 py-2 text-[13.5px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
                >
                  <span>Learn more</span>
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
