import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ApproachContent from '@/components/sections/approach/ApproachContent';
import CTAEditorial from '@/components/sections/home/CTAEditorial';

export const metadata: Metadata = {
  title: 'Our Approach — Barbon',
  description:
    'Barbon continuously collects technical telemetry, scores cyber and AI risk independently, and delivers structured underwriting intelligence. Learn how our approach differs from traditional questionnaire-based models.',
  alternates: {
    canonical: 'https://barbon.tech/security',
  },
  openGraph: {
    url: 'https://barbon.tech/security',
    title: 'Our Approach — Barbon',
  },
};

export default function SecurityPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-16 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site">
            <div className="max-w-3xl">
              <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] block mb-4">
                Our Approach
              </span>
              <h1 className="text-[40px] sm:text-[52px] font-bold text-[#0A0A0A] tracking-[-0.03em] leading-[1.06] mb-5">
                How we make technology risk measurable.
              </h1>
              <p className="text-[17.5px] text-[#404040] leading-[1.65] max-w-2xl">
                We continuously collect technical signals from across an organization&apos;s environment, correlate them against global threat intelligence, and deliver structured underwriting reports that reflect actual posture — not self-reported answers to checkbox questions.
              </p>
            </div>
          </div>
        </div>

        <ApproachContent />
        <CTAEditorial />
      </main>
      <Footer />
    </>
  );
}
