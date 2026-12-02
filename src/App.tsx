import { useMemo, useState, type FormEvent } from 'react';
import { ArrowLeft, Check, Menu, X } from 'lucide-react';
import {
  ATELIER_IMAGE,
  CATEGORY_FILTERS,
  CRAFT_PILLARS,
  HERO_IMAGE,
  HOUSE_FACTS,
  PERFUMES,
  TESTIMONIALS,
  type BottleSize,
  type PerfumeCategory,
  type PerfumeItem,
} from './data/perfumes';
import { ResilientImage } from './components/ResilientImage';
import { PerfumeDetailModal } from './components/PerfumeDetailModal';
import { CartDrawer, type CartEntry } from './components/CartDrawer';

interface ConsultationReceipt {
  reference: string;
  name: string;
  preference: string;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<PerfumeCategory>('all');
  const [activePerfume, setActivePerfume] = useState<PerfumeItem | null>(null);
  const [cardSizes, setCardSizes] = useState<Record<string, BottleSize>>({});
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [recentAddedId, setRecentAddedId] = useState<string | null>(null);

  // Consultation / Visit Booking form state
  const [consultName, setConsultName] = useState('');
  const [consultPhone, setConsultPhone] = useState('');
  const [consultPreference, setConsultPreference] = useState('عود وشرقي أصيل');
  const [consultNotes, setConsultNotes] = useState('');
  const [consultError, setConsultError] = useState('');
  const [consultReceipt, setConsultReceipt] = useState<ConsultationReceipt | null>(null);

  const filteredPerfumes = useMemo(() => {
    if (selectedCategory === 'all') return PERFUMES;
    return PERFUMES.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const totalCartItems = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const getCardSize = (perfumeId: string): BottleSize => cardSizes[perfumeId] ?? '50ml';

  const handleSelectCardSize = (perfumeId: string, size: BottleSize) => {
    setCardSizes((prev) => ({ ...prev, [perfumeId]: size }));
  };

  const handleAddToCart = (perfume: PerfumeItem, size: BottleSize, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (entry) => entry.perfume.id === perfume.id && entry.size === size
      );
      if (existingIndex > -1) {
        return prev.map((entry, idx) =>
          idx === existingIndex
            ? { ...entry, quantity: Math.min(10, entry.quantity + quantity) }
            : entry
        );
      }
      return [...prev, { perfume, size, quantity }];
    });

