import { Banknote, Milk, PackageCheck, Truck } from 'lucide-react';

const TRUST_ITEMS = [
  {
    id: 'ingredients',
    label: 'খাঁটি দুধের সর',
    icon: Milk,
  },
  {
    id: 'jar',
    label: 'নিরাপদ কাচের জার',
    icon: PackageCheck,
  },
  {
    id: 'delivery',
    label: 'সারা দেশে ডেলিভারি',
    icon: Truck,
  },
  {
    id: 'payment',
    label: 'ক্যাশ অন ডেলিভারি',
    icon: Banknote,
  },
] as const;

export function TrustStrip() {
  return (
    <section
      aria-label="মান ও ডেলিভারি তথ্য"
      className="bg-[#193B2B] text-[#FAF6ED] border-y border-[#112A1E]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-5 lg:py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-4 lg:gap-0">
          {TRUST_ITEMS.map(({ id, label, icon: Icon }, index) => (
            <div
              key={id}
              className={`flex items-center justify-start lg:justify-center gap-2.5 sm:gap-3 ${
                index > 0 ? 'lg:border-l lg:border-[#FAF6ED]/18 lg:px-6' : 'lg:pr-6'
              }`}
            >
              <Icon
                className="h-5 w-5 sm:h-[22px] sm:w-[22px] text-[#D9A441] shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p className="text-[14.5px] sm:text-[15.5px] font-semibold leading-snug text-[#FAF6ED]">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
