import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CTAEditorial from '@/components/sections/home/CTAEditorial';

export const metadata: Metadata = {
  title: 'Vendor Assurance Methodology — Barbon',
  description:
    'How Barbon independently validates whether cybersecurity vendors are reducing organizational risk rather than merely fulfilling contractual checkboxes.',
  alternates: { canonical: 'https://barbon.tech/resources/vendor-assurance' },
};

export default function VendorAssurancePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-14 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site max-w-3xl">
            <p className="font-mono text-[12px] font-medium uppercase tracking-widest text-[#0047FF] mb-3">Guide · Methodology</p>
            <h1 className="text-[36px] md:text-[48px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0A0A0A] mb-5">
              Vendor Assurance Methodology
            </h1>
            <p className="text-[17.5px] text-[#404040] leading-[1.65]">
              How Barbon independently validates whether deployed cybersecurity controls and vendors are actually reducing organizational loss probability.
            </p>
          </div>
        </div>
        <article className="section-spacing bg-white border-b border-[#E5E7EB]">
          <div className="container-site max-w-3xl space-y-6 text-[16px] text-[#404040] leading-[1.75]">
            <p>
              Cyber insurance applications frequently ask whether an organization has endpoint detection, multi-factor authentication, or immutable backups in place. Checking &ldquo;yes&rdquo; on a form does not confirm that those controls are properly configured, actively deployed across all endpoints, or reducing real-world loss probability.
            </p>
            <h2 className="text-[22px] font-bold text-[#0A0A0A] pt-4">Empirical validation without vendor bias</h2>
            <p>
              Because Barbon sells no cybersecurity tools and writes no insurance policies, our vendor assurance reviews are independent. We verify active coverage, tamper-resistance, backup integrity, and third-party dependency exposure directly from read-only telemetry.
            </p>
            <div className="pt-4">
              <Link href="/platform#vendor" className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors">
                <span>View Validation Capabilities</span>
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
