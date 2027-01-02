import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhoWeServeDetailed from '@/components/sections/solutions/WhoWeServeDetailed';
import CTAEditorial from '@/components/sections/home/CTAEditorial';

export const metadata: Metadata = {
  title: 'Cyber Risk Solutions for Every Part of the Market | Barbon',
  description:
    'Barbon serves insurance brokers, insurers, reinsurance brokers, reinsurers, managing general agents, insurance-linked securities, risk pools, private equity, government, regulators and rating agencies.',
  alternates: {
    canonical: 'https://barbon.tech/solutions',
  },
  openGraph: {
    url: 'https://barbon.tech/solutions',
    title: 'Cyber Risk Solutions for Every Part of the Market | Barbon',
  },
};

export default function SolutionsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-16 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site">
            <div className="max-w-3xl">
              <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] block mb-4">
                Market Solutions
              </span>
              <h1 className="text-[40px] sm:text-[52px] font-bold text-[#0A0A0A] tracking-[-0.03em] leading-[1.06] mb-5">
                Cyber risk solutions for every part of the market.
              </h1>
              <p className="text-[17.5px] text-[#404040] leading-[1.65] max-w-2xl">
                From insurers and reinsurers to brokers, managing general agents, capital markets, and public institutions, Barbon builds the cyber insurance, risk analytics, and underwriting infrastructure Africa&apos;s insurance ecosystem needs.
              </p>
            </div>
          </div>
        </div>

        <WhoWeServeDetailed />
        <CTAEditorial />
      </main>
      <Footer />
    </>
  );
}
