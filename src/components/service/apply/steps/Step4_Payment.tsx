// src/components/service/apply/steps/Step4_Payment.tsx
"use client";

import { useApplication } from "@/contexts/ApplicationContext";
import { FormControls } from "../FormControls";
import { Input } from "../ui/Input";
import Image from "next/image";
import Link from "next/link";

export const Step4_Payment = () => {
  const { service } = useApplication();
  const serviceSlug = `?service=${service.slug}`;

  return (
    <>
      <div className="p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-center text-dark-charcoal">
          Step 4: Secure Payment
        </h1>
        <div className="mt-8 space-y-6">
          {/* Card Details */}
          <div className="space-y-4">
            <Input label="Card Number" placeholder="0000 0000 0000 0000" type="text" />
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="flex-1">
                <Input label="Expiry (MM/YY)" placeholder="MM/YY" type="text" />
              </div>
              <div className="flex-1">
                <Input label="CVC" placeholder="123" type="text" />
              </div>
            </div>
          </div>
          
          {/* Trust Badges */}
          <div className="flex items-center justify-between gap-4 py-2">
            <div className="flex items-center gap-3">
              <Image alt="Visa" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzV-1coENqV9Z06xL-haxIoZBVwBD-brEB0R-VxBfkzh8y_EoBylLMzoS7G0W1pVidY-M6p3tZUyaD3zEuGTueIY8hm02yXfW89MZRpYizrsZXvFcFPpvgxxPv7UMLCrqOCGRN19ecFDG1_gxdi2Oi7PsT9pXyLbOTR3GAnMGjncvFGM2QsLi264ggmKOIjX4ukOF7cmPfTX-agW-8aZTnyt_yjINa_-8uneNIraOA41MXTaw5BIaY581W_eYH73S6kQpp7DmCL0A" width={32} height={20} />
              <Image alt="Mastercard" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3QqIY8sT8wdR-mFovXxsHAYQ1CLNnyXmptBqLwckhMpxRD48-oTfGVHanSu11C9VkHiL4UTKVx13SGjIsuZPpenM2A9SspSxU9HLNWVESMiB1jEteHi4VVsQ4Lov_1iS_7XLR4gt6s9_eMVWf2fziybj5QpRVDci0ilYgANWF8D-rVGYFWo7UaSUq_mmBGyfoy6r06qlYk3WMUToX56o4_8xCeSom1vFChQDWzop6KtgazjfaFgIUEifeuY7kvG-2OgJEDsAEIoc" width={32} height={20} />
              <Image alt="Amex" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuTnUARpOaZ5CqoVmBPwfyJVuhnMe8bgrhd4DQxzaHDk5EBWJAXNQ5TNmHKpQQhJebN0wuw2tcqDvifcukNOmsUUA4zTkEguqo1zYeUyDpMU8pws6bJUW5_lfgz8Vu-B1Riy3wjbJ2M53pBor1UnInXE2GZfaDRGVWIDX8J4xzZQWaoGiOO1CWv-K_3EdweiUFuI_HbNdeI3FZkooWMkRzoXrh1UBHap1jl7SWsIPmnuR9DPh_jy28bqmHk4idxXaPqBw5dI48xLI" width={32} height={20} />
            </div>
            <div className="flex items-center gap-1.5 text-dark-charcoal/70">
              <span className="material-symbols-outlined text-base">lock</span>
              <p className="text-xs font-medium">Secured by SSL</p>
            </div>
          </div>
          
          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative bg-white px-3">
              <p className="text-xs font-medium text-dark-charcoal/70">
                Other Payment Options
              </p>
            </div>
          </div>
          
          {/* Other Options */}
          <div className="flex gap-3">
            <button className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-300 h-11 px-4 text-sm font-medium hover:bg-background-light transition-colors">
              <Image alt="UPI" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQpPT-S8nIcceuPAAIai3QSJRyvMOAezEF83oHbnMucCPvpR0qsPOpXBnBOE4aV84w-JS9VwoGK6Z-sHKxBaaPkqX3HGXlDdo-tYIz7O0UTXTs77jVC-wli1unf0HS6GJqjeV4qZ5Ijp12pnVFT0RH3067ZT5qmmfDXrnKYfMDX9Av_TwvhkfP2HyowTaiB97jqGNnVwD1hDYyIUby0XUdtxxgAf6QLEdj_hYXM4kZzbge2xSP94HGrd1-mEGpS_8cbksNc-T6mHY" width={20} height={20} />
              UPI
            </button>
            <button className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-300 h-11 px-4 text-sm font-medium hover:bg-background-light transition-colors">
              <span className="material-symbols-outlined text-lg">account_balance</span>
              Netbanking
            </button>
          </div>
        </div>
      </div>
      
      {/* Footer with CTAs */}
      <div className="flex items-center justify-between bg-background-light p-4 md:p-6 rounded-b-xl border-t border-gray-200">
        <Link 
          href={`/services/apply/step3-review${serviceSlug}`}
          className="flex h-12 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-4 text-sm font-bold text-dark-charcoal/70 hover:bg-gray-200 transition-colors"
        >
          <span className="material-symbols-outlined text-lg">arrow_back</span>
          <span className="truncate">Back</span>
        </Link>
        <Link 
          href={`/services/apply/step5-confirmation${serviceSlug}`}
          className="flex h-12 min-w-[120px] max-w-sm flex-1 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg bg-primary px-4 text-base font-bold text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary/90"
        >
          <span className="material-symbols-outlined text-lg">lock</span>
          <span className="truncate">
            Pay ₹{service.price.total.toLocaleString('en-IN')}
          </span>
        </Link>
      </div>
    </>
  );
};