import { ArrowRight } from 'lucide-react';

const LMS_BASE = 'https://lms.barbon.tech/courses';

const levels = [
  {
    id: 'foundation',
    label: 'CIA Foundation',
    badge: 'Level 01',
    url: `${LMS_BASE}/foundation`,
    description:
      'An introduction to cyber insurance for agents, brokers, and professionals entering the field or building a foundational understanding of insurance, cyber risk, and coverage.',
    modules: [
      'Cyber risk fundamentals',
      'Cyber threats and business impact',
      'Cyber insurance terminology',
      'Cyber insurance products',
      'Common coverage areas',
      'Exclusions and limitations',
      'Understanding cyber policies',
    ],
    suitedFor: 'Agents, new entrants to cyber insurance, insurance generalists, sales teams, and support staff.',
  },
  {
    id: 'professional',
    label: 'CIA Professional',
    badge: 'Level 02',
    url: `${LMS_BASE}/professional`,
    description:
      'For agents, brokers, underwriters, and risk professionals who need working mastery of cyber risk assessment, underwriting, policy construction, and winning clients.',
    modules: [
      'Cyber risk assessment',
      'Cyber underwriting',
      'Cyber insurance questionnaires',
      'Risk selection',
      'Pricing considerations',
      'Policy construction',
      'Winning and advising cyber clients',
      'Claims and incident response',
      'Accumulation risk',
      'Third-party and supply chain risk',
      'Data protection and privacy risk',
      'Technology and AI-related risks',
      'Cyber risk for SMEs and large enterprises',
    ],
    suitedFor: 'Insurance brokers, agents, underwriters, risk managers, claims professionals, and compliance officers.',
  },
  {
    id: 'advanced',
    label: 'CIA Advanced',
    badge: 'Level 03',
    url: `${LMS_BASE}/advanced`,
    description:
      'For experienced underwriters, specialist brokers, claims specialists, and risk professionals working on complex cyber risks, treaties, and portfolios.',
    modules: [
      'Portfolio cyber risk',
      'Cyber accumulation',
      'Scenario analysis',
      'Cyber risk modelling',
      'Reinsurance considerations',
      'Incident response and claims management',
      'Technology E&O',
      'Silent cyber',
      'Parametric cyber insurance',
      'Emerging technology risks',
      'AI and insurability',
      'Cyber risk intelligence',
    ],
    suitedFor: 'Senior underwriters, specialist brokers, claims professionals, and risk specialists.',
  },
];

export default function CIACurriculum() {
  return (
    <section
      className="section-spacing bg-white border-b border-[#E5E7EB]"
      aria-labelledby="cia-curriculum-heading"
    >
      <div className="container-site">
        <div className="max-w-2xl mb-14">
          <p className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] mb-3">
            Learning Pathways
          </p>
          <h2
            id="cia-curriculum-heading"
            className="text-[32px] md:text-[40px] font-bold tracking-[-0.025em] leading-[1.1] text-[#0A0A0A] mb-5"
          >
            Barbon CIA Courses
          </h2>
          <p className="text-[16px] text-[#404040] leading-[1.65]">
            The Barbon CIA curriculum is structured across three progressive levels — building practical capability in insurance, cyber insurance, underwriting, and winning clients.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {levels.map((level) => (
            <article
              key={level.id}
              className="bg-white border border-[#E5E7EB] rounded-[8px] flex flex-col justify-between"
              aria-labelledby={`level-${level.id}-heading`}
            >
              <div>
                <div className="p-6 border-b border-[#E5E7EB]">
                  <span className="inline-block px-2.5 py-1 text-[11px] font-mono font-semibold rounded-[4px] bg-[#F0F5FF] text-[#0047FF] border border-[#C7D7FF] mb-4">
                    {level.badge}
                  </span>
                  <h3
                    id={`level-${level.id}-heading`}
                    className="text-[20px] font-bold text-[#0A0A0A] mb-3"
                  >
                    {level.label}
                  </h3>
                  <p className="text-[14px] text-[#404040] leading-[1.65]">
                    {level.description}
                  </p>
                </div>

                <div className="p-6">
                  <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#6B7280] mb-3">
                    Topics covered
                  </p>
                  <ul className="space-y-2" role="list">
                    {level.modules.map((mod) => (
                      <li key={mod} className="flex items-start gap-2.5 text-[13.5px] text-[#0A0A0A]">
                        <svg width="13" height="13" viewBox="0 0 12 12" fill="none" className="flex-shrink-0 mt-1" aria-hidden="true">
                          <path d="M2 6l3 3 5-5" stroke="#0047FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {mod}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 border-t border-[#E5E7EB]">
                <p className="text-[12.5px] text-[#404040] leading-[1.55] mb-4">
                  <span className="font-semibold text-[#0A0A0A]">Suited for: </span>
                  {level.suitedFor}
                </p>
                <a
                  href={level.url}
                  id={`cia-course-cta-${level.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-[13.5px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
                >
                  <span>View Course</span>
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
