import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CTAEditorial from '@/components/sections/home/CTAEditorial';

export const metadata: Metadata = {
  title: 'Cyber Risk Scoring Methodology — Barbon',
  description:
    'The technical specification behind Barbon’s proprietary 0–100 Cyber Risk Score and BESS vulnerability exploitability weighting.',
  alternates: { canonical: 'https://barbon.tech/resources/risk-scoring' },
};

export default function RiskScoringPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-14 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site max-w-3xl">
            <p className="font-mono text-[12px] font-medium uppercase tracking-widest text-[#0047FF] mb-3">Framework · Scoring</p>
            <h1 className="text-[36px] md:text-[48px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0A0A0A] mb-5">
              Cyber Risk Scoring Methodology
            </h1>
            <p className="text-[17.5px] text-[#404040] leading-[1.65]">
              How Barbon converts empirical technical signals into an explainable 0–100 Cyber Risk Score for underwriters, reinsurers, and brokers.
            </p>
          </div>
        </div>
        <article className="section-spacing bg-white border-b border-[#E5E7EB]">
          <div className="container-site max-w-3xl space-y-6 text-[16px] text-[#404040] leading-[1.75]">
            <p>
              Checkbox-derived risk bands make it difficult for underwriters to compare accounts consistently across a portfolio. Barbon&apos;s proprietary 0–100 Cyber Risk Score combines empirical perimeter, cloud, identity, backup, and threat intelligence telemetry with the Barbon Exploit Scoring System (BESS) and NIST CPE mapping.
            </p>
            <p>
              Every score is explainable — highlighting the underlying technical drivers, posture trajectory, and recommended underwriting actions.
            </p>
            <div className="pt-4">
              <Link href="/risky-tech" className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors">
                <span>View Barbon Risk Index</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
        <CTAEditorial />
      </main>
      <Footer />
    </>
  );
}
