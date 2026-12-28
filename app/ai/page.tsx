import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AIAssuranceCapabilities from '@/components/sections/ai/AIAssuranceCapabilities';
import CTAEditorial from '@/components/sections/home/CTAEditorial';

export const metadata: Metadata = {
  title: 'AI Risk Assurance — Barbon',
  description:
    'Barbon independently evaluates AI agents and autonomous systems before deployment and monitors them throughout their operational lifecycle — providing insurers with the technical foundation to underwrite AI risk.',
  alternates: {
    canonical: 'https://barbon.tech/ai',
  },
  openGraph: {
    url: 'https://barbon.tech/ai',
    title: 'AI Risk Assurance — Barbon',
    description:
      'Purpose-built technical evaluation framework for autonomous AI systems, covering Security, Governance & Reliability, and Exposure & Compliance.',
  },
};

export default function AIPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-16 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site">
            <div className="max-w-3xl">
              <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] block mb-4">
                Product · AI Risk Assurance
              </span>
              <h1 className="text-[40px] sm:text-[52px] font-bold text-[#0A0A0A] tracking-[-0.03em] leading-[1.06] mb-5">
                The emerging category: AI risk insurance.
              </h1>
              <p className="text-[17.5px] text-[#404040] leading-[1.65] max-w-2xl">
                Businesses are deploying AI agents capable of approving purchases, managing infrastructure, and executing workflows autonomously. When an AI system independently causes financial loss, the question of accountability is unanswered. Barbon provides the independent technical assurance framework that enables insurers to underwrite autonomous AI risk with measurable confidence.
              </p>
            </div>
          </div>
        </div>

        {/* Key Context Statement — Pure White with crisp blue accent */}
        <div className="bg-white py-14 border-b border-[#E5E7EB]">
          <div className="container-site">
            <div className="max-w-3xl border-l-4 border-[#0047FF] pl-6 sm:pl-8 py-1">
              <p className="text-[20px] sm:text-[24px] font-semibold text-[#0A0A0A] leading-[1.45]">
                &ldquo;Before an AI system can be insured, it must be independently assessed. Barbon provides that assessment — evaluating the technical boundaries, decision reliability, and financial exposure of autonomous AI systems so insurers can offer meaningful coverage.&rdquo;
              </p>
            </div>
          </div>
        </div>

        <AIAssuranceCapabilities />
        <CTAEditorial />
      </main>
      <Footer />
    </>
  );
}
