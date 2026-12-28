import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Cookie Policy — Barbon Insurance Technologies',
  description: 'Cookie Policy for Barbon Insurance Technologies.',
  alternates: { canonical: 'https://barbon.tech/legal/cookies' },
};

export default function CookiesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-14 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site max-w-3xl">
            <p className="font-mono text-[12px] font-medium uppercase tracking-widest text-[#0047FF] mb-3">Legal</p>
            <h1 className="text-[36px] md:text-[48px] font-bold tracking-[-0.03em] text-[#0A0A0A] mb-4">Cookie Policy</h1>
            <p className="text-[16px] text-[#404040] leading-[1.65]">
              How cookies and analytics identifiers are used on barbon.tech.
            </p>
          </div>
        </div>
        <section className="section-spacing bg-white">
          <div className="container-site max-w-3xl space-y-8 text-[15.5px] text-[#404040] leading-[1.75]">
            <div>
              <h2 className="text-[20px] font-bold text-[#0A0A0A] mb-2">1. Essential &amp; Analytics Cookies</h2>
              <p>
                We use essential site functionality and standard aggregate analytics (Google Analytics / Tag Manager) to understand page performance and improve user experience across devices.
              </p>
            </div>
            <div>
              <h2 className="text-[20px] font-bold text-[#0A0A0A] mb-2">2. Managing Preferences</h2>
              <p>
                You can control or disable cookies at any time through your browser settings. Disabling analytics cookies will not restrict access to Barbon&apos;s informational pages.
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
