import Link from 'next/link';

export default function RiskyTechCTA() {
  return (
    <section id="methodology-section" className="py-16 bg-white border-b border-[#E5E7EB] scroll-mt-24">
      <div className="container-site">
        <div className="border border-[#E5E7EB] rounded-[8px] p-6 sm:p-8 bg-white space-y-5 text-[13.5px] text-[#404040] leading-relaxed">
          <p className="font-mono text-[#0A0A0A] font-medium">
            ¹ Barbon Exploit Scoring System (BESS) &amp; NIST CPE Mapping Methodology
          </p>

          <p>
            The <strong className="text-[#0A0A0A]">Barbon Risk Index</strong> is based on publicly available data and is intended for general informational purposes only, not as legal, professional, or consulting advice; use of the Barbon Risk Index is solely at your own risk. The Barbon Risk Index evaluates unaffiliated third-party technology providers using Barbon&apos;s Exploit Scoring System (BESS), assessing publicly disclosed vulnerabilities and evaluating vendor risk based on exploitability density over a defined review period. Barbon disclaims all warranties, express or implied. Barbon Risk Index results may vary based on external disclosure cycles.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-[#6B7280] pt-4 border-t border-[#E5E7EB]">
            <span className="font-semibold text-[#0A0A0A]">Barbon Risk Index</span>
            <span>·</span>
            <Link href="/legal/terms" className="text-[#0047FF] hover:underline font-medium">
              Terms of Service
            </Link>
            <span>·</span>
            <Link href="/legal/privacy" className="text-[#0047FF] hover:underline font-medium">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link href="/resources" className="text-[#0047FF] hover:underline font-medium">
              Additional Research &amp; Reports
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
