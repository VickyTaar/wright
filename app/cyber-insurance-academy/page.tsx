import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CIAHero from '@/components/sections/cia/CIAHero';
import CIAWhy from '@/components/sections/cia/CIAWhy';
import CIAWhatIs from '@/components/sections/cia/CIAWhatIs';
import CIAIndividual from '@/components/sections/cia/CIAIndividual';
import CIACorporate from '@/components/sections/cia/CIACorporate';
import CIACurriculum from '@/components/sections/cia/CIACurriculum';
import CIACertification from '@/components/sections/cia/CIACertification';
import CIAWhyBarbon from '@/components/sections/cia/CIAWhyBarbon';
import CIAPartner from '@/components/sections/cia/CIAPartner';
import CIAFAQ from '@/components/sections/cia/CIAFAQ';
import CIAFinalCTA from '@/components/sections/cia/CIAFinalCTA';

const baseUrl = 'https://barbon.tech';
const pageUrl = `${baseUrl}/cyber-insurance-academy`;

export const metadata: Metadata = {
  title: 'Barbon CIA (Cyber Insurance Academy) | Cyber Insurance Training & Certification | Barbon',
  description:
    'Barbon CIA stands for Cyber Insurance Academy. It trains agents, brokers, insurers, and underwriters on insurance, cyber insurance, and winning clients across Africa and beyond.',
  keywords: [
    'Barbon CIA',
    'cyber insurance training',
    'cyber insurance course',
    'cyber insurance certification',
    'cyber risk training',
    'cyber insurance training for brokers and agents',
    'cyber underwriting training',
    'cyber insurance for brokers',
    'cyber insurance Kenya',
    'cyber insurance Africa',
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: 'website',
    url: pageUrl,
    title: 'Barbon CIA | Cyber Insurance Training & Certification | Barbon',
    description:
      'Barbon CIA trains agents, brokers, insurers, and underwriters on insurance, cyber insurance, and winning clients across Africa and beyond.',
    siteName: 'Barbon Insurance Technologies',
    images: [
      {
        url: `${baseUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Barbon CIA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Barbon CIA | Cyber Insurance Training & Certification | Barbon',
    description:
      'Barbon CIA trains agents, brokers, insurers, and underwriters on insurance, cyber insurance, and winning clients across Africa and beyond.',
    images: [`${baseUrl}/og-image.png`],
  },
};

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Barbon CIA',
        item: pageUrl,
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Barbon CIA',
    url: pageUrl,
    description:
      'Barbon CIA is the professional education initiative of Barbon Insurance Technologies, training agents, brokers, and underwriters on insurance, cyber insurance, and winning clients.',
    parentOrganization: {
      '@type': 'Organization',
      name: 'Barbon Insurance Technologies',
      url: baseUrl,
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'CIA Foundation: Introduction to Cyber Insurance',
    description:
      'An introductory course covering cyber risk fundamentals, cyber threats and business impact, cyber insurance terminology, products, coverage areas, exclusions and policy understanding.',
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Barbon CIA',
      url: pageUrl,
    },
    url: 'https://lms.barbon.tech/courses/foundation',
    educationalLevel: 'Foundation',
    courseMode: 'online',
    inLanguage: 'en',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'CIA Professional: Cyber Insurance for Agents, Brokers & Underwriters',
    description:
      'A professional-level course for agents, brokers, underwriters, and risk professionals. Covers cyber risk assessment, underwriting, questionnaires, risk selection, policy construction, winning clients, claims, accumulation risk, supply chain risk, data protection, and AI-related risks.',
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Barbon CIA',
      url: pageUrl,
    },
    url: 'https://lms.barbon.tech/courses/professional',
    educationalLevel: 'Professional',
    courseMode: 'online',
    inLanguage: 'en',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'CIA Advanced: Cyber Insurance for Specialists',
    description:
      'An advanced course for experienced underwriters, specialist brokers, claims professionals and risk specialists covering portfolio cyber risk, accumulation, scenario analysis, modelling, reinsurance, incident response, silent cyber, and emerging technology risks.',
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Barbon CIA',
      url: pageUrl,
    },
    url: 'https://lms.barbon.tech/courses/advanced',
    educationalLevel: 'Advanced',
    courseMode: 'online',
    inLanguage: 'en',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is Barbon CIA?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Barbon CIA is the professional education initiative of Barbon Insurance Technologies. It trains agents, brokers, underwriters, and risk professionals on insurance, cyber insurance, and winning clients, with structured individual enrolment and corporate team training.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is cyber insurance training?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Cyber insurance training is structured professional education that helps insurance professionals understand cyber risk, cyber threats and cyber insurance products. It covers topics such as cyber risk assessment, underwriting, policy construction, claims, coverage, and client advisory.',
        },
      },
      {
        '@type': 'Question',
        name: 'Who should take a Barbon CIA course?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Barbon CIA courses are suited to insurance agents, insurance brokers, underwriters, claims professionals, risk managers, compliance officers, insurance sales teams, and corporate insurance teams. No prior cybersecurity background is needed.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do I receive a certificate?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Professionals who successfully complete a Barbon CIA course and pass the associated assessment receive a Barbon CIA certificate recording the course name, your name, certificate ID, and date of completion.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are the certificates accredited?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Barbon CIA certificates represent successful completion of Barbon's courses and assessments. They are not a regulatory qualification and do not imply external accreditation unless separately stated.",
        },
      },
      {
        '@type': 'Question',
        name: 'Can an insurance company train an entire team?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Barbon CIA offers corporate training for insurance companies, brokerages, and agencies. Teams can complete structured training programmes using the Barbon CIA curriculum.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is cyber insurance available in Africa?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Cyber insurance is available across African markets, including Kenya. Barbon CIA exists to build the professional knowledge base that helps agents, brokers, and insurers grow the market sustainably.',
        },
      },
    ],
  },
];

export default function BarbonCIAPage() {
  return (
    <>
      {structuredData.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <Navbar />
      <main id="main-content" className="bg-white">
        <CIAHero />
        <CIAWhy />
        <CIAWhatIs />
        <CIAIndividual />
        <CIACorporate />
        <CIACurriculum />
        <CIACertification />
        <CIAWhyBarbon />
        <CIAPartner />
        <CIAFAQ />
        <CIAFinalCTA />
      </main>
      <Footer />
    </>
  );
}
