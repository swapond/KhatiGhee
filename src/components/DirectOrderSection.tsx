import { useState, type FormEvent } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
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
  getDeliveryAreaById,
  toBanglaDigits,
  validateOrderForm,
  type OrderFormErrors,
} from '../utils/pricing';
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
  paymentLabel: string;
  subtotal: number;
  deliveryCharge: number;
  total: number;
}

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
  const [paymentMethodId, setPaymentMethodId] = useState<PaymentMethodId>('cod');
  const [errors, setErrors] = useState<OrderFormErrors>({});
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrderSummary | null>(null);

  const deliveryArea = getDeliveryAreaById(deliveryAreaId);
  const paymentMethod =
    PAYMENT_METHODS.find((m) => m.id === paymentMethodId) ?? PAYMENT_METHODS[0];
  const subtotal = calculateSubtotal(selectedVariant.price, quantity);
  const total = calculateOrderTotal(selectedVariant.price, quantity, deliveryArea.charge);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateOrderForm({ customerName, phone, address });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedOrder({
      reference: createOrderReference(),
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      weightLabel: selectedVariant.weightLabel,
      quantity,
      deliveryLabel: deliveryArea.label,
      paymentLabel: paymentMethod.label,
      subtotal,
      deliveryCharge: deliveryArea.charge,
      total,
    });
  }

  function handleResetOrder() {
    setSubmittedOrder(null);
    setCustomerName('');
    setPhone('');
    setAddress('');
    setErrors({});
  }

  return (
    <section
      id="order"
      aria-labelledby="order-heading"
      className="bg-[#FAF6ED] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-[14px] font-semibold text-[#A13D2D] mb-1.5">
            সরাসরি অর্ডার করুন · অ্যাকাউন্ট খোলার প্রয়োজন নেই
          </p>
          <h2
            id="order-heading"
            className="font-display font-bold text-[#193B2B] text-[clamp(2rem,4.2vw,3.2rem)] leading-[1.12] tracking-[-0.015em]"
          >
            আজই ঘরে আনুন ঘিয়ের সুবাস।
          </h2>
        </div>

        {submittedOrder ? (
          <div
            role="status"
            aria-live="polite"
            data-testid="order-confirmation"
            className="max-w-3xl bg-[#F4ECDC] border border-[#193B2B]/25 p-7 sm:p-10"
          >
            <div className="flex items-start gap-4">
              <CheckCircle2 className="h-8 w-8 text-[#193B2B] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-[14px] font-semibold text-[#A13D2D]">
                  প্রোটোটাইপ অর্ডার রেফারেন্স: {submittedOrder.reference}
                </p>
                <h3 className="font-display font-bold text-[28px] text-[#193B2B] leading-tight mt-1">
                  ধন্যবাদ, আপনার অর্ডার অনুরোধটি গৃহীত হয়েছে।
                </h3>
                <p className="mt-2 text-[15px] text-[#4B5B51]">
                  এটি একটি ইন্টারেক্টিভ প্রোটোটাইপ। বাস্তব স্টোরে এই ধাপের পর ফোনে অর্ডার নিশ্চিত করা হবে।
                </p>
              </div>
            </div>

            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-y border-[#193B2B]/15 py-6 text-[15px]">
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
                  KhatiGhee {submittedOrder.weightLabel} × {toBanglaDigits(submittedOrder.quantity)}টি
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-[#4B5B51]">পেমেন্ট ও এলাকা</dt>
                <dd className="font-semibold text-[#193B2B] mt-0.5">
                  {submittedOrder.paymentLabel} · {submittedOrder.deliveryLabel}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="tabular-nums">
                <span className="text-[13px] text-[#4B5B51] block">মোট প্রদেয় (নমুনা মূল্য)</span>
                <span className="font-display font-bold text-[30px] text-[#193B2B]">
                  {formatBdt(submittedOrder.total)}
                </span>
              </div>
              <button
                type="button"
                onClick={handleResetOrder}
                className="h-12 px-7 border border-[#193B2B] text-[#193B2B] text-[15px] font-semibold hover:bg-[#193B2B] hover:text-[#FAF6ED] transition-colors cursor-pointer"
              >
                নতুন অর্ডার করুন
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            {/* Left 7 Cols: Form Fields */}
            <div className="lg:col-span-7 space-y-7 bg-[#F5EFE2] border border-[#193B2B]/15 p-6 sm:p-8 lg:p-9">
              {/* Step 1: Weight & Quantity */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pb-6 border-b border-[#193B2B]/12">
                <fieldset className="sm:col-span-8">
                  <legend className="text-[14px] font-semibold text-[#193B2B] mb-2.5">
                    ওজন বেছে নিন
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
                          className={`h-11 px-2 text-[14px] sm:text-[15px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#193B2B] text-[#FAF6ED] border-[#193B2B]'
                              : 'bg-[#FAF6ED] text-[#193B2B] border-[#193B2B]/22 hover:border-[#193B2B]'
                          }`}
                        >
                          {variant.weightLabel}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="sm:col-span-4">
                  <span className="block text-[14px] font-semibold text-[#193B2B] mb-2.5">
                    পরিমাণ
                  </span>
                  <QuantityStepper
                    value={quantity}
                    onChange={onQuantityChange}
                    idPrefix="order-qty"
                  />
                </div>
              </div>

              {/* Step 2: Customer Details */}
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-[14px] font-semibold text-[#193B2B] mb-1.5"
                  >
                    গ্রাহকের নাম <span className="text-[#A13D2D]">*</span>
                  </label>
                  <input
                    id="customer-name"
                    name="customerName"
                    type="text"
                    autoComplete="name"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (errors.customerName) {
                        setErrors((prev) => ({ ...prev, customerName: undefined }));
                      }
                    }}
                    placeholder="আপনার পূর্ণ নাম লিখুন"
                    aria-invalid={Boolean(errors.customerName)}
                    aria-describedby={errors.customerName ? 'customer-name-error' : undefined}
                    className={`w-full h-12 px-4 bg-[#FAF6ED] border text-[15px] text-[#1C2B22] placeholder:text-[#4B5B51]/65 focus:outline-none focus:ring-2 focus:ring-[#193B2B]/30 ${
                      errors.customerName ? 'border-[#A13D2D]' : 'border-[#193B2B]/25 focus:border-[#193B2B]'
                    }`}
                  />
                  {errors.customerName && (
                    <p id="customer-name-error" role="alert" className="mt-1.5 text-[13px] font-medium text-[#A13D2D]">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="customer-phone"
                    className="block text-[14px] font-semibold text-[#193B2B] mb-1.5"
                  >
                    মোবাইল নম্বর <span className="text-[#A13D2D]">*</span>
                  </label>
                  <input
                    id="customer-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) {
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }
                    }}
                    placeholder="যেমন: ০১৭XXXXXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'customer-phone-error' : undefined}
                    className={`w-full h-12 px-4 bg-[#FAF6ED] border text-[15px] text-[#1C2B22] placeholder:text-[#4B5B51]/65 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#193B2B]/30 ${
                      errors.phone ? 'border-[#A13D2D]' : 'border-[#193B2B]/25 focus:border-[#193B2B]'
                    }`}
                  />
                  {errors.phone && (
                    <p id="customer-phone-error" role="alert" className="mt-1.5 text-[13px] font-medium text-[#A13D2D]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="customer-address"
                    className="block text-[14px] font-semibold text-[#193B2B] mb-1.5"
                  >
                    সম্পূর্ণ ঠিকানা <span className="text-[#A13D2D]">*</span>
                  </label>
                  <textarea
                    id="customer-address"
                    name="address"
                    rows={3}
                    autoComplete="street-address"
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      if (errors.address) {
                        setErrors((prev) => ({ ...prev, address: undefined }));
                      }
                    }}
                    placeholder="বাসা/ফ্ল্যাট নম্বর, রাস্তা, এলাকা ও জেলা"
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={errors.address ? 'customer-address-error' : undefined}
                    className={`w-full px-4 py-3 bg-[#FAF6ED] border text-[15px] text-[#1C2B22] placeholder:text-[#4B5B51]/65 focus:outline-none focus:ring-2 focus:ring-[#193B2B]/30 resize-y ${
                      errors.address ? 'border-[#A13D2D]' : 'border-[#193B2B]/25 focus:border-[#193B2B]'
                    }`}
                  />
                  {errors.address && (
                    <p id="customer-address-error" role="alert" className="mt-1.5 text-[13px] font-medium text-[#A13D2D]">
                      {errors.address}
                    </p>
                  )}
                </div>
              </div>

              {/* Step 3: Delivery Area */}
              <fieldset className="pt-2">
                <legend className="text-[14px] font-semibold text-[#193B2B] mb-2.5">
                  ডেলিভারি এলাকা নির্বাচন করুন
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DELIVERY_AREAS.map((area) => {
                    const checked = area.id === deliveryAreaId;
                    return (
                      <label
                        key={area.id}
                        className={`flex items-start justify-between gap-3 p-4 border cursor-pointer transition-colors min-h-[68px] ${
                          checked
                            ? 'bg-[#FAF6ED] border-[#193B2B] ring-1 ring-[#193B2B]'
                            : 'bg-[#FAF6ED]/60 border-[#193B2B]/20 hover:border-[#193B2B]/60'
                        }`}
                      >
                        <span className="flex items-start gap-2.5">
                          <input
                            type="radio"
                            name="deliveryArea"
                            value={area.id}
                            checked={checked}
                            onChange={() => onSelectDeliveryArea(area.id)}
                            className="mt-1 accent-[#193B2B] h-4 w-4"
                          />
                          <span>
                            <span className="block text-[15px] font-semibold text-[#193B2B]">
                              {area.label}
                            </span>
                            <span className="block text-[12.5px] text-[#4B5B51] mt-0.5">
                              {area.etaLabel}
                            </span>
                          </span>
                        </span>
                        <span className="text-[15px] font-bold text-[#193B2B] tabular-nums whitespace-nowrap">
                          {formatBdt(area.charge)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Step 4: Payment Methods */}
              <fieldset className="pt-2">
                <legend className="text-[14px] font-semibold text-[#193B2B] mb-2.5">
                  পেমেন্ট পদ্ধতি
                </legend>
                <div className="space-y-2.5">
                  {PAYMENT_METHODS.map((method) => {
                    const checked = method.id === paymentMethodId;
                    return (
                      <label
                        key={method.id}
                        className={`flex items-center gap-3 px-4 py-3 border cursor-pointer transition-colors min-h-[52px] ${
                          checked
                            ? 'bg-[#FAF6ED] border-[#193B2B] ring-1 ring-[#193B2B]'
                            : 'bg-[#FAF6ED]/60 border-[#193B2B]/20 hover:border-[#193B2B]/60'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.id}
                          checked={checked}
                          onChange={() => setPaymentMethodId(method.id)}
                          className="accent-[#193B2B] h-4 w-4 shrink-0"
                        />
                        <span className="flex flex-wrap items-baseline gap-x-2">
                          <span className="text-[15px] font-semibold text-[#193B2B]">
                            {method.label}
                          </span>
                          <span className="text-[13px] text-[#4B5B51]">— {method.detail}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            {/* Right 5 Cols: Sticky Order Summary */}
            <aside
              aria-label="অর্ডার সারসংক্ষেপ"
              className="lg:col-span-5 lg:sticky lg:top-24 bg-[#193B2B] text-[#FAF6ED] p-6 sm:p-8"
            >
              <h3 className="font-display font-bold text-[24px] leading-tight pb-4 border-b border-[#FAF6ED]/15">
                অর্ডার সারসংক্ষেপ
              </h3>

              <div className="mt-5 flex items-center gap-4 pb-5 border-b border-[#FAF6ED]/15">
                <div className="h-20 w-20 shrink-0 bg-[#FAF6ED] p-1.5 overflow-hidden">
                  <SmartImage
                    src={BRAND_ASSETS.productJarStudio}
                    alt={`KhatiGhee ${selectedVariant.weightLabel}`}
                    className="h-full w-full object-contain"
                    fallbackLabel={selectedVariant.weightLabel}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[17px] text-[#FAF6ED]">
                    KhatiGhee খাঁটি গাওয়া ঘি
                  </p>
                  <p className="text-[14px] text-[#EDE2CE]/80 mt-0.5 tabular-nums">
                    ওজন: {selectedVariant.weightLabel} · পরিমাণ: {toBanglaDigits(quantity)}টি
                  </p>
                </div>
                <p className="text-[17px] font-bold text-[#D9A441] tabular-nums whitespace-nowrap">
                  {formatBdt(subtotal)}
                </p>
              </div>

              <dl className="mt-5 space-y-3 text-[15px] tabular-nums">
                <div className="flex items-center justify-between text-[#EDE2CE]/90">
                  <dt>সাবটোটাল</dt>
                  <dd data-testid="summary-subtotal">{formatBdt(subtotal)}</dd>
                </div>
                <div className="flex items-center justify-between text-[#EDE2CE]/90">
                  <dt>ডেলিভারি চার্জ ({deliveryArea.label})</dt>
                  <dd data-testid="summary-delivery">{formatBdt(deliveryArea.charge)}</dd>
                </div>
                <div className="flex items-baseline justify-between pt-4 border-t border-[#FAF6ED]/20">
                  <dt className="text-[17px] font-semibold text-[#FAF6ED]">মোট প্রদেয়</dt>
                  <dd
                    data-testid="summary-total"
                    className="font-display font-extrabold text-[32px] text-[#D9A441] leading-none"
                  >
                    {formatBdt(total)}
                  </dd>
                </div>
              </dl>

              <p className="mt-3 text-[12.5px] leading-relaxed text-[#EDE2CE]/75">
                প্রোটোটাইপ নমুনা মূল্য ও ডেলিভারি চার্জ প্রদর্শিত। চূড়ান্ত বিল অর্ডার নিশ্চিত করার
                সময় ফোনে জানিয়ে দেওয়া হবে।
              </p>

              <button
                type="submit"
                className="mt-6 w-full h-14 bg-[#D9A441] text-[#193B2B] text-[18px] font-bold transition-colors duration-150 hover:bg-[#E3B456] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FAF6ED] focus-visible:outline-offset-2"
              >
                অর্ডার নিশ্চিত করুন
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-[13px] text-[#EDE2CE]/80">
                <ShieldCheck className="h-4 w-4 text-[#D9A441] shrink-0" aria-hidden="true" />
                <span>অর্ডার করতে কোনো অগ্রিম অ্যাকাউন্টের প্রয়োজন নেই</span>
              </div>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}
