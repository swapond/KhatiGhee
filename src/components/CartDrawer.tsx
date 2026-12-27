import { ArrowRight, X } from 'lucide-react';
import { BRAND_ASSETS, type DeliveryArea, type ProductVariant } from '../data/catalog';
import { calculateOrderTotal, calculateSubtotal, formatBdt, toBanglaDigits } from '../utils/pricing';
import { QuantityStepper } from './QuantityStepper';
import { SmartImage } from './SmartImage';

interface CartDrawerProps {
  open: boolean;
  selectedVariant: ProductVariant;
  quantity: number;
  deliveryArea: DeliveryArea;
  onClose: () => void;
  onQuantityChange: (next: number) => void;
  onProceedToOrder: () => void;
}

export function CartDrawer({
  open,
  selectedVariant,
  quantity,
  deliveryArea,
  onClose,
  onQuantityChange,
  onProceedToOrder,
}: CartDrawerProps) {
  if (!open) return null;

  const subtotal = calculateSubtotal(selectedVariant.price, quantity);
  const total = calculateOrderTotal(selectedVariant.price, quantity, deliveryArea.charge);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="আপনার অর্ডার কার্ট"
      className="fixed inset-0 z-50 flex justify-end bg-[#112A1E]/55"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#FAF6ED] text-[#1C2B22] border-l border-[#193B2B]/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#193B2B]/15">
          <div>
            <h2 className="font-display font-bold text-[22px] text-[#193B2B] leading-tight">
              আপনার কার্ট
            </h2>
            <p className="text-[13px] text-[#4B5B51] tabular-nums">
              {toBanglaDigits(quantity)}টি জার নির্বাচিত
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="কার্ট বন্ধ করুন"
            className="h-11 w-11 inline-flex items-center justify-center text-[#193B2B] hover:bg-[#EDE2CE] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Item */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="flex gap-4 pb-6 border-b border-[#193B2B]/12">
            <div className="h-24 w-24 shrink-0 bg-[#F4ECDC] border border-[#193B2B]/10 p-2">
              <SmartImage
                src={BRAND_ASSETS.productJarStudio}
                alt={`KhatiGhee ${selectedVariant.weightLabel}`}
                className="h-full w-full object-contain mix-blend-multiply"
                fallbackLabel={selectedVariant.weightLabel}
              />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="text-[17px] font-bold text-[#193B2B]">KhatiGhee খাঁটি গাওয়া ঘি</h3>
              <p className="text-[14px] text-[#4B5B51] mt-0.5 tabular-nums">
                ওজন: {selectedVariant.weightLabel} · {formatBdt(selectedVariant.price)}/জার
              </p>

              <div className="mt-3 flex items-center justify-between gap-2">
                <QuantityStepper
                  value={quantity}
                  onChange={onQuantityChange}
                  idPrefix="drawer-qty"
                  compact
                />
                <span className="text-[17px] font-bold text-[#193B2B] tabular-nums">
                  {formatBdt(subtotal)}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-4 text-[13px] leading-relaxed text-[#A13D2D]">
            নমুনা মূল্য প্রদর্শিত। চূড়ান্ত মূল্য ও ডেলিভারি চার্জ অর্ডার নিশ্চিত করার সময় জানানো হবে।
          </p>
        </div>

        {/* Summary Footer */}
        <div className="border-t border-[#193B2B]/15 bg-[#F4ECDC] px-6 py-5 space-y-4">
          <dl className="space-y-2 text-[14.5px] tabular-nums">
            <div className="flex justify-between text-[#4B5B51]">
              <dt>সাবটোটাল</dt>
              <dd>{formatBdt(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-[#4B5B51]">
              <dt>ডেলিভারি ({deliveryArea.label})</dt>
              <dd>{formatBdt(deliveryArea.charge)}</dd>
            </div>
            <div className="flex items-baseline justify-between pt-2.5 border-t border-[#193B2B]/15">
              <dt className="text-[16px] font-bold text-[#193B2B]">আনুমানিক মোট</dt>
              <dd className="font-display font-bold text-[26px] text-[#193B2B]">
                {formatBdt(total)}
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => {
              onClose();
              onProceedToOrder();
            }}
            className="w-full h-12 inline-flex items-center justify-center gap-2 bg-[#193B2B] text-[#FAF6ED] text-[16px] font-semibold hover:bg-[#112A1E] transition-colors cursor-pointer"
          >
            <span>চেকআউটে যান</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
