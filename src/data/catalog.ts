export const BRAND_ASSETS = {
  heroComposition: '/src/assets/images/hero_ghee_jar_composition_1798207822983.jpg',
  productJarStudio: '/src/assets/images/product_jar_studio_1798207824314.jpg',
  originPreparation: '/src/assets/images/origin_ghee_preparation_1798209731814.jpg',
  macroGheeTexture: '/src/assets/images/macro_ghee_texture_1798207825552.jpg',
  editorialKhichuriPour: '/src/assets/images/editorial_khichuri_pour_1798207826215.jpg',
  dishGoromBhat: '/src/assets/images/dish_gorom_bhat_1798209066912.jpg',
  dishShahiPulao: '/src/assets/images/dish_shahi_pulao_1798209068191.jpg',
  dishFlakyParatha: '/src/assets/images/dish_flaky_paratha_1798209067655.jpg',
  dishCreamyPayesh: '/src/assets/images/dish_creamy_payesh_1798209068488.jpg',
  riceAndPulao: '/src/assets/images/bengali_food_rice_pulao_1798207827779.jpg',
  parathaAndPayesh: '/src/assets/images/bengali_food_paratha_payesh_1798207826488.jpg',
} as const;

export type ProductWeightId = '250g' | '500g' | '1kg';

export interface ProductVariant {
  id: ProductWeightId;
  weightLabel: string;
  weightNumericEn: string;
  servingNote: string;
  /** Sample prototype price (BDT). Must be replaced with verified commercial pricing before launch. */
  price: number;
  jarScale: number;
}

export const PRODUCT_VARIANTS: readonly ProductVariant[] = [
  {
    id: '250g',
    weightLabel: '২৫০ গ্রাম',
    weightNumericEn: '250g',
    servingNote: 'ছোট পরিবার বা প্রথমবার চেখে দেখার জন্য উপযোগী',
    price: 420,
    jarScale: 0.84,
  },
  {
    id: '500g',
    weightLabel: '৫০০ গ্রাম',
    weightNumericEn: '500g',
    servingNote: 'নিয়মিত প্রতিদিনের রান্না ও টেবিলের ব্যবহারের জন্য',
    price: 790,
    jarScale: 0.96,
  },
  {
    id: '1kg',
    weightLabel: '১ কেজি',
    weightNumericEn: '1kg',
    servingNote: 'বড় পরিবার ও উৎসবের খাবারের জন্য',
    price: 1550,
    jarScale: 1.06,
  },
] as const;

export type DeliveryAreaId = 'inside_dhaka' | 'outside_dhaka';

export interface DeliveryArea {
  id: DeliveryAreaId;
  label: string;
  etaLabel: string;
  /** Sample prototype delivery charge (BDT). */
  charge: number;
}

export const DELIVERY_AREAS: readonly DeliveryArea[] = [
  {
    id: 'inside_dhaka',
    label: 'ঢাকার মধ্যে',
    etaLabel: 'আনুমানিক ১–২ কার্যদিবস',
    charge: 60,
  },
  {
    id: 'outside_dhaka',
    label: 'ঢাকার বাইরে',
    etaLabel: 'আনুমানিক ২–৪ কার্যদিবস',
    charge: 120,
  },
] as const;

export type PaymentMethodId = 'cod' | 'bkash' | 'nagad';

export interface PaymentMethod {
  id: PaymentMethodId;
  label: string;
  detail: string;
}

export const PAYMENT_METHODS: readonly PaymentMethod[] = [
  {
    id: 'cod',
    label: 'ক্যাশ অন ডেলিভারি',
    detail: 'পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন',
  },
  {
    id: 'bkash',
    label: 'বিকাশ (bKash)',
    detail: 'অর্ডার নিশ্চিত হলে পেমেন্ট নম্বর পাঠানো হবে',
  },
  {
    id: 'nagad',
    label: 'নগদ (Nagad)',
    detail: 'অর্ডার নিশ্চিত হলে পেমেন্ট নম্বর পাঠানো হবে',
  },
] as const;

export type DishId = 'bhat' | 'khichuri' | 'pulao' | 'paratha' | 'payesh';

export interface DishShowcaseItem {
  id: DishId;
  name: string;
  pairingLine: string;
  detail: string;
  tip: string;
  image: string;
  objectPosition: string;
}

