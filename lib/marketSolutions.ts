export interface SegmentCapability {
  title: string;
  category: string;
  description: string;
  deliverables: string[];
}

export interface SegmentWorkflowStep {
  stage: string;
  title: string;
  detail: string;
}

export interface MarketSegment {
  id: string;
  num: string;
  title: string;
  headline: string;
  summary: string;
  body: string;
  challenges: string[];
  capabilities: SegmentCapability[];
  workflow: SegmentWorkflowStep[];
}

export const MARKET_SEGMENTS: MarketSegment[] = [
  {
    id: 'insurance-brokers',
    num: '01',
    title: 'Insurance brokers',
    headline: 'Win clients and strengthen cyber placements with verified technical evidence.',
    summary:
      'Equip brokerage teams with independent posture reports, submission intelligence, the Barbon BCI Program, and Barbon CIA training to advise clients and place cyber cover.',
    body: 'Barbon enables insurance brokers to offer clients what underwriters increasingly require: independent, continuous evidence of cyber posture. Through the Barbon BCI Program and our continuous telemetry engine, brokers identify meaningful technology exposure inside existing commercial portfolios, strengthen submissions, and build evidence-led advisory relationships.',
    challenges: [
      'Commercial clients often struggle to answer technical cyber questionnaires accurately, slowing down quotes and creating gaps in submissions.',
      'Brokers need structured ways to demonstrate why cyber cover matters to existing commercial lines clients without relying on technical jargon.',
      'Renewals frequently bring unexpected coverage conditions or pricing shifts when risk posture changes mid-term without visibility.',
    ],
    capabilities: [
      {
        title: 'Client Posture Reports',
        category: 'Pre-Submission',
        description:
          'Generate clear, insurer-ready technical posture summaries for prospective and existing commercial clients ahead of market submission.',
        deliverables: ['External attack surface summary', '0–100 Cyber Risk Score', 'Plain-language executive brief'],
      },
      {
        title: 'Submission Enhancement Intelligence',
        category: 'Placement',
        description:
          'Back up application forms with objective, read-only technical evidence covering cloud, identity, email authentication, and backup resilience.',
        deliverables: ['Verified control evidence', 'DMARC/MFA posture proof', 'Underwriter-ready dossier'],
      },
      {
        title: 'Barbon BCI Program for Brokers',
        category: 'Portfolio Growth',
        description:
          'A structured 5-stage broker pathway (Identify, Assess, Prepare, Insure, Monitor) to convert existing commercial clients into cyber insurance placements.',
        deliverables: ['Portfolio exposure screening', 'Client readiness roadmap', 'Broker-led risk conversations'],
      },
      {
        title: 'Renewal Preparation Dossiers',
        category: 'Retention',
        description:
          'Track client posture changes throughout the policy year so remediation happens well before renewal discussions begin.',
        deliverables: ['Longitudinal score trajectory', 'Pre-renewal remediation checklist', 'Control improvement proof'],
      },
      {
        title: 'Client Cyber Benchmarking',
        category: 'Advisory',
        description:
          'Compare a client’s security hygiene and technology vendor risk against peers and the Barbon Risk Index to prioritize high-impact fixes.',
        deliverables: ['Vendor exploitability context', 'Peer posture comparison', 'Prioritized risk register'],
      },
      {
        title: 'Barbon CIA Broker Training',
        category: 'Enablement',
        description:
          'Train agents and brokers through Barbon CIA (Cyber Insurance Academy) on insurance fundamentals, cyber products, and winning commercial clients.',
        deliverables: ['Foundation to Advanced tracks', 'Client objection handling', 'Barbon CIA certification'],
      },
    ],
    workflow: [
      {
        stage: 'Stage 01 · Identify',
        title: 'Screen existing commercial accounts',
        detail: 'Pinpoint clients in your book with meaningful digital, cloud, or payments exposure using non-intrusive perimeter intelligence.',
      },
      {
        stage: 'Stage 02 · Prepare & Place',
        title: 'Strengthen underwriter submissions',
        detail: 'Pair client applications with verified technical telemetry and a clear remediation plan to improve placement terms.',
      },
      {
        stage: 'Stage 03 · Retain',
        title: 'Deliver ongoing policy-year value',
        detail: 'Monitor posture shifts continuously so brokers remain trusted risk advisors from inception through renewal.',
      },
    ],
  },
  {
    id: 'insurers',
    num: '02',
    title: 'Insurers',
    headline: 'Price and underwrite cyber risk with continuous technical telemetry.',
    summary:
      'Replace static annual questionnaires with live risk intelligence, proprietary 0–100 scoring, control validation, and early loss-prevention alerts.',
    body: 'Barbon provides insurers with continuous technical intelligence across their cyber book, enabling sharper risk selection, grounded pricing decisions, and earlier identification of deteriorating accounts before claims materialize. Our read-only telemetry engine spans attack surface, cloud, identity, backup resilience, and AI systems.',
    challenges: [
      'Self-reported questionnaires provide an unverified snapshot once a year while cyber exposures shift daily.',
      'Underwriters lack independent confirmation that listed controls such as EDR, MFA, or immutable backups are actually active and configured properly.',
      'Adverse selection and silent cyber exposure make consistent pricing and loss-ratio management difficult across growing books.',
    ],
    capabilities: [
      {
        title: 'Proprietary Cyber Risk Scoring (0–100)',
        category: 'Risk Selection',
        description:
          'An explainable scoring model translating empirical attack surface, vulnerability exploitability (BESS), and control signals into consistent underwriting bands.',
        deliverables: ['0–100 overall score', 'Band A–D classification', 'Component driver breakdown'],
      },
      {
        title: 'Underwriting Intelligence Reports',
        category: 'Underwriting',
        description:
          'Structured risk dossiers written in insurance vocabulary, highlighting critical exposures, recommended subjectivities, and endorsement considerations.',
        deliverables: ['Executive underwriting brief', 'Recommended policy conditions', 'Control gap highlights'],
      },
      {
        title: 'Security Control & Backup Validation',
        category: 'Loss Mitigation',
        description:
          'Independently verify that endpoint protection, identity MFA, and immutable/air-gapped backups are operational rather than merely checked on a form.',
        deliverables: ['EDR deployment coverage', 'Immutable backup verification', 'IAM & MFA audit signals'],
      },
      {
        title: 'Portfolio Risk Intelligence',
        category: 'Book Management',
        description:
          'Monitor risk distribution, deteriorating accounts, and common software/cloud dependencies across your entire in-force cyber portfolio.',
        deliverables: ['Portfolio risk distribution', 'Account trajectory tracking', 'Shared vendor concentration'],
      },
      {
        title: 'Loss Prevention Early Alerts',
        category: 'In-Term Monitoring',
        description:
          'Receive automated warnings when an insured suffers leaked credentials, newly exposed remote interfaces, or critical zero-day exposure.',
        deliverables: ['Zero-day exposure alerts', 'Dark web credential flags', 'Rapid posture drop triggers'],
      },
      {
        title: 'AI Risk Assurance Integration',
        category: 'Emerging Risk',
        description:
          'Evaluate autonomous AI agents deployed by insureds across security, governance, reliability, and financial loss boundaries before binding cover.',
        deliverables: ['AI Assurance Score', 'Autonomy classification', 'PML exposure framing'],
      },
    ],
    workflow: [
      {
        stage: 'Stage 01 · Pre-Bind',
        title: 'Assess risk before quoting',
        detail: 'Generate an independent 0–100 Cyber Risk Score and underwriting report from read-only perimeter and authorized telemetry.',
      },
      {
        stage: 'Stage 02 · Policy Structuring',
        title: 'Set grounded terms and subjectivities',
        detail: 'Use verified control validation and vendor assurance signals to align limits, deductibles, and remediation conditions.',
      },
      {
        stage: 'Stage 03 · In-Term & Renewal',
        title: 'Prevent losses mid-term',
        detail: 'Detect configuration drift, compromised credentials, and emerging vulnerabilities continuously until renewal.',
      },
    ],
  },
  {
    id: 'reinsurance-brokers',
    num: '03',
    title: 'Reinsurance brokers',
    headline: 'Structure treaty placements around verifiable portfolio exposure data.',
    summary:
      'Support cedant negotiations with standardized empirical risk scoring, vendor concentration mapping, and transparent portfolio quality reporting.',
    body: 'Reinsurance brokers placing African and emerging-market cyber treaties need objective visibility into underlying portfolio quality. Barbon translates technical telemetry across cedant books into structured, comparable underwriting intelligence that helps frame treaty structure, limits, and capacity discussions.',
    challenges: [
      'Emerging cyber books often lack multi-year actuarial loss histories, making treaty pricing and capacity placement harder to justify.',
      'Reinsurers require clear visibility into how cedants select risks and control systemic technology exposures.',
      'Inconsistent underwriting questionnaires across cedants make portfolio-level comparisons difficult during treaty negotiations.',
    ],
    capabilities: [
      {
        title: 'Cedant Portfolio Risk Summaries',
        category: 'Treaty Placement',
        description:
          'Aggregate technical posture profiles across a cedant’s underlying book so reinsurers see empirical risk quality rather than guesswork.',
        deliverables: ['Book-wide score distribution', 'Sector exposure breakdown', 'Underwriting discipline evidence'],
      },
      {
        title: 'Standardized 0–100 Exposure Benchmarking',
        category: 'Comparability',
        description:
          'Place heterogeneous underlying risks onto a single, transparent 0–100 technical scoring methodology across markets and cedants.',
        deliverables: ['Uniform Band A–D metrics', 'Cross-portfolio comparison', 'Exploitability weighting'],
      },
      {
        title: 'Technology Vendor Concentration Views',
        category: 'Systemic Risk',
        description:
          'Map shared operating system, cloud, firewall, and SaaS dependencies across cedant accounts using NIST CPE mapping and the Barbon Risk Index.',
        deliverables: ['Top vendor dependency map', 'Single-point-of-failure signals', 'CVE density exposure'],
      },
      {
        title: 'Posture Trajectory Reporting',
        category: 'Renewal Support',
        description:
          'Demonstrate quarter-over-quarter improvements in cedant portfolio hygiene and loss-prevention engagement at treaty renewal.',
        deliverables: ['Historical score deltas', 'Control adoption trends', 'Alert remediation evidence'],
      },
      {
        title: 'Treaty Structuring Intelligence',
        category: 'Advisory',
        description:
          'Inform quota-share, excess-of-loss, and aggregate stop-loss discussions with grounded technical exposure and control baselines.',
        deliverables: ['Exposure band clustering', 'Ransomware resilience profile', 'Limit adequacy context'],
      },
      {
        title: 'AI Exposure Visibility',
        category: 'Emerging Risks',
        description:
          'Surface autonomous AI adoption and boundary controls within underlying cedant portfolios to support clear treaty wording.',
        deliverables: ['AI risk classification summary', 'Silent AI exposure checks', 'Governance readiness overview'],
      },
    ],
    workflow: [
      {
        stage: 'Stage 01 · Book Profiling',
        title: 'Standardize underlying portfolio data',
        detail: 'Score and classify accounts across the cedant’s portfolio on an empirical 0–100 scale.',
      },
      {
        stage: 'Stage 02 · Concentration Review',
        title: 'Surface correlated tech dependencies',
        detail: 'Identify shared cloud, identity, and perimeter technologies that could drive correlated losses.',
      },
      {
        stage: 'Stage 03 · Treaty Negotiation',
        title: 'Present verifiable quality to capacity',
        detail: 'Equip reinsurers with objective underwriting and monitoring proof to unlock sustainable capacity.',
      },
    ],
  },
  {
    id: 'reinsurers',
    num: '04',
    title: 'Reinsurers',
    headline: 'Manage accumulation risk and systemic exposure across cyber treaties.',
    summary:
      'Gain aggregate visibility into correlated technology dependencies, sector concentration, and cedant portfolio quality before catastrophe losses occur.',
    body: 'Reinsurers require aggregate visibility into correlated cyber exposure. Barbon provides portfolio-level telemetry that reveals concentration risk, shared software and cloud dependencies, and sector-wide vulnerability clusters, grounded in empirical technical signals and the Barbon Exploit Scoring System (BESS).',
    challenges: [
      'A single widely deployed firewall, cloud service, or software vulnerability can trigger simultaneous losses across multiple cedants.',
      'Reinsurers have limited line-of-sight into whether primary carriers are enforcing security controls consistently over the policy year.',
      'Assessing emerging cyber markets across Africa demands reliable technical signals where historical claims data is still maturing.',
    ],
    capabilities: [
      {
        title: 'Portfolio Accumulation Mapping',
        category: 'Catastrophe Management',
        description:
          'Identify overlapping digital infrastructure, shared cloud providers, and common software footprints across ceded books.',
        deliverables: ['Cross-cedant dependency map', 'Cluster exposure alerts', 'Systemic risk heatmaps'],
      },
      {
        title: 'Correlated Technology Dependency Analysis',
        category: 'BESS & NIST CPE',
        description:
          'Apply Barbon Risk Index exploitability scoring and NIST CPE vendor mapping to gauge exposure to high-impact technology providers.',
        deliverables: ['Vendor exploitability index', 'Critical CVE exposure count', 'Stack concentration report'],
      },
      {
        title: 'Treaty Underwriting Intelligence',
        category: 'Capacity Allocation',
        description:
          'Evaluate primary insurer underwriting standards, risk selection quality, and portfolio risk distribution prior to treaty commitment.',
        deliverables: ['Cedant risk-selection audit', 'Band A–D portfolio mix', 'Control verification rates'],
      },
      {
        title: 'Sector-Wide Exposure Concentration',
        category: 'Aggregation',
        description:
          'Track aggregate exposure by industry vertical such as banking, telecoms, logistics, healthcare, and public infrastructure.',
        deliverables: ['Vertical concentration metrics', 'Sector hygiene benchmarks', 'Regional risk profiles'],
      },
      {
        title: 'Catastrophe Scenario Modelling Support',
        category: 'Stress Testing',
        description:
          'Provide empirical technical inputs on backup immutability, patch latency, and perimeter exposure to ground accumulation scenarios.',
        deliverables: ['Ransomware resilience baselines', 'Patch velocity distributions', 'Dependency failure inputs'],
      },
      {
        title: 'Ongoing Cedant Portfolio Telemetry',
        category: 'Monitoring',
        description:
          'Track continuous posture shifts and early-warning remediation across ceded portfolios throughout the treaty period.',
        deliverables: ['Quarterly posture deltas', 'Emerging zero-day impact', 'Treaty renewal dossiers'],
      },
    ],
    workflow: [
      {
        stage: 'Stage 01 · Cedant Evaluation',
        title: 'Benchmark underlying book quality',
        detail: 'Verify that ceded portfolios meet technical underwriting baselines before binding treaty capacity.',
      },
      {
        stage: 'Stage 02 · Accumulation Analysis',
        title: 'Map shared infrastructure risk',
        detail: 'Cross-reference underlying insureds against cloud, identity, and software vendor concentration.',
      },
      {
        stage: 'Stage 03 · Treaty Oversight',
        title: 'Track portfolio drift continuously',
        detail: 'Monitor posture trends and major vulnerability events across ceded books in real time.',
      },
    ],
  },
  {
    id: 'managing-general-agents',
    num: '05',
    title: 'Managing general agents',
    headline: 'Scale specialist cyber underwriting with consistent technical guardrails.',
    summary:
      'Embed continuous risk scoring, automated underwriting dossiers, and post-bind monitoring directly into specialist MGA workflows.',
    body: 'Managing general agents operating with delegated underwriting authority must demonstrate disciplined risk selection and active portfolio management to capacity providers. Barbon supplies standardized 0–100 risk scores, structured endorsement recommendations, and continuous post-bind monitoring.',
    challenges: [
      'Delegated authority binders require rigorous, auditable risk selection guidelines to retain and expand carrier capacity.',
      'Specialist MGAs need fast turnaround from submission to quote without sacrificing technical underwriting depth.',
      'Managing loss ratios across SME and mid-market accounts requires automated monitoring rather than manual annual check-ins.',
    ],
    capabilities: [
      {
        title: 'Standardized Risk Selection Telemetry',
        category: 'Binder Discipline',
        description:
          'Enforce consistent technical underwriting thresholds across every quote using Barbon’s 0–100 Cyber Risk Score and Band A–D ratings.',
        deliverables: ['Automated eligibility signals', '0–100 risk scoring', 'Binder rule alignment'],
      },
      {
        title: 'Underwriting Dossiers & Subjectivities',
        category: 'Quote Speed',
        description:
          'Deliver instant technical assessments highlighting required controls, recommended sub-limits, and binding conditions.',
        deliverables: ['Pre-bind risk dossier', 'Endorsement recommendations', 'Control gap list'],
      },
      {
        title: 'Continuous Post-Bind Monitoring',
        category: 'Loss Control',
        description:
          'Monitor every bound account continuously for exposed ports, leaked credentials, and configuration drift across the policy term.',
        deliverables: ['24/7 posture tracking', 'Real-time alert thresholds', 'Automated insured advisories'],
      },
      {
        title: 'Capacity Provider Reporting',
        category: 'Governance',
        description:
          'Provide fronting carriers and reinsurers with transparent, empirical evidence of portfolio quality and risk control.',
        deliverables: ['Carrier bordereaux telemetry', 'Portfolio hygiene reports', 'Audit-ready underwriting logs'],
      },
      {
        title: 'Vendor Control Validation',
        category: 'Verification',
        description:
          'Confirm that insureds’ deployed security tools and backup regimes are genuinely active and reducing loss probability.',
        deliverables: ['Control efficacy proof', 'Backup resilience status', 'MFA & EDR checks'],
      },
      {
        title: 'AI Risk Assurance Readiness',
        category: 'Product Expansion',
        description:
          'Assess autonomous AI workloads using Barbon’s 12-test assurance framework to underwrite emerging technology endorsements safely.',
        deliverables: ['AI Assurance Score', 'Permission boundary audit', 'Autonomy risk banding'],
      },
    ],
    workflow: [
      {
        stage: 'Stage 01 · Triage & Quote',
        title: 'Screen submissions rapidly',
        detail: 'Score incoming risks against binder guidelines in minutes using non-intrusive perimeter and telemetry signals.',
      },
      {
        stage: 'Stage 02 · Bind & Monitor',
        title: 'Enforce active loss prevention',
        detail: 'Activate continuous monitoring at bind so emerging exposures are flagged to insureds before claims occur.',
      },
      {
        stage: 'Stage 03 · Report to Capacity',
        title: 'Demonstrate underwriting rigor',
        detail: 'Share empirical portfolio quality and remediation telemetry with backing insurers and reinsurers.',
      },
    ],
  },
  {
    id: 'insurance-linked-securities',
    num: '06',
    title: 'Insurance-linked securities',
    headline: 'Bring empirical technical transparency to cyber risk transfer instruments.',
    summary:
      'Support ILS structuring and capital-market evaluation with transparent vulnerability density metrics, dependency mapping, and posture baselines.',
    body: 'Alternative capital and insurance-linked securities participants evaluating cyber risk require transparent, auditable technical metrics rather than opaque assumptions. Barbon provides objective vulnerability exploitability intelligence, shared technology dependency mapping, and consistent scoring across underlying portfolios.',
    challenges: [
      'Capital market investors require transparent, non-black-box metrics to price and trust cyber risk transfer structures.',
      'Correlated technology dependencies create tail-risk uncertainty across collateralized reinsurance and cyber catastrophe instruments.',
      'Monitoring changes in underlying portfolio technical quality over multi-year risk periods is difficult without continuous telemetry.',
    ],
    capabilities: [
      {
        title: 'Transparent Risk Scoring Methodology',
        category: 'Auditability',
        description:
          'Explainable 0–100 scoring grounded in observable attack surface, control validation, and empirical vulnerability signals.',
        deliverables: ['Documented scoring weights', 'Band A–D exposure split', 'Audit-ready technical inputs'],
      },
      {
        title: 'Shared Infrastructure Dependency Mapping',
        category: 'Tail Risk',
        description:
          'Quantify portfolio reliance on common cloud providers, identity platforms, and operating systems that drive correlated events.',
        deliverables: ['Single-point-of-failure map', 'Cloud concentration metrics', 'Stack overlap analysis'],
      },
      {
        title: 'Vulnerability Exploitability Indexing',
        category: 'BESS & NIST CPE',
        description:
          'Measure real-world exploit density across underlying technology stacks using the Barbon Exploit Scoring System (BESS).',
        deliverables: ['BESS exploitability weights', 'NIST CPE vendor mapping', 'Critical CVE density'],
      },
      {
        title: 'Portfolio Quality Baselines',
        category: 'Structuring',
        description:
          'Establish objective technical baselines for ceded portfolios at transaction inception to inform attachment and exhaustion framing.',
        deliverables: ['Inception posture baseline', 'Control maturity distribution', 'Sector breakdown'],
      },
      {
        title: 'Accumulation & Concentration Signals',
        category: 'Aggregation',
        description:
          'Highlight geographic, sectoral, and software-vendor clusters that could amplify systemic loss severity.',
        deliverables: ['Cluster risk summary', 'High-exposure entity counts', 'Dependency alerts'],
      },
      {
        title: 'Ongoing Portfolio Telemetry',
        category: 'Post-Issuance',
        description:
          'Track longitudinal changes in portfolio cyber hygiene, patch latency, and emerging threat exposure over the transaction term.',
        deliverables: ['Quarterly risk deltas', 'Vulnerability trend reports', 'Deterioration monitoring'],
      },
    ],
    workflow: [
      {
        stage: 'Stage 01 · Diligence',
        title: 'Validate underlying book telemetry',
        detail: 'Inspect empirical risk distribution and technology concentration before structuring capital commitments.',
      },
      {
        stage: 'Stage 02 · Structuring',
        title: 'Ground tail-risk assumptions',
        detail: 'Use BESS exploitability metrics and shared dependency maps to evaluate systemic correlation.',
      },
      {
        stage: 'Stage 03 · Monitoring',
        title: 'Track posture over risk period',
        detail: 'Follow ongoing shifts in portfolio vulnerability density and control resilience throughout the term.',
      },
    ],
  },
  {
    id: 'risk-pools',
    num: '07',
    title: 'Risk pools',
    headline: 'Establish a common technical underwriting standard across pooled capacity.',
    summary:
      'Evaluate member exposures on a single objective 0–100 scale, verify control efficacy, and monitor aggregate cyber posture across the pool.',
    body: 'Regional and sector-based risk pools rely on fair risk sharing and consistent underwriting standards across participating institutions. Barbon gives risk pools a unified, vendor-neutral telemetry framework to assess member cyber posture, validate security controls, and monitor shifts over time.',
    challenges: [
      'Member organizations often vary widely in security maturity, creating moral hazard and uneven risk contribution inside a pool.',
      'Pool managers need an objective, impartial technical standard rather than relying on member self-assessments.',
      'Shared sector infrastructure can expose all pool members simultaneously to common supply-chain or ransomware vectors.',
    ],
    capabilities: [
      {
        title: 'Uniform 0–100 Member Risk Scoring',
        category: 'Fair Risk Sharing',
        description:
          'Assess every participating institution or insured on the same objective scale to support equitable pool pricing and retention tiers.',
        deliverables: ['Standardized 0–100 scores', 'Member Band A–D ratings', 'Equitable pricing inputs'],
      },
      {
        title: 'Pool-Wide Exposure Visibility',
        category: 'Pool Governance',
        description:
          'Provide pool administrators with a single aggregate view of cyber risk, open vulnerabilities, and concentration across all members.',
        deliverables: ['Aggregate risk register', 'Member ranking overview', 'Shared dependency map'],
      },
      {
        title: 'Security Control Validation',
        category: 'Minimum Standards',
        description:
          'Verify that pool members maintain mandatory baseline controls such as MFA, endpoint protection, and email authentication.',
        deliverables: ['Baseline conformance report', 'Control gap tracking', 'Independent proof of controls'],
      },
      {
        title: 'Backup & Ransomware Resilience Checks',
        category: 'Loss Control',
        description:
          'Evaluate immutable backup coverage and recovery readiness across pool members to contain catastrophic ransomware severity.',
        deliverables: ['Backup health telemetry', 'Immutability status', 'Recovery readiness flags'],
      },
      {
        title: 'Early Deterioration Alerts',
        category: 'Prevention',
        description:
          'Notify pool risk managers and members immediately when exposed ports, leaked credentials, or critical CVEs appear.',
        deliverables: ['Real-time member alerts', 'Remediation priority list', 'Posture drop warnings'],
      },
      {
        title: 'Member Benchmarking & Training',
        category: 'Capacity Building',
        description:
          'Combine anonymized peer benchmarking with Barbon CIA (Cyber Insurance Academy) education for pool underwriters and risk teams.',
        deliverables: ['Peer hygiene comparison', 'Barbon CIA team cohorts', 'Quarterly improvement tracking'],
      },
    ],
    workflow: [
      {
        stage: 'Stage 01 · Onboarding',
        title: 'Baseline every pool member',
        detail: 'Establish consistent technical baselines and validate mandatory control standards before admitting risks.',
      },
      {
        stage: 'Stage 02 · Allocation',
        title: 'Align contributions with posture',
        detail: 'Use objective 0–100 scores and control verification to structure fair member terms and retentions.',
      },
      {
        stage: 'Stage 03 · Pool Protection',
        title: 'Monitor and uplift continuously',
        detail: 'Deliver early alerts and peer benchmarks that steadily raise security resilience across the entire pool.',
      },
    ],
  },
  {
    id: 'private-equity',
    num: '08',
    title: 'Private equity',
    headline: 'Assess cyber and AI exposure across diligence and portfolio ownership.',
    summary:
      'Identify material security, cloud, identity, and AI governance gaps before acquisition and monitor portfolio companies throughout ownership.',
    body: 'Private equity sponsors evaluating digital and technology-enabled acquisitions face material cyber and AI liabilities that static questionnaires fail to uncover. Barbon delivers independent, read-only technical due diligence and continuous portfolio posture monitoring to protect enterprise value and support insurability.',
    challenges: [
      'Pre-acquisition diligence timelines leave little room for invasive audits, yet undiscovered cyber debt can erode deal value post-close.',
      'Portfolio companies deploying AI workflows or multi-cloud stacks accumulate unseen governance, privacy, and third-party risks.',
      'Sponsors need consistent visibility across diverse portfolio companies to ensure adequate cyber insurance and prevent value-destroying incidents.',
    ],
    capabilities: [
      {
        title: 'Pre-Acquisition Technical Risk Assessment',
        category: 'Due Diligence',
        description:
          'Rapid, non-intrusive evaluation of a target company’s external attack surface, domain hygiene, credential exposure, and tech stack risk.',
        deliverables: ['Deal-ready risk summary', '0–100 baseline score', 'Critical remediation flags'],
      },
      {
        title: 'Attack Surface & Cloud Posture Audits',
        category: 'Post-Close Audit',
        description:
          'Read-only inspection of AWS, Azure, and Google Cloud configurations, IAM permission boundaries, and exposed services.',
        deliverables: ['Cloud misconfiguration report', 'IAM & MFA gap register', '100-day security priorities'],
      },
      {
        title: 'Vendor Efficacy Verification',
        category: 'Cost & Risk Optimization',
        description:
          'Verify independently whether portfolio companies’ existing cybersecurity vendors and backup solutions are working as contracted.',
        deliverables: ['Tool overlap & gap audit', 'Backup immutability check', 'Vendor performance review'],
      },
      {
        title: 'AI Governance & Exposure Evaluation',
        category: 'AI Diligence',
        description:
          'Assess proprietary or third-party AI agents across prompt injection resilience, data leakage, human oversight, and regulatory readiness.',
        deliverables: ['AI Assurance Score', 'Data leakage risk review', 'Compliance gap roadmap'],
      },
      {
        title: 'Portfolio-Wide Monitoring',
        category: 'Value Protection',
        description:
          'Track cyber posture trajectories, dark web leaks, and emerging CVE exposure across all portfolio companies from one engine.',
        deliverables: ['Cross-portfolio dashboard', 'Board-level risk telemetry', 'Early breach precursor alerts'],
      },
      {
        title: 'Insurance Readiness Validation',
        category: 'Risk Transfer',
        description:
          'Prepare portfolio companies for cyber insurance placement with insurer-grade posture documentation and broker support.',
        deliverables: ['Insurability assessment', 'Underwriting dossier', 'Renewal telemetry support'],
      },
    ],
    workflow: [
      {
        stage: 'Stage 01 · Pre-Deal',
        title: 'Surface hidden cyber liabilities',
        detail: 'Run non-intrusive attack surface and dark web assessments during diligence without alerting or disrupting target teams.',
      },
      {
        stage: 'Stage 02 · First 100 Days',
        title: 'Validate controls and insure',
        detail: 'Verify cloud, identity, and backup controls via read-only telemetry and secure optimal cyber insurance terms.',
      },
      {
        stage: 'Stage 03 · Hold Period',
        title: 'Protect enterprise value to exit',
        detail: 'Monitor portfolio hygiene continuously and demonstrate strong cyber governance ahead of exit diligence.',
      },
    ],
  },
  {
    id: 'government',
    num: '09',
    title: 'Government',
    headline: 'Measure critical digital infrastructure and public-sector cyber exposure.',
    summary:
      'Provide public-sector institutions and national cyber initiatives with objective technical assessment, sovereignty checks, and sector risk visibility.',
    body: 'Public-sector agencies and national digital infrastructure programmes require clear, independent visibility into cyber posture and emerging AI risk. Barbon’s read-only telemetry and assurance frameworks deliver empirical assessments aligned with national data protection and security baselines.',
    challenges: [
      'Public-sector digital services span legacy systems, cloud deployments, and third-party vendors with uneven security visibility.',
      'Traditional compliance checklists verify paperwork rather than whether critical controls and backups work under attack.',
      'Autonomous AI adoption in public administration introduces new accountability, privacy, and reliability obligations.',
    ],
    capabilities: [
      {
        title: 'Independent Infrastructure Risk Assessment',
        category: 'Critical Infrastructure',
        description:
          'Non-intrusive, read-only technical assessment of public-facing portals, APIs, cloud estates, and identity infrastructure.',
        deliverables: ['External exposure inventory', '0–100 posture baseline', 'Prioritized hardening plan'],
      },
      {
        title: 'Sector-Level Risk Intelligence',
        category: 'National Resilience',
        description:
          'Aggregate exposure intelligence across key economic sectors using Barbon Risk Index vendor mapping and threat correlation.',
        deliverables: ['Sector vulnerability profile', 'Shared technology dependencies', 'Threat correlation briefs'],
      },
      {
        title: 'Compliance & Sovereignty Control Checks',
        category: 'Data Protection',
        description:
          'Technical verification of encryption standards, access boundaries, and data protection readiness across public digital estates.',
        deliverables: ['Encryption & IAM verification', 'Audit readiness evidence', 'Configuration drift tracking'],
      },
      {
        title: 'AI Governance Frameworks',
        category: 'Public AI Assurance',
        description:
          'Evaluate public-sector AI systems for decision consistency, hallucination exposure, human oversight, and compliance alignment.',
        deliverables: ['Human-in-the-loop audit', 'Decision auditability rating', 'AI Assurance Report'],
      },
      {
        title: 'Continuous Exposure Telemetry',
        category: 'Early Warning',
        description:
          'Detect compromised credentials, domain impersonation, and unpatched critical vulnerabilities continuously across agencies.',
        deliverables: ['Credential leak alerts', 'Typosquatting monitoring', 'Critical CVE tracking'],
      },
      {
        title: 'Policy Scenario Intelligence',
        category: 'Risk Transfer & Resilience',
        description:
          'Support public-private cyber resilience programmes and national insurance schemes with objective risk measurement baselines.',
        deliverables: ['Baseline maturity metrics', 'Public-private pool inputs', 'Resilience trend reporting'],
      },
    ],
    workflow: [
      {
        stage: 'Stage 01 · Baseline',
        title: 'Map public digital footprint',
        detail: 'Inventory internet-facing assets, cloud configurations, and vendor dependencies without operational disruption.',
      },
      {
        stage: 'Stage 02 · Validate',
        title: 'Verify critical protections',
        detail: 'Confirm encryption, identity enforcement, backup resilience, and AI governance boundaries independently.',
      },
      {
        stage: 'Stage 03 · Monitor',
        title: 'Sustain continuous readiness',
        detail: 'Provide ongoing early warnings for credential leaks, impersonation domains, and emerging vulnerabilities.',
      },
    ],
  },
  {
    id: 'regulators-and-rating-agencies',
    num: '10',
    title: 'Regulators and rating agencies',
    headline: 'Independent technical intelligence for market oversight and solvency clarity.',
    summary:
      'Evaluate market-wide cyber accumulation, AI system governance, and underwriting discipline with objective, vendor-neutral risk benchmarks.',
    body: 'Insurance regulators and rating agencies need reliable visibility into how carriers assess, price, and aggregate cyber and AI risk. Barbon provides vendor-neutral technical benchmarks, transparent risk scoring models, and AI assurance standards that support market stability and supervisory oversight.',
    challenges: [
      'Supervisors and rating agencies must evaluate carrier cyber underwriting quality without relying solely on carrier self-reporting.',
      'Systemic cyber accumulation and silent cyber exposure pose solvency questions across interconnected financial institutions.',
      'Rapid deployment of AI inside underwriting and insured operations creates new governance and regulatory supervision needs.',
    ],
    capabilities: [
      {
        title: 'Vendor-Neutral Technical Benchmarks',
        category: 'Oversight',
        description:
          'Objective risk scoring and vendor exploitability benchmarks independent of any cybersecurity vendor or insurance carrier.',
        deliverables: ['Transparent 0–100 methodology', 'Barbon Risk Index data', 'Neutral assessment criteria'],
      },
      {
        title: 'Accumulation & Systemic Risk Signals',
        category: 'Market Stability',
        description:
          'Identify concentration in shared cloud, operating system, and network security providers across regulated insurance books.',
        deliverables: ['Systemic dependency signals', 'Sector concentration overview', 'Aggregate vulnerability trends'],
      },
      {
        title: 'AI Regulatory Alignment Reviews',
        category: 'AI Supervision',
        description:
          'Structured evaluation frameworks aligned with EU AI Act, NIST AI RMF, and ISO/IEC 42001 governance and accountability standards.',
        deliverables: ['Regulatory alignment gap report', 'Autonomy classification', 'Auditability verification'],
      },
      {
        title: 'Underwriting Standards Intelligence',
        category: 'Prudential Review',
        description:
          'Verify whether market participants rely on continuous technical evidence and control validation rather than static questionnaires.',
        deliverables: ['Underwriting rigor indicators', 'Control verification metrics', 'Portfolio posture distribution'],
      },
      {
        title: 'Market-Wide Risk Index Insights',
        category: 'Research',
        description:
          'Track quarterly changes in vulnerability counts and average vendor exploitability scores via the Barbon Risk Index.',
        deliverables: ['Quarterly exploitability trends', 'CPE-mapped vendor index', 'Empirical threat telemetry'],
      },
      {
        title: 'Supervisory Reporting Support',
        category: 'Documentation',
        description:
          'Provide structured, standardized technical risk outputs that support prudential reviews, stress testing, and industry education via Barbon CIA.',
        deliverables: ['Standardized risk taxonomy', 'Stress-test telemetry inputs', 'Industry training alignment'],
      },
    ],
    workflow: [
      {
        stage: 'Stage 01 · Benchmark',
        title: 'Establish neutral reference standards',
        detail: 'Use Barbon’s transparent scoring and BESS methodology as an objective baseline for technical cyber risk.',
      },
      {
        stage: 'Stage 02 · Evaluate',
        title: 'Assess accumulation and AI governance',
        detail: 'Review shared technology concentration and autonomous AI oversight across supervised entities.',
      },
      {
        stage: 'Stage 03 · Track',
        title: 'Monitor systemic risk evolution',
        detail: 'Follow quarterly vulnerability density shifts and market-wide underwriting maturity over time.',
      },
    ],
  },
];

