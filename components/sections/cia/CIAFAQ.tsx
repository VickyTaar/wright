'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    id: 'what-is-barbon-cia',
    question: 'What is Barbon CIA?',
    answer:
      'Barbon CIA stands for Cyber Insurance Academy, the professional education initiative of Barbon Insurance Technologies. It trains agents, brokers, insurers, and underwriters on insurance, cyber insurance, and winning clients, offering individual enrolment and corporate team training.',
  },
  {
    id: 'what-is-cyber-insurance-training',
    question: 'What is cyber insurance training?',
    answer:
      'Cyber insurance training is structured professional education that helps insurance professionals understand cyber risk, cyber threats, and cyber insurance products. It covers cyber risk assessment, underwriting, policy construction, claims, coverage, and client advisory.',
  },
  {
    id: 'what-does-course-cover',
    question: 'What does a Barbon CIA course cover?',
    answer:
      'The Barbon CIA curriculum covers insurance and cyber risk fundamentals, cyber threats and their business impact, cyber insurance products, coverage areas and exclusions, underwriting and risk assessment, winning clients, policy construction, claims and incident response, and AI-related exposures across Foundation, Professional, and Advanced levels.',
  },
  {
    id: 'who-should-enrol',
    question: 'Who should take a Barbon CIA course?',
    answer:
      'Barbon CIA courses are suited to insurance agents, insurance brokers, underwriters, claims professionals, risk managers, compliance officers, insurance sales teams, and corporate insurance teams. No prior cybersecurity background is needed.',
  },
  {
    id: 'cybersecurity-background',
    question: 'Do I need a cybersecurity background to enrol?',
    answer:
      'No. The Barbon CIA curriculum is designed for insurance professionals, agents, and brokers, not cybersecurity engineers. The Foundation course starts with the fundamentals and builds progressively.',
  },
  {
    id: 'certificate',
    question: 'Do I receive a certificate?',
    answer:
      'Yes. Professionals who successfully complete a Barbon CIA course and pass the associated assessment receive a Barbon CIA certificate recording the course name, your name, certificate ID, and date of completion.',
  },
  {
    id: 'accreditation',
    question: 'Are the certificates accredited?',
    answer:
      "Barbon CIA certificates represent successful completion of Barbon's courses and assessments. They are not a regulatory qualification and do not imply external accreditation unless separately stated.",
  },
  {
    id: 'corporate-training',
    question: 'Can an insurance company or brokerage train an entire team?',
    answer:
      'Yes. Barbon CIA offers corporate training for insurers, brokerages, and agencies. Teams can complete structured training programmes using the Barbon CIA curriculum.',
  },
  {
    id: 'customised-training',
    question: 'Can Barbon customise training for our organisation?',
    answer:
      'Customised delivery options are available for organisations with specific requirements. Barbon can structure corporate cohorts tailored to your team size and market focus.',
  },
  {
    id: 'how-to-enrol',
    question: 'How do I enrol in Barbon CIA?',
    answer:
      'Individual enrolment is available directly through the Barbon CIA learning platform. Select the course level that fits your role and experience, or contact Barbon CIA for corporate and group enrolment.',
  },
  {
    id: 'cyber-insurance-africa',
    question: 'Is cyber insurance available in Africa?',
    answer:
      'Yes. Cyber insurance is available across African markets, including Kenya. Barbon CIA exists to build the professional knowledge base that helps agents, brokers, and insurers grow the market sustainably.',
  },
  {
    id: 'what-does-cyber-insurance-cover',
    question: 'What does cyber insurance cover?',
    answer:
      'Cyber insurance typically covers losses arising from cyber incidents, including data breaches, ransomware attacks, business interruption caused by cyber events, notification and crisis management costs, and cyber-related liability. The Barbon CIA curriculum covers coverage areas, exclusions, and policy structures in detail.',
  },
];

export default function CIAFAQ() {
  const [open, setOpen] = useState<string | null>(null);

  const toggle = (id: string) => setOpen((prev) => (prev === id ? null : id));

  return (
    <section
      className="section-spacing bg-white border-b border-[#E5E7EB]"
      aria-labelledby="cia-faq-heading"
    >
      <div className="container-site">
        <div className="grid lg:grid-cols-3 gap-14">
          <div className="lg:col-span-1">
            <p className="text-[12px] font-mono font-medium uppercase tracking-widest text-[#0047FF] mb-3">
              FAQ
            </p>
            <h2
              id="cia-faq-heading"
              className="text-[28px] md:text-[34px] font-bold tracking-[-0.02em] leading-[1.12] text-[#0A0A0A] mb-4"
            >
              Frequently asked questions
            </h2>
            <p className="text-[15.5px] text-[#404040] leading-[1.65]">
              Common questions about Barbon CIA, our courses for agents, brokers, and underwriters, certification, and corporate training.
            </p>
          </div>

          <div className="lg:col-span-2">
            <dl className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
              {faqs.map((faq) => {
                const isOpen = open === faq.id;
                return (
                  <div key={faq.id} className="py-5">
                    <dt className="flex items-center justify-between gap-4">
                      <span className="text-[16px] font-semibold text-[#0A0A0A] leading-[1.45]">
                        {faq.question}
                      </span>
                      <button
                        type="button"
                        id={`faq-btn-${faq.id}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${faq.id}`}
                        aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${faq.question}`}
                        onClick={() => toggle(faq.id)}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] bg-[#0047FF] hover:bg-[#0038CC] text-white shrink-0 cursor-pointer transition-colors"
                      >
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </dt>
                    <dd
                      id={`faq-answer-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${faq.id}`}
                      className={`overflow-hidden transition-all duration-200 ${isOpen ? 'max-h-96 pt-3' : 'max-h-0'}`}
                    >
                      <p className="text-[14.5px] text-[#404040] leading-[1.7] pr-10">
                        {faq.answer}
                      </p>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
