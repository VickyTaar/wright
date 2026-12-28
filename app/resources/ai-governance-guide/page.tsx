import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CTAEditorial from '@/components/sections/home/CTAEditorial';

export const metadata: Metadata = {
  title: 'AI Governance for Insurance Underwriters — Barbon',
  description:
    'A practical guide for underwriters evaluating autonomous AI systems — covering governance frameworks, oversight, and loss exposure criteria.',
  alternates: { canonical: 'https://barbon.tech/resources/ai-governance-guide' },
};

export default function AIGovernanceGuidePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-14 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site max-w-3xl">
            <p className="font-mono text-[12px] font-medium uppercase tracking-widest text-[#0047FF] mb-3">Guide · AI Underwriting</p>
            <h1 className="text-[36px] md:text-[48px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0A0A0A] mb-5">
              AI Governance for Insurance Underwriters
            </h1>
            <p className="text-[17.5px] text-[#404040] leading-[1.65]">
              Practical criteria for underwriters evaluating autonomous AI risk — spanning governance, human oversight, regulatory alignment, and continuous drift monitoring.
            </p>
          </div>
        </div>
        <article className="section-spacing bg-white border-b border-[#E5E7EB]">
          <div className="container-site max-w-3xl space-y-6 text-[16px] text-[#404040] leading-[1.75]">
            <p>
              Evaluating AI risk requires looking beyond model accuracy to examine governance infrastructure: change management, human approval gates, tool permission boundaries, auditability, and post-deployment drift monitoring.
            </p>
            <p>
              Barbon&apos;s AI Risk Assurance framework aligns technical evaluation against recognized standards including the EU AI Act, NIST AI RMF, and ISO/IEC 42001 so underwriters can classify autonomy and model financial exposure clearly.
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
