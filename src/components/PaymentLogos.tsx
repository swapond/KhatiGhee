import { Banknote } from 'lucide-react';
import type { PaymentMethodId } from '../data/catalog';

interface PaymentMarkProps {
  id: PaymentMethodId;
}

/**
 * Recognizable inline marks for supported Bangladeshi payment methods.
 * Self-contained SVGs avoid external hotlink failures and render crisply at any DPI.
 */
export function PaymentLogo({ id }: PaymentMarkProps) {
  if (id === 'bkash') {
    return (
      <span
        className="inline-flex h-8 min-w-[78px] items-center justify-center gap-1.5 bg-white border border-[#193B2B]/12 px-2 shrink-0"
        aria-hidden="true"
      >
        <svg viewBox="0 0 28 24" className="h-[18px] w-[21px]" fill="none">
          <path d="M12.6 2.5L4.5 10.6l8.9 1.6L12.6 2.5z" fill="#D12053" />
          <path d="M12.6 2.5l9.4 3.4-8.6 6.3-.8-9.7z" fill="#E2136E" />
          <path d="M22 5.9l3.2 2.4-6.4 1.3L22 5.9z" fill="#F04E8A" />
          <path d="M4.5 10.6L1.8 18l9.1-3.2 2.5-2.6-8.9-1.6z" fill="#9E163E" />
          <path d="M13.4 12.2l5.4-2.6-2.2 10.6-3.2-8z" fill="#C4194E" />
          <path d="M13.4 12.2L10.9 14.8l5.7 5.4-3.2-8z" fill="#E2136E" />
          <path d="M16.6 20.2L9.4 22l1.5-7.2 5.7 5.4z" fill="#D12053" />
        </svg>
        <span className="font-en text-[12.5px] font-extrabold tracking-[-0.02em] text-[#E2136E] leading-none">
          bKash
        </span>
      </span>
    );
  }

  if (id === 'nagad') {
    return (
      <span
        className="inline-flex h-8 min-w-[78px] items-center justify-center gap-1.5 bg-white border border-[#193B2B]/12 px-2 shrink-0"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none">
          <circle cx="12" cy="12" r="10.5" fill="#F7941D" />
          <path
            d="M12.2 3.2c1.1 2.2 1.2 4.6-.4 6.6-1.4 1.7-3.4 2.1-4.8 3.6 1.5-.2 3-.1 4.2.8 1.5 1.1 1.9 3.1 1.2 5.2 2.5-1.1 4.2-3.6 4.4-6.4.2-2.7-1.1-5.2-3.1-6.9-.5-.4-.9-1.6-1.5-2.9z"
            fill="#ED1C24"
          />
          <circle cx="10.4" cy="11.2" r="2.2" fill="#FFF7EC" fillOpacity="0.92" />
        </svg>
        <span className="font-en text-[12.5px] font-extrabold tracking-[-0.02em] text-[#ED1C24] leading-none">
          Nagad
        </span>
      </span>
    );
  }

  return (
    <span
      className="inline-flex h-8 min-w-[78px] items-center justify-center bg-[#FAF6ED] border border-[#193B2B]/15 px-2 text-[#193B2B] shrink-0"
      aria-hidden="true"
    >
      <Banknote className="h-[18px] w-[18px]" strokeWidth={1.8} />
    </span>
  );
}
