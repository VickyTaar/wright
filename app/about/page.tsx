import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'About — Barbon Insurance Technologies',
  description:
    'Barbon Insurance Technologies builds cyber risk intelligence and underwriting infrastructure for Africa. We sit between cybersecurity, artificial intelligence, and insurance — making emerging technology insurable.',
  alternates: {
    canonical: 'https://barbon.tech/about',
  },
  openGraph: {
    url: 'https://barbon.tech/about',
  },
};

const values = [
  {
    name: 'Independent by design.',
    description:
      'We are not a cybersecurity vendor. We are not an insurer. We have no commercial relationship with the technologies we assess — which means our intelligence is always objective, and our incentives always align with accuracy.',
  },
  {
    name: 'Continuous, not annual.',
    description:
      "Technology risk changes every day. An annual questionnaire cannot reflect reality. Our platform monitors continuously — so insurers have current intelligence, not last year's snapshot.",
  },
  {
    name: 'Intelligence, not compliance.',
    description:
      'Compliance frameworks tell you whether controls exist. We tell you whether they are working — and whether they are actually reducing the probability of a loss. Those are very different questions.',
  },
  {
    name: 'Insurers first.',
    description:
      'Our primary obligation is to the insurers, reinsurers, and brokers who depend on our intelligence to make underwriting decisions. Everything we build is designed to make technology risk measurable, explainable, and actionable for them.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-16 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-[#0047FF] mb-4">
              About Barbon
            </p>
            <h1 className="text-[40px] md:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0A0A0A] mb-5 max-w-3xl">
              Making technology risk insurable across Africa.
            </h1>
            <p className="text-[18px] text-[#404040] leading-[1.7] max-w-2xl">
              Barbon Insurance Technologies builds cyber risk intelligence and underwriting infrastructure for Africa. We sit between cybersecurity, artificial intelligence, and insurance — helping insurers, reinsurers, and brokers understand, measure, and continuously manage the risks that define modern digital operations.
            </p>
          </div>
        </div>

        <section className="section-spacing bg-white border-b border-[#E5E7EB]" aria-labelledby="mission-heading">
          <div className="container-site">
            <div className="grid lg:grid-cols-2 gap-14">
              <div>
                <h2 id="mission-heading" className="text-[28px] md:text-[36px] font-bold leading-[1.12] tracking-[-0.02em] text-[#0A0A0A] mb-6">
                  Why we exist
                </h2>
                <div className="space-y-5 text-[16px] text-[#404040] leading-[1.7]">
                  <p>
                    Traditional cybersecurity protects businesses. Traditional insurance protects businesses after losses occur. Barbon continuously reduces the probability that losses occur in the first place.
                  </p>
                  <p>
                    We believe insurance should no longer rely solely on questionnaires and historical loss data. Technology changes every day. Cyber threats change every hour. AI systems learn continuously. Traditional underwriting cannot keep pace.
                  </p>
                  <p>
                    We don&apos;t sell cybersecurity products. We don&apos;t replace cybersecurity vendors. We don&apos;t replace insurance companies. We make technology risk measurable. We help insurers understand it. We help organizations reduce it.
                  </p>
                  <p>
                    Our mission is to build the trust and underwriting infrastructure between technology and insurance across Africa and globally — enabling confident underwriting of digital systems.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-[28px] md:text-[36px] font-bold leading-[1.12] tracking-[-0.02em] text-[#0A0A0A] mb-6">
                  What we believe
                </h2>
                <div className="space-y-5">
                  {values.map((v) => (
                    <div key={v.name} className="border border-[#E5E7EB] rounded-[8px] p-6 bg-white">
                      <h3 className="text-[18px] font-bold leading-[1.3] text-[#0A0A0A] mb-2">{v.name}</h3>
                      <p className="text-[15px] text-[#404040] leading-[1.65]">{v.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-spacing bg-white" aria-labelledby="about-cta-heading">
          <div className="container-site">
            <div className="border border-[#E5E7EB] rounded-[8px] p-8 sm:p-12 md:p-14 max-w-3xl bg-white">
              <p className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-[#0047FF] mb-4">Get in touch</p>
              <h2 id="about-cta-heading" className="text-[32px] md:text-[40px] font-bold leading-[1.1] tracking-[-0.025em] text-[#0A0A0A] mb-5">
                Ready to underwrite technology risk with confidence?
              </h2>
              <p className="text-[16px] text-[#404040] leading-[1.7] mb-8">
                Talk to our team. We&apos;ll walk you through our risk intelligence platform, discuss how continuous assessment differs from traditional approaches, and help you determine the right programme for your underwriting operation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/demo"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[15px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors"
                >
                  <span>Request a Briefing</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[15px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors"
                >
                  <span>Contact our team</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
              <p className="mt-6 text-[13px] text-[#6B7280] font-mono">
                We respond to all briefing requests within one business day.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
