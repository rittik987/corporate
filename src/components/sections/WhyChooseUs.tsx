import React from 'react';
import Image from 'next/image';
import Card from '@/components/ui/Card';

const WhyChooseSection: React.FC = () => {
  const features = [
    {
      title: 'Unmatched Expertise',
      description: "Leverage our team's deep knowledge and experience for all your business compliance needs.",
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2DXIFW8F0Wffzk1UxO8QyLanNM_OZ9aHtyTq6zcBHVeq3MRrLsMdvXcjltk0GJlSdih1KeBg0J_D575OE2JVb7bIeBjFCs80HPWWwlX4YtBiYHLTOVrjSCkEuVoWFwCxZuPH5Q6FHpYKTUpEgsvzMYrtDlp2eki37uwuPQ4tEuWfWIQjTiRq-JJ06LAjlb6izrKbXfpupVGV1cF8Jbs18JFbKUXsgfQAmVq-QMJiDenxxcXCJ4ysp8VhqUtfyN92JFDxn8rpuyPs',
      borderColor: 'primary' as const,
      bgPosition: '-top-10 -left-10'
    },
    {
      title: 'Crystal-Clear Pricing',
      description: 'Enjoy full transparency with no hidden fees, just straightforward and honest costs.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAft6_DGlFvnwnh8Fhir2l8XSDecJPInUvhN7aWgZ7PX4QH6CNalILBHFLeHuM759HVcrNpfVSbdPJ5Zb8zB3Di6ytkPfaBPMhVBIlsFgw-tMXPGwLG8AcdCbFpIa6nMuSBFmiLqC6kWXrDQQ8IAhU8uZDwWtyImuLvGZd5vWk3ZR7L4ZBgi_7Rx5nmUJ4aBGUl7pnL_zNGmkHTFEn9gjgKVycscFAo5fpLHBgMHxuAxf_VY_paJ8Yg6eEhEFodEo5n0exC5418130',
      borderColor: 'secondary' as const,
      bgPosition: '-bottom-10 -right-10'
    },
    {
      title: 'Streamlined Operations',
      description: 'Experience a seamless and efficient process, making compliance hassle-free.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQ-vdwnLmieCPlCHLtcg5flJQamjwg0VaVvcsHbjQ5jansf1uQzJkfVV7I4qX2y5F0P_3vPDDz4oRxUxMsjYfysejJ2M8Ll48kdnI_gpAyC4taEXGsK15628urNIiusLn3d4f99HkMeD7qZhGoHLOf17iuaDGDsPEtNJUckLewdJjFjxK0Hu2xDGZ1_R9uICdTeLjviSgQ5yMAOr45L0bdtKgde0Kl7abT3hSjuDXWovi02ouXklacPUbOfwbS8EtBgb53hRXc8TE',
      borderColor: 'primary' as const,
      bgPosition: '-top-10 -right-10'
    }
  ];

  return (
    <section className="py-20 lg:py-24 bg-background-light relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="flex flex-col gap-4 text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-dark-charcoal">
            Why Choose Corporatesathi?
          </h2>
          <p className="text-lg text-dark-charcoal/80">
            We are committed to empowering your business with clarity, efficiency, and expert support.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`relative flex flex-col items-center p-8 bg-white rounded-xl shadow-lg border-b-4 ${
                feature.borderColor === 'primary' ? 'border-primary' : 'border-secondary-accent'
              } overflow-hidden group hover:shadow-xl transition-all duration-300`}
            >
              <div
                className={`absolute ${feature.bgPosition} w-32 h-32 ${
                  feature.borderColor === 'primary' ? 'bg-primary/10' : 'bg-secondary-accent/10'
                } rounded-full group-hover:scale-110 transition-transform duration-300`}
              />
              <div className="relative w-24 h-24 mb-6">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col gap-2 text-center relative z-10">
                <h3 className="text-dark-charcoal text-2xl font-bold font-heading">
                  {feature.title}
                </h3>
                <p className="text-dark-charcoal/70 text-base">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;