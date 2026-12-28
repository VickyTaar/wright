'use client';

import { useForm, ValidationError } from '@formspree/react';
import { ArrowRight } from 'lucide-react';

const FORMSPREE_ID = 'xoeqewjr';

const inputClass =
  'w-full px-3.5 py-2.5 text-[14px] text-[#0A0A0A] border border-[#D1D5DB] rounded-[6px] bg-white focus:border-[#0047FF] focus:outline-none transition-colors disabled:opacity-60 placeholder:text-[#9CA3AF]';

export default function BCIBrokerForm() {
  const [state, handleSubmit] = useForm(FORMSPREE_ID);

  if (state.succeeded) {
    return (
      <div className="border border-[#E5E7EB] rounded-[8px] p-10 text-center bg-white">
        <div className="w-12 h-12 bg-[#F0F5FF] border border-[#C7D7FF] rounded-full flex items-center justify-center mx-auto mb-5">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M4 10l4.5 4.5 7.5-8"
              stroke="#0047FF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="text-[19px] font-bold text-[#0A0A0A] mb-2">
          Expression of interest received.
        </h3>
        <p className="text-[14.5px] text-[#404040] max-w-sm mx-auto">
          Thank you. A member of our team will be in touch with more information about the Barbon BCI Program.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#E5E7EB] rounded-[8px] p-6 sm:p-8 bg-white space-y-4"
      aria-label="BCI Program broker interest form"
      noValidate
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="bci-name" className="block text-[12.5px] font-semibold text-[#0A0A0A] mb-1.5">
            Full name <span aria-label="required">*</span>
          </label>
          <input
            id="bci-name"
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
          <label htmlFor="bci-email" className="block text-[12.5px] font-semibold text-[#0A0A0A] mb-1.5">
            Work email <span aria-label="required">*</span>
          </label>
          <input
            id="bci-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            disabled={state.submitting}
            className={inputClass}
            placeholder="name@brokerage.com"
          />
          <ValidationError field="email" errors={state.errors} className="mt-1 text-[11px] text-red-600" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="bci-brokerage" className="block text-[12.5px] font-semibold text-[#0A0A0A] mb-1.5">
            Brokerage name <span aria-label="required">*</span>
          </label>
          <input
            id="bci-brokerage"
            type="text"
            name="brokerage"
            required
            autoComplete="organization"
            disabled={state.submitting}
            className={inputClass}
            placeholder="Your brokerage name"
          />
          <ValidationError field="brokerage" errors={state.errors} className="mt-1 text-[11px] text-red-600" />
        </div>

        <div>
          <label htmlFor="bci-role" className="block text-[12.5px] font-semibold text-[#0A0A0A] mb-1.5">
            Your role
          </label>
          <select id="bci-role" name="role" disabled={state.submitting} className={inputClass}>
            <option value="">Select role</option>
            <option>Director / MD</option>
            <option>Senior Broker</option>
            <option>Account Executive</option>
            <option>Account Manager</option>
            <option>Head of Commercial Lines</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="bci-portfolio" className="block text-[12.5px] font-semibold text-[#0A0A0A] mb-1.5">
            Commercial portfolio size
          </label>
          <select id="bci-portfolio" name="portfolio_size" disabled={state.submitting} className={inputClass}>
            <option value="">Select size</option>
            <option>Fewer than 50 commercial clients</option>
            <option>50–200 commercial clients</option>
            <option>201–500 commercial clients</option>
            <option>500+ commercial clients</option>
          </select>
        </div>

        <div>
          <label htmlFor="bci-country" className="block text-[12.5px] font-semibold text-[#0A0A0A] mb-1.5">
            Country
          </label>
          <input
            id="bci-country"
            type="text"
            name="country"
            autoComplete="country-name"
            disabled={state.submitting}
            className={inputClass}
            placeholder="e.g. Kenya"
          />
        </div>
      </div>

      <div>
        <label htmlFor="bci-cyber-activity" className="block text-[12.5px] font-semibold text-[#0A0A0A] mb-1.5">
          Current cyber insurance activity
        </label>
        <select id="bci-cyber-activity" name="cyber_activity" disabled={state.submitting} className={inputClass}>
          <option value="">Select an option</option>
          <option>We actively place cyber insurance for clients</option>
          <option>We occasionally discuss cyber but rarely place it</option>
          <option>We have not yet started offering cyber insurance</option>
          <option>We are exploring how to add cyber to our offering</option>
        </select>
      </div>

      <div>
        <label htmlFor="bci-message" className="block text-[12.5px] font-semibold text-[#0A0A0A] mb-1.5">
          Anything else you&apos;d like us to know?
        </label>
        <textarea
          id="bci-message"
          name="message"
          rows={3}
          disabled={state.submitting}
          className={inputClass + ' resize-none'}
          placeholder="Tell us about your brokerage or any questions you have about the BCI Program…"
        />
        <ValidationError field="message" errors={state.errors} className="mt-1 text-[11px] text-red-600" />
      </div>

      <ValidationError errors={state.errors} className="text-[12px] text-red-600" />

      <button
        type="submit"
        id="bci-form-submit"
        disabled={state.submitting}
        className="inline-flex items-center gap-2 px-6 py-3 text-[14.5px] font-semibold text-white bg-[#0047FF] hover:bg-[#0038CC] rounded-[6px] transition-colors group disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
      >
        <span>{state.submitting ? 'Submitting…' : 'Register Interest'}</span>
        {!state.submitting && (
          <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        )}
      </button>
    </form>
  );
}
