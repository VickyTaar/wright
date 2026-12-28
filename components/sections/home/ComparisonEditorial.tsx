import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const comparisons = [
  {
    dimension: 'Assessment Frequency',
    legacy: 'Annual questionnaires completed at renewal. Threat shifts throughout the policy year remain invisible until the next cycle.',
    barbon: 'Continuous telemetry monitoring across the policy lifecycle. Material posture shifts flagged in real time.',
  },
  {
    dimension: 'Evidence Source',
    legacy: 'Self-reported answers by the applicant. No independent technical verification of accuracy or completeness.',
    barbon: 'Direct, read-only telemetry from live infrastructure, cloud estates, and identity systems — verified objectively.',
  },
  {
    dimension: 'Risk Quantification',
    legacy: 'Subjective qualitative risk bands based on checkbox answers, making portfolio comparison difficult.',
    barbon: 'An explainable 0–100 Cyber Risk Score calibrated across empirical vulnerability density and exploitability.',
  },
  {
    dimension: 'AI System Exposure',
    legacy: 'No established underwriting framework. Autonomous AI agent liabilities either excluded or approximated.',
    barbon: 'Purpose-built AI Risk Assurance evaluating agentic permissions, data leakage, and financial loss boundaries.',
  },
  {
    dimension: 'Vendor Verification',
    legacy: 'Security tools listed on applications taken at face value without validating implementation or coverage.',
    barbon: 'Independent verification of major security tools to confirm active deployment and genuine loss reduction.',
  },
  {
    dimension: 'Underwriting Outcome',
    legacy: 'Decisions reliant on unverified, potentially outdated self-declarations, risking adverse selection.',
    barbon: 'Decisions grounded in continuous, independent technical telemetry — reducing claims and unexpected aggregate losses.',
  },
];

export default function ComparisonEditorial() {
  return (
    <section className="section-spacing bg-white border-b border-[#E5E7EB]" aria-labelledby="comparison-title">
      <div className="container-site">
        <div className="max-w-2xl mb-14">
          <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] block mb-3">
            The Underwriting Shift
          </span>
          <h2
            id="comparison-title"
            className="text-[32px] sm:text-[42px] font-bold text-[#0A0A0A] tracking-[-0.025em] leading-[1.1] mb-4"
          >
            Why Barbon vs. the traditional approach.
          </h2>
          <p className="text-[16px] text-[#404040] leading-[1.65]">
            Cyber threats evolve hourly and AI systems learn continuously. Traditional insurance models relying on annual self-attestation cannot keep pace with modern technology risk.
          </p>
        </div>

        <div className="border border-[#E5E7EB] rounded-[8px] overflow-hidden bg-white">
          <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#E5E7EB] text-[12px] font-mono uppercase">
            <div className="md:col-span-3 p-4 md:p-5 text-[#6B7280] font-semibold border-b md:border-b-0 md:border-r border-[#E5E7EB]">
              Dimension
            </div>
            <div className="md:col-span-4 p-4 md:p-5 text-[#6B7280] font-semibold border-b md:border-b-0 md:border-r border-[#E5E7EB]">
              The Traditional Approach
            </div>
            <div className="md:col-span-5 p-4 md:p-5 text-[#0047FF] font-semibold bg-[#F0F5FF]">
              The Barbon Intelligence Engine
            </div>
          </div>

          <div className="divide-y divide-[#E5E7EB]">
            {comparisons.map((row) => (
              <div key={row.dimension} className="grid grid-cols-1 md:grid-cols-12 text-[14px]">
                <div className="md:col-span-3 p-4 md:p-5 font-semibold text-[#0A0A0A] border-b md:border-b-0 md:border-r border-[#E5E7EB]">
                  {row.dimension}
                </div>
                <div className="md:col-span-4 p-4 md:p-5 text-[#6B7280] leading-[1.65] border-b md:border-b-0 md:border-r border-[#E5E7EB]">
                  {row.legacy}
                </div>
                <div className="md:col-span-5 p-4 md:p-5 text-[#0A0A0A] leading-[1.65] bg-white">
                  {row.barbon}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[14px] text-[#404040]">
          <p>
            Barbon is vendor-neutral and independent. We neither sell security products nor write insurance policies.
          </p>
          <Link
            href="/security"
            className="inline-flex items-center gap-1.5 font-semibold text-[#0047FF] hover:underline whitespace-nowrap group"
          >
            <span>Read full methodology</span>
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
