import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const pipeline = [
  {
    step: '01',
    label: 'Signal Collection',
    detail: 'Continuous data ingestion from cloud, identity, endpoint, email, and threat intelligence sources.',
  },
  {
    step: '02',
    label: 'Environment Analysis',
    detail: 'Comprehensive mapping of the insured’s technology footprint across cloud, on-premise, and SaaS environments.',
  },
  {
    step: '03',
    label: 'Threat Correlation',
    detail: 'Active threat intelligence correlated against the organization’s specific exposed attack surface and tech stack.',
  },
  {
    step: '04',
    label: 'Posture Scoring',
    detail: 'Proprietary risk model converts technical telemetry into an explainable, actuarially sound Cyber Risk Score (0–100).',
  },
  {
    step: '05',
    label: 'Vendor Assurance',
    detail: 'Independent verification that deployed security tools are configured correctly and reducing actual loss probability.',
  },
  {
    step: '06',
    label: 'Underwriting Report',
    detail: 'Structured intelligence delivered in the language of insurance underwriting — with recommended terms and limits.',
  },
  {
    step: '07',
    label: 'Continuous Monitoring',
    detail: 'Real-time telemetry flags posture drift, new vulnerabilities, and material risk shifts throughout the policy term.',
  },
];

export default function PipelineEditorial() {
  return (
    <section className="section-spacing bg-white border-b border-[#E5E7EB]" aria-labelledby="pipeline-title">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-[#E5E7EB]">
          <div className="max-w-xl">
            <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] block mb-3">
              How It Works
            </span>
            <h2
              id="pipeline-title"
              className="text-[32px] sm:text-[42px] font-bold text-[#0A0A0A] tracking-[-0.025em] leading-[1.1]"
            >
              The 7-step risk intelligence pipeline.
            </h2>
          </div>
          <p className="text-[15px] text-[#404040] max-w-sm leading-[1.65]">
            Replacing point-in-time questionnaires with an automated telemetry pipeline that runs from policy inception through renewal.
          </p>
        </div>

        <div className="divide-y divide-[#E5E7EB]">
          {pipeline.map((item) => (
            <div
              key={item.step}
              className="py-5 sm:py-6 grid grid-cols-12 gap-4 items-baseline"
            >
              <div className="col-span-2 sm:col-span-1 font-mono text-[13px] font-semibold text-[#0047FF]">
                {item.step}
              </div>
              <div className="col-span-10 sm:col-span-4 text-[18px] font-bold text-[#0A0A0A]">
                {item.label}
              </div>
              <div className="col-span-12 sm:col-span-7 sm:pl-4 text-[15px] text-[#404040] leading-[1.65]">
                {item.detail}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-[12px] font-mono text-[#6B7280] uppercase tracking-wider">
            Independent Telemetry Engine
          </span>
          <Link
            href="/security"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group self-start sm:self-auto"
          >
            <span>Explore our methodology</span>
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
