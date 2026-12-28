import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CTAEditorial from '@/components/sections/home/CTAEditorial';
import { MARKET_SEGMENTS, ADDITIONAL_STAKEHOLDERS } from '@/lib/marketSolutions';

const ALL_SEGMENTS = [...MARKET_SEGMENTS, ...ADDITIONAL_STAKEHOLDERS];

export function generateStaticParams() {
  return ALL_SEGMENTS.map((segment) => ({
    slug: segment.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const segment = ALL_SEGMENTS.find((s) => s.id === slug);

  if (!segment) {
    return {
      title: 'Market Solution Not Found — Barbon',
    };
  }

  return {
    title: `${segment.title} — Cyber Risk Solutions | Barbon`,
    description: segment.summary,
    alternates: {
      canonical: `https://barbon.tech/solutions/${segment.id}`,
    },
    openGraph: {
      url: `https://barbon.tech/solutions/${segment.id}`,
      title: `${segment.title} — Cyber Risk Solutions | Barbon`,
      description: segment.summary,
    },
  };
}

export default async function MarketSolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const segment = ALL_SEGMENTS.find((s) => s.id === slug);

  if (!segment) {
    notFound();
  }

  const otherSegments = MARKET_SEGMENTS.filter((s) => s.id !== segment.id);

  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        {/* Hero */}
        <section className="pt-28 pb-16 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site">
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#0047FF] hover:underline mb-6"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>All Market Solutions</span>
            </Link>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="font-mono text-[12px] font-semibold text-[#0047FF]">
                  {segment.num}
                </span>
                <span className="text-[#9CA3AF]">·</span>
                <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF]">
                  Market Solution
                </span>
              </div>

              <h1 className="text-[40px] sm:text-[52px] font-bold text-[#0A0A0A] tracking-[-0.03em] leading-[1.06] mb-5">
                {segment.title}
              </h1>

              <p className="text-[20px] sm:text-[22px] font-semibold text-[#0047FF] leading-[1.4] mb-5">
                {segment.headline}
              </p>

              <p className="text-[17px] text-[#404040] leading-[1.7] mb-8">
                {segment.body}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/demo"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors"
                >
                  <span>Request a Briefing</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  href="/platform"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-[15px] font-semibold text-[#0A0A0A] hover:text-[#0047FF] transition-colors"
                >
                  <span>Explore Cyber Risk Intelligence</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Delivered */}
        <section className="section-spacing bg-white border-b border-[#E5E7EB]" aria-labelledby="capabilities-delivered">
          <div className="container-site">
            <div className="max-w-2xl mb-12">
              <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] block mb-3">
                Capabilities Delivered
              </span>
              <h2
                id="capabilities-delivered"
                className="text-[28px] sm:text-[36px] font-bold text-[#0A0A0A] tracking-[-0.025em] leading-[1.12]"
              >
                How Barbon supports {segment.title.toLowerCase()}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {segment.capabilities.map((cap, i) => (
                <div
                  key={cap}
                  className="border border-[#E5E7EB] rounded-[8px] p-6 bg-white flex items-start gap-3.5"
                >
                  <CheckCircle2 size={18} className="text-[#0047FF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-[11px] font-mono font-semibold text-[#6B7280] mb-1">
                      0{i + 1}
                    </div>
                    <h3 className="text-[16px] font-bold text-[#0A0A0A] leading-snug">
                      {cap}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Explore Other Market Solutions */}
        <section className="section-spacing bg-white border-b border-[#E5E7EB]" aria-labelledby="other-solutions">
          <div className="container-site">
            <div className="max-w-2xl mb-10">
              <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] block mb-3">
                Other Market Segments
              </span>
              <h2
                id="other-solutions"
                className="text-[26px] sm:text-[32px] font-bold text-[#0A0A0A] tracking-[-0.02em] leading-[1.15]"
              >
                Explore other cyber risk solutions
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherSegments.map((other) => (
                <Link
                  key={other.id}
                  href={`/solutions/${other.id}`}
                  className="border border-[#E5E7EB] rounded-[8px] p-5 bg-white hover:border-[#0047FF] transition-colors flex items-center justify-between gap-3 group"
                >
                  <div>
                    <div className="text-[11px] font-mono font-semibold text-[#0047FF] mb-1">
                      {other.num}
                    </div>
                    <div className="text-[16px] font-bold text-[#0A0A0A] group-hover:text-[#0047FF] transition-colors">
                      {other.title}
                    </div>
                  </div>
                  <ArrowRight size={16} className="text-[#0047FF] shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CTAEditorial />
      </main>
      <Footer />
    </>
  );
}
