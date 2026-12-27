import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Loader2 } from 'lucide-react';
import {
  BRAND_ASSETS,
  DELIVERY_AREAS,
  PAYMENT_METHODS,
  PRODUCT_VARIANTS,
  type DeliveryAreaId,
  type PaymentMethodId,
  type ProductVariant,
  type ProductWeightId,
} from '../data/catalog';
import {
  calculateOrderTotal,
  calculateSubtotal,
  createOrderReference,
  formatBdt,
  formatBdtCompact,
  getDeliveryAreaById,
  toBanglaDigits,
  validateOrderForm,
  type OrderFormErrors,
} from '../utils/pricing';
import { PaymentLogo } from './PaymentLogos';
import { QuantityStepper } from './QuantityStepper';
import { SmartImage } from './SmartImage';

interface DirectOrderSectionProps {
  selectedVariant: ProductVariant;
  quantity: number;
  deliveryAreaId: DeliveryAreaId;
  onSelectVariant: (id: ProductWeightId) => void;
  onQuantityChange: (next: number) => void;
  onSelectDeliveryArea: (id: DeliveryAreaId) => void;
}

interface SubmittedOrderSummary {
  reference: string;
  customerName: string;
  phone: string;
  address: string;
  weightLabel: string;
  quantity: number;
  deliveryLabel: string;
  deliveryEta: string;
  paymentId: PaymentMethodId;
  paymentLabel: string;
  subtotal: number;
  deliveryCharge: number;
  total: number;
}

type OrderFieldKey = keyof OrderFormErrors;

const DEFAULT_PAYMENT_METHOD_ID: PaymentMethodId = PAYMENT_METHODS.some((m) => m.id === 'cod')
  ? 'cod'
  : PAYMENT_METHODS[0].id;

const SUBMIT_FEEDBACK_MS = 600;

