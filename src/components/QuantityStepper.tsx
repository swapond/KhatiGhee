import { Minus, Plus } from 'lucide-react';
import { MAX_QUANTITY, MIN_QUANTITY, toBanglaDigits } from '../utils/pricing';

interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  idPrefix?: string;
  compact?: boolean;
  size?: 'compact' | 'default' | 'lg';
}

export function QuantityStepper({
  value,
  onChange,
  idPrefix = 'qty',
  compact = false,
  size,
}: QuantityStepperProps) {
  const resolvedSize = size ?? (compact ? 'compact' : 'default');
  const btnSize =
    resolvedSize === 'lg'
      ? 'h-12 w-12'
      : resolvedSize === 'compact'
        ? 'h-10 w-10'
        : 'h-11 w-11';
  const valueClass =
    resolvedSize === 'lg'
      ? 'min-w-[3.5rem] text-[18px] font-bold'
      : resolvedSize === 'compact'
        ? 'min-w-[2.5rem] text-sm font-semibold'
        : 'min-w-[3.25rem] text-base font-semibold';

  return (
    <div
      className={`inline-flex items-center border bg-[#FAF6ED] ${
        resolvedSize === 'lg' ? 'border-[#193B2B]/30' : 'border-[#193B2B]/25'
      }`}
      role="group"
      aria-label="পরিমাণ নির্বাচন করুন"
    >
      <button
        type="button"
        id={`${idPrefix}-decrease`}
        onClick={() => onChange(Math.max(MIN_QUANTITY, value - 1))}
        disabled={value <= MIN_QUANTITY}
        aria-label="পরিমাণ কমান"
        className={`${btnSize} inline-flex items-center justify-center border-r border-[#193B2B]/15 text-[#193B2B] transition-colors hover:bg-[#EDE2CE] disabled:opacity-35 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-[#193B2B] focus-visible:outline-offset-[-2px] cursor-pointer disabled:cursor-not-allowed`}
      >
        <Minus className={resolvedSize === 'lg' ? 'h-[18px] w-[18px]' : 'h-4 w-4'} aria-hidden="true" />
      </button>
      <span
        aria-live="polite"
        data-testid={`${idPrefix}-value`}
        className={`${valueClass} px-2 text-center text-[#193B2B] tabular-nums select-none`}
      >
        {toBanglaDigits(value)}
      </span>
      <button
        type="button"
        id={`${idPrefix}-increase`}
        onClick={() => onChange(Math.min(MAX_QUANTITY, value + 1))}
        disabled={value >= MAX_QUANTITY}
        aria-label="পরিমাণ বাড়ান"
        className={`${btnSize} inline-flex items-center justify-center border-l border-[#193B2B]/15 text-[#193B2B] transition-colors hover:bg-[#EDE2CE] disabled:opacity-35 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-[#193B2B] focus-visible:outline-offset-[-2px] cursor-pointer disabled:cursor-not-allowed`}
      >
        <Plus className={resolvedSize === 'lg' ? 'h-[18px] w-[18px]' : 'h-4 w-4'} aria-hidden="true" />
      </button>
    </div>
  );
}
