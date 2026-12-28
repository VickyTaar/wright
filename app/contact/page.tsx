import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ContactForm from '@/components/sections/ContactForm';

export const metadata: Metadata = {
  title: 'Contact — Barbon Insurance Technologies',
  description:
    'Reach out to Barbon Insurance Technologies for product questions, partnership enquiries, or technical discussions about cyber risk intelligence and AI risk assurance.',
  alternates: {
    canonical: 'https://barbon.tech/contact',
  },
  openGraph: {
    title: 'Contact — Barbon Insurance Technologies',
    description:
      'Reach out to Barbon Insurance Technologies for product questions, partnership enquiries, or technical discussions.',
    url: 'https://barbon.tech/contact',
  },
};

const contactDetails = [
  { label: 'Email', value: 'victor@barbon.tech', href: 'mailto:victor@barbon.tech' },
  { label: 'Phone', value: '0706 906 363', href: 'tel:+254706906363' },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-white">
        <div className="pt-28 pb-16 md:pt-36 bg-white border-b border-[#E5E7EB]">
          <div className="container-site">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-[#0047FF] mb-4">
              Contact
            </p>
            <h1 className="text-[40px] md:text-[54px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0A0A0A] mb-5 max-w-2xl">
              Get in touch.
            </h1>
            <p className="text-[18px] text-[#404040] leading-[1.65] max-w-xl">
              Reach out to our team for product questions, partnership enquiries, Barbon CIA corporate training, or technical discussions.
            </p>
          </div>
        </div>

        <section className="section-spacing bg-white" aria-labelledby="contact-section-heading">
          <div className="container-site">
            <h2 id="contact-section-heading" className="sr-only">Contact details and form</h2>
            <div className="grid lg:grid-cols-2 gap-14 max-w-5xl">
              <div>
                <h3 className="text-[22px] font-bold leading-[1.2] text-[#0A0A0A] mb-6">Direct contact</h3>
                <div className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
                  {contactDetails.map((item) => (
                    <div key={item.label} className="py-5">
                      <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0047FF] mb-1.5">
                        {item.label}
                      </p>
                      <a
                        href={item.href}
                        className="text-[17px] font-semibold text-[#0A0A0A] hover:text-[#0047FF] transition-colors"
                      >
                        {item.value}
                      </a>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <p className="text-[15px] text-[#404040] leading-[1.7]">
                    We respond to all enquiries within one business day. For urgent matters, call us directly or indicate this in your message.
                  </p>
                </div>
              </div>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