export function DirectOrderSection({
  selectedVariant,
  quantity,
  deliveryAreaId,
  onSelectVariant,
  onQuantityChange,
  onSelectDeliveryArea,
}: DirectOrderSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethodId, setPaymentMethodId] =
    useState<PaymentMethodId>(DEFAULT_PAYMENT_METHOD_ID);
  const [errors, setErrors] = useState<OrderFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<OrderFieldKey, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrderSummary | null>(null);

  const submittingRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const confirmationRef = useRef<HTMLDivElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);
  const addressInputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (submittedOrder && confirmationRef.current) {
      confirmationRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [submittedOrder]);

  const deliveryArea = getDeliveryAreaById(deliveryAreaId);
  const paymentMethod =
    PAYMENT_METHODS.find((m) => m.id === paymentMethodId) ?? PAYMENT_METHODS[0];
  const subtotal = calculateSubtotal(selectedVariant.price, quantity);
  const total = calculateOrderTotal(selectedVariant.price, quantity, deliveryArea.charge);

  function validateSingleField(field: OrderFieldKey, nextValues?: { customerName?: string; phone?: string; address?: string }) {
    const allErrors = validateOrderForm({
      customerName: nextValues?.customerName ?? customerName,
      phone: nextValues?.phone ?? phone,
      address: nextValues?.address ?? address,
    });
    setErrors((prev) => ({
      ...prev,
      [field]: allErrors[field],
    }));
  }

  function handleFieldBlur(field: OrderFieldKey) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateSingleField(field);
  }

  function focusFirstInvalid(validationErrors: OrderFormErrors) {
    if (validationErrors.customerName) {
      nameInputRef.current?.focus();
    } else if (validationErrors.phone) {
      phoneInputRef.current?.focus();
    } else if (validationErrors.address) {
      addressInputRef.current?.focus();
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Prevent duplicate submissions from rapid double-clicks or Enter bursts.
    if (submittingRef.current || isSubmitting || submittedOrder) {
      return;
    }

    setSubmitError(null);
    setTouched({ customerName: true, phone: true, address: true });

    const validationErrors = validateOrderForm({ customerName, phone, address });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitError('অনুগ্রহ করে চিহ্নিত তথ্যগুলো সঠিকভাবে পূরণ করুন।');
      focusFirstInvalid(validationErrors);
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    const orderPayload: SubmittedOrderSummary = {
      reference: createOrderReference(),
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      weightLabel: selectedVariant.weightLabel,
      quantity,
      deliveryLabel: deliveryArea.label,
      deliveryEta: deliveryArea.etaLabel,
      paymentId: paymentMethod.id,
      paymentLabel: paymentMethod.label,
      subtotal,
      deliveryCharge: deliveryArea.charge,
      total,
    };

    timerRef.current = window.setTimeout(() => {
      setSubmittedOrder(orderPayload);
      setIsSubmitting(false);
      submittingRef.current = false;
      timerRef.current = null;
    }, SUBMIT_FEEDBACK_MS);
  }

  function handleResetOrder() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    submittingRef.current = false;
    setIsSubmitting(false);
    setSubmitError(null);
    setSubmittedOrder(null);
    setCustomerName('');
    setPhone('');
    setAddress('');
    setPaymentMethodId(DEFAULT_PAYMENT_METHOD_ID);
    setErrors({});
    setTouched({});
  }

  const inputBaseClass =
    'w-full px-4 bg-white border text-[16px] text-[#193B2B] placeholder:text-[#4B5B51]/75 transition-colors focus:outline-none focus:ring-2';

  const paymentDisclosure =
    paymentMethod.id === 'cod'
      ? 'পণ্য হাতে পেয়ে ক্যাশ অন ডেলিভারিতে মূল্য পরিশোধ করবেন।'
      : 'অর্ডার নিশ্চিত হওয়ার পর ফোনে পেমেন্ট নম্বর ও নির্দেশনা পাঠানো হবে।';

  return (
    <section
      id="order"
      aria-labelledby="order-heading"
      className="scroll-mt-16 md:scroll-mt-20 bg-[#FAF6ED] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-8 border-b border-[#193B2B]/14">
          <h2
            id="order-heading"
            className="font-display font-bold text-[#193B2B] text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.15] tracking-[-0.015em]"
          >
            আপনার অর্ডার সম্পন্ন করুন
          </h2>
          <p className="mt-2 text-[15.5px] text-[#3A4A40] leading-relaxed">
            এক পাতাতেই সরাসরি অর্ডার করুন — অ্যাকাউন্ট খোলার প্রয়োজন নেই।
          </p>
        </div>

        {submittedOrder ? (
          <div
            ref={confirmationRef}
            role="status"
            aria-live="polite"
            data-testid="order-confirmation"
            className="mt-10 max-w-3xl bg-[#F3ECE0] border border-[#193B2B]/16 p-7 sm:p-10"
          >
            <div className="flex items-start gap-4">
              <CheckCircle2
                className="h-8 w-8 text-[#193B2B] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-[14px] font-semibold text-[#193B2B]/80 tabular-nums">
                  অর্ডার নম্বর: {submittedOrder.reference}
                </p>
                <h3 className="font-display font-bold text-[26px] sm:text-[30px] text-[#193B2B] leading-tight mt-1">
                  ধন্যবাদ, আপনার অর্ডারটি গৃহীত হয়েছে।
                </h3>
                <p className="mt-2 text-[15px] text-[#3A4A40] leading-relaxed">
                  অর্ডার ও ডেলিভারির সময়সূচি নিশ্চিত করতে আমাদের প্রতিনিধি শীঘ্রই আপনার মোবাইল
                  নম্বরে যোগাযোগ করবেন।
                </p>
              </div>
            </div>

            <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-y border-[#193B2B]/14 py-6 text-[15px]">
              <div>
                <dt className="text-[13px] text-[#4B5B51]">গ্রাহকের নাম</dt>
                <dd className="font-semibold text-[#193B2B] mt-0.5">
                  {submittedOrder.customerName}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-[#4B5B51]">মোবাইল নম্বর</dt>
                <dd className="font-semibold text-[#193B2B] mt-0.5 tabular-nums">
                  {submittedOrder.phone}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[13px] text-[#4B5B51]">সম্পূর্ণ ঠিকানা</dt>
                <dd className="font-semibold text-[#193B2B] mt-0.5">{submittedOrder.address}</dd>
              </div>
              <div>
                <dt className="text-[13px] text-[#4B5B51]">পণ্য ও পরিমাণ</dt>
                <dd className="font-semibold text-[#193B2B] mt-0.5 tabular-nums">
                  খাঁটি গাওয়া ঘি ({submittedOrder.weightLabel}) ×{' '}
                  {toBanglaDigits(submittedOrder.quantity)}টি
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-[#4B5B51]">ডেলিভারি এলাকা</dt>
                <dd className="font-semibold text-[#193B2B] mt-0.5">
                  {submittedOrder.deliveryLabel} ·{' '}
                  <span className="font-normal text-[#4B5B51]">{submittedOrder.deliveryEta}</span>
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-[#4B5B51]">পেমেন্ট পদ্ধতি</dt>
                <dd className="font-semibold text-[#193B2B] mt-0.5">
                  {submittedOrder.paymentLabel}
                </dd>
              </div>
              <div className="tabular-nums">
                <dt className="text-[13px] text-[#4B5B51]">মূল্য বিবরণী</dt>
                <dd className="font-medium text-[#193B2B] mt-0.5">
                  পণ্য {formatBdt(submittedOrder.subtotal)} + ডেলিভারি{' '}
                  {formatBdt(submittedOrder.deliveryCharge)}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="tabular-nums">
                <span className="text-[13.5px] text-[#4B5B51] block">মোট প্রদেয়</span>
                <span className="font-display font-extrabold text-[30px] text-[#193B2B] leading-tight">
                  {formatBdt(submittedOrder.total)}
                </span>
              </div>
              <button
                type="button"
                onClick={handleResetOrder}
                className="h-12 px-7 border border-[#193B2B] text-[#193B2B] text-[15px] font-semibold hover:bg-[#193B2B] hover:text-[#FAF6ED] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#193B2B] focus-visible:outline-offset-2"
              >
                নতুন অর্ডার করুন
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-busy={isSubmitting}
            className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
          >
            {/* Left 7 Cols: Unboxed, clean 3-group checkout form */}
            <div className="lg:col-span-7 space-y-10">
              {/* Group 1: ডেলিভারি তথ্য */}
              <fieldset className="space-y-5">
                <legend className="font-display font-bold text-[20px] sm:text-[22px] text-[#193B2B] mb-1">
                  ডেলিভারি তথ্য
                </legend>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="customer-name"
                      className="block text-[14.5px] font-semibold text-[#193B2B] mb-2"
                    >
                      গ্রাহকের নাম <span className="text-[#A13D2D]">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="customer-name"
                      name="customerName"
                      type="text"
                      autoComplete="name"
                      disabled={isSubmitting}
                      value={customerName}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCustomerName(val);
                        if (touched.customerName || errors.customerName) {
                          validateSingleField('customerName', { customerName: val });
                        }
                        if (submitError) setSubmitError(null);
                      }}
                      onBlur={() => handleFieldBlur('customerName')}
                      placeholder="আপনার পূর্ণ নাম লিখুন"
                      aria-invalid={Boolean(errors.customerName)}
                      aria-describedby={errors.customerName ? 'customer-name-error' : undefined}
                      className={`${inputBaseClass} h-[52px] ${
                        errors.customerName
                          ? 'border-[#A13D2D] focus:border-[#A13D2D] focus:ring-[#A13D2D]/20'
                          : 'border-[#193B2B]/30 focus:border-[#193B2B] focus:ring-[#193B2B]/20'
                      } disabled:opacity-60`}
                    />
                    {errors.customerName && (
                      <p
                        id="customer-name-error"
                        role="alert"
                        className="mt-1.5 text-[13.5px] font-medium text-[#A13D2D]"
                      >
                        {errors.customerName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="customer-phone"
                      className="block text-[14.5px] font-semibold text-[#193B2B] mb-2"
                    >
                      মোবাইল নম্বর <span className="text-[#A13D2D]">*</span>
                    </label>
                    <input
                      ref={phoneInputRef}
                      id="customer-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      disabled={isSubmitting}
                      value={phone}
                      onChange={(e) => {
                        const val = e.target.value;
                        setPhone(val);
                        if (touched.phone || errors.phone) {
                          validateSingleField('phone', { phone: val });
                        }
                        if (submitError) setSubmitError(null);
                      }}
                      onBlur={() => handleFieldBlur('phone')}
                      placeholder="যেমন: ০১৭XXXXXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'customer-phone-error' : undefined}
                      className={`${inputBaseClass} h-[52px] tabular-nums ${
                        errors.phone
                          ? 'border-[#A13D2D] focus:border-[#A13D2D] focus:ring-[#A13D2D]/20'
                          : 'border-[#193B2B]/30 focus:border-[#193B2B] focus:ring-[#193B2B]/20'
                      } disabled:opacity-60`}
                    />
                    {errors.phone && (
                      <p
                        id="customer-phone-error"
                        role="alert"
                        className="mt-1.5 text-[13.5px] font-medium text-[#A13D2D]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="customer-address"
                    className="block text-[14.5px] font-semibold text-[#193B2B] mb-2"
                  >
                    সম্পূর্ণ ঠিকানা <span className="text-[#A13D2D]">*</span>
                  </label>
                  <textarea
                    ref={addressInputRef}
                    id="customer-address"
                    name="address"
                    rows={3}
                    autoComplete="street-address"
                    disabled={isSubmitting}
                    value={address}
                    onChange={(e) => {
                      const val = e.target.value;
                      setAddress(val);
                      if (touched.address || errors.address) {
                        validateSingleField('address', { address: val });
                      }
                      if (submitError) setSubmitError(null);
                    }}
                    onBlur={() => handleFieldBlur('address')}
                    placeholder="বাসা/ফ্ল্যাট নম্বর, রাস্তা, এলাকা ও জেলা"
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={errors.address ? 'customer-address-error' : undefined}
                    className={`${inputBaseClass} min-h-[104px] py-3 resize-y ${
                      errors.address
                        ? 'border-[#A13D2D] focus:border-[#A13D2D] focus:ring-[#A13D2D]/20'
                        : 'border-[#193B2B]/30 focus:border-[#193B2B] focus:ring-[#193B2B]/20'
                    } disabled:opacity-60`}
                  />
                  {errors.address && (
                    <p
                      id="customer-address-error"
                      role="alert"
                      className="mt-1.5 text-[13.5px] font-medium text-[#A13D2D]"
                    >
                      {errors.address}
                    </p>
                  )}
                </div>
              </fieldset>

              {/* Group 2: ডেলিভারি এলাকা */}
              <div className="pt-8 border-t border-[#193B2B]/14">
                <fieldset>
                  <legend className="font-display font-bold text-[20px] sm:text-[22px] text-[#193B2B] mb-4">
                    ডেলিভারি এলাকা
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {DELIVERY_AREAS.map((area) => {
                      const checked = area.id === deliveryAreaId;
                      return (
                        <label
                          key={area.id}
                          className={`relative flex items-start justify-between gap-3 p-4 min-h-[76px] border-2 cursor-pointer transition-colors ${
                            checked
                              ? 'bg-[#193B2B]/[0.04] border-[#193B2B]'
                              : 'bg-white border-[#193B2B]/20 hover:border-[#193B2B]/55'
                          } ${isSubmitting ? 'opacity-60 pointer-events-none' : ''}`}
                        >
                          <input
                            type="radio"
                            name="deliveryArea"
                            value={area.id}
                            checked={checked}
                            disabled={isSubmitting}
                            onChange={() => onSelectDeliveryArea(area.id)}
                            className="peer sr-only"
                          />
                          <span className="flex items-start gap-3 peer-focus-visible:outline-2 peer-focus-visible:outline-[#193B2B] peer-focus-visible:outline-offset-4">
                            <span
                              aria-hidden="true"
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                                checked ? 'border-[#193B2B]' : 'border-[#193B2B]/40'
                              }`}
                            >
                              {checked && <span className="h-2.5 w-2.5 rounded-full bg-[#193B2B]" />}
                            </span>
                            <span>
                              <span className="block text-[15.5px] font-semibold text-[#193B2B] leading-snug">
                                {area.label}
                              </span>
                              <span className="block text-[13.5px] text-[#4B5B51] mt-1 leading-snug">
                                {area.etaLabel}
                              </span>
                            </span>
                          </span>
                          <span className="text-[16px] font-bold text-[#193B2B] tabular-nums whitespace-nowrap">
                            {formatBdt(area.charge)}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              </div>

              {/* Group 3: পেমেন্ট পদ্ধতি */}
              <div className="pt-8 border-t border-[#193B2B]/14">
                <fieldset>
                  <legend className="font-display font-bold text-[20px] sm:text-[22px] text-[#193B2B] mb-4">
                    পেমেন্ট পদ্ধতি
                  </legend>
                  <div className="space-y-3">
                    {PAYMENT_METHODS.map((method) => {
                      const checked = method.id === paymentMethodId;
                      return (
                        <label
                          key={method.id}
                          className={`flex items-center justify-between gap-4 px-4 py-3.5 min-h-[64px] border-2 cursor-pointer transition-colors ${
                            checked
                              ? 'bg-[#193B2B]/[0.04] border-[#193B2B]'
                              : 'bg-white border-[#193B2B]/20 hover:border-[#193B2B]/55'
                          } ${isSubmitting ? 'opacity-60 pointer-events-none' : ''}`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={method.id}
                            checked={checked}
                            disabled={isSubmitting}
                            onChange={() => setPaymentMethodId(method.id)}
                            className="peer sr-only"
                          />
                          <span className="flex items-center gap-3 min-w-0 peer-focus-visible:outline-2 peer-focus-visible:outline-[#193B2B] peer-focus-visible:outline-offset-4">
                            <span
                              aria-hidden="true"
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                                checked ? 'border-[#193B2B]' : 'border-[#193B2B]/40'
                              }`}
                            >
                              {checked && <span className="h-2.5 w-2.5 rounded-full bg-[#193B2B]" />}
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[15.5px] font-semibold text-[#193B2B] leading-snug">
                                {method.label}
                              </span>
                              <span className="block text-[13px] text-[#4B5B51] mt-0.5 leading-snug">
                                {method.detail}
                              </span>
                            </span>
                          </span>
                          <PaymentLogo id={method.id} />
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              </div>
            </div>

            {/* Right 5 Cols: Warm Ivory Sticky Order Summary with inline product editing */}
            <aside
              aria-label="অর্ডার সারসংক্ষেপ"
              className="lg:col-span-5 lg:sticky lg:top-24 bg-[#F3ECE0] border border-[#193B2B]/14 p-6 sm:p-7 text-[#193B2B]"
            >
              <h3 className="font-display font-bold text-[22px] leading-tight pb-4 border-b border-[#193B2B]/14">
                অর্ডার সারসংক্ষেপ
              </h3>

              {/* Editable Product Row */}
              <div className="py-5 border-b border-[#193B2B]/14 space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="h-16 w-16 shrink-0 bg-[#FAF6ED] overflow-hidden">
                    <SmartImage
                      src={BRAND_ASSETS.productJarStudio}
                      alt={`খাঁটি গাওয়া ঘি — ${selectedVariant.weightLabel}`}
                      className="h-full w-full object-contain"
                      fallbackLabel={selectedVariant.weightLabel}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-bold text-[17px] text-[#193B2B] leading-snug">
                      খাঁটি গাওয়া ঘি
                    </p>
                    <p className="text-[13.5px] text-[#4B5B51] mt-0.5 tabular-nums">
                      {formatBdt(selectedVariant.price)} / {selectedVariant.weightLabel}
                    </p>
                  </div>
                  <p
                    data-testid="summary-line-total"
                    className="text-[16.5px] font-bold text-[#193B2B] tabular-nums whitespace-nowrap"
                  >
                    {formatBdt(subtotal)}
                  </p>
                </div>

                {/* Weight & Quantity modification right inside Order Summary */}
                <fieldset disabled={isSubmitting}>
                  <legend className="text-[13px] font-semibold text-[#3A4A40] mb-2">
                    ওজন পরিবর্তন করুন
                  </legend>
                  <div className="grid grid-cols-3 gap-2">
                    {PRODUCT_VARIANTS.map((variant) => {
                      const active = variant.id === selectedVariant.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => onSelectVariant(variant.id)}
                          aria-pressed={active}
                          className={`min-h-[44px] px-2 text-[13.5px] sm:text-[14px] font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed ${
                            active
                              ? 'bg-[#193B2B]/[0.07] text-[#193B2B] border-2 border-[#193B2B]'
                              : 'bg-[#FAF6ED] text-[#193B2B] border border-[#193B2B]/22 hover:border-[#193B2B]/60'
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                          <span>{variant.weightLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <span className="text-[13.5px] font-semibold text-[#3A4A40]">পরিমাণ</span>
                  <div className={isSubmitting ? 'opacity-60 pointer-events-none' : ''}>
                    <QuantityStepper
                      value={quantity}
                      onChange={onQuantityChange}
                      idPrefix="order-qty"
                      size="default"
                    />
                  </div>
                </div>
              </div>

              {/* Price Breakdown */}
              <dl className="mt-5 space-y-3 text-[15px] tabular-nums">
                <div className="flex items-center justify-between text-[#3A4A40]">
                  <dt>সাবটোটাল ({toBanglaDigits(quantity)}টি জার)</dt>
                  <dd data-testid="summary-subtotal" className="font-medium text-[#193B2B]">
                    {formatBdt(subtotal)}
                  </dd>
                </div>
                <div className="flex items-center justify-between text-[#3A4A40]">
                  <dt>ডেলিভারি চার্জ ({deliveryArea.label})</dt>
                  <dd data-testid="summary-delivery" className="font-medium text-[#193B2B]">
                    {formatBdt(deliveryArea.charge)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between pt-4 border-t border-[#193B2B]/18">
                  <dt className="text-[17px] font-bold text-[#193B2B]">মোট প্রদেয়</dt>
                  <dd
                    data-testid="summary-total"
                    className="font-display font-extrabold text-[30px] sm:text-[32px] text-[#193B2B] leading-none"
                  >
                    {formatBdt(total)}
                  </dd>
                </div>
              </dl>

              <p className="mt-3 text-[13px] leading-relaxed text-[#4B5B51]">
                সকল পণ্যের মূল্য ও ডেলিভারি চার্জসহ মোট প্রদেয়। {paymentDisclosure}
              </p>

              {submitError && (
                <p
                  role="alert"
                  className="mt-4 text-[13.5px] font-medium text-[#A13D2D]"
                >
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                data-testid="order-submit-button"
                className="mt-5 w-full h-14 bg-[#193B2B] text-[#FAF6ED] text-[17px] sm:text-[18px] font-bold flex items-center justify-center gap-2.5 transition-colors duration-150 hover:bg-[#112A1E] disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-[#193B2B] focus-visible:outline-offset-2 tabular-nums"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin shrink-0" aria-hidden="true" />
                    <span>অর্ডার প্রক্রিয়াকরণ হচ্ছে...</span>
                  </>
                ) : (
                  <span>{formatBdtCompact(total)} · অর্ডার নিশ্চিত করুন</span>
                )}
              </button>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}
