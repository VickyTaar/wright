'use client';

import { useForm, ValidationError } from '@formspree/react';

const FORMSPREE_ID = 'xjybbojv';

const inputClass =
  'w-full px-3.5 py-2.5 text-[14.5px] text-[#0A0A0A] border border-[#D1D5DB] rounded-[6px] bg-white hover:border-[#0047FF] focus:border-[#0047FF] focus:outline-none transition-colors disabled:opacity-60 disabled:cursor-not-allowed placeholder:text-[#9CA3AF]';

export default function ContactForm() {
  const [state, handleSubmit] = useForm(FORMSPREE_ID);

  if (state.succeeded) {
    return (
      <div className="border border-[#E5E7EB] rounded-[8px] p-8 bg-white">
        <div className="w-10 h-10 border border-[#C7D7FF] bg-[#F0F5FF] rounded-[6px] flex items-center justify-center mb-4">
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
            <path d="M3.5 9l4 4 7-7" stroke="#0047FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h3 className="text-[20px] font-bold text-[#0A0A0A] mb-2">Message sent.</h3>
        <p className="text-[15px] text-[#404040]">We&apos;ll be in touch within one business day.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#E5E7EB] rounded-[8px] p-6 sm:p-8 bg-white space-y-5"
      aria-label="Contact form"
      noValidate
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] mb-2">
            Full name <span aria-label="required">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            required
            autoComplete="name"
            disabled={state.submitting}
            className={inputClass}
            placeholder="Your full name"
          />
          <ValidationError field="name" errors={state.errors} className="mt-1 text-[12px] text-red-600" />
        </div>
        <div>
          <label htmlFor="contact-email" className="block font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] mb-2">
            Work email <span aria-label="required">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            disabled={state.submitting}
            className={inputClass}
            placeholder="name@company.com"
          />
          <ValidationError field="email" errors={state.errors} className="mt-1 text-[12px] text-red-600" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-company" className="block font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] mb-2">
            Company
          </label>
          <input
            id="contact-company"
            type="text"
            name="company"
            autoComplete="organization"
            disabled={state.submitting}
            className={inputClass}
            placeholder="Organization name"
          />
        </div>
        <div>
          <label htmlFor="contact-role" className="block font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] mb-2">
            Role
          </label>
          <select
            id="contact-role"
            name="role"
            disabled={state.submitting}
            className={inputClass + ' cursor-pointer'}
          >
            <option value="">Select role</option>
            <option value="Underwriter">Underwriter</option>
            <option value="Broker / Agent">Broker / Agent</option>
            <option value="Reinsurer">Reinsurer</option>
            <option value="CTO / CIO / CISO">CTO / CIO / CISO</option>
            <option value="CEO / MD">CEO / MD</option>
            <option value="Risk Manager">Risk Manager</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] mb-2">
          Message <span aria-label="required">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          disabled={state.submitting}
          className={inputClass + ' resize-none'}
          placeholder="Tell us about your organization and how we can help..."
        />
        <ValidationError field="message" errors={state.errors} className="mt-1 text-[12px] text-red-600" />
      </div>

      <ValidationError errors={state.errors} className="text-[12px] text-red-600" />

      <button
        type="submit"
        disabled={state.submitting}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[14.5px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
      >
        <span>{state.submitting ? 'Sending...' : 'Send message'}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="22" y1="2" x2="11" y2="13"/>
          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
        </svg>
      </button>
    </form>
  );
}
