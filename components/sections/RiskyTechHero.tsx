'use client';

import { useState } from 'react';
import { ShieldAlert, BookOpen, Layers, Cpu, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function RiskyTechHero() {
  const [activeTab, setActiveTab] = useState<'ranking' | 'why' | 'comparison' | 'methodology'>('ranking');

  const scrollToSection = (id: string, tab: 'ranking' | 'why' | 'comparison' | 'methodology') => {
    setActiveTab(tab);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-white border-b border-[#E5E7EB]">
      <div className="container-site">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#0047FF]" aria-hidden="true" />
            <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF]">
              Barbon Risk Index · 2026 Edition
            </span>
          </div>

          <h1 className="text-[40px] md:text-[54px] lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.06] text-[#0A0A0A] mb-6 text-balance">
            Barbon Risk Index
          </h1>

          <p className="text-[17.5px] md:text-[19px] text-[#404040] leading-[1.65] mb-10 max-w-3xl">
            The <strong className="text-[#0A0A0A] font-semibold">Barbon Risk Index</strong> is a continuous index of technology providers whose products were vulnerable to exploitation by threat actors. The ranking leverages public data, threat intelligence, and machine learning exploitability models to help underwriters, brokers, and enterprise security leaders make better-informed technology adoption and cyber risk decisions.
          </p>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-[#E5E7EB]">
            {[
              { id: 'vendor-ranking-table', tab: 'ranking', label: 'Barbon Risk Index', icon: ShieldAlert },
              { id: 'why-we-built-this', tab: 'why', label: 'Why We Built This', icon: BookOpen },
              { id: 'vendor-comparison', tab: 'comparison', label: 'Vendor Analytics', icon: Layers },
              { id: 'methodology-section', tab: 'methodology', label: 'Methodology & CPE Mapping', icon: Cpu },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.tab;
              return (
                <button
                  key={item.tab}
                  type="button"
                  onClick={() => scrollToSection(item.id, item.tab as 'ranking' | 'why' | 'comparison' | 'methodology')}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] text-[13.5px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] transition-colors cursor-pointer ${
                    isActive ? 'ring-2 ring-offset-2 ring-[#0047FF]' : ''
                  }`}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Methodology Callout Box — Solid white, crisp border, no gradient */}
        <div
          id="why-we-built-this"
          className="mt-12 p-6 md:p-8 bg-white border border-[#E5E7EB] rounded-[8px] scroll-mt-24"
        >
          <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
            <div className="space-y-3 max-w-3xl">
              <div className="flex items-center gap-2 text-[#0047FF] font-mono font-semibold text-[12px] tracking-wider uppercase">
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>How the Barbon Risk Index was created</span>
              </div>
              <h2 className="text-[20px] md:text-[24px] font-bold text-[#0A0A0A] tracking-[-0.015em]">
                Empowered by the Barbon Exploit Scoring System (BESS)¹ &amp; NIST CPE Dictionary
              </h2>
              <p className="text-[15px] text-[#404040] leading-[1.65]">
                To create the Barbon Risk Index, we use the <strong className="text-[#0A0A0A]">Barbon Exploit Scoring System (BESS)¹</strong> to score vulnerabilities that appear in the National Institute of Standards and Technology&apos;s (NIST) Official Common Platform Enumeration (CPE) Dictionary. We map vulnerabilities from the National Vulnerability Database (NVD) to vendors using NIST enrichment, scoring vendors by adding up all of their vulnerabilities weighted by real-world exploitability over time.
              </p>
            </div>
            <a
              href="#methodology-section"
              className="inline-flex items-center gap-2 shrink-0 px-4 py-2.5 text-[14px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors"
            >
              <span>Full Methodology</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
