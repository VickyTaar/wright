import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CTAEditorial from '@/components/sections/home/CTAEditorial';

export const metadata: Metadata = {
  title: 'Cyber Insurance Underwriting in the Age of Continuous Risk | Barbon',
  description:
    'How continuous technical assessment changes the underwriting model and replaces static annual questionnaires.',
  alternates: { canonical: 'https://barbon.tech/resources/cyber-underwriting-guide' },
};

export default function CyberUnderwritingGuidePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-14 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site max-w-3xl">
            <p className="font-mono text-[12px] font-medium uppercase tracking-widest text-[#0047FF] mb-3">Guide · Underwriting</p>
            <h1 className="text-[36px] md:text-[48px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0A0A0A] mb-5">
              Cyber Insurance Underwriting in the Age of Continuous Risk
            </h1>
            <p className="text-[17.5px] text-[#404040] leading-[1.65]">
              How continuous technical assessment changes the underwriting model, and why annual questionnaires are no longer sufficient for modern cyber risk.
            </p>
          </div>
        </div>
        <article className="section-spacing bg-white border-b border-[#E5E7EB]">
          <div className="container-site max-w-3xl space-y-6 text-[16px] text-[#404040] leading-[1.75]">
            <p>
              Traditional insurance underwriting relies on annual questionnaires and historical loss data. In cyber insurance, that creates a structural blind spot: technology environments change daily, new vulnerabilities emerge continuously, and an organization&apos;s security posture at renewal may look nothing like its posture six months later.
            </p>
            <h2 className="text-[22px] font-bold text-[#0A0A0A] pt-4">Moving from self-attestation to continuous telemetry</h2>
            <p>
              Barbon replaces static point-in-time questionnaires with a 7-step risk intelligence pipeline: continuous signal collection, environment analysis, threat correlation, posture scoring (0–100), vendor assurance, structured underwriting reporting, and ongoing policy-term monitoring.
            </p>
            <h2 className="text-[22px] font-bold text-[#0A0A0A] pt-4">What underwriters gain</h2>
            <p>
              Underwriters receive structured intelligence written in insurance terms, including recommended limits, endorsement considerations, subjectivity conditions, and early loss-prevention warnings when posture deteriorates mid-term.
            </p>
            <div className="pt-4">
              <Link href="/platform" className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors">
                <span>Explore Cyber Insurance &amp; Risk Analytics</span>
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
