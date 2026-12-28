import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy — Barbon Insurance Technologies',
  description: 'Privacy Policy for Barbon Insurance Technologies.',
  alternates: { canonical: 'https://barbon.tech/legal/privacy' },
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-14 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site max-w-3xl">
            <p className="font-mono text-[12px] font-medium uppercase tracking-widest text-[#0047FF] mb-3">Legal</p>
            <h1 className="text-[36px] md:text-[48px] font-bold tracking-[-0.03em] text-[#0A0A0A] mb-4">Privacy Policy</h1>
            <p className="text-[16px] text-[#404040] leading-[1.65]">
              How Barbon Insurance Technologies collects, processes, and protects personal and organizational contact information.
            </p>
          </div>
        </div>
        <section className="section-spacing bg-white">
          <div className="container-site max-w-3xl space-y-8 text-[15.5px] text-[#404040] leading-[1.75]">
            <div>
              <h2 className="text-[20px] font-bold text-[#0A0A0A] mb-2">1. Information We Collect</h2>
              <p>
                When you request a briefing, register interest in the Barbon BCI Program, or contact our team, we collect the contact details you submit (such as your name, work email address, company name, role, and enquiry message).
              </p>
            </div>
            <div>
              <h2 className="text-[20px] font-bold text-[#0A0A0A] mb-2">2. How We Use Information</h2>
              <p>
                We use submitted information strictly to respond to your enquiry, prepare technical briefings, coordinate Barbon CIA training enquiries, and provide requested cyber risk intelligence documentation. We do not sell personal data.
              </p>
            </div>
            <div>
              <h2 className="text-[20px] font-bold text-[#0A0A0A] mb-2">3. Read-Only Technical Telemetry</h2>
              <p>
                Barbon&apos;s underwriting and risk intelligence integrations operate on an authorized, read-only basis under explicit customer agreements and never modify financial or operational records.
              </p>
            </div>
            <div>
              <h2 className="text-[20px] font-bold text-[#0A0A0A] mb-2">4. Contact Us</h2>
              <p>
                For privacy questions or data requests, contact{' '}
                <a href="mailto:victor@barbon.tech" className="font-semibold text-[#0047FF] hover:underline">victor@barbon.tech</a>{' '}
                or call{' '}
                <a href="tel:+254706906363" className="font-semibold text-[#0047FF] hover:underline">0706 906 363</a>.
              </p>
            </div>
            <div className="pt-4">
              <Link href="/contact" className="inline-flex items-center px-5 py-2.5 text-[14px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors">
                Contact our team
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
