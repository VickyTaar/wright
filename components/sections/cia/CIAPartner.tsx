import { ArrowRight } from 'lucide-react';

const CONTACT_URL = 'https://lms.barbon.tech/contact';

const outcomes = [
  'Train agents and brokers on insurance, cyber insurance, and winning clients',
  'Build internal cyber insurance knowledge across underwriting and distribution',
  'Improve conversations with commercial clients about cyber risk',
  'Help teams understand cyber insurance products, exclusions, and limits',
  'Develop cyber underwriting capability',
  'Improve understanding of cyber claims and incident response',
  'Create a stronger internal cyber insurance culture',
];

export default function CIAPartner() {
  return (
    <section
      className="section-spacing bg-white border-b border-[#E5E7EB]"
      aria-labelledby="cia-partner-heading"
    >
      <div className="container-site">
        <div className="border border-[#E5E7EB] rounded-[8px] overflow-hidden bg-white">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-[#E5E7EB] flex flex-col justify-between bg-white">
              <div>
                <p className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] mb-4">
                  Corporate Partnership
                </p>
                <h2
                  id="cia-partner-heading"
                  className="text-[28px] md:text-[34px] font-bold text-[#0A0A0A] tracking-[-0.02em] leading-[1.15] mb-5 text-balance"
                >
                  Build Cyber Insurance Capability Within Your Team
                </h2>
                <p className="text-[15.5px] text-[#404040] leading-[1.7]">
                  Barbon can partner with your organisation to deliver structured training using the Barbon CIA curriculum. Whether you are an insurer, a brokerage, or an agency, we work with you to build the knowledge your team needs.
                </p>
              </div>

              <div className="mt-8">
                <a
                  href={CONTACT_URL}
                  id="cia-partner-cta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-[15px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
                >
                  <span>Talk to Barbon CIA</span>
                  <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="p-8 sm:p-10 lg:p-12 bg-white">
              <h3 className="text-[16px] font-bold text-[#0A0A0A] mb-6">
                What a partnership delivers for your organisation
              </h3>
              <ul className="space-y-4" role="list">
                {outcomes.map((o, i) => (
                  <li key={o} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-[4px] bg-[#F0F5FF] border border-[#C7D7FF] flex items-center justify-center text-[11px] font-mono font-bold text-[#0047FF] mt-0.5">
                      {i + 1}
                    </div>
                    <p className="text-[14.5px] text-[#0A0A0A] leading-[1.6]">{o}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-[#E5E7EB]">
                <p className="text-[13.5px] text-[#404040] leading-[1.6]">
                  Training programmes can be delivered as cohorts using the standard Barbon CIA curriculum, or tailored for specific team requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
