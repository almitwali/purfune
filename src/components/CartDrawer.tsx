import { useEffect, useState, type FormEvent } from 'react';
import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  DAMIETTA_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  OTHER_GOV_SHIPPING_FEE,
  type BottleSize,
  type PerfumeItem,
} from '../data/perfumes';
import { ResilientImage } from './ResilientImage';

export interface CartEntry {
  perfume: PerfumeItem;
  size: BottleSize;
  quantity: number;
}

interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  region: string;
  address: string;
  total: number;
  shippingFee: number;
  itemsCount: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQuantity: (perfumeId: string, size: BottleSize, delta: number) => void;
  onRemoveItem: (perfumeId: string, size: BottleSize) => void;
  onClearCart: () => void;
}

const REGIONS = [
  { id: 'damietta-city', label: 'مدينة دمياط (توصيل خلال ٢٤ ساعة)', isDamietta: true },
  { id: 'new-damietta', label: 'دمياط الجديدة (توصيل خلال ٢٤ ساعة)', isDamietta: true },
  { id: 'ras-elbar', label: 'رأس البر وعزبة البرج', isDamietta: true },
  { id: 'damietta-centers', label: 'مراكز دمياط (فارسكور · الزرقا · كفر سعد)', isDamietta: true },
  { id: 'other-gov', label: 'محافظات مصر الأخرى (٢–٤ أيام عمل)', isDamietta: false },
];

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [regionId, setRegionId] = useState(REGIONS[0].id);
  const [address, setAddress] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('bag');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, entry) => sum + entry.perfume.prices[entry.size] * entry.quantity,
    0
  );
  const selectedRegion = REGIONS.find((r) => r.id === regionId) ?? REGIONS[0];
  const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingFee =
    items.length === 0 || qualifiesForFreeShipping
      ? 0
      : selectedRegion.isDamietta
      ? DAMIETTA_SHIPPING_FEE
      : OTHER_GOV_SHIPPING_FEE;
  const total = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleCheckoutSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanedPhone = phone.replace(/\s+/g, '');

    if (customerName.trim().length < 3) {
      setErrorMsg('يرجى كتابة الاسم الكامل بشكل صحيح.');
      return;
    }
    if (!/^01[0-2,5][0-9]{8}$/.test(cleanedPhone)) {
      setErrorMsg('يرجى إدخال رقم هاتف مصري صحيح مكوّن من ١١ رقماً (يبدأ بـ 01).');
      return;
    }
    if (address.trim().length < 6) {
      setErrorMsg('يرجى توضيح العنوان التفصيلي لتسليم الطلب بدقة.');
      return;
    }

    setErrorMsg('');
    const orderNumber = `AMN-${Math.floor(2100 + Math.random() * 7800)}`;
    const itemsCount = items.reduce((acc, item) => acc + item.quantity, 0);

    setConfirmedOrder({
      orderNumber,
      customerName: customerName.trim(),
      phone: cleanedPhone,
      region: selectedRegion.label,
      address: address.trim(),
      total,
      shippingFee,
      itemsCount,
    });
    onClearCart();
    setStep('confirmed');
  };

  const handleResetAndClose = () => {
    setStep('bag');
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141210]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={handleResetAndClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#F8F6F1] text-[#171412] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E4DFD3] px-6 py-5">
          <div>
            <h2 id="cart-drawer-title" className="font-display text-2xl font-bold text-[#171412]">
              {step === 'bag' && 'سلة الطلبات'}
              {step === 'checkout' && 'تأكيد الطلب — الدفع عند الاستلام'}
              {step === 'confirmed' && 'تم استلام طلبك بنجاح'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="إغلاق سلة الطلبات"
            className="flex h-10 w-10 items-center justify-center text-[#5C554C] transition-colors hover:bg-[#EFECE4] hover:text-[#171412]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="space-y-6 py-4">
              <div className="flex items-center gap-3 border-b border-[#E4DFD3] pb-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#171412] text-[#F8F6F1]">
                  <Check className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-[#6B6359]">حالة الطلب</p>
                  <p className="font-semibold text-[#171412]">
                    تم التأكيد — جاري التجهيز في فرع دمياط
                  </p>
                </div>
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-[#EFECE4] pb-2.5">
                  <dt className="text-[#6B6359]">رقم الطلب</dt>
                  <dd className="font-semibold tabular-nums text-[#171412]" dir="ltr">
                    #{confirmedOrder.orderNumber}
                  </dd>
                </div>
                <div className="flex justify-between border-b border-[#EFECE4] pb-2.5">
                  <dt className="text-[#6B6359]">الاسم</dt>
                  <dd className="font-medium text-[#171412]">{confirmedOrder.customerName}</dd>
                </div>
                <div className="flex justify-between border-b border-[#EFECE4] pb-2.5">
                  <dt className="text-[#6B6359]">الهاتف</dt>
                  <dd className="tabular-nums text-[#171412]" dir="ltr">
                    {confirmedOrder.phone}
                  </dd>
                </div>
                <div className="flex justify-between border-b border-[#EFECE4] pb-2.5">
                  <dt className="text-[#6B6359]">المنطقة</dt>
                  <dd className="text-left text-[#171412]">{confirmedOrder.region}</dd>
                </div>
                <div className="flex justify-between border-b border-[#EFECE4] pb-2.5">
                  <dt className="text-[#6B6359]">العنوان</dt>
                  <dd className="max-w-[65%] text-left text-[#171412]">{confirmedOrder.address}</dd>
                </div>
                <div className="flex justify-between pt-1 text-base font-semibold">
                  <dt className="text-[#171412]">المطلوب عند الاستلام ({confirmedOrder.itemsCount} عبوة)</dt>
                  <dd className="tabular-nums text-[#8F6B32]">
                    {confirmedOrder.total.toLocaleString('ar-EG')} ج.م
                  </dd>
                </div>
              </dl>

              <p className="text-xs leading-relaxed text-[#5C554C]">
                سيتواصل معك أحد مسؤولي فرع دمياط هاتفياً خلال ساعات العمل لتأكيد موعد التسليم.
              </p>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full min-h-[44px] bg-[#171412] px-5 py-3 text-sm font-medium text-[#F8F6F1] whitespace-nowrap transition-colors hover:bg-[#2E2924]"
              >
                العودة إلى الموقع
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="font-display text-2xl font-bold text-[#171412]">
                سلة الطلبات فارغة حالياً
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5C554C]">
                تصفح مجموعة عطور أمين الأصلية واختر الحجم المناسب لك، مع خدمة الدفع عند الاستلام داخل دمياط وجميع المحافظات.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-6 min-h-[44px] bg-[#171412] px-6 py-2.5 text-sm font-medium text-[#F8F6F1] whitespace-nowrap transition-colors hover:bg-[#2E2924]"
              >
                تصفح العطور
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-5">
              {/* Free shipping notice */}
              <div className="border-b border-[#E4DFD3] pb-4 text-xs text-[#5C554C]">
                {qualifiesForFreeShipping ? (
                  <p className="font-medium text-[#171412]">
                    طلبك مؤهل للشحن المجاني داخل دمياط وجميع المحافظات.
                  </p>
                ) : (
                  <p>
                    أضف بقيمة{' '}
                    <span className="font-semibold tabular-nums text-[#171412]">
                      {remainingForFreeShipping.toLocaleString('ar-EG')} ج.م
                    </span>{' '}
                    للحصول على توصيل مجاني (للطلبات فوق{' '}
                    <span className="tabular-nums">
                      {FREE_SHIPPING_THRESHOLD.toLocaleString('ar-EG')}
                    </span>{' '}
                    ج.م).
                  </p>
                )}
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-[#E4DFD3]">
                {items.map((entry) => {
                  const unitPrice = entry.perfume.prices[entry.size];
                  return (
                    <li
                      key={`${entry.perfume.id}-${entry.size}`}
                      className="flex gap-4 py-4 first:pt-0"
                    >
                      <div className="h-20 w-20 shrink-0 overflow-hidden bg-[#EFECE4]">
                        <ResilientImage
                          src={entry.perfume.image}
                          alt={entry.perfume.imageAlt}
                          fallbackTitle={entry.perfume.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-display text-lg font-bold leading-snug text-[#171412]">
                              {entry.perfume.name}
                            </h3>
                            <p className="text-xs text-[#6B6359]">
                              حجم {entry.size === '50ml' ? '٥٠ مل' : '١٠٠ مل'} ·{' '}
                              {entry.perfume.categoryLabel}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(entry.perfume.id, entry.size)}
                            aria-label={`حذف ${entry.perfume.name}`}
                            className="p-1 text-[#6B6359] transition-colors hover:text-[#171412]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#D8D1C2] bg-white">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(entry.perfume.id, entry.size, -1)
                              }
                              aria-label="تقليل الكمية"
                              className="flex h-8 w-8 items-center justify-center text-[#171412] hover:bg-[#EFECE4]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-semibold tabular-nums">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(entry.perfume.id, entry.size, 1)
                              }
                              aria-label="زيادة الكمية"
                              className="flex h-8 w-8 items-center justify-center text-[#171412] hover:bg-[#EFECE4]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold tabular-nums text-[#171412]">
                            {(unitPrice * entry.quantity).toLocaleString('ar-EG')} ج.م
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <form id="cod-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <p className="text-xs leading-relaxed text-[#5C554C]">
                الدفع نقداً عند الاستلام بعد فحص العبوة. لا نطلب أي بيانات بنكية مسبقة.
              </p>

              {errorMsg && (
                <div
                  role="alert"
                  className="border border-[#9A3412]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]"
                >
                  {errorMsg}
                </div>
              )}

              <div>
                <label htmlFor="cod-name" className="block text-xs font-medium text-[#171412]">
                  الاسم الكامل
                </label>
                <input
                  id="cod-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="مثال: أحمد محمد حسن"
                  className="mt-1.5 w-full min-h-[44px] border border-[#D8D1C2] bg-white px-3.5 py-2.5 text-sm text-[#171412] placeholder:text-[#9A9185]"
                />
              </div>

              <div>
                <label htmlFor="cod-phone" className="block text-xs font-medium text-[#171412]">
                  رقم الهاتف (للتأكيد والتوصيل)
                </label>
                <input
                  id="cod-phone"
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01012345678"
                  className="mt-1.5 w-full min-h-[44px] border border-[#D8D1C2] bg-white px-3.5 py-2.5 text-left text-sm tabular-nums text-[#171412] placeholder:text-[#9A9185]"
                />
              </div>

              <div>
                <label htmlFor="cod-region" className="block text-xs font-medium text-[#171412]">
                  نطاق التوصيل
                </label>
                <select
                  id="cod-region"
                  value={regionId}
                  onChange={(e) => setRegionId(e.target.value)}
                  className="mt-1.5 w-full min-h-[44px] border border-[#D8D1C2] bg-white px-3.5 py-2.5 text-sm text-[#171412]"
                >
                  {REGIONS.map((region) => (
                    <option key={region.id} value={region.id}>
                      {region.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="cod-address" className="block text-xs font-medium text-[#171412]">
                  العنوان التفصيلي
                </label>
                <textarea
                  id="cod-address"
                  rows={3}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="الشارع، رقم العمارة، علامة مميزة قريبة..."
                  className="mt-1.5 w-full border border-[#D8D1C2] bg-white px-3.5 py-2.5 text-sm text-[#171412] placeholder:text-[#9A9185]"
                />
              </div>
            </form>
          )}
        </div>

        {/* Footer Totals & Actions */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-[#E4DFD3] bg-[#EFECE4]/60 px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#5C554C]">
                <span>المجموع الفرعي</span>
                <span className="tabular-nums">{subtotal.toLocaleString('ar-EG')} ج.م</span>
              </div>
              <div className="flex justify-between text-[#5C554C]">
                <span>التوصيل</span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'مجاني' : `${shippingFee.toLocaleString('ar-EG')} ج.م`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#D8D1C2] pt-2.5 text-base font-semibold text-[#171412]">
                <span>الإجمالي عند الاستلام</span>
                <span className="tabular-nums">{total.toLocaleString('ar-EG')} ج.م</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 w-full min-h-[46px] bg-[#171412] px-6 py-3 text-sm font-medium text-[#F8F6F1] whitespace-nowrap transition-colors hover:bg-[#2E2924]"
              >
                إتمام الطلب (الدفع عند الاستلام)
              </button>
            ) : (
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg('');
                    setStep('bag');
                  }}
                  className="min-h-[46px] border border-[#171412] px-4 py-3 text-sm font-medium text-[#171412] whitespace-nowrap shrink-0 transition-colors hover:bg-[#171412] hover:text-[#F8F6F1]"
                >
                  تعديل السلة
                </button>
                <button
                  type="submit"
                  form="cod-checkout-form"
                  className="flex-1 min-h-[46px] bg-[#171412] px-5 py-3 text-sm font-medium text-[#F8F6F1] whitespace-nowrap transition-colors hover:bg-[#2E2924]"
                >
                  تأكيد الطلب الآن
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
