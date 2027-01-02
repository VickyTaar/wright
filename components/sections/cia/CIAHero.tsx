import { ArrowRight } from 'lucide-react';

const LMS_BASE = 'https://lms.barbon.tech';
const COURSES_URL = `${LMS_BASE}/courses`;
const CORPORATE_URL = `${LMS_BASE}/corporate-training`;

export default function CIAHero() {
  return (
    <section
      className="pt-28 pb-16 md:pt-36 md:pb-24 bg-white border-b border-[#E5E7EB]"
      aria-labelledby="cia-hero-heading"
    >
      <div className="container-site">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#0047FF]" aria-hidden="true" />
            <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF]">
              Barbon CIA · Cyber Insurance Academy
            </span>
          </div>

          <h1
            id="cia-hero-heading"
            className="text-[40px] sm:text-[52px] lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.05] text-[#0A0A0A] mb-5 text-balance"
          >
            Barbon CIA
          </h1>

          <p className="text-[20px] sm:text-[22px] font-semibold text-[#0047FF] mb-5 leading-[1.4]">
            Cyber Insurance Academy: training agents, brokers, and insurers on insurance, cyber insurance, and winning clients.
          </p>

          <p className="text-[17px] sm:text-[18px] text-[#404040] leading-[1.65] mb-10 max-w-[600px]">
            Barbon CIA equips insurance agents, brokers, underwriters, and risk professionals across Africa and beyond with structured cyber insurance education, client advisory skills, and practical certification.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href={COURSES_URL}
              id="cia-hero-cta-primary"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
            >
              <span>Explore Courses</span>
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </a>
            <a
              href={CORPORATE_URL}
              id="cia-hero-cta-secondary"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
            >
              <span>Train Your Team</span>
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </a>
          </div>

          <div className="pt-6 border-t border-[#E5E7EB] flex flex-wrap items-center gap-x-6 gap-y-2">
            {[
              'Insurance & Cyber Insurance',
              'Winning & Advising Clients',
              'Individual Enrolment',
              'Corporate Team Training',
              'Africa-Relevant',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-[13px] font-medium text-[#404040]">
                <svg width="13" height="13" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2 6l3 3 5-5" stroke="#0047FF" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
