import { ArrowRight } from 'lucide-react';

const CERTIFICATION_URL = 'https://lms.barbon.tech/certification';

export default function CIACertification() {
  return (
    <section
      className="section-spacing bg-white border-b border-[#E5E7EB]"
      aria-labelledby="cia-cert-heading"
    >
      <div className="container-site">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] mb-3">
              Certification
            </p>
            <h2
              id="cia-cert-heading"
              className="text-[32px] md:text-[38px] font-bold tracking-[-0.025em] leading-[1.1] text-[#0A0A0A] mb-5 text-balance"
            >
              Certification from Barbon CIA
            </h2>
            <div className="space-y-4 text-[16px] text-[#404040] leading-[1.7] mb-8">
              <p>
                Professionals who successfully complete a Barbon CIA course and its associated assessment receive a Barbon CIA certificate.
              </p>
              <p>
                The certificate records the course completed, the level achieved, and the date of completion — providing a verifiable record of structured professional learning in insurance and cyber insurance.
              </p>
              <p>
                Barbon CIA certificates represent successful completion of Barbon&apos;s courses and assessments. Any external accreditation or CPD recognition will be stated separately where formally established.
              </p>
            </div>
            <a
              href={CERTIFICATION_URL}
              id="cia-cert-cta"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-[15px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
            >
              <span>View Certification Pathways</span>
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </a>
          </div>

          <div aria-label="Sample Barbon CIA certificate" role="img">
            <div className="border-2 border-[#0047FF] rounded-[8px] bg-white overflow-hidden">
              <div className="bg-[#0047FF] px-8 py-5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-white/80 mb-1">
                    Barbon Insurance Technologies
                  </p>
                  <p className="text-[18px] font-bold text-white">
                    Barbon CIA
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
              </div>

              <div className="px-8 py-9 text-center bg-white">
                <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#6B7280] mb-3">
                  Certificate of Completion
                </p>
                <p className="text-[13.5px] text-[#404040] mb-3">This certifies that</p>

                <div className="inline-block border-b-2 border-[#0047FF] pb-1 mb-4">
                  <p className="text-[22px] font-bold text-[#0A0A0A] tracking-tight">
                    [Participant Name]
                  </p>
                </div>

                <p className="text-[13.5px] text-[#404040] mb-1">has successfully completed</p>
                <p className="text-[16px] font-bold text-[#0A0A0A] mb-6">
                  [Barbon CIA Course]
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
                  <div className="text-left">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-[#6B7280] mb-1">
                      Certificate ID
                    </p>
                    <p className="text-[12.5px] font-mono font-semibold text-[#0A0A0A]">CIA-XXXXXX</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-[#6B7280] mb-1">
                      Date Issued
                    </p>
                    <p className="text-[12.5px] font-mono text-[#0A0A0A]">[Date]</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E5E7EB] px-8 py-3 bg-white">
                <p className="text-[11.5px] font-mono text-[#6B7280] text-center">
                  Issued by Barbon CIA — barbon.tech/cyber-insurance-academy
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
