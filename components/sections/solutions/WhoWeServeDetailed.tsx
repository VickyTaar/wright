import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MARKET_SEGMENTS, ADDITIONAL_STAKEHOLDERS } from '@/lib/marketSolutions';

export default function WhoWeServeDetailed() {
  return (
    <section className="section-spacing bg-white" aria-labelledby="solutions-heading">
      <div className="container-site">
        {/* Independent Segment Directory */}
        <div className="mb-14 pb-8 border-b border-[#E5E7EB]">
          <div className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] mb-4">
            Market Segments
          </div>
          <div className="flex flex-wrap gap-2.5">
            {MARKET_SEGMENTS.map((seg) => (
              <Link
                key={seg.id}
                href={`/solutions/${seg.id}`}
                className="text-[13px] font-medium text-[#0A0A0A] hover:text-[#0047FF] border border-[#E5E7EB] hover:border-[#0047FF] rounded-[6px] px-3.5 py-2 bg-white transition-colors"
              >
                {seg.title}
              </Link>
            ))}
          </div>
        </div>

        {/* 10 Core Market Segments */}
        <div className="mb-20">
          <div className="max-w-2xl mb-12">
            <h2
              id="solutions-heading"
              className="text-[28px] sm:text-[36px] font-bold text-[#0A0A0A] tracking-[-0.025em] leading-[1.12] mb-3"
            >
              One intelligence engine. Ten market perspectives.
            </h2>
            <p className="text-[16px] text-[#404040] leading-[1.65]">
              Barbon configures to the specific underwriting, placement, accumulation, oversight, or diligence requirements of each market participant.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {MARKET_SEGMENTS.map((seg) => (
              <article
                key={seg.id}
                className="border border-[#E5E7EB] rounded-[8px] p-7 bg-white flex flex-col justify-between hover:border-[#0047FF] transition-colors"
                aria-labelledby={`heading-${seg.id}`}
              >
                <div>
                  <div className="font-mono text-[12px] font-semibold text-[#0047FF] mb-2">
                    {seg.num}
                  </div>
                  <h3
                    id={`heading-${seg.id}`}
                    className="text-[22px] font-bold text-[#0A0A0A] tracking-[-0.015em] mb-2.5"
                  >
                    {seg.title}
                  </h3>
                  <p className="text-[15px] font-semibold text-[#0047FF] leading-[1.45] mb-3">
                    {seg.headline}
                  </p>
                  <p className="text-[14.5px] text-[#404040] leading-[1.65] mb-6">
                    {seg.body}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#E5E7EB]">
                  <div className="flex flex-wrap gap-1.5">
                    {seg.capabilities.map((cap) => (
                      <span
                        key={cap.title}
                        className="text-[11.5px] font-mono text-[#0A0A0A] border border-[#E5E7EB] bg-white px-2.5 py-1 rounded-[4px]"
                      >
                        {cap.title}
                      </span>
                    ))}
                  </div>
                  <div>
                    <Link
                      href={`/solutions/${seg.id}`}
                      className="inline-flex items-center gap-2 px-4 py-2 text-[13.5px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
                    >
                      <span>Learn more</span>
                      <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Additional Technology & Enterprise Stakeholders */}
        <div>
          <div className="max-w-2xl mb-10">
            <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] block mb-2">
              Enterprise &amp; Technology Ecosystem
            </span>
            <h2 className="text-[26px] sm:text-[32px] font-bold text-[#0A0A0A] tracking-[-0.02em] leading-[1.15]">
              Supporting organizations across the digital risk lifecycle.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {ADDITIONAL_STAKEHOLDERS.map((stakeholder) => (
              <article
                key={stakeholder.id}
                className="border border-[#E5E7EB] rounded-[8px] p-7 bg-white flex flex-col justify-between hover:border-[#0047FF] transition-colors"
              >
                <div>
                  <h3 className="text-[20px] font-bold text-[#0A0A0A] mb-2">
                    {stakeholder.title}
                  </h3>
                  <p className="text-[15px] font-semibold text-[#0047FF] mb-3">
                    {stakeholder.headline}
                  </p>
                  <p className="text-[14.5px] text-[#404040] leading-[1.65] mb-5">
                    {stakeholder.body}
                  </p>
                </div>
                <div className="space-y-4 pt-4 border-t border-[#E5E7EB]">
                  <div className="flex flex-wrap gap-1.5">
                    {stakeholder.capabilities.map((cap) => (
                      <span
                        key={cap.title}
                        className="text-[11.5px] font-mono text-[#404040] border border-[#E5E7EB] px-2.5 py-1 rounded-[4px]"
                      >
                        {cap.title}
                      </span>
                    ))}
                  </div>
                  <div>
                    <Link
                      href={`/solutions/${stakeholder.id}`}
                      className="inline-flex items-center gap-2 px-4 py-2 text-[13.5px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
                    >
                      <span>Learn more</span>
                      <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Africa Mission */}
        <div className="mt-16 border border-[#E5E7EB] rounded-[8px] p-8 sm:p-10 bg-white">
          <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] block mb-3">
            Mission
          </span>
          <p className="text-[17px] text-[#0A0A0A] leading-[1.7] max-w-3xl">
            Barbon partners with insurers, reinsurers, brokers, and MGAs with an explicit mission to <strong className="font-bold">pioneer cyber insurance in Africa</strong>, building the independent technical underwriting infrastructure that makes meaningful cyber coverage sustainable across emerging markets.
          </p>
        </div>
      </div>
    </section>
  );
}
