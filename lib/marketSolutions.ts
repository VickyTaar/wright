export interface MarketSegment {
  id: string;
  num: string;
  title: string;
  headline: string;
  summary: string;
  body: string;
  capabilities: string[];
}

export const MARKET_SEGMENTS: MarketSegment[] = [
  {
    id: 'insurance-brokers',
    num: '01',
    title: 'Insurance brokers',
    headline: 'Win clients and strengthen cyber placements with verified technical evidence.',
    summary:
      'Equip brokerage teams with independent posture reports, submission intelligence, and Barbon CIA training to advise clients and place cyber cover.',
    body: 'Barbon enables insurance brokers to offer clients what underwriters require: independent, continuous evidence of cyber posture. Through the Barbon BCI Program and our continuous telemetry engine, brokers can identify meaningful technology exposure in existing commercial books, prepare stronger submissions, and build evidence-led client relationships across Africa.',
    capabilities: [
      'Client Posture Reports',
      'Submission Enhancement Intelligence',
      'Barbon BCI Program for Brokers',
      'Renewal Preparation Dossiers',
      'Client Cyber Benchmarking',
      'Barbon CIA Broker Training',
    ],
  },
  {
    id: 'insurers',
    num: '02',
    title: 'Insurers',
    headline: 'Price and underwrite cyber risk with continuous technical telemetry.',
    summary:
      'Replace static annual questionnaires with live risk intelligence, proprietary 0–100 scoring, and early loss-prevention alerts across your portfolio.',
    body: 'Barbon provides insurers with continuous technical intelligence across their cyber book — enabling sharper risk selection, grounded pricing decisions, and earlier identification of deteriorating accounts before claims materialize. Our read-only telemetry engine spans attack surface, cloud, identity, backup resilience, and AI systems.',
    capabilities: [
      'Proprietary Cyber Risk Scoring (0–100)',
      'Underwriting Intelligence Reports',
      'Portfolio Risk Intelligence',
      'Posture Trend & Trajectory Analysis',
      'Loss Prevention Early Alerts',
      'Renewal Telemetry',
    ],
  },
  {
    id: 'reinsurance-brokers',
    num: '03',
    title: 'Reinsurance brokers',
    headline: 'Structure treaty placements around verifiable portfolio exposure data.',
    summary:
      'Support cedant negotiations with consistent, empirical risk scoring and correlated technology dependency visibility across books of business.',
    body: 'Reinsurance brokers placing African and emerging-market cyber treaties need objective visibility into underlying portfolio quality. Barbon translates technical telemetry across cedant books into structured, comparable underwriting intelligence that helps frame treaty structure, limits, and capacity discussions.',
    capabilities: [
      'Cedant Portfolio Risk Summaries',
      'Standardized 0–100 Exposure Benchmarking',
      'Technology Vendor Concentration Views',
      'Treaty Placement Intelligence',
      'Posture Trajectory Reporting',
      'Correlated Dependency Mapping',
    ],
  },
  {
    id: 'reinsurers',
    num: '04',
    title: 'Reinsurers',
    headline: 'Manage accumulation risk and systemic exposure across cyber treaties.',
    summary:
      'Gain aggregate visibility into correlated technology dependencies, sector concentration, and cedant portfolio quality before catastrophe losses occur.',
    body: 'Reinsurers require aggregate visibility into correlated cyber exposure. Barbon provides portfolio-level telemetry that reveals concentration risk, shared software and cloud dependencies, and sector-wide vulnerability clusters — grounded in empirical technical signals and the Barbon Exploit Scoring System (BESS).',
    capabilities: [
      'Portfolio Accumulation Mapping',
      'Sector-Wide Exposure Concentration',
      'Correlated Technology Dependency Analysis',
      'Treaty Underwriting Intelligence',
      'Cedant Portfolio Benchmarking',
      'Catastrophe Scenario Modelling Support',
    ],
  },
  {
    id: 'managing-general-agents',
    num: '05',
    title: 'Managing general agents',
    headline: 'Scale specialist cyber underwriting with consistent technical guardrails.',
    summary:
      'Embed continuous risk scoring, automated underwriting dossiers, and ongoing policy-term monitoring directly into specialist MGA workflows.',
    body: 'Managing general agents operating with delegated underwriting authority must demonstrate disciplined risk selection and active portfolio management to capacity providers. Barbon supplies standardized 0–100 risk scores, structured endorsement recommendations, and continuous post-bind monitoring.',
    capabilities: [
      'Standardized Risk Selection Telemetry',
      'Underwriting Dossiers & Subjectivities',
      'Continuous Post-Bind Monitoring',
      'Capacity Provider Reporting',
      'Vendor Control Validation',
      'AI Risk Assurance Readiness',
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
    capabilities: [
      'Transparent Risk Scoring Methodology',
      'Shared Infrastructure Dependency Mapping',
      'Vulnerability Exploitability Indexing',
      'Portfolio Quality Baselines',
      'Accumulation & Concentration Signals',
      'Ongoing Portfolio Telemetry',
    ],
  },
  {
    id: 'risk-pools',
    num: '07',
    title: 'Risk pools',
    headline: 'Establish a common technical underwriting standard across pooled capacity.',
    summary:
      'Evaluate member exposures on a single objective 0–100 scale, track control validation, and monitor aggregate cyber posture across the pool.',
    body: 'Regional and sector-based risk pools rely on fair risk sharing and consistent underwriting standards across participating institutions. Barbon gives risk pools a unified, vendor-neutral telemetry framework to assess member cyber posture, validate security controls, and monitor shifts over time.',
    capabilities: [
      'Uniform 0–100 Member Risk Scoring',
      'Pool-Wide Exposure Visibility',
      'Security Control Validation',
      'Backup & Ransomware Resilience Checks',
      'Early Deterioration Alerts',
      'Member Benchmarking',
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
    capabilities: [
      'Pre-Acquisition Technical Risk Assessment',
      'Attack Surface & Cloud Posture Audits',
      'Vendor Efficacy Verification',
      'AI Governance & Exposure Evaluation',
      'Portfolio-Wide Monitoring',
      'Insurance Readiness Validation',
    ],
  },
  {
    id: 'government',
    num: '09',
    title: 'Government',
    headline: 'Measure critical digital infrastructure and public-sector cyber exposure.',
    summary:
      'Provide public-sector institutions and national cyber initiatives with objective technical assessment and sector-level risk visibility.',
    body: 'Public-sector agencies and national digital infrastructure programmes require clear, independent visibility into cyber posture and emerging AI risk. Barbon’s read-only telemetry and assurance frameworks deliver empirical assessments aligned with national data protection and security baselines.',
    capabilities: [
      'Independent Infrastructure Risk Assessment',
      'Sector-Level Risk Intelligence',
      'Compliance & Sovereignty Control Checks',
      'AI Governance Frameworks',
      'Continuous Exposure Telemetry',
      'Policy Scenario Intelligence',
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
    capabilities: [
      'Vendor-Neutral Technical Benchmarks',
      'Accumulation & Systemic Risk Signals',
      'AI Regulatory Alignment Reviews',
      'Underwriting Standards Intelligence',
      'Market-Wide Risk Index Insights',
      'Supervisory Reporting Support',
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
    body: 'Barbon provides independently validated evidence of your security programme — moving beyond self-attestation to give insurers the technical confidence needed to extend coverage on favourable terms. Our continuous monitoring also surfaces risks that internal teams miss.',
    capabilities: [
      'Independent Posture Validation',
      'Sector Benchmarking',
      'Vendor Assurance Reviews',
      'Executive Risk Reporting',
      'Insurance Readiness Assessment',
      'Continuous Improvement Telemetry',
    ],
  },
  {
    id: 'financial',
    num: '12',
    title: 'Financial institutions',
    headline: 'Proactive cyber-financial fraud and BEC telemetry.',
    summary:
      'Authorized read-only integrations surface business email compromise, invoice manipulation, and account takeover indicators early.',
    body: 'Through authorized read-only integrations, Barbon identifies indicators of cyber-enabled financial fraud — business email compromise, invoice manipulation, payroll fraud, and account takeover — before transactions complete. The platform never initiates or modifies financial data.',
    capabilities: [
      'BEC Detection Signals',
      'Invoice Fraud Indicators',
      'Beneficiary Anomaly Monitoring',
      'Payroll Manipulation Alerts',
      'Impossible Travel Detection',
      'Executive Impersonation Signals',
    ],
  },
  {
    id: 'ai-developers',
    num: '13',
    title: 'AI system developers',
    headline: 'Make autonomous AI systems measurable and insurable.',
    summary:
      'Pre-deployment testing and post-deployment telemetry across security, governance, reliability, and financial loss boundaries.',
    body: 'Before an AI system can be insured, it must be independently assessed. Barbon provides the technical assurance framework that enables insurers to understand, quantify, and underwrite autonomous AI systems — giving your deployment commercial viability and stakeholder confidence.',
    capabilities: [
      'Pre-Deployment AI Assessment',
      'Adversarial Stress Testing',
      'Governance & Accountability Review',
      'Continuous AI Monitoring',
      'Compliance Validation',
      'Insurer-Grade Assurance Report',
    ],
  },
  {
    id: 'cloud',
    num: '14',
    title: 'Cloud providers',
    headline: 'Validate multi-cloud security posture at the workload level.',
    summary:
      'Independent assessment of IAM boundaries, workload configurations, and configuration drift across multi-cloud estates.',
    body: 'Barbon provides independent assessment of cloud security posture — going beyond native cloud tooling to validate configurations, access controls, and workload security across multi-cloud environments for insurance, compliance, and enterprise assurance purposes.',
    capabilities: [
      'Multi-Cloud Posture Assessment',
      'IAM & Permission Boundary Review',
      'Workload Security Validation',
      'Configuration Drift Monitoring',
      'Compliance Framework Mapping',
      'Third-Party Assurance Reports',
    ],
  },
];
