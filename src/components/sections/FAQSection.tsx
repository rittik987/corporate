import React from 'react';
import { FAQ } from '@/types';

const FAQSection: React.FC = () => {
  const faqs: FAQ[] = [
    {
      id: '1',
      question: 'What documents do I need to register a company?',
      answer:
        'The documents required vary by entity type, but generally include PAN cards, ID proofs (Aadhaar, Voter ID), address proofs of directors, and proof of the registered office address.',
      icon: 'description',
      illustrationIcon: 'folder_shared'
    },
    {
      id: '2',
      question: 'How long does the registration process take?',
      answer:
        'The timeline depends on the service. For instance, a Private Limited Company registration typically takes 7-15 working days, subject to government processing times.',
      icon: 'hourglass_top',
      illustrationIcon: 'event_available'
    },
    {
      id: '3',
      question: 'Are there any hidden charges?',
      answer:
        'No, we believe in complete transparency. Our pricing includes all government fees, professional fees, and taxes. You will receive a detailed breakdown before we begin.',
      icon: 'price_check',
      illustrationIcon: 'receipt_long'
    },
    {
      id: '4',
      question: 'Can you help with annual compliance?',
      answer:
        'Absolutely. We offer comprehensive annual compliance packages for companies and LLPs, which include ROC filings, income tax returns, and other mandatory requirements.',
      icon: 'task_alt',
      illustrationIcon: 'verified'
    }
  ];

  return (
    <section className="py-20 lg:py-24 bg-[--color-background-light] relative overflow-hidden">
      <div className="absolute inset-0 bg-line-wave-pattern" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-[--color-dark-charcoal]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.id}
              className="group rounded-lg bg-white p-5 border border-gray-200 transition-all duration-300 hover:shadow-sm open:shadow-md"
            >
              <summary className="flex items-center justify-between cursor-pointer font-bold text-[--color-dark-charcoal] group-hover:text-[--color-primary]">
                <span className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-[--color-primary]/80">
                    {faq.icon}
                  </span>
                  <span className="text-left">{faq.question}</span>
                </span>
                <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 text-[--color-primary]">
                  expand_more
                </span>
              </summary>
              <div className="mt-4 pt-4 border-t border-gray-100 flex gap-4 md:gap-6 items-start">
                <div className="hidden sm:block text-[--color-primary]/30 p-2 bg-[--color-primary]/5 rounded-lg">
                  <span className="material-symbols-outlined text-5xl">
                    {faq.illustrationIcon}
                  </span>
                </div>
                <p className="text-[--color-dark-charcoal]/80 flex-1">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;