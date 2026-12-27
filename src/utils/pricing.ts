import {
  DELIVERY_AREAS,
  PRODUCT_VARIANTS,
  type DeliveryAreaId,
  type PaymentMethodId,
  type ProductWeightId,
} from '../data/catalog';

const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 20;

export function toBanglaDigits(input: string | number): string {
  return String(input).replace(/\d/g, (digit) => BANGLA_DIGITS[Number(digit)] ?? digit);
}

export function normalizeDigits(input: string): string {
  return input.replace(/[০-৯]/g, (ch) => {
    const idx = BANGLA_DIGITS.indexOf(ch as (typeof BANGLA_DIGITS)[number]);
    return idx >= 0 ? String(idx) : ch;
  });
}

export function formatBdt(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  const formattedEn = safe.toLocaleString('en-US');
  return `৳ ${toBanglaDigits(formattedEn)}`;
}

export function formatBdtCompact(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  const formattedEn = safe.toLocaleString('en-US');
  return `৳${toBanglaDigits(formattedEn)}`;
}

export function clampQuantity(value: number): number {
  if (!Number.isFinite(value)) return MIN_QUANTITY;
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.round(value)));
}

export function getVariantById(id: ProductWeightId) {
  return PRODUCT_VARIANTS.find((v) => v.id === id) ?? PRODUCT_VARIANTS[1];
}

export function getDeliveryAreaById(id: DeliveryAreaId) {
  return DELIVERY_AREAS.find((a) => a.id === id) ?? DELIVERY_AREAS[0];
}

export function calculateSubtotal(unitPrice: number, quantity: number): number {
  return Math.max(0, unitPrice) * clampQuantity(quantity);
}

export function calculateOrderTotal(
  unitPrice: number,
  quantity: number,
  deliveryCharge: number
): number {
  return calculateSubtotal(unitPrice, quantity) + Math.max(0, deliveryCharge);
}

export interface OrderFormInput {
  customerName: string;
  phone: string;
  address: string;
  variantId: ProductWeightId;
  quantity: number;
  deliveryAreaId: DeliveryAreaId;
  paymentMethodId: PaymentMethodId;
}

export type OrderFormErrors = Partial<Record<'customerName' | 'phone' | 'address', string>>;

export function isValidBangladeshPhone(rawPhone: string): boolean {
  const normalized = normalizeDigits(rawPhone).replace(/[\s\-()+]/g, '');
  const local = normalized.startsWith('8801')
    ? normalized.slice(2)
    : normalized.startsWith('88')
      ? normalized.slice(2)
      : normalized;
  return /^01[3-9]\d{8}$/.test(local);
}

export function validateOrderForm(input: Pick<OrderFormInput, 'customerName' | 'phone' | 'address'>): OrderFormErrors {
  const errors: OrderFormErrors = {};

  if (input.customerName.trim().length < 2) {
    errors.customerName = 'অনুগ্রহ করে গ্রাহকের পূর্ণ নাম লিখুন।';
  }

  if (!isValidBangladeshPhone(input.phone)) {
    errors.phone = 'সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর লিখুন (যেমন: ০১৭XXXXXXXX)।';
  }

  if (input.address.trim().length < 10) {
    errors.address = 'বাসা নম্বর, রাস্তা ও এলাকা উল্লেখ করে সম্পূর্ণ ঠিকানা লিখুন।';
  }

  return errors;
}

export function createOrderReference(seedTimestamp: number = Date.now()): string {
  const tail = String(Math.abs(Math.floor(seedTimestamp))).slice(-6);
  return `KG-${tail}`;
}