    setRecentAddedId(perfume.id);
    window.setTimeout(() => {
      setRecentAddedId((current) => (current === perfume.id ? null : current));
    }, 1400);
  };

  const handleUpdateQuantity = (perfumeId: string, size: BottleSize, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.perfume.id === perfumeId && entry.size === size
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (perfumeId: string, size: BottleSize) => {
    setCart((prev) =>
      prev.filter((entry) => !(entry.perfume.id === perfumeId && entry.size === size))
    );
  };

  const handleClearCart = () => setCart([]);

  const handleConsultationSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanedPhone = consultPhone.replace(/\s+/g, '');

    if (consultName.trim().length < 3) {
      setConsultError('يرجى إدخال الاسم الكامل.');
      return;
    }
    if (!/^01[0-2,5][0-9]{8}$/.test(cleanedPhone)) {
      setConsultError('يرجى إدخال رقم هاتف مصري صحيح يبدأ بـ 01.');
      return;
    }

    setConsultError('');
    setConsultReceipt({
      reference: `DM-${Math.floor(400 + Math.random() * 590)}`,
      name: consultName.trim(),
      preference: consultPreference,
    });
    setConsultName('');
    setConsultPhone('');
    setConsultNotes('');
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#171412]">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E4DFD3] bg-[#F8F6F1]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-Element Wordmark */}
          <a
            href="#top"
            className="font-display text-2xl font-bold tracking-tight text-[#171412] whitespace-nowrap shrink-0"
          >
            عطور أمين
          </a>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden items-center gap-7 text-sm font-medium text-[#5C554C] md:flex"
          >
            <a
              href="#collection"
              className="py-1 underline-offset-8 transition-colors duration-150 hover:text-[#171412] hover:underline whitespace-nowrap shrink-0"
            >
              المجموعة
            </a>
            <a
              href="#craft"
              className="py-1 underline-offset-8 transition-colors duration-150 hover:text-[#171412] hover:underline whitespace-nowrap shrink-0"
            >
              حرفة دمياط
            </a>
            <a
              href="#authenticity"
              className="py-1 underline-offset-8 transition-colors duration-150 hover:text-[#171412] hover:underline whitespace-nowrap shrink-0"
            >
              ضمان الأصالة
            </a>
            <a
              href="#visit"
              className="py-1 underline-offset-8 transition-colors duration-150 hover:text-[#171412] hover:underline whitespace-nowrap shrink-0"
            >
              زيارة المتجر
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action (+ mobile menu trigger on narrow viewports only) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="min-h-[40px] bg-[#171412] px-4 py-2 text-xs font-medium text-[#F8F6F1] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2E2924] tabular-nums"
            >
              {totalCartItems > 0 ? `السلة (${totalCartItems})` : 'السلة'}
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-label={isMobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={isMobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center text-[#171412] md:hidden"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Nav */}
        {isMobileMenuOpen && (
          <nav
            aria-label="التنقل على الهاتف"
            className="border-t border-[#E4DFD3] bg-[#F8F6F1] px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3 text-sm font-medium text-[#171412]">
              <a
                href="#collection"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1.5"
              >
                المجموعة
              </a>
              <a
                href="#craft"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1.5"
              >
                حرفة دمياط
              </a>
              <a
                href="#authenticity"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1.5"
              >
                ضمان الأصالة
              </a>
              <a
                href="#visit"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1.5"
              >
                زيارة المتجر
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* SECTION 1: Storefront Hero */}
        <section className="mx-auto max-w-[1280px] px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Editorial Copy Column */}
            <div className="flex flex-col justify-between py-2 lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-[#8F6B32]">
                  دار عطور مستقلة · شارع الجلاء، دمياط
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.35rem,4.1vw,3.75rem)] font-bold leading-[1.18] text-[#171412] text-balance">
                  عطور أصلية تُصاغ بإتقان في قلب دمياط
                </h1>

                <p className="mt-5 max-w-xl text-base leading-[1.8] text-[#4E4740]">
                  في عطور أمين نؤمن أن العطر الأصلي لا يُقاس بالاسم المطبوع على العلبة، بل بنقاء الزيت العطري وصبر التعتيق. نختار أنقى الخلاصات الفرنسية والشرقية ونعتقها على البارد داخل دمياط لنقدم لك ثباتاً يدوم طوال اليوم دون حدة كحولية.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <a
                    href="#collection"
                    className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#171412] px-7 py-3 text-sm font-medium text-[#F8F6F1] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2E2924]"
                  >
                    <span>تصفح المجموعة الأصلية</span>
                    <ArrowLeft className="h-4 w-4" />
                  </a>

                  <a
                    href="#visit"
                    className="min-h-[40px] py-2 text-sm font-medium text-[#171412] underline decoration-[#8F6B32]/60 underline-offset-8 whitespace-nowrap shrink-0 transition-colors hover:text-[#8F6B32]"
                  >
                    زيارة فرع دمياط
                  </a>
                </div>
              </div>

              <div className="mt-10 border-t border-[#E4DFD3] pt-5 text-xs text-[#6B6359]">
                <span>دفع عند الاستلام داخل دمياط خلال ٢٤ ساعة</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>ضمان استبدال ١٤ يوماً على الثبات والنقاء</span>
              </div>
            </div>

            {/* Hero Campaign Image Column */}
            <div className="overflow-hidden bg-[#EFECE4] lg:col-span-7">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="عطور أمين — دمياط"
                className="aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-full"
              />
            </div>
          </div>

          {/* Full-Width 4-Column Quantitative House Strip */}
          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-[#E4DFD3] py-7 lg:grid-cols-4">
            {HOUSE_FACTS.map((fact) => (
              <div key={fact.label}>
                <p className="font-display text-3xl font-bold tabular-nums text-[#171412]">
                  {fact.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C554C]">{fact.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: Featured Original Perfume Collection */}
        <section
          id="collection"
          className="mx-auto max-w-[1280px] scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-[#E4DFD3] pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#8F6B32]">إصدارات الدار</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#171412] sm:text-4xl">
                المجموعة الأصلية المختارة
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5C554C]">
                أربع تركيبات متكاملة معتقة على البارد بتركيز عالٍ. اختر الحجم مباشرة أو اضغط على العطر لاستعراض الهرم العطري الكامل.
              </p>
            </div>

            {/* Interactive Category Filter Segmented Control */}
            <div
              className="flex flex-wrap items-center gap-1 bg-[#EFECE4] p-1"
              role="tablist"
              aria-label="تصفية العطور حسب الفئة"
            >
              {CATEGORY_FILTERS.map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#171412] text-[#F8F6F1]'
                        : 'text-[#5C554C] hover:text-[#171412]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Uniform Product Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredPerfumes.map((perfume) => {
              const currentSize = getCardSize(perfume.id);
              const currentPrice = perfume.prices[currentSize];
              const isJustAdded = recentAddedId === perfume.id;

              return (
                <article
                  key={perfume.id}
                  className="group flex flex-col justify-between border border-[#E4DFD3] bg-white transition-transform duration-200 ease-out hover:-translate-y-0.5"
                >
                  <div>
                    {/* Product Photography (4:3 uniform aspect) */}
                    <button
                      type="button"
                      onClick={() => setActivePerfume(perfume)}
                      aria-label={`عرض تفاصيل عطر ${perfume.name}`}
                      className="block w-full overflow-hidden bg-[#EFECE4] text-right"
                    >
                      <ResilientImage
                        src={perfume.image}
                        alt={perfume.imageAlt}
                        fallbackTitle={perfume.name}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    </button>

                    {/* Clean Unboxed Metadata & Copy */}
                    <div className="p-5 pb-4">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#6B6359]">
                        <span>
                          {perfume.categoryLabel} · {perfume.audience}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-[#171412]">
                        <button
                          type="button"
                          onClick={() => setActivePerfume(perfume)}
                          className="text-right transition-colors hover:text-[#8F6B32]"
                        >
                          {perfume.name}
                        </button>
                      </h3>

                      <p className="mt-1 text-xs leading-relaxed text-[#5C554C]">
                        {perfume.shortNote}
                      </p>

                      <p className="mt-2.5 text-xs text-[#8F6B32]">
                        {perfume.concentration} · {perfume.availability}
                      </p>
                    </div>
                  </div>

                  {/* Aligned Purchase Baseline */}
                  <div className="border-t border-[#EFECE4] px-5 pt-4 pb-5">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="inline-flex bg-[#F3F0E8] p-0.5"
                        role="group"
                        aria-label={`حجم ${perfume.name}`}
                      >
                        {(['50ml', '100ml'] as BottleSize[]).map((size) => {
                          const active = currentSize === size;
                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() => handleSelectCardSize(perfume.id, size)}
                              className={`min-h-[34px] px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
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

                      <span className="text-base font-semibold tabular-nums text-[#171412]">
                        {currentPrice.toLocaleString('ar-EG')} ج.م
                      </span>
                    </div>

                    <div className="mt-3.5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleAddToCart(perfume, currentSize, 1)}
                        className="flex-1 min-h-[42px] bg-[#171412] px-4 py-2 text-xs font-medium text-[#F8F6F1] whitespace-nowrap transition-colors duration-150 hover:bg-[#2E2924]"
                      >
                        {isJustAdded ? (
                          <span className="inline-flex items-center justify-center gap-1.5">
                            <Check className="h-3.5 w-3.5" />
                            تمت الإضافة للسلة
                          </span>
                        ) : (
                          'أضف إلى السلة'
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setActivePerfume(perfume)}
                        className="min-h-[42px] border border-[#D8D1C2] px-3 py-2 text-xs font-medium text-[#171412] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#171412]"
                      >
                        التفاصيل
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: Damietta Craftsmanship, Authenticity & Adjacent Proof */}
        <section
          id="craft"
          className="scroll-mt-20 bg-[#151311] py-16 text-[#F5F2EB] lg:py-24"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            {/* Editorial 2-Column Atelier Split */}
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="overflow-hidden bg-[#221F1C] lg:col-span-6">
                <ResilientImage
                  src={ATELIER_IMAGE.src}
                  alt={ATELIER_IMAGE.alt}
                  fallbackTitle="معمل عطور أمين في دمياط"
                  className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
                />
              </div>

              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-medium tracking-wide text-[#C9A462]">
                  حرفة دمياط في صناعة العطور
                </p>

                <h2 className="mt-3 font-display text-3xl font-bold leading-snug text-[#F8F6F1] text-balance sm:text-4xl">
                  كما عُرفت دمياط بدقة الصنعة، نُتقن كل قطرة عطر أصلية
                </h2>

                <p className="mt-5 text-sm leading-[1.9] tracking-[0.01em] text-[#CFC9BE]">
                  بدأت حكاية «عطور أمين» في دمياط بهدف واحد واضح: إنهاء معاناة البحث عن عطر أصلي ثابت دون دفع أسعار مبالغ فيها على التغليف والدعاية. داخل معملنا الصغير، نتعامل مع العطر كحرفة دقيقة تبدأ باختيار الزيت الخام من مصدره الحقيقي، وتمر بمرحلة التعتيق البارد التي تمنح كل تركيبة توازنها ونعومتها الفريدة.
                </p>

                <p className="mt-4 text-sm leading-[1.9] tracking-[0.01em] text-[#CFC9BE]">
                  لا نستخدم مذيبات رديئة أو زيوتاً مخففة، ونصارح عميلنا بنسبة التركيز ومدة التعتيق ومكونات الهرم العطري قبل الشراء — لأن الثقة في مدينة مثل دمياط هي أغلى ما نملك.
                </p>
              </div>
            </div>

            {/* Authenticity Standards (Numbered Editorial List) */}
            <div
              id="authenticity"
              className="mt-16 scroll-mt-24 border-t border-white/12 pt-12"
            >
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-wide text-[#C9A462]">
                  ضمان الأصالة
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#F8F6F1] sm:text-3xl">
                  ثلاثة معايير لا نتنازل عنها في أي زجاجة
                </h3>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                {CRAFT_PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="border-t border-white/12 pt-5"
                  >
                    <span className="font-display text-xl font-bold tabular-nums text-[#C9A462]">
                      {pillar.index}.
                    </span>
                    <h4 className="mt-2 font-display text-xl font-bold text-[#F8F6F1]">
                      {pillar.title}
                    </h4>
                    <p className="mt-3 text-sm leading-[1.85] text-[#C8C2B7]">
                      {pillar.description}
                    </p>
                    <p className="mt-4 text-xs text-[#C9A462]">{pillar.proof}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Adjacent Social Proof: Attributable Damietta Testimonials */}
            <div className="mt-16 border-t border-white/12 pt-12">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-medium tracking-wide text-[#C9A462]">
                    شهادات من أهل دمياط
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F8F6F1] sm:text-3xl">
                    ماذا يقول عملاؤنا بعد التجربة
                  </h3>
                </div>
                <p className="text-xs text-[#A8A196]">
                  تجارب حقيقية لعملاء فرع دمياط ودمياط الجديدة
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {TESTIMONIALS.map((item) => (
                  <figure
                    key={item.id}
                    className="flex flex-col justify-between border border-white/10 bg-[#1D1A17] p-6"
                  >
                    <blockquote className="text-sm leading-[1.85] text-[#E6E1D7]">
                      «{item.quote}»
                    </blockquote>
                    <figcaption className="mt-6 border-t border-white/10 pt-4">
                      <p className="text-sm font-semibold text-[#F8F6F1]">{item.name}</p>
                      <p className="mt-0.5 text-xs text-[#A8A196]">
                        {item.role} · {item.location}
                      </p>
                      <p className="mt-1.5 text-xs text-[#C9A462]">
                        اشترى: {item.perfumeBought}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Visit Damietta Store & Custom Perfume Consultation */}
        <section
          id="visit"
          className="mx-auto max-w-[1280px] scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Store Information Column */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#8F6B32]">فرع دمياط</p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-snug text-[#171412] sm:text-4xl">
                شرفنا بزيارة المتجر وتجربة العطور بنفسك
              </h2>
              <p className="mt-4 text-sm leading-[1.85] text-[#4E4740]">
                نرحب بك يومياً في فرعنا بقلب دمياط لتجربة التركيبات الأصلية على البشرة والملابس قبل الاختيار، أو لمساعدتك في تصميم عطر يناسب ذوقك الخاص ومناسباتك.
              </p>

              <dl className="mt-8 divide-y divide-[#E4DFD3] border-y border-[#E4DFD3] text-sm">
                <div className="py-4">
                  <dt className="text-xs text-[#6B6359]">العنوان</dt>
                  <dd className="mt-1 font-medium text-[#171412]">
                    شارع الجلاء، بجوار ميدان الساعة، مدينة دمياط، مصر
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs text-[#6B6359]">مواعيد العمل</dt>
                  <dd className="mt-1 font-medium text-[#171412]">
                    يومياً من ١١:٠٠ صباحاً حتى ١١:٠٠ مساءً (الجمعة من ٢:٠٠ ظهراً)
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs text-[#6B6359]">الهاتف والواتساب</dt>
                  <dd className="mt-1 flex flex-wrap gap-4 font-medium tabular-nums text-[#171412]" dir="ltr">
                    <span>010-2849-5510</span>
                    <span className="text-[#9A9185]">·</span>
                    <span>057-234-8910</span>
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs text-[#6B6359]">التوصيل والدفع</dt>
                  <dd className="mt-1 text-[#4E4740]">
                    دفع نقدي عند الاستلام داخل دمياط خلال ٢٤ ساعة، ولجميع محافظات مصر خلال ٢–٤ أيام عمل. الشحن مجاني للطلبات فوق ١٬٢٠٠ ج.م.
                  </dd>
                </div>
              </dl>
            </div>

            {/* Interactive Consultation / Custom Scent Request Form */}
            <div className="border border-[#E4DFD3] bg-white p-6 sm:p-8 lg:col-span-7">
              <h3 className="font-display text-2xl font-bold text-[#171412]">
                اطلب ترشيح عطر أو احجز جلسة تجربة في الفرع
              </h3>
              <p className="mt-2 text-sm text-[#5C554C]">
                أخبرنا بنوع الروائح التي تفضلها وسيتواصل معك خبير العطور في فرع دمياط لترشيح أنسب تركيبة أصلية لك.
              </p>

              {consultReceipt ? (
                <div className="mt-6 border border-[#E4DFD3] bg-[#F8F6F1] p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#171412] text-[#F8F6F1]">
                      <Check className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-[#6B6359]">
                        مرجع الاستشارة #{consultReceipt.reference}
                      </p>
                      <p className="font-semibold text-[#171412]">
                        تم تسجيل طلبك يا {consultReceipt.name}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#4E4740]">
                    سنتواصل معك قريباً بخصوص تفضيلك ({consultReceipt.preference}) ونجهز لك عينات التجربة في فرع شارع الجلاء بدمياط.
                  </p>
                  <button
                    type="button"
                    onClick={() => setConsultReceipt(null)}
                    className="mt-5 min-h-[42px] border border-[#171412] px-5 py-2 text-xs font-medium text-[#171412] whitespace-nowrap transition-colors hover:bg-[#171412] hover:text-[#F8F6F1]"
                  >
                    إرسال طلب آخر
                  </button>
                </div>
              ) : (
                <form onSubmit={handleConsultationSubmit} className="mt-6 space-y-5">
                  {consultError && (
                    <div
                      role="alert"
                      className="border border-[#9A3412]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]"
                    >
                      {consultError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="consult-name"
                        className="block text-xs font-medium text-[#171412]"
                      >
                        الاسم الكامل
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        required
                        value={consultName}
                        onChange={(e) => setConsultName(e.target.value)}
                        placeholder="اكتب اسمك"
                        className="mt-1.5 w-full min-h-[44px] border border-[#D8D1C2] bg-[#F8F6F1]/50 px-3.5 py-2.5 text-sm text-[#171412] placeholder:text-[#9A9185]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-phone"
                        className="block text-xs font-medium text-[#171412]"
                      >
                        رقم الهاتف
                      </label>
                      <input
                        id="consult-phone"
                        type="tel"
                        required
                        dir="ltr"
                        value={consultPhone}
                        onChange={(e) => setConsultPhone(e.target.value)}
                        placeholder="01012345678"
                        className="mt-1.5 w-full min-h-[44px] border border-[#D8D1C2] bg-[#F8F6F1]/50 px-3.5 py-2.5 text-left text-sm tabular-nums text-[#171412] placeholder:text-[#9A9185]"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[#171412]">
                      الطابع العطري المفضل
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {[
                        'عود وشرقي أصيل',
                        'عنبر وفانيليا دافئة',
                        'فرنسي زهري ناعم',
                        'صيفي بحري منعش',
                      ].map((pref) => {
                        const active = consultPreference === pref;
                        return (
                          <button
                            key={pref}
                            type="button"
                            onClick={() => setConsultPreference(pref)}
                            className={`min-h-[42px] border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                              active
                                ? 'border-[#171412] bg-[#171412] text-[#F8F6F1]'
                                : 'border-[#D8D1C2] bg-[#F8F6F1]/50 text-[#4E4740] hover:border-[#171412] hover:text-[#171412]'
                            }`}
                          >
                            {pref}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="consult-notes"
                      className="block text-xs font-medium text-[#171412]"
                    >
                      هل تبحث عن عطر لمناسبة معينة أو بديل أصلي لعطر تحبه؟ (اختياري)
                    </label>
                    <textarea
                      id="consult-notes"
                      rows={3}
                      value={consultNotes}
                      onChange={(e) => setConsultNotes(e.target.value)}
                      placeholder="مثال: أبحث عن عطر رسمي ثابت لحفل زفاف أو عطر يومي هادئ للعمل..."
                      className="mt-1.5 w-full border border-[#D8D1C2] bg-[#F8F6F1]/50 px-3.5 py-2.5 text-sm text-[#171412] placeholder:text-[#9A9185]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="min-h-[46px] bg-[#171412] px-8 py-3 text-sm font-medium text-[#F8F6F1] whitespace-nowrap transition-colors duration-150 hover:bg-[#2E2924]"
                  >
                    إرسال طلب الاستشارة
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E4DFD3] bg-[#F2EFE8]">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="font-display text-2xl font-bold text-[#171412]">عطور أمين</p>
            <p className="mt-1 text-xs text-[#5C554C]">
              شارع الجلاء، دمياط · عطور أصلية بزيوت نقية وتعتيق بارد منذ ٢٠١٤
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#5C554C]">
            <a href="#collection" className="hover:text-[#171412] whitespace-nowrap">
              المجموعة
            </a>
            <a href="#craft" className="hover:text-[#171412] whitespace-nowrap">
              حرفة دمياط
            </a>
            <a href="#authenticity" className="hover:text-[#171412] whitespace-nowrap">
              ضمان الأصالة
            </a>
            <a href="#visit" className="hover:text-[#171412] whitespace-nowrap">
              زيارة المتجر
            </a>
          </div>

          <p className="text-xs text-[#6B6359]">
            © ٢٠٢٦ عطور أمين — دمياط. جميع الحقوق محفوظة.
          </p>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <PerfumeDetailModal
        perfume={activePerfume}
        onClose={() => setActivePerfume(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-Over Cart & COD Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
