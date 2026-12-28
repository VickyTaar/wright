'use client';

import { TrendingUp, BarChart2 } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { VENDOR_SCORE_TREND, VULNERABILITY_TREND } from '@/lib/riskyTechData';

export default function RiskyTechCharts() {
  return (
    <section id="vendor-comparison" className="section-spacing bg-white border-b border-[#E5E7EB] scroll-mt-24">
      <div className="container-site">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-[12px] font-mono font-semibold text-[#0047FF] tracking-wider uppercase mb-3">
            <BarChart2 size={14} aria-hidden="true" />
            <span>Quarterly Trends &amp; Analytics</span>
          </div>
          <h2 className="text-[28px] md:text-[38px] font-bold text-[#0A0A0A] tracking-[-0.025em]">
            How the Barbon Risk Index has evolved
          </h2>
          <p className="text-[16px] text-[#404040] mt-2 leading-[1.65]">
            Historical progression of tech risk vulnerability severity and vendor exploit density over the past 5 quarters (Q2 2025 – Q2 2026).
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Chart 1: Average Vendor Score — solid blue fill, NO gradient */}
          <div className="p-6 md:p-8 bg-white border border-[#E5E7EB] rounded-[8px]">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h3 className="text-[18px] font-bold text-[#0A0A0A]">
                  Average Vendor Score Over Time
                </h3>
                <p className="text-[14px] text-[#404040] mt-1">
                  In the past quarter, the average vendor score in the Barbon Risk Index increased <strong className="text-[#0A0A0A] font-semibold">11%</strong>.
                </p>
              </div>
              <div className="px-2.5 py-1 bg-[#F0F5FF] text-[#0047FF] border border-[#C7D7FF] font-mono font-semibold text-[12px] rounded-[4px] flex items-center gap-1 shrink-0">
                <TrendingUp size={12} aria-hidden="true" />
                +11% Q/Q
              </div>
            </div>

            <div className="h-[280px] w-full mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={VENDOR_SCORE_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="period" stroke="#6B7280" fontSize={12} tickLine={false} />
                  <YAxis stroke="#6B7280" fontSize={12} domain={[0.1, 0.3]} tickFormatter={(val) => Number(val).toFixed(3)} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E5E7EB', color: '#0A0A0A', borderRadius: '6px' }}
                    labelStyle={{ color: '#0A0A0A', fontSize: '12px', fontWeight: 'bold' }}
                    formatter={(value) => [`${value ?? ''}`, 'Average Score']}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#0047FF"
                    strokeWidth={2.5}
                    fill="#0047FF"
                    fillOpacity={0.08}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Contributing Vulnerabilities */}
          <div className="p-6 md:p-8 bg-white border border-[#E5E7EB] rounded-[8px]">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h3 className="text-[18px] font-bold text-[#0A0A0A]">
                  Contributing Vulnerabilities Over Time
                </h3>
                <p className="text-[14px] text-[#404040] mt-1">
                  In the past quarter, the number of contributing vulnerabilities in the Barbon Risk Index increased <strong className="text-[#0A0A0A] font-semibold">18%</strong>.
                </p>
              </div>
              <div className="px-2.5 py-1 bg-[#F0F5FF] text-[#0047FF] border border-[#C7D7FF] font-mono font-semibold text-[12px] rounded-[4px] flex items-center gap-1 shrink-0">
                <TrendingUp size={12} aria-hidden="true" />
                +18% Q/Q
              </div>
            </div>

            <div className="h-[280px] w-full mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={VULNERABILITY_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="period" stroke="#6B7280" fontSize={12} tickLine={false} />
                  <YAxis
                    stroke="#6B7280"
                    fontSize={12}
                    domain={[30000, 65000]}
                    tickFormatter={(val) => `${(Number(val) / 1000).toFixed(0)}K`}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E5E7EB', color: '#0A0A0A', borderRadius: '6px' }}
                    labelStyle={{ color: '#0A0A0A', fontSize: '12px', fontWeight: 'bold' }}
                    formatter={(value) => [`${Number(value ?? 0).toLocaleString()}`, 'Vulnerabilities']}
                  />
                  <Bar dataKey="count" fill="#0047FF" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