export const FOOD_SHOWCASE_ITEMS: readonly DishShowcaseItem[] = [
  {
    id: 'khichuri',
    name: 'খিচুড়ি',
    pairingLine: 'বর্ষার দুপুর ও ভুনা খিচুড়ির চেনা সুবাস',
    detail: 'নামানোর ঠিক আগে গরম ভুনা খিচুড়ির ওপর এক চামচ ঘি ও বেরেস্তা ছড়িয়ে দিলেই ঘরের কোণে ছড়িয়ে পড়ে সেই চেনা গন্ধ।',
    tip: 'পরিবেশনের আগে ১ টেবিল চামচ ঘি',
    image: BRAND_ASSETS.editorialKhichuriPour,
    objectPosition: '76% 52%',
  },
  {
    id: 'bhat',
    name: 'গরম ভাত',
    pairingLine: 'সাদা ভাত, এক চিমটি লবণ ও কাঁচামরিচ',
    detail: 'ধোঁয়া ওঠা গরম ভাতের মাঝে গলে যাওয়া সোনালি ঘি—বাঙালির সবচেয়ে সরল অথচ প্রিয় প্রথম গ্রাস।',
    tip: 'প্রতি থালায় আধা থেকে ১ চা চামচ ঘি',
    image: BRAND_ASSETS.riceAndPulao,
    objectPosition: '28% 72%',
  },
  {
    id: 'pulao',
    name: 'পোলাও',
    pairingLine: 'ঝরঝরে শাহী পোলাও ও উৎসবের আতিথেয়তা',
    detail: 'চাল ভাজা থেকে দমে দেওয়ার শেষ মুহূর্ত পর্যন্ত ঘিয়ের সুবাস পোলাওয়ের প্রতিটি দানাকে আলাদা ও মোলায়েম রাখে।',
    tip: 'দমে দেওয়ার আগে ১–২ টেবিল চামচ ঘি',
    image: BRAND_ASSETS.riceAndPulao,
    objectPosition: '76% 45%',
  },
  {
    id: 'paratha',
    name: 'পরোটা',
    pairingLine: 'সকালের নাশতায় মচমচে ভাঁজ করা পরোটা',
    detail: 'তাওয়া থেকে নামা গরম পরোটার ওপরে হালকা ঘি ব্রাশ করলে ভাঁজগুলো হয় সুঘ্রাণযুক্ত ও নরম-মচমচে।',
    tip: 'ভাজার শেষে ওপরে আধা চা চামচ ঘি',
    image: BRAND_ASSETS.parathaAndPayesh,
    objectPosition: '26% 62%',
  },
  {
    id: 'payesh',
    name: 'পায়েস',
    pairingLine: 'উৎসবের মিষ্টান্নে ঘরোয়া সুবাসের ছোঁয়া',
    detail: 'দুধ ও চালের ঘন পায়েস নামানোর পর সামান্য ঘি ও পেস্তা কুচি যোগ করলে স্বাদে আসে গভীরতা ও সমাপ্তির পূর্ণতা।',
    tip: 'নামানোর পর আধা চা চামচ ঘি',
    image: BRAND_ASSETS.parathaAndPayesh,
    objectPosition: '76% 52%',
  },
] as const;

export interface OriginStep {
  number: string;
  title: string;
  body: string;
}

