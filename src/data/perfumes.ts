export type PerfumeCategory = 'all' | 'oud' | 'amber' | 'floral' | 'fresh';

export type BottleSize = '50ml' | '100ml';

export interface PerfumeItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<PerfumeCategory, 'all'>;
  categoryLabel: string;
  audience: string;
  concentration: string;
  longevity: string;
  macerationDays: number;
  oilOrigin: string;
  availability: string;
  image: string;
  imageAlt: string;
  shortNote: string;
  description: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  prices: Record<BottleSize, number>;
}

export interface CraftPillar {
  index: string;
  title: string;
  description: string;
  proof: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  perfumeBought: string;
  quote: string;
}

export const FREE_SHIPPING_THRESHOLD = 1200;
export const DAMIETTA_SHIPPING_FEE = 45;
export const OTHER_GOV_SHIPPING_FEE = 75;

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_amin_perfumes_1796242125369.jpg',
  alt: 'ثلاث زجاجات من عطور أمين الأصلية على حجر الترافرتين الدافئ بجانب خشب العود وبتلات الورد في ضوء الشمس',
};

export const ATELIER_IMAGE = {
  src: '/src/assets/images/atelier_damietta_craft_1796242128185.jpg',
  alt: 'طاولة تركيب وتعتيق العطور الأصلية في معمل عطور أمين بدمياط مع قوارير الزيوت النقية والميزان النحاسي',
};

export const CATEGORY_FILTERS: { id: PerfumeCategory; label: string }[] = [
  { id: 'all', label: 'جميع العطور' },
  { id: 'oud', label: 'عود وشرقي' },
  { id: 'amber', label: 'عنبر ودافئ' },
  { id: 'floral', label: 'فرنسي وزهري' },
  { id: 'fresh', label: 'بحري ومنعش' },
];

