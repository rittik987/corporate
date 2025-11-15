// src/components/service/ServiceContent.tsx
'use client';

import { useState } from 'react';
import { Service, FAQ } from '@/types/services';
import { ServiceOverview } from './ServiceOverview';
import { ServiceProcess } from './ServiceProcess';
// Import other content components as you build them
// import { ServiceDocs } from './ServiceDocs'; 
// import { ServiceFaqs } from './ServiceFaqs';

interface Props {
  service: Service;
}

type Tab = 'overview' | 'process' | 'documents' | 'faqs';

export const ServiceContent = ({ service }: Props) => {
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  const tabs: { id: Tab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'process', label: 'Process & Timeline' },
    { id: 'documents', label: 'Documents' },
    { id: 'faqs', label: 'FAQs' },
  ];

  return (
    <div>
      {/* Tabs Navigation */}
      <div className="pb-3">
        <div className="flex overflow-x-auto border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 flex flex-col items-center justify-center border-b-[3px] px-4 pb-[13px] pt-4
                ${
                  activeTab === tab.id
                    ? 'border-primary text-dark-charcoal'
                    : 'border-transparent text-dark-charcoal/70 hover:text-dark-charcoal'
                }
              `}
            >
              <p className="text-sm font-bold leading-normal">{tab.label}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="py-8">
        {activeTab === 'overview' && (
          <ServiceOverview
            description={service.fullDescription}
            features={service.features}
          />
        )}
        {activeTab === 'process' && <ServiceProcess steps={service.process} />}
        {activeTab === 'documents' && (
          <div>
            <h3 className="font-heading text-xl font-bold text-dark-charcoal mb-6">
              Documents Required
            </h3>
            <div className="space-y-4">
              {service.documentsRequired && Array.isArray(service.documentsRequired) ? (
                service.documentsRequired.map((doc: string, index: number) => (
                  <div key={index} className="flex items-start gap-3 rounded-lg bg-background-light p-4">
                    <div className="flex-shrink-0 mt-1">
                      <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <p className="text-dark-charcoal">{doc}</p>
                  </div>
                ))
              ) : (
                <p className="text-dark-charcoal/70">No documents information available</p>
              )}
            </div>
          </div>
        )}
        {activeTab === 'faqs' && (
          <div>
            <h3 className="font-heading text-xl font-bold text-dark-charcoal mb-6">
              Frequently Asked Questions
            </h3>
            <div className="space-y-4">
              {service.faqs && Array.isArray(service.faqs) && service.faqs.length > 0 ? (
                service.faqs.map((faq: FAQ, index: number) => (
                  <div key={index} className="rounded-lg bg-background-light p-6">
                    <h4 className="font-semibold text-dark-charcoal mb-2 flex items-start gap-2">
                      <span className="text-primary font-bold">Q{index + 1}.</span>
                      {faq.question}
                    </h4>
                    <p className="text-dark-charcoal/80 ml-8">{faq.answer}</p>
                  </div>
                ))
              ) : (
                <p className="text-dark-charcoal/70">No FAQs available for this service</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};