import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Data Processing Agreement — Barbon Insurance Technologies',
  description: 'Data Processing Agreement overview for Barbon Insurance Technologies.',
  alternates: { canonical: 'https://barbon.tech/legal/dpa' },
};

export default function DpaPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-14 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site max-w-3xl">
            <p className="font-mono text-[12px] font-medium uppercase tracking-widest text-[#0047FF] mb-3">Legal</p>
            <h1 className="text-[36px] md:text-[48px] font-bold tracking-[-0.03em] text-[#0A0A0A] mb-4">Data Processing Agreement</h1>
            <p className="text-[16px] text-[#404040] leading-[1.65]">
              Principles governing authorized read-only telemetry and data processing for insurers, reinsurers, and brokers.
            </p>
          </div>
        </div>
        <section className="section-spacing bg-white">
          <div className="container-site max-w-3xl space-y-8 text-[15.5px] text-[#404040] leading-[1.75]">
            <div>
              <h2 className="text-[20px] font-bold text-[#0A0A0A] mb-2">1. Scope &amp; Read-Only Access</h2>
              <p>
                All enterprise and institutional telemetry integrations operate on a strictly read-only basis with explicit written authorization. Barbon never installs disruptive agents or requests write permissions on insured systems.
              </p>
            </div>
            <div>
              <h2 className="text-[20px] font-bold text-[#0A0A0A] mb-2">2. Purpose Limitation</h2>
              <p>
                Telemetry signals are processed solely to generate Cyber Risk Scores, AI Risk Assurance evaluations, underwriting intelligence reports, and loss-prevention alerts for the authorized parties.
              </p>
            </div>
            <div>
              <h2 className="text-[20px] font-bold text-[#0A0A0A] mb-2">3. Requesting Executed Documentation</h2>
              <p>
                To request our standard institutional DPA for procurement or compliance review, email{' '}
                <a href="mailto:victor@barbon.tech" className="font-semibold text-[#0047FF] hover:underline">victor@barbon.tech</a>.
              </p>
            </div>
            <div className="pt-4">
              <Link href="/contact" className="inline-flex items-center px-5 py-2.5 text-[14px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors">
                Request DPA documentation
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
