import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CTAEditorial from '@/components/sections/home/CTAEditorial';

export const metadata: Metadata = {
  title: 'Continuous Monitoring: What We Collect and Why — Barbon',
  description:
    'A technical overview of the 15 signal categories and read-only integrations powering Barbon’s continuous cyber risk intelligence.',
  alternates: { canonical: 'https://barbon.tech/resources/continuous-monitoring' },
};

export default function ContinuousMonitoringPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-14 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site max-w-3xl">
            <p className="font-mono text-[12px] font-medium uppercase tracking-widest text-[#0047FF] mb-3">Overview · Telemetry</p>
            <h1 className="text-[36px] md:text-[48px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0A0A0A] mb-5">
              Continuous Monitoring: What We Collect and Why
            </h1>
            <p className="text-[17.5px] text-[#404040] leading-[1.65]">
              A technical overview of the signal sources, read-only integrations, and intelligence transformations behind Barbon&apos;s underwriting telemetry.
            </p>
          </div>
        </div>
        <article className="section-spacing bg-white border-b border-[#E5E7EB]">
          <div className="container-site max-w-3xl space-y-6 text-[16px] text-[#404040] leading-[1.75]">
            <p>
              Barbon ingests signals across 15 technical categories — spanning Cloud &amp; Infrastructure, Identity &amp; Access Management, Endpoint Protection, Email Security, Network &amp; Perimeter, Threat Intelligence, Dark Web Monitoring, SIEM, Backup Verification, Attack Surface Intelligence, Vulnerability Management, Human Risk, Business Systems, Deception, and Supply Chain exposure.
            </p>
            <p>
              All authorized integrations operate strictly on a read-only basis without installing agents or disrupting production operations.
            </p>
            <div className="pt-4">
              <Link href="/platform" className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors">
                <span>Explore Signal Sources</span>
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
