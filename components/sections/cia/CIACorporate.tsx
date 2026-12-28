import { ArrowRight } from 'lucide-react';

const CORPORATE_URL = 'https://lms.barbon.tech/corporate-training';
const PARTNER_URL = 'https://lms.barbon.tech/partner';

const outcomes = [
  'Train agents and brokers on insurance, cyber insurance, and winning clients',
  'Build internal cyber insurance knowledge across underwriting and sales teams',
  'Improve client conversations about cyber risk and coverage options',
  'Help staff understand cyber insurance products, limits, and exclusions',
  'Develop cyber underwriting capability within the organisation',
  'Improve understanding of cyber claims and incident response',
  'Create a stronger internal cyber insurance culture',
];

export default function CIACorporate() {
  return (
    <section
      className="section-spacing bg-white border-b border-[#E5E7EB]"
      aria-labelledby="cia-corporate-heading"
    >
      <div className="container-site">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div className="border border-[#E5E7EB] rounded-[8px] bg-white p-8 order-2 lg:order-1">
            <p className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] mb-4">
              What your team gains
            </p>
            <ul className="space-y-3.5" role="list">
              {outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3 text-[14.5px] text-[#0A0A0A] leading-[1.6]">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 mt-0.5" aria-hidden="true">
                    <circle cx="8" cy="8" r="8" fill="#F0F5FF" />
                    <path d="M5 8l2 2 4-4" stroke="#0047FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {o}
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] mb-3">
              Corporate Training
            </p>
            <h2
              id="cia-corporate-heading"
              className="text-[32px] md:text-[38px] font-bold tracking-[-0.025em] leading-[1.1] text-[#0A0A0A] mb-5 text-balance"
            >
              Corporate Training for Insurers, Brokerages &amp; Agencies
            </h2>
            <div className="space-y-4 text-[16px] text-[#404040] leading-[1.7] mb-8">
              <p>
                Insurance companies, brokerages, and agencies can engage Barbon to train their teams using the Barbon CIA curriculum. Rather than sending individual staff to enrol separately, corporate partners run structured training cohorts across their teams.
              </p>
              <p>
                Barbon delivers cohort-based training tailored to agents, brokers, and underwriters — equipping teams with practical expertise on insurance fundamentals, cyber coverage, and winning commercial clients.
              </p>
              <p>
                The goal is practical: equip your people to serve clients, structure cover, and underwrite cyber risk effectively.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={CORPORATE_URL}
                id="cia-corporate-cta-primary"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[14.5px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
              >
                <span>Train Your Team</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </a>
              <a
                href={PARTNER_URL}
                id="cia-corporate-cta-partner"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[14.5px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
              >
                <span>Partner With Barbon CIA</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
