import { BRAND_ASSETS } from '../data/catalog';
import { SmartImage } from './SmartImage';

/**
 * Editorial food photography showcase on the forest-green brand canvas.
 * Presents five distinct Bengali dishes without tabs, cards, or decorative chrome.
 */
export function FoodShowcaseSection() {
  return (
    <section
      id="dishes"
      aria-labelledby="dishes-heading"
      className="bg-[#193B2B] text-[#FAF6ED] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading + Single Short Supporting Sentence */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end mb-12 lg:mb-14">
          <h2
            id="dishes-heading"
            className="lg:col-span-7 font-display font-bold text-[#FAF6ED] text-[clamp(2.35rem,5vw,3.9rem)] leading-[1.06] tracking-[-0.015em]"
          >
            প্রিয় খাবার,
            <br />
            আরও বেশি সুস্বাদু।
          </h2>
          <p className="lg:col-span-5 text-[16.5px] sm:text-[18px] leading-[1.6] text-[#EDE2CE]/90 lg:pb-2 max-w-[40ch] lg:justify-self-end">
            এক চামচ খাঁটি গাওয়া ঘি-ই প্রতিটি ঘরোয়া খাবারকে করে তোলে সুবাসিত ও স্মরণীয়।
          </p>
        </div>

        {/* Row 1: Asymmetric Lead Pair — Khichuri (8 cols) + Gorom Bhat (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-start">
          <figure className="lg:col-span-8">
            <div className="w-full h-[260px] sm:h-[380px] lg:h-[460px] overflow-hidden bg-[#112A1E]">
              <SmartImage
                src={BRAND_ASSETS.editorialKhichuriPour}
                alt="গরম ভুনা খিচুড়ির ওপর কাঁসার চামচ দিয়ে গলানো সোনালি ঘি ঢালা হচ্ছে"
                objectPosition="72% 52%"
                className="h-full w-full object-cover"
                fallbackLabel="খিচুড়ি"
              />
            </div>
            <figcaption className="mt-3.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className="font-display font-bold text-[22px] text-[#FAF6ED] leading-snug">
                খিচুড়ি
              </span>
              <span className="text-[14.5px] text-[#EDE2CE]/80">
                বেরেস্তা ও গরম ভুনা খিচুড়িতে সোনালি ঘিয়ের সুবাস
              </span>
            </figcaption>
          </figure>

          <figure className="lg:col-span-4">
            <div className="w-full h-[280px] sm:h-[380px] lg:h-[460px] overflow-hidden bg-[#112A1E]">
              <SmartImage
                src={BRAND_ASSETS.dishGoromBhat}
                alt="ধোঁয়া ওঠা গরম সাদা ভাতের মাঝে গলে যাওয়া সোনালি ঘি, লবণ ও কাঁচামরিচ"
                objectPosition="50% 55%"
                className="h-full w-full object-cover"
                fallbackLabel="গরম ভাত"
              />
            </div>
            <figcaption className="mt-3.5 space-y-0.5">
              <span className="block font-display font-bold text-[22px] text-[#FAF6ED] leading-snug">
                গরম ভাত
              </span>
              <span className="block text-[14.5px] text-[#EDE2CE]/80">
                সাদা ভাত, এক চিমটি লবণ ও কাঁচামরিচে
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Row 2: Three Distinct Editorial Dishes — Pulao, Paratha, Payesh */}
        <div className="mt-12 lg:mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-7 items-start">
          <figure>
            <div className="w-full aspect-[4/3] overflow-hidden bg-[#112A1E]">
              <SmartImage
                src={BRAND_ASSETS.dishShahiPulao}
                alt="কাঁসার বাটিতে বেরেস্তা, কাজু ও কিশমিশসহ সুবাসিত শাহী পোলাও"
                objectPosition="50% 55%"
                className="h-full w-full object-cover"
                fallbackLabel="পোলাও"
              />
            </div>
            <figcaption className="mt-3.5 space-y-0.5">
              <span className="block font-display font-bold text-[21px] text-[#FAF6ED] leading-snug">
                পোলাও
              </span>
              <span className="block text-[14.5px] text-[#EDE2CE]/80">
                ঝরঝরে শাহী পোলাও ও উৎসবের পাতে
              </span>
            </figcaption>
          </figure>

          <figure>
            <div className="w-full aspect-[4/3] overflow-hidden bg-[#112A1E]">
              <SmartImage
                src={BRAND_ASSETS.dishFlakyParatha}
                alt="ঘি মাখানো মচমচে ভাঁজ করা গরম পরোটার স্তূপ ও চামচে সোনালি ঘি"
                objectPosition="50% 55%"
                className="h-full w-full object-cover"
                fallbackLabel="পরোটা"
              />
            </div>
            <figcaption className="mt-3.5 space-y-0.5">
              <span className="block font-display font-bold text-[21px] text-[#FAF6ED] leading-snug">
                পরোটা
              </span>
              <span className="block text-[14.5px] text-[#EDE2CE]/80">
                সকালের নাশতায় মচমচে পরোটায় হালকা ঘি
              </span>
            </figcaption>
          </figure>

          <figure>
            <div className="w-full aspect-[4/3] overflow-hidden bg-[#112A1E]">
              <SmartImage
                src={BRAND_ASSETS.dishCreamyPayesh}
                alt="মাটির বাটিতে ঘিয়ের আভাসহ পেস্তা ও এলাচে সাজানো ঘন পায়েস"
                objectPosition="50% 55%"
                className="h-full w-full object-cover"
                fallbackLabel="পায়েস"
              />
            </div>
            <figcaption className="mt-3.5 space-y-0.5">
              <span className="block font-display font-bold text-[21px] text-[#FAF6ED] leading-snug">
                পায়েস
              </span>
              <span className="block text-[14.5px] text-[#EDE2CE]/80">
                ঘন মিষ্টান্নে ঘরোয়া সুবাসের শেষ ছোঁয়া
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
