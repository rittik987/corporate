import React from 'react';

const PromoBanner: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-primary text-white relative">
      <div className="absolute inset-0 bg-teal-grid"></div>
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/10 rounded-lg p-8 flex flex-col items-start gap-4">
            <h3 className="text-2xl font-bold font-heading">
              Get Your GST Registration in 3 Days
            </h3>
            <p className="text-white/80">
              Fast-track your Goods and Services Tax registration with our expert assistance. We handle all the paperwork so you can focus on your business.
            </p>
            <button className="mt-auto flex cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-white text-primary text-base font-bold hover:bg-white/90 transition-colors">
              <span>Learn More</span>
            </button>
          </div>
          <div className="bg-white/10 rounded-lg p-8 flex flex-col items-start gap-4">
            <h3 className="text-2xl font-bold font-heading">
              Register Your Business with Udyam
            </h3>
            <p className="text-white/80">
              Officially register as an MSME and unlock government benefits, subsidies, and schemes with a seamless Udyam registration process.
            </p>
            <button className="mt-auto flex cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-white text-primary text-base font-bold hover:bg-white/90 transition-colors">
              <span>Get Started</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;