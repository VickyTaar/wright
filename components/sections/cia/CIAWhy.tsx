import { BookOpen, Users, TrendingUp, Shield } from 'lucide-react';

const points = [
  {
    icon: BookOpen,
    heading: 'Cyber risk is complex and evolving',
    body: 'Cyber threats, attack techniques and technology systems change constantly. Insurance agents, brokers, and underwriters need a reliable foundation to keep pace with what they sell, underwrite, and advise on.',
  },
  {
    icon: Users,
    heading: 'The knowledge gap is real',
    body: 'Many insurance professionals enter cyber insurance without a background in technology or cybersecurity. This makes it harder to assess risk, explain coverage clearly, or win commercial clients.',
  },
  {
    icon: TrendingUp,
    heading: 'Demand for cyber insurance is growing',
    body: 'Across Africa and globally, demand for cyber insurance is increasing. Organisations are seeking cover, and the industry needs trained agents, brokers, and underwriters to support that growth.',
  },
  {
    icon: Shield,
    heading: 'Better knowledge wins clients',
    body: 'Professionals who understand insurance fundamentals and cyber risk can structure stronger placements, earn client trust, and help the market develop sustainably.',
  },
];

export default function CIAWhy() {
  return (
    <section
      className="section-spacing bg-white border-b border-[#E5E7EB]"
      aria-labelledby="cia-why-heading"
    >
      <div className="container-site">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <p className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] mb-3">
              Why it matters
            </p>
            <h2
              id="cia-why-heading"
              className="text-[32px] md:text-[40px] font-bold tracking-[-0.025em] leading-[1.1] text-[#0A0A0A] mb-6 text-balance"
            >
              Cyber insurance cannot grow without professionals trained to explain and underwrite it.
            </h2>
            <div className="space-y-4 text-[16px] text-[#404040] leading-[1.7]">
              <p>
                The cyber insurance market is expanding, but it faces a persistent challenge: the agents, brokers, and underwriters responsible for selling, advising on, and underwriting cyber policies often have limited exposure to the technology and threat landscape behind them.
              </p>
              <p>
                This knowledge gap affects client conversations, risk selection, policy construction, and claims handling. It also slows the growth of a well-priced cyber insurance market.
              </p>
              <p>
                Barbon CIA exists to close that gap. Through structured training on insurance, cyber insurance, and winning clients, Barbon CIA equips insurance professionals with practical capability and recognized certification.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {points.map((pt) => (
              <div key={pt.heading} className="border border-[#E5E7EB] rounded-[8px] p-6 bg-white">
                <div className="w-9 h-9 rounded-[6px] bg-[#F0F5FF] border border-[#C7D7FF] flex items-center justify-center mb-4">
                  <pt.icon size={16} className="text-[#0047FF]" aria-hidden="true" />
                </div>
                <h3 className="text-[15.5px] font-bold text-[#0A0A0A] mb-2 leading-[1.35]">
                  {pt.heading}
                </h3>
                <p className="text-[14px] text-[#404040] leading-[1.6]">{pt.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
