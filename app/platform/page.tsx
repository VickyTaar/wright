import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CyberRiskCapabilities from '@/components/sections/platform/CyberRiskCapabilities';
import SignalSourcesDisplay from '@/components/sections/platform/SignalSourcesDisplay';
import CTAEditorial from '@/components/sections/home/CTAEditorial';

export const metadata: Metadata = {
  title: 'Cyber Insurance & Risk Analytics | Barbon',
  description:
    'Barbon provides continuous technical cyber risk assessments and real-time underwriting telemetry, replacing annual questionnaires with an empirical, insurer-grade intelligence pipeline.',
  alternates: {
    canonical: 'https://barbon.tech/platform',
  },
  openGraph: {
    url: 'https://barbon.tech/platform',
    title: 'Cyber Insurance & Risk Analytics | Barbon',
    description:
      'Continuous technical telemetry, explainable risk scoring, and independent control validation for confident cyber underwriting.',
  },
};

export default function PlatformPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-16 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site">
            <div className="max-w-3xl">
              <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] block mb-4">
                Product · Cyber Insurance &amp; Risk Analytics
              </span>
              <h1 className="text-[40px] sm:text-[52px] font-bold text-[#0A0A0A] tracking-[-0.03em] leading-[1.06] mb-5">
                Cyber Insurance &amp; Risk Analytics
              </h1>
              <p className="text-[17.5px] text-[#404040] leading-[1.65] max-w-2xl">
                Barbon evaluates organizations throughout the entire policy lifecycle, not just at renewal. We continuously collect technical telemetry, score cyber risk independently, and deliver structured underwriting analytics that enable confident risk decisions without relying on self-attestation.
              </p>
            </div>
          </div>
        </div>

        <CyberRiskCapabilities />
        <SignalSourcesDisplay />
        <CTAEditorial />
      </main>
      <Footer />
    </>
  );
}