export const ADDITIONAL_STAKEHOLDERS: MarketSegment[] = [
  {
    id: 'enterprise',
    num: '11',
    title: 'Enterprise organizations',
    headline: 'Demonstrate verified cyber posture to insurers on objective terms.',
    summary:
      'Move beyond self-attestation with independently validated evidence of security controls, cloud posture, and ransomware resilience.',
    body: 'Barbon provides independently validated evidence of your security programme, moving beyond self-attestation to give insurers the technical confidence needed to extend coverage on favourable terms. Continuous monitoring also surfaces risks that internal teams miss.',
    challenges: [
      'Security teams spend excessive time completing repetitive, manual insurance questionnaires that fail to reflect real control maturity.',
      'Shadow IT, cloud drift, and third-party vendor gaps can undermine cyber insurance eligibility or claims outcomes.',
    ],
    capabilities: [
      {
        title: 'Independent Posture Validation',
        category: 'Insurability',
        description: 'Demonstrate verified perimeter, cloud, and identity security posture directly to brokers and underwriters.',
        deliverables: ['0–100 Cyber Risk Score', 'Verified control summary', 'Submission evidence pack'],
      },
      {
        title: 'Sector Benchmarking',
        category: 'Visibility',
        description: 'Measure your security posture and vendor stack against empirical benchmarks and the Barbon Risk Index.',
        deliverables: ['Vendor exploitability context', 'Peer hygiene comparison', 'Executive risk summary'],
      },
      {
        title: 'Vendor Assurance Reviews',
        category: 'Control Efficacy',
        description: 'Validate independently that deployed EDR, email security, and backup vendors are actually reducing risk.',
        deliverables: ['Control coverage audit', 'Backup immutability check', 'Tool gap analysis'],
      },
      {
        title: 'Continuous Improvement Telemetry',
        category: 'Monitoring',
        description: 'Catch configuration drift, credential exposure, and emerging CVEs early before they become breaches or renewal obstacles.',
        deliverables: ['Real-time drift alerts', 'Dark web exposure checks', 'Remediation roadmap'],
      },
    ],
    workflow: [
      {
        stage: 'Stage 01 · Assess',
        title: 'Establish an objective baseline',
        detail: 'Connect read-only telemetry or run external perimeter assessment without installing intrusive agents.',
      },
      {
        stage: 'Stage 02 · Validate',
        title: 'Prove security controls work',
        detail: 'Package verified control and backup resilience evidence for insurers and brokers.',
      },
      {
        stage: 'Stage 03 · Monitor',
        title: 'Maintain continuous readiness',
        detail: 'Receive early warnings on posture shifts so renewals remain smooth and predictable.',
      },
    ],
  },
  {
    id: 'financial',
    num: '12',
    title: 'Financial institutions',
    headline: 'Proactive cyber-financial fraud and BEC telemetry.',
    summary:
      'Authorized read-only integrations surface business email compromise, invoice manipulation, and account takeover indicators early.',
    body: 'Through authorized read-only integrations, Barbon identifies indicators of cyber-enabled financial fraud, including business email compromise, invoice manipulation, payroll fraud, and account takeover, before transactions complete. The platform never initiates or modifies financial data.',
    challenges: [
      'Business email compromise and executive impersonation target high-value payment workflows across banks and fintechs.',
      'Account takeover and beneficiary manipulation often bypass perimeter firewalls and traditional payment controls.',
    ],
    capabilities: [
      {
        title: 'BEC & Domain Impersonation Signals',
        category: 'Fraud Prevention',
        description: 'Monitor DMARC/DKIM/SPF enforcement, typosquatted domain registrations, and executive lookalike signals.',
        deliverables: ['Lookalike domain alerts', 'Email authentication audit', 'Spoofing exposure score'],
      },
      {
        title: 'Beneficiary & Invoice Anomaly Indicators',
        category: 'Read-Only ERP Telemetry',
        description: 'Surface abnormal beneficiary edits, payroll manipulation indicators, and unusual transaction patterns on a strict read-only basis.',
        deliverables: ['Beneficiary change flags', 'Payroll anomaly signals', 'Audit-only alert stream'],
      },
      {
        title: 'Identity & Account Takeover Monitoring',
        category: 'IAM Telemetry',
        description: 'Detect impossible travel logins, MFA gaps, and dormant privileged accounts across Azure AD, Okta, and Google Workspace.',
        deliverables: ['MFA enforcement metrics', 'Privileged account audit', 'Sign-in anomaly alerts'],
      },
      {
        title: 'Cyber Underwriting Readiness',
        category: 'Risk Transfer',
        description: 'Deliver insurer-grade evidence of financial fraud controls, backup immutability, and identity security.',
        deliverables: ['Underwriting dossier', '0–100 Cyber Risk Score', 'Control validation pack'],
      },
    ],
    workflow: [
      {
        stage: 'Stage 01 · Connect',
        title: 'Authorize read-only signals',
        detail: 'Integrate identity, email, and business system signals with zero write permissions or transaction interference.',
      },
      {
        stage: 'Stage 02 · Detect',
        title: 'Surface fraud precursors early',
        detail: 'Flag BEC, impersonation, and account takeover indicators before financial losses occur.',
      },
      {
        stage: 'Stage 03 · Assure',
        title: 'Substantiate cyber cover',
        detail: 'Provide insurers and boards with empirical proof of continuous financial-cyber control maturity.',
      },
    ],
  },
  {
    id: 'ai-developers',
    num: '13',
    title: 'AI system developers',
    headline: 'Make autonomous AI systems measurable and insurable.',
    summary:
      'Pre-deployment testing and post-deployment telemetry across security, governance, reliability, and financial loss boundaries.',
    body: 'Before an AI system can be insured, it must be independently assessed. Barbon provides the technical assurance framework that enables insurers to understand, quantify, and underwrite autonomous AI systems, giving your deployment commercial viability and stakeholder confidence.',
    challenges: [
      'Enterprise buyers and insurers hesitate to accept liability for autonomous AI agents without independent verification of boundaries.',
      'Model updates, prompt changes, and expanded tool permissions can shift AI behaviour silently after initial deployment.',
    ],
    capabilities: [
      {
        title: 'Pre-Deployment Adversarial Testing',
        category: 'Security',
        description: 'Structured testing for prompt injection resistance, jailbreak evasion, tool permission enforcement, and data leakage.',
        deliverables: ['Injection resistance rating', 'Permission boundary audit', 'Data leakage risk report'],
      },
      {
        title: 'Governance & Reliability Evaluation',
        category: 'Accountability',
        description: 'Assess hallucination frequency, decision consistency, stress-test failure modes, and human-in-the-loop override controls.',
        deliverables: ['Hallucination risk score', 'Consistency coefficient', 'Human oversight verification'],
      },
      {
        title: 'Exposure & Regulatory Alignment',
        category: 'Insurability',
        description: 'Classify autonomy levels, model maximum financial exposure (PML), and align against EU AI Act, NIST AI RMF, and ISO/IEC 42001.',
        deliverables: ['Autonomy classification', 'PML exposure model', 'Compliance readiness report'],
      },
      {
        title: 'Continuous Post-Deployment AI Monitoring',
        category: 'Lifecycle Telemetry',
        description: 'Track prompt edits, model version changes, new API tool integrations, and behavioural drift in production.',
        deliverables: ['Model & prompt drift alerts', 'Tool expansion tracking', 'Operational anomaly flags'],
      },
    ],
    workflow: [
      {
        stage: 'Stage 01 · Evaluate',
        title: 'Run the 12-test AI assurance suite',
        detail: 'Assess security, governance, reliability, and financial loss boundaries prior to commercial launch.',
      },
      {
        stage: 'Stage 02 · Certify',
        title: 'Produce insurer-grade assurance',
        detail: 'Deliver an AI Assurance Score and autonomy classification that insurers can underwrite against.',
      },
      {
        stage: 'Stage 03 · Monitor',
        title: 'Guard against runtime drift',
        detail: 'Track model, prompt, and permission changes continuously so coverage boundaries remain intact.',
      },
    ],
  },
  {
    id: 'cloud',
    num: '14',
    title: 'Cloud providers',
    headline: 'Validate multi-cloud security posture at the workload level.',
    summary:
      'Independent assessment of IAM boundaries, workload configurations, and configuration drift across multi-cloud estates.',
    body: 'Barbon provides independent assessment of cloud security posture, going beyond native cloud tooling to validate configurations, access controls, and workload security across multi-cloud environments for insurance, compliance, and enterprise assurance purposes.',
    challenges: [
      'Self-attested cloud compliance rarely captures cross-cloud IAM sprawl, public storage exposure, or runtime configuration drift.',
      'Insurers and enterprise tenants need third-party verification that multi-cloud workloads meet rigorous underwriting standards.',
    ],
    capabilities: [
      {
        title: 'Multi-Cloud Posture Assessment',
        category: 'AWS · Azure · GCP',
        description: 'Unified read-only evaluation across AWS, Microsoft Azure, and Google Cloud environments.',
        deliverables: ['Cross-cloud posture report', 'Public storage check', 'Security group hygiene'],
      },
      {
        title: 'IAM & Permission Boundary Review',
        category: 'Access Control',
        description: 'Audit over-privileged roles, service accounts, conditional access policies, and MFA enforcement across cloud tenants.',
        deliverables: ['IAM privilege audit', 'Dormant key & role flags', 'Access boundary summary'],
      },
      {
        title: 'Configuration Drift Monitoring',
        category: 'Continuous Telemetry',
        description: 'Detect unauthorized policy changes and baseline deviations continuously rather than waiting for annual audits.',
        deliverables: ['Baseline variance alerts', 'Patch cycle latency', 'Workload drift feed'],
      },
      {
        title: 'Third-Party Assurance Reports',
        category: 'Insurability & Trust',
        description: 'Generate objective, vendor-neutral cloud assurance documentation aligned with insurer and regulatory expectations.',
        deliverables: ['Framework alignment map', 'Independent assurance brief', '0–100 posture telemetry'],
      },
    ],
    workflow: [
      {
        stage: 'Stage 01 · Connect',
        title: 'Establish read-only cloud telemetry',
        detail: 'Ingest posture and IAM signals across cloud environments without modifying workloads.',
      },
      {
        stage: 'Stage 02 · Validate',
        title: 'Verify configuration hygiene',
        detail: 'Benchmark IAM boundaries, encryption, and workload controls against underwriting standards.',
      },
      {
        stage: 'Stage 03 · Monitor',
        title: 'Alert on configuration drift',
        detail: 'Surface newly exposed buckets, permissive rules, or policy changes continuously.',
      },
    ],
  },
];
