'use client';

import React, { useState } from 'react';
import ServiceCard from '@/components/features/ServiceCard';
import MilestoneButton from '@/components/features/MilestoneButton';
import { Service, Category } from '@/types';

const ServicesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories: Category[] = [
    { id: 'all', name: 'All Solutions', icon: 'grid_view' },
    { id: 'registrations', name: 'Registrations', icon: 'app_registration' },
    { id: 'tax', name: 'Tax & GST', icon: 'receipt_long' },
    { id: 'compliance', name: 'Compliance', icon: 'task_alt' },
    { id: 'ip', name: 'Intellectual Property', icon: 'workspace_premium' },
    { id: 'advisory', name: 'Advisory', icon: 'corporate_fare' }
  ];

  const services: Service[] = [
    {
      id: '1',
      title: 'Company Registration',
      description: 'Establish your business legally with expert guidance.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBG5zvWRmMpK9PmYwRccN2-IqyjSu6_yuGJu2h145h9NbypEoluGeq_um8HkTt2a60HQHYBZUus84sQo7D5TxceUKTfQziyUq8j1JpeJuP1iWgmDVqOlACcRBmPTZm0NNZfhhdLYSDyK1rins90HvPOQHXDM2SRLdZ7UQe1A7W4XZMhuQiGBrLQLW1Bl8rx93pfw8fsV2CaIOaMygBybGsz--V2RNbFBOmUJQDhP-1Somka_SfzmClk4KybUCL1-yVzgc81_EGONxo',
      categories: ['registrations', 'all']
    },
    {
      id: '2',
      title: 'GST Filing Solutions',
      description: 'Ensure accurate and timely GST compliance.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9rE1u73wWRKpNXPwAOujQZ6q8QY1WfewadJqZh1XOGGlgcfgR2Kt-j9ZgweNulI9YwA3DuB6Q1m_Ihce6UHOtU-_-3DrwI1_2-xLWtAaSWh7MDnkuycKnQ3ZAW6dGWzuEdS8fLOSMWtlvUy9sQIgClsA0JDz1nR3onEMag7-4u7zgduK_FaSdXyvwO1IWiFxT9n3ziB0bx4dnoMtPONbKauEmcgj3iogTVxezbuTZIEPJ4HdPa7jAVEhH_kor1nWEXMUOgaCBbT4',
      categories: ['tax', 'all']
    },
    {
      id: '3',
      title: 'Trademark Protection',
      description: 'Protect your brand identity and intellectual property.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXDPn-4sFvy19_fCDL4kxVdmtOgl5sOMym_RygxaXrKxQI7ehrYE6djRxWB4emPUe7ifaIfak6L6CviIaJJxpvbTLTuBO0nj9SW6E1UnEno4_Y549UtHuixeRpIJHvBXENWw-z1vJmOiU3O264luC2R0zpFR5D8wgCopzHyGb2Y8PkUhz-WQHUyerqbbvM71fWE5XZba3_cf3IxodgPOFgHw3-VDlL5WoKLeMA1aFCBVQ8i_OJtg3dgcui7Yxlzuqvj81Tm0OB0yM',
      categories: ['ip', 'all']
    },
    {
      id: '4',
      title: 'Annual Compliance',
      description: 'Stay compliant with all regulatory filings.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBclP-2aa5vqA_9xiFhBJCPIb_FIOyo89a0jCSY-WfIh0gJe7ymkv37W717_xqC1ppIwBgKjA7uItn1Xz5GH3om-aueLZ9y_GwaCq9Dc6waHYc3QJib-EKHSBhhyGRTlrtmDMpulMtDSF2taC5WBUkZy6PRN3RNBf1TdShrJOaemt8nTngEnpiNyMkGGeiizTpUNiWgGZt8N7prTGgSEie6DrYsLOZMFhMkT6x_2kT27uuxeZ25ssK94H0GuYL2ZpfsYWbU2vHM62o',
      categories: ['compliance', 'all']
    },
    {
      id: '5',
      title: 'Udyam & MSME',
      description: 'Unlock government benefits by registering.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDL8lBOoJBw02QhTeqVATStAeQH2rrKnr34Kkty1fVMhasG7WpmarrbjIOfr7bTpibyOoHsX_AgR163V5rfLTyUAmon7tywcd9tuHYwwxDI5h5-2PsZCt7VoYtAKbOKWxbTBRBa0gaGErB3EJGYGW-9OeGcr6qaABLQ5kjZ5PNN8tjO421NH--l1Vcx5qB8VblIKFosZ7E_ExVSBGHzLchOAgUpsTWZaIx0Qz4rvY16qb5mKMH-T3R5HkXULO1qXFGfYnUUWYfdtZ8',
      categories: ['registrations', 'all', 'advisory']
    },
    {
      id: '6',
      title: 'IEC Registration',
      description: 'Facilitate your global trade swiftly.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACsx6pN5D11qhPdbSJX5pyxZgFomfTEbTSurtjJ35l98icU11lXcHUWCz8qVBM1wGVCHhAN6_w1OWJPQAXa4hTZXq5t2CkQGAlw5aTqsQ_cNfMhYouKnkyt7HLwaxbFALLNUjRBGjCmUWbsjngEvQdhukWzcFGXpc3d4uu-AOqtSM3vPJk5R_vCezqItO5M_okDmca-vFcgEcclwLFOncahJQ0Pxw5Nq6bUzLTww2DWIxBGf04M4kmIJ3JsJwutD323M_DGmDF8mQ',
      categories: ['registrations', 'all']
    },
    {
      id: '7',
      title: 'Patent Your Innovation',
      description: 'Protect your groundbreaking inventions.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeIpWx-QmK9HYsjND3BqtmCKtv1qj929E_iAuWkJ0Mzi-8z0XqSTEgic2q_--EWqCVFB8JMXv0nSBLgtrs13rBvTVMxQtikM5wTTQqP2piRFkqbmqvwkFiAzXmOH7SRDROEMT6eHuVjDlc-7KFvp-AaRMQLybXFMP25eVoXkUTknwoOVYG-Kcnvxxb_F7mtzpe4rnYcyPbT0rURH02jEIp4859mNGZIcSEcsK2O6vWVeX74x8iOdLiYfKrkcHorx54NWU9goYAy-c',
      categories: ['ip', 'all']
    },
    {
      id: '8',
      title: 'Audit & Assurance Services',
      description: 'Ensure financial integrity and compliance.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcIK10B18i0cgvwVDrNH5o-ZT8he-sox7BeYwMA94ob4_PfHIivYrEAomwpGqgf7TvmMNRVaDNsin8TfGaa9Bt4ETNNvgXRYz6xwqER3oWkW1e9Ql-M9uYSwm52n1Wx1Ym-3zzQHHoXmMRIVuF3iefh1qX4BO6IZNkSQ105d45Ga0wRDJ07loKPR9VB3MQsLY8SRNAqScVcM0PnsyxZ90KCtJD7-LaRaVGwTeEnEhVfVlphD9G4V-9Nik6KJGdpuRCGEjPH8X7QXU',
      categories: ['advisory', 'all']
    }
  ];

  const filteredServices = services.filter((service) =>
    activeCategory === 'all' ? true : service.categories.includes(activeCategory)
  );

  return (
    <section className="py-20 lg:py-24 bg-background-light relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <svg className="absolute w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          <path
            d="M10 10 L 20 10 L 20 20"
            fill="none"
            stroke="var(--color-primary)"
            strokeDasharray="2,2"
            strokeWidth="0.2"
          />
          <circle
            cx="10"
            cy="10"
            fill="var(--color-primary)"
            r="0.8"
            stroke="var(--color-primary)"
            strokeWidth="0.2"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col gap-4 text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-dark-charcoal">
            Guided Solution Pathway
          </h2>
          <p className="text-lg text-dark-charcoal/80">
            Follow our step-by-step guidance to find the perfect compliance services for your
            business journey.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center lg:justify-between items-stretch gap-4 md:gap-6 mb-12">
          {categories.map((category) => (
            <MilestoneButton
              key={category.id}
              category={category}
              isActive={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
            />
          ))}
        </div>

        {/* Services Grid */}
        <div
          className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 transition-all duration-500 ease-in-out"
          style={{
            opacity: 1,
            transform: 'scale(1)'
          }}
        >
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;