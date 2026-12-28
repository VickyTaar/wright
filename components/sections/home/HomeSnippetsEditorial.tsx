import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const snippets = [
  {
    tag: 'Our Approach',
    title: 'Continuous telemetry instead of annual questionnaires.',
    description:
      'Barbon replaces static point-in-time self-attestation with a 7-step read-only telemetry pipeline, an explainable 0–100 Cyber Risk Score, and independent control validation.',
    href: '/security',
    cta: 'Explore Approach',
  },
  {
    tag: 'Barbon Risk Index',
    title: 'Empirical vulnerability & exploitability intelligence.',
    description:
      'The 2026 Barbon Risk Index ranks commercial technology vendors by vulnerability density and exploitability using the Barbon Exploit Scoring System (BESS) and NIST CPE mapping.',
    href: '/risky-tech',
    cta: 'View Risk Index',
  },
  {
    tag: 'Insights & BCI Program',
    title: 'Guides, frameworks, and the Barbon BCI Program.',
    description:
      'Read technical underwriting frameworks, Africa and Kenya CISO cyber insurance guides, and learn how brokers turn technology exposure into commercial placements.',
    href: '/resources',
    cta: 'Read Insights',
  },
  {
    tag: 'About Barbon',
    title: 'Vendor-neutral infrastructure built for Africa.',
    description:
      'We neither sell security software nor write insurance policies. Our sole focus is making cyber and AI risk measurable for insurers, reinsurers, and brokers.',
    href: '/about',
    cta: 'About Barbon',
  },
];

export default function HomeSnippetsEditorial() {
  return (
    <section
      className="section-spacing bg-white border-b border-[#E5E7EB]"
      aria-labelledby="snippets-heading"
    >
      <div className="container-site">
        <div className="max-w-2xl mb-14">
          <span className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] block mb-3">
            Methodology, Research &amp; Insights
          </span>
          <h2
            id="snippets-heading"
            className="text-[32px] sm:text-[42px] font-bold text-[#0A0A0A] tracking-[-0.025em] leading-[1.1]"
          >
            Built for clarity across every stage of underwriting.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {snippets.map((item) => (
            <article
              key={item.href}
              className="border border-[#E5E7EB] rounded-[8px] p-7 bg-white flex flex-col justify-between hover:border-[#0047FF] transition-colors"
            >
              <div>
                <span className="text-[11.5px] font-mono font-semibold uppercase tracking-widest text-[#0047FF] block mb-3">
                  {item.tag}
                </span>
                <h3 className="text-[21px] font-bold text-[#0A0A0A] tracking-[-0.015em] mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[15px] text-[#404040] leading-[1.65] mb-7">
                  {item.description}
                </p>
              </div>
              <div>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2 px-4 py-2 text-[13.5px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group"
                >
                  <span>{item.cta}</span>
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
