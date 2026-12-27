import { BRAND_ASSETS, ORIGIN_STORY_STEPS } from '../data/catalog';
import { SmartImage } from './SmartImage';

/**
 * Clean, warm-beige editorial origin & preparation section.
 * Balances three concise preparation steps against documentary process photography.
 */
export function OriginSection() {
  return (
    <section
      id="origin"
      aria-labelledby="origin-heading"
      className="scroll-mt-16 md:scroll-mt-[72px] bg-[#EDE2CE] py-16 sm:py-20 lg:py-24 border-t border-[#193B2B]/10"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Expressive Headline, Short Intro, 3 Concise Steps */}
          <div className="lg:col-span-6">
            <h2
              id="origin-heading"
              className="font-display font-bold text-[#193B2B] text-[clamp(2.15rem,4.5vw,3.45rem)] leading-[1.08] tracking-[-0.015em]"
            >
              স্বাদে ঐতিহ্য,
              <br />
              তৈরিতে যত্ন।
            </h2>

            <p className="mt-4 text-[17px] leading-[1.65] text-[#2F3F36] max-w-[46ch]">
              ভালো ঘি মানেই ধীরস্থির প্রস্তুত প্রণালী। পরিষ্কার পরিবেশ ও হালকা আঁচে জ্বাল দিয়েই
              ধরে রাখা হয় ঘিয়ের স্বাভাবিক দানাদার ভাব ও সুবাস।
            </p>

            <ol className="mt-9 divide-y divide-[#193B2B]/18 border-y border-[#193B2B]/18">
              {ORIGIN_STORY_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="py-5 grid grid-cols-[40px_1fr] gap-4 items-start"
                >
                  <span className="font-display font-bold text-[19px] text-[#A13D2D] tabular-nums leading-snug">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-[18px] font-bold text-[#193B2B] leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-[1.62] text-[#3A4A40] max-w-[48ch]">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Column: Authentic Preparation-Process Photography */}
          <figure className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#193B2B]">
              <SmartImage
                src={BRAND_ASSETS.originPreparation}
                alt="মাটির চুলায় পিতলের হাঁড়িতে ধীর আঁচে খাঁটি গাওয়া ঘি জ্বাল দেওয়ার দৃশ্য"
                objectPosition="50% 55%"
                className="h-full w-full object-cover"
                fallbackLabel="ধীর আঁচে ঘি প্রস্তুত"
              />
            </div>
            <figcaption className="mt-3 text-[13.5px] font-medium text-[#3A4A40]">
              ধীর আঁচে জ্বাল দিয়ে প্রস্তুতকৃত ঘিয়ের চিরাচরিত ধাপ
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