export const PERFUMES: PerfumeItem[] = [
  {
    id: 'oud-damietta-royal',
    name: 'عود دمياط الملكي',
    subtitle: 'توليفة عود كمبودي وجلد مدخن',
    category: 'oud',
    categoryLabel: 'عود وشرقي',
    audience: 'رجالي · للجنسين',
    concentration: 'Extrait de Parfum ٣٠٪',
    longevity: '١٨ – ٢٤ ساعة على الملابس',
    macerationDays: 45,
    oilOrigin: 'دهن عود كمبودي وزيوت غراس الفرنسية',
    availability: 'متوفر في الفرع',
    image: '/src/assets/images/perfume_oud_damietta_1796242127565.jpg',
    imageAlt: 'زجاجة عطر عود دمياط الملكي بالزجاج الداكن والغطاء النحاسي بجانب قطعة خشب عود طبيعي',
    shortNote: 'زعفران · عود كمبودي · خشب الصندل',
    description:
      'تحية لتاريخ الحرفة الخشبية الأصيلة في دمياط؛ عطر شرقي مهيب يفتتح بنفحات الزعفران الحر والهيل، ليستقر على قلب من العود الكمبودي المعتق وقاعدة دافئة من الصندل والجلد الفاخر.',
    notes: {
      top: ['الزعفران الحر', 'الهيل الأخضر', 'البرغموت الإيطالي'],
      heart: ['عود كمبودي معتق', 'خشب الأرز الأطلسي', 'البخور العماني'],
      base: ['خشب الصندل', 'الجلد المدخن', 'العنبر الأسود'],
    },
    prices: {
      '50ml': 680,
      '100ml': 1150,
    },
  },
  {
    id: 'amber-nile',
    name: 'عنبر النيل الذهبي',
    subtitle: 'دفء الراتنج الطبيعي والفانيليا الدافئة',
    category: 'amber',
    categoryLabel: 'عنبر ودافئ',
    audience: 'للجنسين',
    concentration: 'Extrait de Parfum ٣٠٪',
    longevity: '١٦ – ٢٠ ساعة على الملابس',
    macerationDays: 35,
    oilOrigin: 'خلاصة عنبر طبيعي وفانيليا مدغشقر',
    availability: 'الأكثر طلباً',
    image: '/src/assets/images/perfume_amber_nile_1796242128823.jpg',
    imageAlt: 'زجاجة عطر عنبر النيل الذهبي الكريستالية بغطاء برونزي مصقول تعكس ضوء الشمس الذهبي',
    shortNote: 'ماندرين دافئ · عنبر خام · فانيليا مدغشقر',
    description:
      'مستوحى من لحظات الغروب الذهبية على كورنيش النيل في دمياط. توازن حريري بين العنبر الراتنجي النقي والتونكا المحمصة، يمنح حضوراً راقياً غير مزعج طوال المساء.',
    notes: {
      top: ['الماندرين الصقلي', 'القرفة السيلانية', 'الفلفل الوردي'],
      heart: ['العنبر الذهبي الخام', 'اللبان الطبيعي', 'زهر البرتقال'],
      base: ['فانيليا مدغشقر', 'حبوب التونكا', 'المسك الأبيض النقي'],
    },
    prices: {
      '50ml': 620,
      '100ml': 1050,
    },
  },
  {
    id: 'velvet-rose',
    name: 'ورد مخملي فرنسي',
    subtitle: 'ورد دمشقي ناعم ومسك حريري',
    category: 'floral',
    categoryLabel: 'فرنسي وزهري',
    audience: 'نسائي',
    concentration: 'Extrait de Parfum ٢٨٪',
    longevity: '١٤ – ١٨ ساعة على الملابس',
    macerationDays: 30,
    oilOrigin: 'زيوت زهرية مستوردة من غراس بفرنسا',
    availability: 'متوفر في الفرع',
    image: '/src/assets/images/perfume_velvet_rose_1796242128403.jpg',
    imageAlt: 'زجاجة عطر ورد مخملي فرنسي بالزجاج الشفاف والغطاء الخزفي العاجي بجانب وردة دمشقية مجففة',
    shortNote: 'الكمثرى البيضاء · ورد طائفي ودمشقي · مسك حريري',
    description:
      'أنوثة هادئة بلمسة فرنسية كلاسيكية نقية. يمزج بين بتلات الورد الدمشقي المقطف فجراً ونعومة الفاوانيا فوق سحابة من المسك الأبيض النقي وخشب الكشمير.',
    notes: {
      top: ['الكمثرى البيضاء', 'الليتشي المنعش', 'البرغموت'],
      heart: ['الورد الدمشقي', 'الفاوانيا الوردية', 'الياسمين المصري'],
      base: ['المسك الحريري', 'خشب الكشمير', 'لمسة فانيليا ناعمة'],
    },
    prices: {
      '50ml': 590,
      '100ml': 990,
    },
  },
  {
    id: 'ras-elbar-breeze',
    name: 'نسيم رأس البر',
    subtitle: 'انتعاش متوسطي بالحمضيات وملح البحر',
    category: 'fresh',
    categoryLabel: 'بحري ومنعش',
    audience: 'للجنسين · يومي',
    concentration: 'Eau de Parfum ٢٥٪',
    longevity: '١٢ – ١٦ ساعة على الملابس',
    macerationDays: 25,
    oilOrigin: 'حمضيات إيطالية وخلاصات بحرية فرنسية',
    availability: 'إصدار خاص بدمياط',
    image: '/src/assets/images/perfume_ras_elbar_breeze_1796242130659.jpg',
    imageAlt: 'زجاجة عطر نسيم رأس البر من الزجاج المصنفر بلون مائي هادئ مع غطاء فضي مصقول وانعكاسات ماء',
    shortNote: 'برغموت كالابريا · نسيم البحر · أخشاب الأرز البيضاء',
    description:
      'يعكس نقاء التقاء النيل بالبحر المتوسط في اللسان برأس البر. عطر صباحي ناصع النقاء يجمع بين الحمضيات الطبيعية وأملاح البحر المنعشة دون أي حدة كحولية.',
    notes: {
      top: ['برغموت كالابريا', 'الجريب فروت الأبيض', 'أوراق النعناع'],
      heart: ['أملاح البحر المتوسط', 'إكليل الجبل', 'الشاي الأخضر'],
      base: ['خشب الأرز الأبيض', 'الأمبروكسان النقي', 'نجيل الهند'],
    },
    prices: {
      '50ml': 560,
      '100ml': 940,
    },
  },
];

