import { ArrowRight } from 'lucide-react';
import { BRAND_ASSETS, type ProductVariant } from '../data/catalog';
import { formatBdt } from '../utils/pricing';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  selectedVariant: ProductVariant;
  onScrollToOrder: () => void;
  onScrollToProducts: () => void;
}

/**
 * Advertising-style hero section inspired directly by the moodboard:
 * oversized mustard-gold surface, bold slanted Bengali display headline,
 * dominant jar + brass spoon photograph, and slim woven gamcha edge border.
 */
export function HeroSection({
  selectedVariant,
  onScrollToOrder,
  onScrollToProducts,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-label="KhatiGhee প্রধান পরিচিতি"
      className="relative overflow-hidden bg-[#D9A441]"
    >
      {/* Subtle vertical gamcha weave strip on right edge (desktop) echoing moodboard UI */}
      <div
        aria-hidden="true"
        className="gamcha-edge hidden lg:block absolute top-0 right-0 bottom-0 w-3 z-20 opacity-90"
      />

      <div className="relative mx-auto max-w-[1440px]">
        {/* Full-bleed commercial hero photograph positioned behind right side on desktop */}
        <div className="hidden lg:block absolute inset-0">
          <SmartImage
            src={BRAND_ASSETS.heroComposition}
            alt="KhatiGhee খাঁটি গাওয়া ঘিয়ের কাচের জার এবং কাঁসার বাটিতে গলানো সোনালি ঘি"
            className="h-full w-full object-cover object-right"
            eager
            fallbackLabel="KhatiGhee খাঁটি গাওয়া ঘি"
          />
          {/* Controlled left-side mustard scrim to ensure crisp headline contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#D9A441] via-[#D9A441]/92 to-transparent w-[62%]"
          />
        </div>

        {/* Desktop & Tablet Editorial Composition */}
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-7 pb-5 sm:pt-10 sm:pb-8 lg:py-20 xl:py-24 lg:min-h-[640px] flex flex-col justify-center">
          <div className="max-w-[560px]">
            <p className="text-[14px] sm:text-[15px] font-semibold tracking-wide text-[#193B2B] mb-2.5 sm:mb-3">
              KhatiGhee · খাঁটি গাওয়া ঘি
            </p>

            <h1 className="font-display font-extrabold text-[#193B2B] leading-[1.03] tracking-[-0.02em] text-[clamp(3rem,7.2vw,5.75rem)] hero-slant origin-left">
              এক চামচেই
              <br />
              স্বাদের বদল!
            </h1>

            {/* Subtle terracotta brushstroke underline echoing moodboard */}
            <svg
              viewBox="0 0 240 16"
              fill="none"
              aria-hidden="true"
              className="mt-2 mb-4 sm:mb-6 w-44 sm:w-60 h-4 text-[#A13D2D]"
            >
              <path
                d="M4 11C62 4 152 3 236 8"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>

            <p className="text-[17px] sm:text-[20px] leading-[1.52] sm:leading-[1.55] font-medium text-[#1C2B22] max-w-[46ch]">
              গরম ভাত থেকে প্রিয় পোলাও, প্রতিটি খাবারে যোগ করুন ঘিয়ের অনন্য স্বাদ ও সুবাস।
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={onScrollToOrder}
                className="inline-flex items-center justify-center gap-2.5 h-12 sm:h-13 px-6 sm:px-8 bg-[#193B2B] text-[#FAF6ED] text-[16px] sm:text-[17px] font-semibold transition-colors duration-150 hover:bg-[#112A1E] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#193B2B] focus-visible:outline-offset-2 whitespace-nowrap shrink-0"
              >
                <span>এখনই অর্ডার করুন</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onScrollToProducts}
                className="inline-flex items-center min-h-[44px] py-1 text-[15px] sm:text-[16px] font-semibold text-[#193B2B] cursor-pointer whitespace-nowrap shrink-0 group"
              >
                <span className="border-b-2 border-[#193B2B]/55 pb-0.5 group-hover:border-[#193B2B] transition-colors">
                  ওজন ও মূল্য দেখুন
                </span>
              </button>
            </div>

            {/* Quiet unboxed purchase preview line */}
            <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px] sm:text-[14px] font-medium text-[#193B2B]/90 tabular-nums">
              <span>{selectedVariant.weightLabel} জার</span>
              <span aria-hidden="true">·</span>
              <span>{formatBdt(selectedVariant.price)} (নমুনা মূল্য)</span>
              <span aria-hidden="true">·</span>
              <span>ক্যাশ অন ডেলিভারি</span>
            </div>
          </div>
        </div>

        {/* Mobile Full-Width Hero Photograph with seamless top blend */}
        <div className="relative lg:hidden w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden">
          <SmartImage
            src={BRAND_ASSETS.heroComposition}
            alt="KhatiGhee খাঁটি গাওয়া ঘিয়ের কাচের জার এবং কাঁসার বাটিতে গলানো সোনালি ঘি"
            className="h-full w-full object-cover object-[78%_50%]"
            eager
            fallbackLabel="KhatiGhee খাঁটি গাওয়া ঘি"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#D9A441] via-[#D9A441]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="gamcha-edge absolute top-0 right-0 bottom-0 w-2 opacity-90"
          />
        </div>
      </div>
    </section>
  );
}
