import React from 'react';
import Image from 'next/image';

const HeroSection: React.FC = () => {
  return (
    <section className="relative py-20 lg:py-24 bg-background-light overflow-hidden">
      <div className="absolute inset-0 bg-blueprint-grid"></div>
      <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full filter blur-3xl opacity-50 z-0"></div>
      <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-secondary-accent/5 rounded-full filter blur-3xl opacity-50 z-0"></div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="flex flex-col gap-8 text-center lg:text-left relative z-20">
            <h1 className="text-4xl lg:text-6xl font-heading font-bold text-dark-charcoal leading-tight relative z-10">
              Simplifying Your Business Compliance
            </h1>
            <p className="text-lg text-dark-charcoal/80 max-w-xl lg:max-w-none mx-auto lg:mx-0">
              Your trusted partner for seamless business registrations, tax filings, and legal compliance in India.
            </p>

            {/* Search Bar */}
            <label className="flex flex-col min-w-40 h-16 w-full max-w-lg mx-auto lg:mx-0">
              <div className="flex w-full flex-1 items-stretch rounded-lg h-full shadow-lg bg-white">
                <div className="text-primary/70 flex items-center justify-center pl-4">
                  <span className="material-symbols-outlined">search</span>
                </div>
                <input
                  className="flex w-full min-w-0 flex-1 resize-none overflow-hidden text-dark-charcoal focus:outline-0 focus:ring-0 border-none bg-white h-full placeholder:text-dark-charcoal/50 px-2 text-base font-normal leading-normal"
                  placeholder="Search for services like GST, Trademark..."
                />
                <div className="flex items-center justify-center pr-2">
                  <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold hover:bg-primary/90 transition-colors">
                    <span className="truncate">Search</span>
                  </button>
                </div>
              </div>
            </label>

            {/* Trust Badges */}
            <div className="mt-4">
              <p className="text-sm text-dark-charcoal/60 mb-2">
                Trusted by leading companies
              </p>
              <div className="flex justify-center lg:justify-start items-center gap-6 grayscale opacity-60">
                <Image
                  alt="Google Logo"
                  className="h-6 w-auto"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAN8dE2GFm4XuT_BTrQpO_66Nb7cq1x38JnoyYSSQ3oTabHdSC7Tis4MbHP_jM_IJ2MkWdzhSY-GSWrAPWu4BWxCOdArU4KLZ9gk7KHcMz-eoP7py__t9h6k-LIhZ3TaNIy9urx0FBR86E41pw1RO6A44ZX5b1FhrpsjMeKju5Vqc1u_TDU768GhpEtKrcIE89kxUqZMsM88e9BagTNmg9fu4BRb3FPZMtlKXQK8lmpUcQOtV0gzR1tZRwJCgjyQXFcN534VEm9sfA"
                  width={100}
                  height={24}
                />
                <Image
                  alt="Microsoft Logo"
                  className="h-6 w-auto"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdebK8tFRlAH98883ugPgIChKc99J69AyTUAZyfU-zdpcR87AR80oCWAKtSRHh1CW5TCu-UvjPA2dOb4KFEZ0TY1sTNwFyGBteLt-F7nRWYqo8Kkvw-_9Ev-BABhYgWTkuptvssKT0ujSJZHJ3L4ArihAsTwjfVODtKdAshlcQ2glvwPFJ5lEutAk3onHz0KdhhCwqPhh-0CiRsx3i0tMYijNjAYhL34PBOufuclgEcpgryGQQo_TpmblxWYrbwkbxMGu_8KPiges"
                  width={100}
                  height={24}
                />
                <Image
                  alt="Amazon Logo"
                  className="h-6 w-auto"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB36VtcqeUftXWSn9Z7ee_u6lukmLNbTpSJVNE_WPRYVf5G43NANFX-h3FYF-R9ETIny_jFRUG7xIqzaatl_oxme5mD9ZLw0wHBvfBGRe9KkEZzj1hZoVKKJnS-naaQNfPe_bg-WnVSjr2l2SNcOGJGe7leKsao6C5TPelU1Uap9b1FZwBFlZiWzQVNmAVosmgYEpAtj7RBuzwHlcqLeNTjo3o98ty5q9URu01B8yoKDTJfioF9eg-QwId-PFFlvVkI_myBdLiIkbY"
                  width={100}
                  height={24}
                />
                <Image
                  alt="PayPal Logo"
                  className="h-6 w-auto"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIsITTYdO3Ys1Afn5HSjrdIlVkJZfwUNd2wOn8m6T4WjIPD2NrRhO2AyjWOQ24cxej9RNUrdnm2-JlWxLY_CxNawJCZhPlW7VqQWZClHBSLZfzK8kBOGnDqMi7b-zaQBRCxoSngqvFI3j5i5bSBtMSXXaWhalCZNqdwjoabJDgoNcMKZxB8S4SC1BeB60YQ1jUj-HZjT_NLfCF2LnkyqArg87wdHi_ahveKkP-pecReQc0rInzp51yXgIDKP4Doj928E2l7J2BPSw"
                  width={100}
                  height={24}
                />
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center lg:justify-end items-center h-[400px] lg:h-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
            <div className="relative w-full h-full max-w-lg lg:max-w-none">
              <div className="absolute w-full h-full clip-hero-polygon overflow-hidden shadow-2xl">
                <Image
                  alt="Confident business professional in a modern office"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAaVEBzZ4LY7q7o-mzMIh6Fghf_T0rGchZ8Layp8-tXr2o-b4vzj75nTtFt_yvUgPiv47d8hJyI3UugpZjIL-f1k0pCTh9ooPL5sw7Yy-ahYD5LqC_EdGz6vA6GK4TwfAQHRkcaPnT-r8rsplYMVKvVu9dD00fzWVH0jrCQKsHCb1uEX96vG3i0-NKuLgjU4qlwfKzS6tzW4SNtzkX1izSK1jTY2EE6H4hGdmdKhf4cPeWe0FMWSOmk8KXKk_kVDnlct5UOyQwADU"
                  fill
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;