import { ArrowRight, Check } from 'lucide-react';
import {
  BRAND_ASSETS,
  DELIVERY_AREAS,
  PRODUCT_VARIANTS,
  type ProductVariant,
  type ProductWeightId,
} from '../data/catalog';
import { calculateSubtotal, formatBdt, toBanglaDigits } from '../utils/pricing';
import { QuantityStepper } from './QuantityStepper';
import { SmartImage } from './SmartImage';

interface ProductSelectionSectionProps {
  selectedVariant: ProductVariant;
  quantity: number;
  onSelectVariant: (id: ProductWeightId) => void;
  onQuantityChange: (next: number) => void;
  onProceedToOrder: () => void;
}

export function ProductSelectionSection({
  selectedVariant,
  quantity,
  onSelectVariant,
  onQuantityChange,
  onProceedToOrder,
}: ProductSelectionSectionProps) {
  const subtotal = calculateSubtotal(selectedVariant.price, quantity);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="scroll-mt-16 md:scroll-mt-[72px] bg-[#FAF6ED] pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-20 lg:pb-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 pb-7 sm:pb-8 border-b border-[#193B2B]/15">
          <h2
            id="products-heading"
            className="font-display font-bold text-[#193B2B] text-[clamp(2rem,4vw,3rem)] leading-[1.14] tracking-[-0.015em]"
          >
            আপনার পছন্দের ঘি বেছে নিন
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#3A4A40] max-w-[38ch]">
            পরিবারের ব্যবহার অনুযায়ী ২৫০ গ্রাম, ৫০০ গ্রাম অথবা ১ কেজি জার সরাসরি নির্বাচন করুন।
          </p>
        </div>

        {/* 12-Column Prominent Purchasing Stage */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left: Frameless Edge-to-Edge Product Jar Stage */}
          <div className="lg:col-span-6">
            <div className="aspect-square w-full bg-[#F5EEDD] overflow-hidden flex items-center justify-center">
              <div
                className="h-full w-full transition-transform duration-300 ease-out"
                style={{ transform: `scale(${selectedVariant.jarScale * 1.12})` }}
              >
                <SmartImage
                  src={BRAND_ASSETS.productJarStudio}
                  alt={`KhatiGhee ${selectedVariant.weightLabel} খাঁটি গাওয়া ঘিয়ের কাচের জার`}
                  className="h-full w-full object-cover object-center"
                  fallbackLabel={`KhatiGhee ${selectedVariant.weightLabel}`}
                />
              </div>
            </div>
          </div>

          {/* Right: Contiguous Purchase Controls */}
          <div className="lg:col-span-6 flex flex-col">
            <div>
              <h3 className="font-display font-bold text-[30px] sm:text-[34px] text-[#193B2B] leading-[1.15]">
                খাঁটি গাওয়া ঘি
              </h3>
              <p className="mt-1.5 text-[15.5px] leading-[1.55] text-[#3A4A40]">
                {selectedVariant.servingNote} · এয়ারটাইট কাচের জার
              </p>
            </div>

            {/* Price readout */}
            <div className="mt-5 pb-5 sm:mt-6 sm:pb-6 border-b border-[#193B2B]/14 flex items-baseline gap-2.5">
              <span
                data-testid="product-unit-price"
                className="font-display font-bold text-[32px] sm:text-[36px] text-[#193B2B] leading-none tabular-nums"
              >
                {formatBdt(selectedVariant.price)}
              </span>
              <span className="text-[15px] font-medium text-[#3A4A40]">
                / {selectedVariant.weightLabel}
              </span>
            </div>

            {/* Weight Selection: subtle tinted active surface + strong forest border + checkmark */}
            <fieldset className="mt-6">
              <legend className="text-[14.5px] font-semibold text-[#193B2B] mb-3">
                ওজন নির্বাচন করুন
              </legend>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                {PRODUCT_VARIANTS.map((variant) => {
                  const isSelected = variant.id === selectedVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => onSelectVariant(variant.id)}
                      aria-pressed={isSelected}
                      className={`relative flex flex-col items-start justify-center p-3 sm:p-4 text-left border-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#193B2B] focus-visible:outline-offset-2 min-h-[78px] ${
                        isSelected
                          ? 'bg-[#193B2B]/[0.06] text-[#193B2B] border-[#193B2B]'
                          : 'bg-[#FAF6ED] text-[#193B2B] border-[#193B2B]/20 hover:border-[#193B2B]/55 hover:bg-[#EDE2CE]/45'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-1">
                        <span className="text-[15px] sm:text-[17px] font-bold leading-tight whitespace-nowrap text-[#193B2B]">
                          {variant.weightLabel}
                        </span>
                        {isSelected && (
                          <Check
                            className="h-4 w-4 text-[#193B2B] shrink-0"
                            strokeWidth={2.6}
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <span
                        className={`mt-1.5 text-[14px] tabular-nums ${
                          isSelected ? 'font-semibold text-[#193B2B]' : 'font-medium text-[#3A4A40]'
                        }`}
                      >
                        {formatBdt(variant.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Quantity & Subtotal aligned cleanly on the same row */}
            <div className="mt-7 flex items-end justify-between gap-4">
              <div className="shrink-0">
                <span className="block text-[14.5px] font-semibold text-[#193B2B] mb-2">
                  পরিমাণ
                </span>
                <QuantityStepper
                  value={quantity}
                  onChange={onQuantityChange}
                  idPrefix="selector-qty"
                  size="lg"
                />
              </div>

              <div className="text-right pb-1 min-w-0">
                <span className="block text-[13.5px] font-medium text-[#3A4A40] whitespace-nowrap">
                  সাবটোটাল ({toBanglaDigits(quantity)}টি জার)
                </span>
                <span
                  data-testid="product-subtotal"
                  className="mt-1 block font-display font-bold text-[26px] sm:text-[30px] text-[#193B2B] tabular-nums leading-none"
                >
                  {formatBdt(subtotal)}
                </span>
              </div>
            </div>

            {/* Primary Order Action: 56px height */}
            <button
              type="button"
              onClick={onProceedToOrder}
              className="mt-7 inline-flex h-[56px] w-full items-center justify-center gap-2.5 px-8 bg-[#193B2B] text-[#FAF6ED] text-[17px] font-semibold transition-colors duration-150 hover:bg-[#112A1E] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#193B2B] focus-visible:outline-offset-2"
            >
              <span>এখনই অর্ডার করুন</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Clean Three-Column Delivery Info */}
            <div className="mt-6">
              <h4 className="text-[14px] font-medium text-[#3A4A40] mb-2.5">
                ডেলিভারি তথ্য
              </h4>
              <dl className="space-y-2 text-[14.5px] sm:text-[15px]">
                {DELIVERY_AREAS.map((area) => (
                  <div
                    key={area.id}
                    className="grid grid-cols-[minmax(88px,auto)_1fr_auto] sm:grid-cols-[120px_1fr_auto] items-baseline gap-x-4 sm:gap-x-6"
                  >
                    <dt className="font-medium text-[#193B2B] whitespace-nowrap">
                      {area.label}
                    </dt>
                    <dd className="text-[13.5px] sm:text-[14.5px] text-[#3A4A40] font-normal">
                      {area.etaLabel}
                    </dd>
                    <dd className="font-medium text-[#193B2B] tabular-nums text-right whitespace-nowrap">
                      {formatBdt(area.charge)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
