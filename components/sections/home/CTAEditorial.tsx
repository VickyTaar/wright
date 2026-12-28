import Link from 'next/link';
import { ArrowRight, Mail, Phone } from 'lucide-react';

export default function CTAEditorial() {
  return (
    <section className="section-spacing bg-white" aria-labelledby="final-cta-heading">
      <div className="container-site">
        <div className="border border-[#E5E7EB] rounded-[8px] bg-white p-8 sm:p-12 md:p-16">
          <div className="max-w-2xl">
            <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] block mb-3">
              Institutional Partnership
            </span>
            <h2
              id="final-cta-heading"
              className="text-[32px] sm:text-[42px] font-bold text-[#0A0A0A] tracking-[-0.025em] leading-[1.1] mb-5 text-balance"
            >
              Underwrite technology risk with measurable confidence.
            </h2>
            <p className="text-[16.5px] text-[#404040] leading-[1.65] mb-8">
              Speak with our team. We will review your portfolio objectives, walk through our continuous telemetry pipeline, and configure a briefing tailored to your underwriting lines and African market focus.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
              <Link
                href="/demo"
                id="cta-briefing-primary"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors"
              >
                <span>Request a Briefing</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                id="cta-contact-secondary"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
              >
                <span>Contact our team</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
            </div>

            <div className="pt-6 border-t border-[#E5E7EB] flex flex-wrap items-center gap-x-8 gap-y-3 text-[14px] text-[#0A0A0A]">
              <a
                href="mailto:victor@barbon.tech"
                className="inline-flex items-center gap-2 font-medium hover:text-[#0047FF] transition-colors"
              >
                <Mail size={15} className="text-[#0047FF]" aria-hidden="true" />
                victor@barbon.tech
              </a>
              <a
                href="tel:+254706906363"
                className="inline-flex items-center gap-2 font-medium hover:text-[#0047FF] transition-colors"
              >
                <Phone size={15} className="text-[#0047FF]" aria-hidden="true" />
                0706 906 363
              </a>
              <span className="text-[13px] text-[#6B7280]">
                Responses within one business day
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
