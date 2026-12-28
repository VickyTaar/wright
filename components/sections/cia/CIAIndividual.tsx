import { ArrowRight, UserCheck, FileText, Award } from 'lucide-react';

const COURSES_URL = 'https://lms.barbon.tech/courses';

const steps = [
  {
    icon: UserCheck,
    label: 'Enrol',
    description: 'Create an account and enrol directly on the Barbon CIA learning platform.',
  },
  {
    icon: FileText,
    label: 'Complete the course',
    description: 'Work through the structured curriculum at your own pace, including assessments and practical client advisory modules.',
  },
  {
    icon: Award,
    label: 'Receive your certificate',
    description: 'On successful completion, receive your Barbon CIA certificate.',
  },
];

const audiences = [
  'Insurance agents',
  'Insurance brokers',
  'Insurance underwriters',
  'Claims professionals',
  'Risk professionals',
  'Compliance officers',
  'Insurance sales & client-facing teams',
  'Professionals transitioning into cyber insurance',
];

export default function CIAIndividual() {
  return (
    <section
      className="section-spacing bg-white border-b border-[#E5E7EB]"
      aria-labelledby="cia-individual-heading"
    >
      <div className="container-site">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <p className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] mb-3">
              Individual Learning
            </p>
            <h2
              id="cia-individual-heading"
              className="text-[32px] md:text-[38px] font-bold tracking-[-0.025em] leading-[1.1] text-[#0A0A0A] mb-5 text-balance"
            >
              Cyber Insurance Training for Agents, Brokers &amp; Professionals
            </h2>
            <p className="text-[16px] text-[#404040] leading-[1.7] mb-8">
              Professionals can enrol directly through the Barbon CIA platform. Choose the level that fits your experience, master insurance, cyber insurance, and winning clients, and earn your certificate upon completion.
            </p>

            <div className="space-y-5 mb-10">
              {steps.map((step, i) => (
                <div key={step.label} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-[6px] bg-[#F0F5FF] border border-[#C7D7FF] flex items-center justify-center text-[12px] font-mono font-bold text-[#0047FF]">
                    0{i + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <step.icon size={14} className="text-[#0047FF]" aria-hidden="true" />
                      <span className="text-[15px] font-bold text-[#0A0A0A]">{step.label}</span>
                    </div>
                    <p className="text-[14px] text-[#404040] leading-[1.6]">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={COURSES_URL}
              id="cia-individual-cta"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-[15px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
            >
              <span>Explore Barbon CIA Courses</span>
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </a>
          </div>

          <div className="border border-[#E5E7EB] rounded-[8px] bg-white p-8">
            <h3 className="text-[18px] font-bold text-[#0A0A0A] mb-2">
              Who should enrol?
            </h3>
            <p className="text-[14.5px] text-[#404040] leading-[1.65] mb-6">
              Barbon CIA courses are designed for professionals working in or around insurance who want practical mastery of insurance, cyber insurance, and winning clients. No prior cybersecurity background is required.
            </p>
            <ul className="space-y-3" role="list">
              {audiences.map((a) => (
                <li key={a} className="flex items-center gap-3 text-[14.5px] text-[#0A0A0A] font-medium">
                  <svg width="15" height="15" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <circle cx="7" cy="7" r="7" fill="#F0F5FF" />
                    <path d="M4 7l2 2 4-4" stroke="#0047FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
