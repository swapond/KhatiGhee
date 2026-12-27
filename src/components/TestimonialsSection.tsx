import { Star } from 'lucide-react';
import type { CustomerReview } from '../data/catalog';
import { toBanglaDigits } from '../utils/pricing';
import { SmartImage } from './SmartImage';

interface TestimonialsSectionProps {
  reviews: readonly CustomerReview[];
}

/**
 * Reusable editorial customer testimonial section.
 * Automatically renders nothing when genuine reviews are unavailable,
 * while remaining ready for real customer quotes, districts, optional ratings,
 * verified purchase notes, and optional real photos.
 */
export function TestimonialsSection({ reviews }: TestimonialsSectionProps) {
  if (reviews.length === 0) {
    return null;
  }

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-16 md:scroll-mt-20 bg-[#FAF6ED] py-14 sm:py-16 lg:py-20 border-b border-[#193B2B]/12"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 pb-7 border-b border-[#193B2B]/14">
          <h2
            id="reviews-heading"
            className="font-display font-bold text-[#193B2B] text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.18] tracking-[-0.015em]"
          >
            আমাদের ঘি, গ্রাহকদের কথায়।
          </h2>
          <div className="h-[2px] w-12 bg-[#D9A441] shrink-0 hidden sm:block mb-2" aria-hidden="true" />
        </div>

        <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-3 divide-y divide-[#193B2B]/14 md:divide-y-0 md:divide-x">
          {reviews.map((review, index) => (
            <figure
              key={review.id}
              className={`flex flex-col justify-between py-7 first:pt-0 last:pb-0 md:py-2 md:first:pt-2 md:last:pb-2 ${
                index === 0
                  ? 'md:pr-8 lg:pr-10'
                  : index === reviews.length - 1
                    ? 'md:pl-8 lg:pl-10'
                    : 'md:px-8 lg:px-10'
              }`}
            >
              <div>
                {typeof review.rating === 'number' ? (
                  <div
                    className="mb-3 flex items-center gap-1"
                    role="img"
                    aria-label={`${toBanglaDigits(review.rating)} তারকা রেটিং`}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${
                          star <= review.rating!
                            ? 'fill-[#D9A441] text-[#D9A441]'
                            : 'text-[#193B2B]/20'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="mb-4 h-[2px] w-7 bg-[#D9A441]" aria-hidden="true" />
                )}

                <blockquote className="text-[17.5px] sm:text-[18.5px] leading-[1.68] text-[#193B2B]">
                  {review.quote}
                </blockquote>
              </div>

              <figcaption className="mt-6 flex items-center gap-3.5">
                {review.photoUrl && (
                  <div className="h-11 w-11 shrink-0 overflow-hidden bg-[#EDE2CE]">
                    <SmartImage
                      src={review.photoUrl}
                      alt={review.customerName}
                      className="h-full w-full object-cover"
                      fallbackLabel={review.customerName.slice(0, 1)}
                    />
                  </div>
                )}

                <div className="min-w-0">
                  <p className="text-[15px] font-semibold text-[#193B2B] leading-snug">
                    {review.customerName}
                  </p>
                  <p className="text-[13.5px] text-[#3A4A40] leading-snug mt-0.5 flex flex-wrap items-center gap-x-2">
                    <span>{review.district}</span>
                    {review.verifiedPurchase && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#193B2B] font-medium">যাচাইকৃত ক্রেতা</span>
                      </>
                    )}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
