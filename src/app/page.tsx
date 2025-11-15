import HeroSection from '@/components/sections/HeroSections';
import WhyChooseSection from '@/components/sections/WhyChooseUs';
import ServicesSection from '@/components/sections/ServicesSection';
import AllInOneSection from '@/components/sections/AllInOneSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FAQSection from '@/components/sections/FAQSection';
import CTASection from '@/components/sections/CTASection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <WhyChooseSection />
      <ServicesSection />
      <AllInOneSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}