export const HOUSE_FACTS = [
  { value: '٢٠١٤', label: 'تأسيس دار عطور أمين في دمياط' },
  { value: '٣٠٪', label: 'تركيز الزيوت العطرية النقية (Extrait)' },
  { value: '٣٠ يوماً', label: 'تعتيق بارد ومظلم قبل كل تعبئة' },
  { value: '١٠٠٪', label: 'زيوت فرنسية وشرقية أصلية مضمونة' },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    index: '٠١',
    title: 'زيوت أصلية مستوردة من مصدرها',
    description:
      'نعتمد حصرياً على زيوت عطرية خام عالية النقاء من دور العطور في غراس بفرنسا ومصادر العود الشرقي المعتمدة، مع شهادة منشأ لكل دفعة نعمل بها داخل المعمل.',
    proof: 'صفر زيوت مقلدة أو مركبات صناعية لاذعة',
  },
  {
    index: '٠٢',
    title: 'التعتيق البارد لمدة ٣٠ إلى ٤٥ يوماً',
    description:
      'سر العطر الأصلي ليس في الخلط السريع؛ نترك كل تركيبة لتتجانس بهدوء في عبوات زجاجية معتمة بدرجة حرارة مضبوطة داخل دمياط حتى تختفي رائحة الكحول تماماً.',
    proof: 'فوحان متدرج يظهر النوتات الثلاث بوضوح',
  },
  {
    index: '٠٣',
    title: 'ضمان الثبات والاستبدال الواضح',
    description:
      'نختبر كل دفعة قبل عرضها على عملائنا. وإذا لم تجد الثبات أو النقاء الذي وعدناك به، يحق لك الاستبدال أو الاسترجاع خلال ١٤ يوماً من تاريخ الشراء في فرع دمياط.',
    proof: 'ثقة ممتدة مع آلاف العملاء في المحافظة',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'م. طارق السعيد',
    role: 'مهندس معماري',
    location: 'دمياط الجديدة',
    perfumeBought: 'عود دمياط الملكي ١٠٠ مل',
    quote:
      'كنت أشتري عطوراً مستوردة بأسعار مضاعفة لكن ثباتها كان يختفي بعد ساعات قليلة. بعد تجربة عود دمياط الملكي من عطور أمين، الرائحة تبقى على البدلة لليوم التالي بنفس الفخامة والهدوء.',
  },
  {
    id: 't2',
    name: 'د. سلمى الجندي',
    role: 'صيدلانية',
    location: 'شارع الجلاء، دمياط',
    perfumeBought: 'ورد مخملي فرنسي ٥٠ مل',
    quote:
      'أكثر ما يزعجني في العطور المركبة عادةً هو رائحة الكحول القوية في البداية. عطور أمين مختلفة تماماً؛ التركيبة ناعمة ونقية من أول رشة ولا تسبب أي حساسية، وأصبحت أهديها لكل صديقاتي.',
  },
  {
    id: 't3',
    name: 'الحاج محمود الشهاوي',
    role: 'صاحب معرض أثاث',
    location: 'طريق شطا، دمياط',
    perfumeBought: 'عنبر النيل الذهبي ١٠٠ مل',
    quote:
      'أتعامل مع أمين منذ أكثر من أربع سنوات في المناسبات واستقبال عملاء المعرض. الأمانة في الخامة والذوق في اختيار التركيبة المناسبة هما السبب إني لم أغيره أبداً.',
  },
];
