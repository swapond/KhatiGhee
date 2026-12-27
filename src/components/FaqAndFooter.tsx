import { useState } from 'react';
import { ChevronDown, Mail, MapPin, Phone, X } from 'lucide-react';
import { FAQ_ITEMS, POLICIES, type PolicyContent } from '../data/catalog';
import { AlponaMotif, KhatiGheeLogo } from './BrandArt';

export function FaqAndFooter() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [activePolicy, setActivePolicy] = useState<PolicyContent | null>(null);

  return (
    <>
      {/* 09A: Compact FAQ Section */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="bg-[#EDE2CE] py-16 sm:py-20 border-t border-[#193B2B]/12"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <p className="text-[14px] font-semibold text-[#A13D2D] mb-1.5">
                সাধারণ জিজ্ঞাসা
              </p>
              <h2
                id="faq-heading"
                className="font-display font-bold text-[#193B2B] text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.15]"
              >
                অর্ডারের আগে জেনে নিন
              </h2>
              <p className="mt-3 text-[15px] text-[#4B5B51] leading-relaxed">
                সংরক্ষণ, ডেলিভারি চার্জ ও পেমেন্ট পদ্ধতি সংক্রান্ত গুরুত্বপূর্ণ উত্তরগুলো এখানে
                দেওয়া হলো।
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#193B2B]/20 border-y border-[#193B2B]/20">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        id={`faq-trigger-${item.id}`}
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left text-[17px] sm:text-[18px] font-semibold text-[#193B2B] hover:text-[#A13D2D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#193B2B] focus-visible:outline-offset-[-2px]"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#193B2B] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${item.id}`}
                        className="pb-5 pr-8 text-[15px] leading-[1.68] text-[#2F3F36] max-w-[66ch]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 09B: Compact Heritage Footer */}
      <footer className="bg-[#193B2B] text-[#FAF6ED] pb-24 md:pb-12 pt-14 border-t border-[#D9A441]/30">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#FAF6ED]/15">
            {/* Brand column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3.5">
                <KhatiGheeLogo tone="light" />
                <AlponaMotif className="w-9 h-9 opacity-85" />
              </div>
              <p className="text-[14.5px] leading-[1.65] text-[#EDE2CE]/80 max-w-[40ch]">
                বাংলার ঘরোয়া খাবারে খাঁটি গাওয়া ঘিয়ের চেনা স্বাদ ও সুবাস ফিরিয়ে আনার একটি আধুনিক
                উদ্যোগ।
              </p>
            </div>

            {/* Contact column */}
            <div className="md:col-span-4 space-y-3 text-[14.5px] text-[#EDE2CE]/90">
              <h3 className="text-[15px] font-bold text-[#D9A441] mb-3">যোগাযোগ (নমুনা তথ্য)</h3>
              <p className="flex items-center gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 text-[#D9A441] shrink-0" aria-hidden="true" />
                <span>+৮৮০ ১XXX-XXXXXX (হটলাইন যুক্ত করুন)</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#D9A441] shrink-0" aria-hidden="true" />
                <span>contact@khatighee.example</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#D9A441] shrink-0" aria-hidden="true" />
                <span>ঢাকা, বাংলাদেশ</span>
              </p>
            </div>

            {/* Policies & Social */}
            <div className="md:col-span-3 space-y-2.5 text-[14.5px]">
              <h3 className="text-[15px] font-bold text-[#D9A441] mb-3">নীতিমালা ও লিংক</h3>
              <ul className="space-y-2 text-[#EDE2CE]/85">
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy(POLICIES.delivery)}
                    className="hover:text-[#D9A441] transition-colors cursor-pointer"
                  >
                    ডেলিভারি নীতি
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy(POLICIES.return)}
                    className="hover:text-[#D9A441] transition-colors cursor-pointer"
                  >
                    রিটার্ন ও এক্সচেঞ্জ নীতি
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy(POLICIES.privacy)}
                    className="hover:text-[#D9A441] transition-colors cursor-pointer"
                  >
                    গোপনীয়তা নীতি
                  </button>
                </li>
                <li className="pt-2 text-[13px] text-[#EDE2CE]/65">
                  সোশ্যাল: Facebook · Instagram (অফিসিয়াল লিংক যুক্ত করুন)
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[13px] text-[#EDE2CE]/70">
            <p>© ২০২৬ KhatiGhee। সর্বস্বত্ব সংরক্ষিত।</p>
            <p>খাঁটি গাওয়া ঘি · ডিজাইন ও ইন্টারেক্টিভ প্রোটোটাইপ</p>
          </div>
        </div>
      </footer>

      {/* Accessible Inline Policy Modal */}
      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#112A1E]/70 p-4"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="w-full max-w-lg bg-[#FAF6ED] text-[#1C2B22] border border-[#193B2B]/25 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#193B2B]/15">
              <h3
                id="policy-modal-title"
                className="font-display font-bold text-[24px] text-[#193B2B]"
              >
                {activePolicy.title}
              </h3>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="নীতিমালা বন্ধ করুন"
                className="h-10 w-10 inline-flex items-center justify-center text-[#193B2B] hover:bg-[#EDE2CE] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 space-y-3 text-[15px] leading-[1.68] text-[#2F3F36]">
              {activePolicy.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
            <div className="mt-7 flex justify-end">
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="h-11 px-6 bg-[#193B2B] text-[#FAF6ED] text-[15px] font-semibold hover:bg-[#112A1E] cursor-pointer"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
