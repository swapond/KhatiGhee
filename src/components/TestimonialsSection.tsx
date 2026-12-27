import { Camera, Quote } from 'lucide-react';

const REVIEW_PLACEHOLDER_SLOTS = [
  {
    id: 'slot-1',
    slotLabel: 'রিভিউ স্লট ০১',
    dishHint: 'উদাহরণ: গরম ভাত ও খিচুড়ির সাথে অভিজ্ঞতা',
    photoHint: 'গ্রাহকের প্রকৃত ছবি যুক্ত করুন',
  },
  {
    id: 'slot-2',
    slotLabel: 'রিভিউ স্লট ০২',
    dishHint: 'উদাহরণ: ঘিয়ের ঘ্রাণ ও দানাদার টেক্সচার সম্পর্কে মতামত',
    photoHint: 'গ্রাহকের প্রকৃত ছবি যুক্ত করুন',
  },
  {
    id: 'slot-3',
    slotLabel: 'রিভিউ স্লট ০৩',
    dishHint: 'উদাহরণ: প্যাকেজিং ও ডেলিভারি অভিজ্ঞতা',
    photoHint: 'গ্রাহকের প্রকৃত ছবি যুক্ত করুন',
  },
] as const;

export function TestimonialsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-[#FAF6ED] py-16 sm:py-20 lg:py-24 border-b border-[#193B2B]/10"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-8 border-b border-[#193B2B]/15">
          <div>
            <p className="text-[14px] font-semibold text-[#A13D2D] mb-1.5">
              গ্রাহক অভিজ্ঞতা
            </p>
            <h2
              id="reviews-heading"
              className="font-display font-bold text-[#193B2B] text-[clamp(2rem,4vw,3.1rem)] leading-[1.12] tracking-[-0.015em]"
            >
              যাঁরা খেয়েছেন, তাঁদের কথায়
            </h2>
          </div>
          <p className="text-[14px] text-[#4B5B51] max-w-[44ch]">
            কৃত্রিম রিভিউ বা রেটিং ব্যবহার করা হয়নি। প্রকৃত গ্রাহকদের মতামত ও ছবি পাওয়ার পর
            নিচের নির্ধারিত স্থানগুলোতে সংযোজন করা হবে।
          </p>
        </div>

        {/* Clean, clearly-marked Figma-ready testimonial frame placeholders */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {REVIEW_PLACEHOLDER_SLOTS.map((slot) => (
            <article
              key={slot.id}
              className="flex flex-col justify-between bg-[#F5EFE2] border border-dashed border-[#193B2B]/30 p-6 sm:p-7 min-h-[250px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[13px] font-semibold text-[#A13D2D]">
                  <span>{slot.slotLabel}</span>
                  <Quote className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
                </div>

                <p className="mt-5 text-[16px] leading-[1.65] text-[#1C2B22]">
                  [প্রকৃত গ্রাহকের মতামত সংযোজনের স্থান]
                </p>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#4B5B51]">
                  {slot.dishHint}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#193B2B]/15 flex items-center gap-3.5">
                <div
                  aria-hidden="true"
                  className="h-11 w-11 shrink-0 bg-[#EDE2CE] border border-[#193B2B]/20 flex items-center justify-center text-[#193B2B]/60"
                >
                  <Camera className="h-4 w-4" />
                </div>
                <div className="text-[13.5px]">
                  <p className="font-semibold text-[#193B2B]">গ্রাহকের নাম ও জেলা</p>
                  <p className="text-[#4B5B51] text-[12.5px]">{slot.photoHint}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
