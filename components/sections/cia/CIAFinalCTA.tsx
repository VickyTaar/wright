import { ArrowRight } from 'lucide-react';

const COURSES_URL = 'https://lms.barbon.tech/courses';
const CORPORATE_URL = 'https://lms.barbon.tech/corporate-training';

export default function CIAFinalCTA() {
  return (
    <section
      className="section-spacing bg-white"
      aria-labelledby="cia-final-cta-heading"
    >
      <div className="container-site">
        <div className="border border-[#E5E7EB] rounded-[8px] overflow-hidden bg-white">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="p-8 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-[#E5E7EB]">
              <p className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] mb-4">
                Individual enrolment
              </p>
              <h2
                id="cia-final-cta-heading"
                className="text-[24px] md:text-[28px] font-bold tracking-[-0.02em] leading-[1.15] text-[#0A0A0A] mb-4 text-balance"
              >
                Start building your cyber insurance capability with Barbon CIA.
              </h2>
              <p className="text-[15.5px] text-[#404040] leading-[1.7] mb-7">
                Browse the Barbon CIA course catalogue and enrol in the pathway that matches your role — whether you are an agent, broker, or underwriter.
              </p>
              <a
                href={COURSES_URL}
                id="cia-final-individual-cta"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-[15px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
              >
                <span>Explore Barbon CIA Courses</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </a>
            </div>

            <div className="p-8 sm:p-10 lg:p-12 bg-white">
              <p className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] mb-4">
                Corporate training
              </p>
              <h3 className="text-[24px] md:text-[28px] font-bold tracking-[-0.02em] leading-[1.15] text-[#0A0A0A] mb-4 text-balance">
                Train your whole team with Barbon CIA.
              </h3>
              <p className="text-[15.5px] text-[#404040] leading-[1.7] mb-7">
                Bring structured insurance and cyber insurance training to your organisation. Barbon CIA works with insurers, brokerages, and agencies to deliver team training cohorts.
              </p>
              <a
                href={CORPORATE_URL}
                id="cia-final-corporate-cta"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-[15px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
              >
                <span>Train Your Team</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
