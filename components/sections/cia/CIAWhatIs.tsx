export default function CIAWhatIs() {
  return (
    <section
      className="section-spacing bg-white border-b border-[#E5E7EB]"
      aria-labelledby="cia-whatis-heading"
    >
      <div className="container-site">
        <div className="max-w-3xl mb-14">
          <p className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] mb-3">
            The Curriculum
          </p>
          <h2
            id="cia-whatis-heading"
            className="text-[32px] md:text-[40px] font-bold tracking-[-0.025em] leading-[1.1] text-[#0A0A0A] mb-5 text-balance"
          >
            What is Barbon CIA?
          </h2>
          <p className="text-[17px] text-[#404040] leading-[1.65]">
            Barbon CIA stands for <strong className="text-[#0A0A0A]">Cyber Insurance Academy</strong>, the professional education initiative of Barbon Insurance Technologies training agents, brokers, and underwriters on insurance, cyber insurance, and winning clients.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="border border-[#E5E7EB] rounded-[8px] bg-white p-8">
            <div className="w-10 h-10 rounded-[6px] bg-[#F0F5FF] border border-[#C7D7FF] flex items-center justify-center mb-5">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0047FF" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <h3 className="text-[17px] font-bold text-[#0A0A0A] mb-3">
              Built for agents, brokers &amp; underwriters
            </h3>
            <p className="text-[14.5px] text-[#404040] leading-[1.65]">
              Barbon CIA is designed specifically for insurance agents, brokers, underwriters, claims teams, and risk professionals. No prior cybersecurity background is required.
            </p>
          </div>

          <div className="border border-[#E5E7EB] rounded-[8px] bg-white p-8">
            <div className="w-10 h-10 rounded-[6px] bg-[#F0F5FF] border border-[#C7D7FF] flex items-center justify-center mb-5">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0047FF" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4l3 3" />
              </svg>
            </div>
            <h3 className="text-[17px] font-bold text-[#0A0A0A] mb-3">
              Structured learning pathways
            </h3>
            <p className="text-[14.5px] text-[#404040] leading-[1.65]">
              The Barbon CIA curriculum is organised into three progressive levels: Foundation, Professional, and Advanced, covering coverage fundamentals, underwriting, and winning clients.
            </p>
          </div>

          <div className="border border-[#E5E7EB] rounded-[8px] bg-white p-8">
            <div className="w-10 h-10 rounded-[6px] bg-[#F0F5FF] border border-[#C7D7FF] flex items-center justify-center mb-5">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0047FF" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <h3 className="text-[17px] font-bold text-[#0A0A0A] mb-3">
              Certificate upon completion
            </h3>
            <p className="text-[14.5px] text-[#404040] leading-[1.65]">
              Professionals who complete a Barbon CIA course and pass the associated assessment receive a Barbon CIA certificate documenting structured professional mastery.
            </p>
          </div>
        </div>

        <div className="mt-12 border-l-4 border-[#0047FF] pl-6 max-w-2xl">
          <p className="text-[16.5px] text-[#0A0A0A] font-medium leading-[1.65]">
            Barbon sits at the intersection of technology risk, cybersecurity, and insurance. Barbon CIA draws on that position to deliver training that helps agents and brokers win clients and insurers underwrite sustainably.
          </p>
        </div>
      </div>
    </section>
  );
}
