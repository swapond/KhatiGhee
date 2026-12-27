import { Banknote, PackageCheck, Truck } from 'lucide-react';
import { HandiLineIcon } from './BrandArt';

const TRUST_ITEMS = [
  {
    id: 'ingredients',
    title: 'খাঁটি দুধের সর',
    detail: 'কোনো কৃত্রিম রঙ বা ফ্লেভার নয়',
    icon: HandiLineIcon,
  },
  {
    id: 'jar',
    title: 'নিরাপদ কাচের জার',
    detail: 'এয়ারটাইট ঢাকনা ও সুরক্ষিত প্যাকিং',
    icon: PackageCheck,
  },
  {
    id: 'delivery',
    title: 'সারা দেশে ডেলিভারি',
    detail: 'ঢাকার মধ্যে ও বাইরে কুরিয়ারে প্রেরণ',
    icon: Truck,
  },
  {
    id: 'payment',
    title: 'ক্যাশ অন ডেলিভারি',
    detail: 'পণ্য হাতে পেয়ে মূল্য পরিশোধ',
    icon: Banknote,
  },
] as const;

export function TrustStrip() {
  return (
    <section
      aria-label="মান ও ডেলিভারি তথ্য"
      className="bg-[#193B2B] text-[#FAF6ED] border-y border-[#112A1E]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-6 lg:py-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {TRUST_ITEMS.map(({ id, title, detail, icon: Icon }, index) => (
            <div
              key={id}
              className={`flex items-start gap-3.5 ${
                index > 0 ? 'lg:border-l lg:border-[#FAF6ED]/15 lg:pl-7' : ''
              }`}
            >
              <Icon className="h-7 w-7 text-[#D9A441] shrink-0 mt-0.5" />
              <div>
                <p className="text-[16px] font-semibold leading-snug text-[#FAF6ED]">{title}</p>
                <p className="text-[13.5px] leading-snug text-[#EDE2CE]/80 mt-0.5">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