export const ORIGIN_STORY_STEPS: readonly OriginStep[] = [
  {
    number: '০১',
    title: 'উপাদান নির্বাচন',
    body: 'গরুর দুধ ও সর থেকে বাছাই করা উপকরণ দিয়ে প্রতিটি ব্যাচ শুরু হয়। এতে কোনো কৃত্রিম রঙ বা ফ্লেভার যোগ করা হয় না।',
  },
  {
    number: '০২',
    title: 'ধীর আঁচে প্রস্তুত',
    body: 'মাখন আলাদা করে হালকা আঁচে ধীরে ধীরে জ্বাল দেওয়া হয়, যাতে ঘিয়ের স্বাভাবিক দানাদার গড়ন ও চেনা সুবাস ঠিক থাকে।',
  },
  {
    number: '০৩',
    title: 'যত্নে প্যাকেজিং',
    body: 'ছেঁকে পরিষ্কার ও এয়ারটাইট কাচের জারে ভরা হয়, যেন ঘিয়ের ঘ্রাণ ও মান দীর্ঘদিন অক্ষুণ্ণ থাকে।',
  },
] as const;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'storage',
    question: 'ঘি কীভাবে সংরক্ষণ করব?',
    answer:
      'ঘিয়ের জার সরাসরি রোদ ও আর্দ্রতা থেকে দূরে শুষ্ক, ঠান্ডা স্থানে রাখুন। প্রতিবার ঘি তোলার জন্য পরিষ্কার ও শুকনো চামচ ব্যবহার করুন এবং ব্যবহারের পর ঢাকনা ভালোভাবে আটকে রাখুন।',
  },
  {
    id: 'delivery-charge',
    question: 'ডেলিভারি চার্জ কত?',
    answer:
      'প্রোটোটাইপে নমুনা হার হিসেবে ঢাকার মধ্যে ৳ ৬০ এবং ঢাকার বাইরে ৳ ১২০ দেখানো হয়েছে। চূড়ান্ত ডেলিভারি চার্জ অর্ডার নিশ্চিত করার সময় জানিয়ে দেওয়া হবে।',
  },
  {
    id: 'delivery-time',
    question: 'কতদিনের মধ্যে পণ্য পাব?',
    answer:
      'সাধারণত ঢাকার মধ্যে ১–২ কার্যদিবস এবং ঢাকার বাইরে ২–৪ কার্যদিবসের মধ্যে কুরিয়ারের মাধ্যমে ডেলিভারি সম্পন্ন হয়। আবহাওয়া বা কুরিয়ারের কারণে সময় কিছুটা পরিবর্তিত হতে পারে।',
  },
  {
    id: 'payment',
    question: 'মূল্য পরিশোধের পদ্ধতি কী?',
    answer:
      'আপনি পণ্য হাতে পেয়ে ক্যাশ অন ডেলিভারিতে মূল্য পরিশোধ করতে পারবেন। এছাড়া বিকাশ ও নগদের মাধ্যমেও পরিশোধের বিকল্প রাখা হয়েছে।',
  },
] as const;

export interface PolicyContent {
  id: 'delivery' | 'return' | 'privacy';
  title: string;
  paragraphs: string[];
}

export const POLICIES: Record<PolicyContent['id'], PolicyContent> = {
  delivery: {
    id: 'delivery',
    title: 'ডেলিভারি নীতি (নমুনা)',
    paragraphs: [
      'ঢাকার মধ্যে ও বাইরে কুরিয়ারের মাধ্যমে নিরাপদ প্যাকেজিংয়ে পণ্য পাঠানো হয়। কাচের জার ভাঙা এড়াতে প্রতিটি অর্ডার সুরক্ষামূলক মোড়কে প্যাক করা হয়।',
      'এটি একটি ল্যান্ডিং পেজ প্রোটোটাইপ; চূড়ান্ত ডেলিভারি সময়সূচি ও কুরিয়ার চার্জ ব্যবসার নীতিমালা অনুযায়ী হালনাগাদ করতে হবে।',
    ],
  },
  return: {
    id: 'return',
    title: 'রিটার্ন ও এক্সচেঞ্জ নীতি (নমুনা)',
    paragraphs: [
      'ডেলিভারির সময় পণ্য ক্ষতিগ্রস্ত, ভাঙা বা ভুল ওজনের হলে ডেলিভারিম্যানের উপস্থিতিতেই আমাদের যোগাযোগ নম্বরে জানান।',
      'খাদ্যদ্রব্য হওয়ায় সিল খোলা বা ব্যবহৃত পণ্য সাধারণত ফেরত নেওয়া হয় না। চূড়ান্ত নীতিমালা প্রকাশের আগে যুক্ত করুন।',
    ],
  },
  privacy: {
    id: 'privacy',
    title: 'গোপনীয়তা নীতি (নমুনা)',
    paragraphs: [
      'অর্ডার ফর্মে দেওয়া নাম, মোবাইল নম্বর ও ঠিকানা শুধুমাত্র অর্ডার প্রক্রিয়াকরণ ও ডেলিভারির উদ্দেশ্যে ব্যবহৃত হবে।',
      'এই প্রোটোটাইপ সংস্করণে কোনো তথ্য বাহ্যিক সার্ভারে পাঠানো বা সংরক্ষণ করা হয় না।',
    ],
  },
};
