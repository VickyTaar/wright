import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Terms of Service — Barbon Insurance Technologies',
  description: 'Terms of Service for Barbon Insurance Technologies.',
  alternates: { canonical: 'https://barbon.tech/legal/terms' },
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-14 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site max-w-3xl">
            <p className="font-mono text-[12px] font-medium uppercase tracking-widest text-[#0047FF] mb-3">Legal</p>
            <h1 className="text-[36px] md:text-[48px] font-bold tracking-[-0.03em] text-[#0A0A0A] mb-4">Terms of Service</h1>
            <p className="text-[16px] text-[#404040] leading-[1.65]">
              Terms governing the use of the Barbon Insurance Technologies website and public research resources.
            </p>
          </div>
        </div>
        <section className="section-spacing bg-white">
          <div className="container-site max-w-3xl space-y-8 text-[15.5px] text-[#404040] leading-[1.75]">
            <div>
              <h2 className="text-[20px] font-bold text-[#0A0A0A] mb-2">1. Informational Purpose</h2>
              <p>
                Materials published on barbon.tech — including the Barbon Risk Index, guides, and technical frameworks — are provided for informational purposes to insurance industry professionals and do not constitute legal, actuarial, or underwriting advice.
              </p>
            </div>
            <div>
              <h2 className="text-[20px] font-bold text-[#0A0A0A] mb-2">2. Independent &amp; Vendor-Neutral Role</h2>
              <p>
                Barbon Insurance Technologies is neither an insurance carrier nor a cybersecurity product vendor. Commercial platform usage is governed by separate written master service agreements.
              </p>
            </div>
            <div>
              <h2 className="text-[20px] font-bold text-[#0A0A0A] mb-2">3. Intellectual Property</h2>
              <p>
                All Barbon content, scoring frameworks, and materials remain the intellectual property of Barbon Insurance Technologies unless otherwise noted.
              </p>
            </div>
            <div>
              <h2 className="text-[20px] font-bold text-[#0A0A0A] mb-2">4. Contact</h2>
              <p>
                Questions regarding these terms may be directed to{' '}
                <a href="mailto:victor@barbon.tech" className="font-semibold text-[#0047FF] hover:underline">victor@barbon.tech</a>.
              </p>
            </div>
            <div className="pt-4">
              <Link href="/demo" className="inline-flex items-center px-5 py-2.5 text-[14px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors">
                Request a Briefing
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
