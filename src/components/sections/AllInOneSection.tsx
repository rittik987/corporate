import React from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';

const AllInOneSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-geometric-pattern relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="relative order-2 lg:order-1">
            <div className="bg-white p-8 rounded-xl shadow-lg relative z-10">
              <h3 className="text-3xl font-bold font-heading text-dark-charcoal">
                All-in-One Compliance Suite
              </h3>
              <p className="mt-4 text-dark-charcoal/80">
                From initial registration to annual filings, manage all your business compliance
                needs in one place. Our integrated platform simplifies everything, giving you more
                time to focus on growth.
              </p>
              <Button
                variant="primary"
                size="lg"
                icon={<span className="material-symbols-outlined">arrow_forward</span>}
                iconPosition="right"
                className="mt-8 w-full sm:w-auto"
              >
                Get Started Now
              </Button>
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 z-0 hidden lg:block">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqRvSl2BOikffbrQUFFD-VQkDr6RU_O34rr5eba48iHd4VvRXZpvZ66U17x8REeDFzH8bTu4AeOsMXaNIfkar-1ljvQzYOvazgVaHMWs2Gw8DLUXU-435-PUGAkawfrJCPBjjjOF3ZTSJXk0N2qGVRXf2HSeCzXeZx4BsKSudfBggpixY0fdh25gE2sFBJc8_398tA6XNSYZ0qLfFQ66JCdXxKSp3PpZj3O6EpypR9KyoZbbBgkkfoyuL-aYvAzfwVx0xky_s6cRU"
                alt="Happy entrepreneur reviewing documents"
                fill
                className="object-cover rounded-lg shadow-md border-4 border-white"
              />
            </div>
          </div>

          {/* Image */}
          <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg h-[300px] lg:h-[400px]">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOqLRh2__0nqQ9RI3XBioItBUr2gcw2cg0JRE6EpM0oQV8OXEjNCZvQJKHXjC9NupRnBC777VUO-HYoH45tfyMpEtE5Ej-41kBfKk6-swL_sexsC13UoH1u5VdKJvJ7pvKWoX6GfuxJ74D-Y6bn01OpdnwX3gLLMCsIJbjUATl7KZ6QQSmQw1aaHCypW4VPyzoxBtEQNudD24VuJVLrNQXJc9TflSsExKNCe_3uMeDNQ9_ulg7FJiKqnc5IjHA3kFjYCNgv80_vJw"
                alt="Integrated dashboard showing compliance metrics"
                fill
                className="object-contain rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AllInOneSection;