'use client';

import { useForm, ValidationError } from '@formspree/react';
import { ArrowRight } from 'lucide-react';

const FORMSPREE_ID = 'xjybbojv';

const inputClass =
  'w-full px-3.5 py-2.5 text-[14px] text-[#0A0A0A] border border-[#D1D5DB] rounded-[6px] bg-white focus:border-[#0047FF] focus:outline-none transition-colors disabled:opacity-60 placeholder:text-[#9CA3AF]';

export default function DemoForm() {
  const [state, handleSubmit] = useForm(FORMSPREE_ID);

  if (state.succeeded) {
    return (
      <div className="border border-[#E5E7EB] rounded-[8px] p-10 text-center bg-white">
        <div className="w-12 h-12 bg-[#F0F5FF] border border-[#C7D7FF] rounded-full flex items-center justify-center mx-auto mb-5">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4 10l4.5 4.5 7.5-8" stroke="#0047FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h2 className="text-[20px] font-bold text-[#0A0A0A] mb-2">Briefing request received.</h2>
        <p className="text-[15px] text-[#404040] max-w-sm mx-auto">
          Thank you. A member of our team will reach out within one business day to confirm your session.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#E5E7EB] rounded-[8px] p-6 sm:p-8 bg-white space-y-4"
      aria-label="Briefing request form"
      noValidate
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="demo-name" className="block text-[12.5px] font-semibold text-[#0A0A0A] mb-1.5">
            Full name <span aria-label="required">*</span>
          </label>
          <input
            id="demo-name"
            type="text"
            name="name"
            required
            autoComplete="name"
            disabled={state.submitting}
            className={inputClass}
            placeholder="Your full name"
          />
          <ValidationError field="name" errors={state.errors} className="mt-1 text-[11px] text-red-600" />
        </div>
        <div>
          <label htmlFor="demo-email" className="block text-[12.5px] font-semibold text-[#0A0A0A] mb-1.5">
            Work email <span aria-label="required">*</span>
          </label>
          <input
            id="demo-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            disabled={state.submitting}
            className={inputClass}
            placeholder="name@company.com"
          />
          <ValidationError field="email" errors={state.errors} className="mt-1 text-[11px] text-red-600" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="demo-company" className="block text-[12.5px] font-semibold text-[#0A0A0A] mb-1.5">
            Company <span aria-label="required">*</span>
          </label>
          <input
            id="demo-company"
            type="text"
            name="company"
            required
            autoComplete="organization"
            disabled={state.submitting}
            className={inputClass}
            placeholder="Organization name"
          />
          <ValidationError field="company" errors={state.errors} className="mt-1 text-[11px] text-red-600" />
        </div>
        <div>
          <label htmlFor="demo-size" className="block text-[12.5px] font-semibold text-[#0A0A0A] mb-1.5">
            Company size
          </label>
          <select
            id="demo-size"
            name="company_size"
            disabled={state.submitting}
            className={inputClass}
          >
            <option value="">Select size</option>
            <option>1–50 employees</option>
            <option>51–200 employees</option>
            <option>201–1000 employees</option>
            <option>1000+ employees</option>
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="demo-role" className="block text-[12.5px] font-semibold text-[#0A0A0A] mb-1.5">
            Your role
          </label>
          <select
            id="demo-role"
            name="role"
            disabled={state.submitting}
            className={inputClass}
          >
            <option value="">Select role</option>
            <option>Underwriter / Actuary</option>
            <option>Broker / Agent</option>
            <option>Reinsurance / Treaty</option>
            <option>CTO / CIO / CISO</option>
            <option>CEO / MD</option>
            <option>Risk &amp; Compliance</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="demo-vertical" className="block text-[12.5px] font-semibold text-[#0A0A0A] mb-1.5">
            Market segment
          </label>
          <select
            id="demo-vertical"
            name="insurance_vertical"
            disabled={state.submitting}
            className={inputClass}
          >
            <option value="">Select segment</option>
            <option>Insurance brokers</option>
            <option>Insurers</option>
            <option>Reinsurance brokers</option>
            <option>Reinsurers</option>
            <option>Managing general agents</option>
            <option>Insurance-linked securities</option>
            <option>Risk pools</option>
            <option>Private equity</option>
            <option>Government</option>
            <option>Regulators and rating agencies</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="demo-message" className="block text-[12.5px] font-semibold text-[#0A0A0A] mb-1.5">
          What are you hoping to achieve?
        </label>
        <textarea
          id="demo-message"
          name="message"
          rows={3}
          disabled={state.submitting}
          className={inputClass + ' resize-none'}
          placeholder="Briefly describe your underwriting, brokerage, or risk intelligence objectives..."
        />
        <ValidationError field="message" errors={state.errors} className="mt-1 text-[11px] text-red-600" />
      </div>

      <ValidationError errors={state.errors} className="text-[12px] text-red-600" />

      <button
        type="submit"
        disabled={state.submitting}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[15px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
      >
        <span>{state.submitting ? 'Submitting…' : 'Request Briefing'}</span>
        {!state.submitting && (
          <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        )}
      </button>
    </form>
  );
}
