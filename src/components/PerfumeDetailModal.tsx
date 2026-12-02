import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import type { BottleSize, PerfumeItem } from '../data/perfumes';
import { ResilientImage } from './ResilientImage';

interface PerfumeDetailModalProps {
  perfume: PerfumeItem | null;
  onClose: () => void;
  onAddToCart: (perfume: PerfumeItem, size: BottleSize, quantity: number) => void;
}

export function PerfumeDetailModal({
  perfume,
  onClose,
  onAddToCart,
}: PerfumeDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<BottleSize>('100ml');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (perfume) {
      setSelectedSize('100ml');
      setQuantity(1);
    }
  }, [perfume]);

  useEffect(() => {
    if (!perfume) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [perfume, onClose]);

  if (!perfume) return null;

  const unitPrice = perfume.prices[selectedSize];
  const totalPrice = unitPrice * quantity;

  const handleConfirmAdd = () => {
    onAddToCart(perfume, selectedSize, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141210]/65 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto bg-[#F8F6F1] text-[#171412] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق نافذة تفاصيل العطر"
          className="absolute top-4 left-4 z-10 flex h-11 w-11 items-center justify-center bg-[#F8F6F1]/90 text-[#171412] transition-colors duration-150 hover:bg-[#171412] hover:text-[#F8F6F1]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Image Column */}
          <div className="bg-[#EFECE4] lg:col-span-5">
            <ResilientImage
              src={perfume.image}
              alt={perfume.imageAlt}
              fallbackTitle={perfume.name}
              className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto"
            />
          </div>

          {/* Contiguous Purchase Module */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B6359]">
                <span>{perfume.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{perfume.audience}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#8F6B32]">{perfume.availability}</span>
              </div>

              <h2
                id="pdp-modal-title"
                className="mt-2 font-display text-3xl font-bold leading-snug text-[#171412] sm:text-4xl"
              >
                {perfume.name}
              </h2>

              <p className="mt-1 text-sm text-[#5C554C]">{perfume.subtitle}</p>

              <p className="mt-4 text-sm leading-relaxed text-[#3F3A34]">
                {perfume.description}
              </p>

              {/* Olfactory Pyramid */}
              <div className="mt-6 border-t border-[#E4DFD3] pt-5">
                <h3 className="text-xs font-semibold text-[#171412]">
                  الهرم العطري
                </h3>
                <dl className="mt-3 space-y-2.5 text-sm">
                  <div className="grid grid-cols-3 gap-3">
                    <dt className="text-[#6B6359]">مقدمة العطر</dt>
                    <dd className="col-span-2 text-[#171412]">
                      {perfume.notes.top.join(' · ')}
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <dt className="text-[#6B6359]">قلب العطر</dt>
                    <dd className="col-span-2 text-[#171412]">
                      {perfume.notes.heart.join(' · ')}
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <dt className="text-[#6B6359]">قاعدة العطر</dt>
                    <dd className="col-span-2 text-[#171412]">
                      {perfume.notes.base.join(' · ')}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Authenticity & Maceration Specs */}
              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#E4DFD3] pt-4 text-xs">
                <div>
                  <span className="block text-[#6B6359]">التركيز والثبات</span>
                  <span className="mt-0.5 block font-medium text-[#171412]">
                    {perfume.concentration} · {perfume.longevity}
                  </span>
                </div>
                <div>
                  <span className="block text-[#6B6359]">التعتيق ومصدر الزيت</span>
                  <span className="mt-0.5 block font-medium text-[#171412]">
                    تعتيق {perfume.macerationDays} يوماً · {perfume.oilOrigin}
                  </span>
                </div>
              </div>
            </div>

            {/* Purchase Controls */}
            <div className="mt-7 border-t border-[#E4DFD3] pt-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="block text-xs text-[#6B6359]">حجم الزجاجة</span>
                  <div
                    className="mt-2 inline-flex bg-[#EFECE4] p-1"
                    role="group"
                    aria-label="اختر حجم الزجاجة"
                  >
                    {(['50ml', '100ml'] as BottleSize[]).map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`min-h-[40px] px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                            active
                              ? 'bg-[#171412] text-[#F8F6F1]'
                              : 'text-[#5C554C] hover:text-[#171412]'
                          }`}
                        >
                          {size === '50ml' ? '٥٠ مل' : '١٠٠ مل'}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs text-[#6B6359]">الكمية</span>
                  <div className="mt-2 inline-flex items-center border border-[#D8D1C2] bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="تقليل الكمية"
                      className="flex h-10 w-10 items-center justify-center text-[#171412] transition-colors hover:bg-[#EFECE4]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-10 text-center text-sm font-semibold tabular-nums text-[#171412]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      aria-label="زيادة الكمية"
                      className="flex h-10 w-10 items-center justify-center text-[#171412] transition-colors hover:bg-[#EFECE4]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="text-left">
                  <span className="block text-xs text-[#6B6359]">الإجمالي</span>
                  <span className="mt-1 block text-2xl font-semibold tabular-nums text-[#171412]">
                    {totalPrice.toLocaleString('ar-EG')} ج.م
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleConfirmAdd}
                className="mt-5 w-full min-h-[46px] bg-[#171412] px-6 py-3 text-sm font-medium text-[#F8F6F1] whitespace-nowrap transition-colors duration-150 hover:bg-[#2E2924]"
              >
                أضف إلى السلة — {totalPrice.toLocaleString('ar-EG')} ج.م
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
