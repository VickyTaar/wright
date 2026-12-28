'use client';

import { useState, useMemo } from 'react';
import { Search, ChevronDown, ChevronUp, ArrowUpDown, Info, Download } from 'lucide-react';
import { RISKY_TECH_VENDORS } from '@/lib/riskyTechData';

export default function RiskyTechTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [sortField, setSortField] = useState<'rank' | 'weightedScore' | 'vulnerabilities' | 'exploitabilityScore'>('rank');
  const [sortAsc, setSortAsc] = useState(true);

  const handleSort = (field: 'rank' | 'weightedScore' | 'vulnerabilities' | 'exploitabilityScore') => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(field === 'rank');
    }
  };

  const filteredAndSortedVendors = useMemo(() => {
    const list = RISKY_TECH_VENDORS.filter(
      (v) =>
        v.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    list.sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];
      if (valA < valB) return sortAsc ? -1 : 1;
      if (valA > valB) return sortAsc ? 1 : -1;
      return 0;
    });

    return list;
  }, [searchTerm, sortField, sortAsc]);

  const displayedVendors = isExpanded ? filteredAndSortedVendors : filteredAndSortedVendors.slice(0, 10);

  const handleExportCsv = () => {
    const header = ['Rank', 'Vendor', 'Category', 'Vulnerabilities', 'Exploitability Score', 'Weighted Risk Score'];
    const rows = filteredAndSortedVendors.map((v) => [
      v.rank,
      `"${v.vendor.replace(/"/g, '""')}"`,
      `"${v.category.replace(/"/g, '""')}"`,
      v.vulnerabilities,
      v.exploitabilityScore.toFixed(2),
      v.weightedScore.toFixed(1),
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'barbon-risk-index-2026.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="vendor-ranking-table" className="section-spacing bg-white border-b border-[#E5E7EB] scroll-mt-24">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-[26px] md:text-[32px] font-bold text-[#0A0A0A] tracking-[-0.02em]">
              Barbon Risk Index: Vendor Rankings
            </h2>
            <p className="text-[14.5px] text-[#404040] mt-1">
              Showing tech providers mapped via NIST Common Platform Enumeration (CPE) weighted by exploit density.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-72">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280]" aria-hidden="true" />
              <input
                type="search"
                aria-label="Search vendors or categories"
                placeholder="Search vendors or tech..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-[14px] bg-white border border-[#D1D5DB] rounded-[6px] focus:outline-none focus:border-[#0047FF] transition-colors placeholder:text-[#9CA3AF]"
              />
            </div>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[13.5px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors shrink-0 cursor-pointer"
              title="Export CSV dataset"
            >
              <Download size={14} aria-hidden="true" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
          </div>
        </div>

        <div className="bg-white border border-[#E5E7EB] rounded-[8px] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white border-b border-[#E5E7EB] text-[12px] font-mono font-semibold uppercase tracking-wider text-[#6B7280]">
                  <th className="py-3.5 px-4 md:px-6 w-20">
                    <button
                      type="button"
                      onClick={() => handleSort('rank')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[4px] transition-colors cursor-pointer"
                    >
                      # <ArrowUpDown size={11} />
                    </button>
                  </th>
                  <th className="py-3.5 px-4 md:px-6">Vendor Name</th>
                  <th className="py-3.5 px-4 md:px-6 hidden md:table-cell">Category</th>
                  <th className="py-3.5 px-4 md:px-6 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('vulnerabilities')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[4px] transition-colors ml-auto cursor-pointer"
                    >
                      Vulnerabilities <ArrowUpDown size={11} />
                    </button>
                  </th>
                  <th className="py-3.5 px-4 md:px-6 text-right hidden sm:table-cell">
                    <button
                      type="button"
                      onClick={() => handleSort('exploitabilityScore')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[4px] transition-colors ml-auto cursor-pointer"
                      title="Exploitability Score (0.0 to 1.0)"
                    >
                      Exploit Score <Info size={11} />
                    </button>
                  </th>
                  <th className="py-3.5 px-4 md:px-6 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('weightedScore')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[4px] transition-colors ml-auto cursor-pointer"
                    >
                      Weighted Score <ArrowUpDown size={11} />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] text-[14px]">
                {displayedVendors.length > 0 ? (
                  displayedVendors.map((item) => (
                    <tr
                      key={item.vendor}
                      className="hover:bg-[#F9FAFB] transition-colors"
                    >
                      <td className="py-4 px-4 md:px-6 font-mono font-semibold text-[#6B7280]">
                        {item.rank}.
                      </td>
                      <td className="py-4 px-4 md:px-6">
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-[#0A0A0A]">
                            {item.vendor}
                          </span>
                          {item.rank <= 3 && (
                            <span className="px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-[#0047FF] bg-[#F0F5FF] border border-[#C7D7FF] rounded-[4px]">
                              Top 3
                            </span>
                          )}
                        </div>
                        <div className="text-[12px] text-[#6B7280] md:hidden mt-0.5">
                          {item.category}
                        </div>
                      </td>
                      <td className="py-4 px-4 md:px-6 text-[#404040] hidden md:table-cell">
                        {item.category}
                      </td>
                      <td className="py-4 px-4 md:px-6 text-right font-mono font-medium text-[#0A0A0A]">
                        {item.vulnerabilities.toLocaleString()}
                      </td>
                      <td className="py-4 px-4 md:px-6 text-right font-mono text-[#404040] hidden sm:table-cell">
                        {item.exploitabilityScore.toFixed(2)}
                      </td>
                      <td className="py-4 px-4 md:px-6 text-right font-mono font-bold text-[#0047FF]">
                        <span className="inline-flex items-center px-2.5 py-1 bg-[#F0F5FF] border border-[#C7D7FF] rounded-[4px]">
                          {item.weightedScore.toFixed(1)}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-[#6B7280]">
                      No technology vendor found matching &ldquo;{searchTerm}&rdquo;.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-white border-t border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-[13px] text-[#404040]">
              Showing <strong className="text-[#0A0A0A]">{displayedVendors.length}</strong> of{' '}
              <strong className="text-[#0A0A0A]">{filteredAndSortedVendors.length}</strong> ranked vendors
            </div>
            {filteredAndSortedVendors.length > 10 && (
              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="inline-flex items-center gap-2 px-4 py-2 text-[13.5px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors cursor-pointer"
              >
                <span>{isExpanded ? 'Collapse List' : 'Expand Full List (20 Vendors)'}</span>
                {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
