import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DemoForm from '@/components/sections/DemoForm';

export const metadata: Metadata = {
  title: 'Request a Briefing — Barbon Insurance Technologies',
  description:
    'Request a product briefing with the Barbon team. See how our cyber risk intelligence and AI risk assurance platform works in your specific underwriting context.',
  alternates: {
    canonical: 'https://barbon.tech/demo',
  },
  openGraph: {
    title: 'Request a Briefing — Barbon Insurance Technologies',
    description:
      'A focused product walkthrough with the Barbon team — configured around your business model, your lines, and your operational requirements.',
    url: 'https://barbon.tech/demo',
  },
};

const steps = [
  { step: '01', text: 'Submit your request — we respond within one business day.' },
  { step: '02', text: 'A brief discovery call to understand your portfolio or brokerage.' },
  { step: '03', text: 'A focused product walkthrough, live, with your team.' },
  { step: '04', text: 'A follow-up environment configured for your evaluation.' },
];

export default function DemoPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-20 md:pt-36 md:pb-28 bg-white">
          <div className="container-site">
            <div className="grid lg:grid-cols-2 gap-14">
              <div>
                <p className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-[#0047FF] mb-4">
                  Request a Briefing
                </p>
                <h1 className="text-[36px] md:text-[48px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0A0A0A] mb-5">
                  See Barbon in your context.
                </h1>
                <p className="text-[16.5px] text-[#404040] leading-[1.65] mb-10 max-w-md">
                  A focused product walkthrough with a member of our team — configured around your business model, your lines, and your operational requirements.
                </p>

                <ol className="space-y-0 mb-10 border-t border-b border-[#E5E7EB] divide-y divide-[#E5E7EB]" aria-label="Briefing process steps">
                  {steps.map((s) => (
                    <li key={s.step} className="flex items-start gap-4 py-4">
                      <span className="font-mono text-[12px] font-semibold text-[#0047FF] flex-shrink-0 mt-0.5 w-6">
                        {s.step}
                      </span>
                      <p className="text-[15px] text-[#404040] leading-[1.6]">{s.text}</p>
                    </li>
                  ))}
                </ol>

                <div className="space-y-2 text-[14px] text-[#404040]">
                  <p className="font-mono text-[12.5px] text-[#6B7280]">
                    Briefings are available Monday to Friday. We typically respond within one business day.
                  </p>
                  <p>
                    Direct phone:{' '}
                    <a href="tel:+254706906363" className="font-semibold text-[#0047FF] hover:underline">
                      0706 906 363
                    </a>{' '}
                    · Email:{' '}
                    <a href="mailto:victor@barbon.tech" className="font-semibold text-[#0047FF] hover:underline">
                      victor@barbon.tech
                    </a>
                  </p>
                </div>
              </div>

              <DemoForm />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
