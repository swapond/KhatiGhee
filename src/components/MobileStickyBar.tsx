import { ArrowRight } from 'lucide-react';
import type { ProductVariant } from '../data/catalog';
import { calculateSubtotal, formatBdt, toBanglaDigits } from '../utils/pricing';

interface MobileStickyBarProps {
  selectedVariant: ProductVariant;
  quantity: number;
  onScrollToOrder: () => void;
}

/**
 * Compact bottom sticky purchase bar (64px tall) strictly for mobile viewports.
 * Combined with the 60px top header, total sticky height = 124px (14.7% of 844px viewport).
 */
export function MobileStickyBar({
  selectedVariant,
  quantity,
  onScrollToOrder,
}: MobileStickyBarProps) {
  const subtotal = calculateSubtotal(selectedVariant.price, quantity);

  return (
    <div
      data-testid="mobile-sticky-bar"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-[64px] border-t border-[#193B2B]/20 bg-[#FAF6ED]/98 backdrop-blur-xs px-4 flex items-center justify-between gap-3"
    >
      <div className="min-w-0 leading-tight tabular-nums">
        <p className="text-[12px] font-medium text-[#4B5B51] truncate">
          {selectedVariant.weightLabel} × {toBanglaDigits(quantity)}টি
        </p>
        <p className="font-display font-bold text-[20px] text-[#193B2B]">
          {formatBdt(subtotal)}
        </p>
      </div>

      <button
        type="button"
        onClick={onScrollToOrder}
        className="h-11 px-5 inline-flex items-center justify-center gap-1.5 bg-[#193B2B] text-[#FAF6ED] text-[15px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#112A1E] cursor-pointer"
      >
        <span>অর্ডার করুন</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
