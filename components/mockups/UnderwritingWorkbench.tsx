import React from 'react';

const assessmentThemes = [
  {
    code: '01',
    theme: 'Assess',
    scope: 'Attack surface, cloud configurations & identity baseline',
    signals: 'Perimeter · DNS · IAM · Cloud',
  },
  {
    code: '02',
    theme: 'Monitor',
    scope: 'Continuous 24/7 posture delta & threat intelligence correlation',
    signals: 'CVE / EPSS · Dark Web · BEC',
  },
  {
    code: '03',
    theme: 'Validate',
    scope: 'Independent control efficacy & backup ransomware resilience',
    signals: 'EDR · Immutable Backups · Vendor SLA',
  },
  {
    code: '04',
    theme: 'Report',
    scope: 'Explainable 0–100 Cyber Risk Score & underwriting dossier',
    signals: 'Scoring · Terms · Early Alerts',
  },
];

const scoreBands = [
  { band: 'Band A', range: '80 – 100', label: 'Low Risk', note: 'Verified controls & resilient posture' },
  { band: 'Band B', range: '65 – 79', label: 'Moderate', note: 'Standard underwriting parameters' },
  { band: 'Band C', range: '45 – 64', label: 'Elevated', note: 'Subjectivities & targeted remediation' },
  { band: 'Band D', range: '0 – 44', label: 'Critical', note: 'Material exposures requiring action' },
];

export default function UnderwritingWorkbench() {
  return (
    <div
      className="w-full bg-white border border-[#E5E7EB] rounded-[8px] overflow-hidden text-[#0A0A0A]"
      aria-label="Barbon Risk Engine architecture overview"
    >
      {/* Top Bar */}
      <div className="border-b border-[#E5E7EB] px-5 py-3.5 flex items-center justify-between text-[12px] font-mono">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#0047FF]" aria-hidden="true" />
          <span className="font-semibold text-[#0A0A0A] tracking-tight">BARBON RISK ENGINE</span>
        </div>
        <span className="text-[#0047FF] font-medium">READ-ONLY TELEMETRY</span>
      </div>

      {/* Four Core Capabilities */}
      <div className="p-5 sm:p-6 border-b border-[#E5E7EB]">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#6B7280]">
            Underwriting Telemetry Architecture
          </span>
          <span className="text-[11px] font-mono text-[#0047FF] bg-[#F0F5FF] border border-[#C7D7FF] px-2 py-0.5 rounded-[4px]">
            15 SIGNAL CATEGORIES
          </span>
        </div>

        <div className="divide-y divide-[#E5E7EB] border border-[#E5E7EB] rounded-[6px]">
          {assessmentThemes.map((item) => (
            <div key={item.code} className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white">
              <div className="flex items-start gap-3">
                <span className="font-mono text-[11px] text-[#0047FF] font-semibold mt-0.5">
                  {item.code}
                </span>
                <div>
                  <div className="text-[14px] font-semibold text-[#0A0A0A] leading-snug">
                    {item.theme}
                  </div>
                  <div className="text-[12.5px] text-[#404040] leading-snug mt-0.5">
                    {item.scope}
                  </div>
                </div>
              </div>
              <div className="text-[11px] font-mono text-[#6B7280] sm:text-right shrink-0 pl-7 sm:pl-0">
                {item.signals}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 0–100 Cyber Risk Score Framework */}
      <div className="p-5 sm:p-6 bg-white">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#6B7280]">
            Proprietary Cyber Risk Score (0–100)
          </span>
          <span className="text-[11px] font-mono text-[#6B7280]">
            BESS + NIST CPE
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {scoreBands.map((b) => (
            <div
              key={b.band}
              className="p-3 border border-[#E5E7EB] rounded-[6px] bg-white"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[12px] font-semibold text-[#0A0A0A]">{b.band} · {b.label}</span>
                <span className="text-[11px] font-mono font-semibold text-[#0047FF]">{b.range}</span>
              </div>
              <p className="text-[11.5px] text-[#6B7280] leading-snug">{b.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Strip */}
      <div className="border-t border-[#E5E7EB] px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#6B7280]">
        <span>NO SECURITY PRODUCTS SOLD</span>
        <span>NO POLICIES WRITTEN</span>
        <span className="text-[#0A0A0A] font-medium">VENDOR-NEUTRAL</span>
      </div>
    </div>
  );
}
