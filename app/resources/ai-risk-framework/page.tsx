import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CTAEditorial from '@/components/sections/home/CTAEditorial';

export const metadata: Metadata = {
  title: 'AI Risk Assurance Framework — Barbon',
  description:
    'Barbon’s structured methodology for independently evaluating autonomous AI systems across Security, Governance & Reliability, and Exposure & Compliance.',
  alternates: { canonical: 'https://barbon.tech/resources/ai-risk-framework' },
};

export default function AIRiskFrameworkPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-14 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site max-w-3xl">
            <p className="font-mono text-[12px] font-medium uppercase tracking-widest text-[#0047FF] mb-3">Framework · AI Assurance</p>
            <h1 className="text-[36px] md:text-[48px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0A0A0A] mb-5">
              AI Risk Assurance Framework
            </h1>
            <p className="text-[17.5px] text-[#404040] leading-[1.65]">
              Barbon&apos;s structured methodology for independently evaluating autonomous AI systems — covering security, governance, reliability, and financial exposure.
            </p>
          </div>
        </div>
        <article className="section-spacing bg-white border-b border-[#E5E7EB]">
          <div className="container-site max-w-3xl space-y-6 text-[16px] text-[#404040] leading-[1.75]">
            <p>
              As organizations deploy autonomous AI agents capable of executing transactions, managing infrastructure, and interacting with customers, insurers face an emerging underwriting challenge: how to measure, bound, and price autonomous system liability.
            </p>
            <h2 className="text-[22px] font-bold text-[#0A0A0A] pt-4">Three assessment themes</h2>
            <p>
              Barbon organizes AI Risk Assurance into twelve structured tests across three independent themes: Security (prompt injection, jailbreak resilience, tool permission boundaries, data leakage), Governance &amp; Reliability (accountability, stress testing, hallucination exposure, human oversight), and Exposure &amp; Compliance (regulatory alignment, financial exposure modelling, and autonomy classification).
            </p>
            <div className="pt-4">
              <Link href="/ai" className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors">
                <span>Explore AI Risk Assurance</span>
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
