import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroEditorial from '@/components/sections/home/HeroEditorial';
import PillarsEditorial from '@/components/sections/home/PillarsEditorial';
import MarketSolutionsSection from '@/components/sections/home/MarketSolutionsSection';
import PipelineEditorial from '@/components/sections/home/PipelineEditorial';
import ComparisonEditorial from '@/components/sections/home/ComparisonEditorial';
import TeasersEditorial from '@/components/sections/home/TeasersEditorial';
import CTAEditorial from '@/components/sections/home/CTAEditorial';

export const metadata: Metadata = {
  title: 'Barbon Insurance Technologies — Cyber Risk Intelligence & Underwriting Infrastructure for Africa',
  description:
    'Barbon Insurance Technologies builds cyber risk intelligence, AI risk assurance, and underwriting infrastructure for Africa. Partnering with insurers, reinsurers, brokers, and industry stakeholders.',
  alternates: {
    canonical: 'https://barbon.tech',
  },
  openGraph: {
    url: 'https://barbon.tech',
    title: 'Barbon Insurance Technologies — Cyber Risk Intelligence for Africa',
    description:
      'Continuous technical assessment, explainable risk scoring, AI risk assurance, and Barbon CIA training for the insurance industry.',
  },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <HeroEditorial />
        <PillarsEditorial />
        <MarketSolutionsSection />
        <PipelineEditorial />
        <ComparisonEditorial />
        <TeasersEditorial />
        <CTAEditorial />
      </main>
      <Footer />
    </>
  );
}
