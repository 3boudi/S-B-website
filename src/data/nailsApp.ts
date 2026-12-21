export type NailsLocale = "ar" | "fr" | "en";

export type NailsFeatureIconKey =
  | "dashboard"
  | "products"
  | "stock"
  | "suppliers"
  | "clients"
  | "orders"
  | "payments"
  | "reports"
  | "remote"
  | "settings";

export type NailsFeatureGroup = "operations" | "finance";

export interface NailsFeatureItem {
  id: string;
  code: string;
  icon: NailsFeatureIconKey;
  group: NailsFeatureGroup;
  title: string;
  summary: string;
  highlights: string[];
}

export interface NailsLegalClause {
  code: string;
  title: string;
  body: string;
}

export interface NailsGuideChapter {
  icon: NailsFeatureIconKey;
  title: string;
  desc: string;
  page: number;
  pageRange: string;
}

export interface NailsAppContent {
  dir: "rtl" | "ltr";
  metaTitle: string;
  metaDesc: string;
  ribbon: string;
  hero: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    trialBadge: string;
    customBrandBannerTitle: string;
    customBrandBannerDesc: string;
    downloadTrialCta: string;
    pricingCta: string;
    guideCta: string;
    trustChips: string[];
  };
  featuresSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      all: string;
      operations: string;
      finance: string;
    };
    items: NailsFeatureItem[];
  };
  pricingSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    noMonthlyNotice: string;
    trialBanner: {
      badge: string;
      title: string;
      desc: string;
      cta: string;
      fileNote: string;
    };
    cashPlan: {
      id: "cash";
      badge: string;
      eyebrow: string;
      title: string;
      price: string;
      currency: string;
      period: string;
      savingsLine: string;
      subline: string;
      bullets: string[];
      selectLabel: string;
      selectedLabel: string;
    };
    installmentPlan: {
      id: "installment";
      badge: string;
      eyebrow: string;
      title: string;
      perInstallment: string;
      currency: string;
      timesLabel: string;
      totalLine: string;
      subline: string;
      steps: Array<{
        step: string;
        timing: string;
        amount: string;
        note: string;
      }>;
      bullets: string[];
      selectLabel: string;
      selectedLabel: string;
    };
  };
  termsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    warningBanner: string;
    clauses: NailsLegalClause[];
    confirmationTitle: string;
    selectedPlanLabel: string;
    checkboxLabel: string;
    uncheckedAlert: string;
    orderWhatsappCta: string;
    downloadFirstCta: string;
    whatsappNotice: string;
    whatsappMessages: {
      cash: string;
      installment: string;
    };
  };
  installSection: {
    title: string;
    subtitle: string;
    steps: Array<{ num: string; title: string; desc: string }>;
    specsTitle: string;
    specs: Array<{ label: string; value: string }>;
  };
  guideSection: {
    badge: string;
    title: string;
    desc: string;
    downloadPdf: string;
    openNewTab: string;
    printPdf: string;
    tocQuickJump: string;
    fullscreen: string;
    exitFullscreen: string;
    mobileNotice: string;
    chaptersTitle: string;
    chaptersSubtitle: string;
    pageLabel: string;
    backToNails: string;
    backHome: string;
    chapters: NailsGuideChapter[];
  };
}

export const NAILS_DOWNLOAD_URL =
  "https://github.com/3boudi/S-B-website/releases/download/installers-latest/nailsdztech-setup.exe";
export const NAILS_GUIDE_PDF_URL = "/nails-guide.pdf";
export const NAILS_WHATSAPP_NUMBER = "213782549228";

export const NAILS_CONTENT: Record<NailsLocale, NailsAppContent> = {
  ar: {
    dir: "rtl",
    metaTitle: "Nails DZ Tech — نظام إدارة تجارة الأظافر ومستحضرات التجميل | Salon DZ Tech",
    metaDesc:
      "تطبيق سطح مكتب احترافي لويندوز لإدارة تجارة Press-on Nails ومستحضرات التجميل بالجملة والتجزئة. تجربة مجانية 7 أيام، 28,000 دج كاش مدى الحياة أو 3 دفعات × 11,000 دج.",
    ribbon: "إصدار متخصص من Salon DZ Tech — نظام إدارة تجارة Press-on Nails ومستحضرات التجميل (Windows 10/11)",
    hero: {
      eyebrow: "NAILS DZ TECH · DESKTOP SUITE V1.0",
      titleLead: "تطبيق إدارة تجارة الأظافر",
      titleAccent: "Nails DZ Tech",
      subtitle:
        "برنامج سطح مكتب محلي 100% وسريع لنظام ويندوز، مصمّم خصيصاً لمتاجر وموزّعي Press-on Nails ومستحضرات التجميل: كتالوج المنتجات، تتبّع الكبسولات وقارورات طلاء Vernis UV، دورة الطلبيات بـ 5 مراحل، طباعة ملصقات الشحن لـ 58 ولاية، المحاسبة الثنائية والأقساط، والمتابعة اللحظية عن بُعد من الهاتف.",
      trialBadge: "تجربة مجانية كاملة 7 أيام — بدون اشتراك شهري",
      customBrandBannerTitle: "تخصيص كامل لهويتك التجارية مجاناً عند الشراء",
      customBrandBannerDesc:
        "عند شراء نسختك الخاصة، نقوم بتغيير اسم التطبيق واللوغو ولون الثيم حسب طلبك لتعكس علامتك التجارية بالكامل.",
      downloadTrialCta: "تحميل التجربة المجانية (7 أيام)",
      pricingCta: "الأسعار وخطة الدفع",
      guideCta: "دليل المستخدم المصوّر (PDF)",
      trustChips: [
        "يعمل محلياً 100% أوفلاين",
        "طباعة ملصقات شحن 58 ولاية",
        "تحكم لحظي من الهاتف مع الكاميرا",
        "بدون أي اشتراك شهري",
      ],
    },
    featuresSection: {
      eyebrow: "جميع الأقسام والوظائف الحقيقية (10 وحدات)",
      title: "كل ما يحتاجه مشروع الأظافر والتجميل في نظام واحد",
      subtitle:
        "تم تطوير كل شاشة بناءً على سير العمل الحقيقي لمشاريع Press-on Nails والبيع بالجملة في الجزائر — بدون تعقيد وبدون إنترنت.",
      tabs: {
        all: "كل الوحدات (10)",
        operations: "المنتجات والمخزون والطلبيات",
        finance: "المحاسبة والتقارير والهاتف",
      },
      items: [
        {
          id: "dashboard",
          code: "MOD-01",
          icon: "dashboard",
          group: "finance",
          title: "1. لوحة التحكم والإحصائيات الحية",
          summary:
            "نظرة فورية شاملة على أداء نشاطك مع زر التبديل الذكي بين إحصائيات (هذا الشهر) و (طيلة العمل — الكل).",
          highlights: [
            "بطاقات مؤشرات فورية: المنتجات، المخزون المنخفض، الموردون، والزبائن",
            "نوافذ تفاعلية لتفصيل المداخيل والمصاريف بنقرة واحدة",
            "منحنى المبيعات ومخطط توزيع التحصيل والديون (Recharts)",
            "لوحة تنبيهات الأقساط المتأخرة والمستحقة مع تحصيل فوري",
          ],
        },
        {
          id: "products",
          code: "MOD-02",
          icon: "products",
          group: "operations",
          title: "2. كتالوج المنتجات والفئات",
          summary:
            "تنظيم احترافي لجميع تصاميم الأظافر مع صور عالية الدقة وأسعار الجملة وإدارة الفئات بمرونة تامة.",
          highlights: [
            "3 فئات رئيسية جاهزة (Press-on Nails Main، Pied، Kits) مع مدير فئات قابل للتوسيع",
            "بطاقة ملف تفصيلي لكل منتج بالصور، السعر، وحالة التفعيل",
            "بحث لحظي وتصفية سريعة حسب الفئة أو المنتجات المؤرشفة",
          ],
        },
        {
          id: "stock",
          code: "MOD-03",
          icon: "stock",
          group: "operations",
          title: "3. المخزون المزدوج وتتبع قارورات Vernis UV",
          summary:
            "محرك مخزون متخصّص يفصل بين المواد الأولية والتغليف (النوع 1) وبين العلب وقارورات الطلاء الفردية (النوع 2).",
          highlights: [
            "النوع 1 (الكبسولات، الغراء، اللواصق، العلب): تعديل سريع -1 / +1 / +10 مع تنبيهات الحد الأدنى",
            "النوع 2 (تتبع العلب و Vernis UV): متابعة كل قارورة فردياً برقم (#001..) ولون وكمية متبقية بالمللتر",
            "تسجيل المشتريات كاش (تُدرج في مصاريف الصندوق) أو كدين للمورد + سجل حركات كامل",
          ],
        },
        {
          id: "suppliers",
          code: "MOD-04",
          icon: "suppliers",
          group: "operations",
          title: "4. دليل الموردين وسجل أسعار الشراء",
          summary:
            "قاعدة بيانات كاملة لموردي المواد الأولية ومستلزمات الأظافر عبر الولايات مع تتبع تاريخ الأسعار.",
          highlights: [
            "ملف متكامل لكل مورد (الولاية، الهاتف، الصفحة، والمشتريات)",
            "تتبع تاريخ تغيّر أسعار الشراء لكل مادة لضمان أعلى هامش ربح",
            "تسديد ديون الموردين بدفعات دقيقة مع حساب المتبقي تلقائياً",
          ],
        },
        {
          id: "clients",
          code: "MOD-05",
          icon: "clients",
          group: "operations",
          title: "5. دليل الزبائن والمتاجر (Client CRM)",
          summary:
            "سجل شامل للصالونات والمتاجر الشريكة في 58 ولاية مع تتبع إجمالي المشتريات والديون المفتوحة.",
          highlights: [
            "بطاقة زبون شاملة (Client Fiche) تعرض كافة الطلبيات والمدفوعات",
            "شارة فورية للزبائن ذوي الديون المستحقة مع بحث سريع فوري",
            "تتبع الولاية، العنوان، رقم الهاتف، وإجمالي رقم الأعمال لكل زبون",
          ],
        },
        {
          id: "orders",
          code: "MOD-06",
          icon: "orders",
          group: "operations",
          title: "6. الطلبيات بـ 5 مراحل + ملصقات الشحن 10×15 سم",
          summary:
            "بناء طلبيات سريع بوضع POS البصري مع دورة حياة محكمة وطباعة فورية لبوالص التوصيل والفواتير.",
          highlights: [
            "إنشاء طلبية بوضع POS السريع مع الخصومات وتوليد جدول الأقساط آلياً",
            "دورة 5 مراحل (مؤكدة، جاهزة، مرسلة، مستلمة، ملغاة) بأزرار ترقية بنقرة واحدة",
            "طباعة ملصقات الشحن الحرارية 10×15 سم لـ 58 ولاية (باركود Code 128 + QR + Domicile / Stopdesk)",
            "طباعة فواتير A4 رسمية وتعديل بنود الطلبية مع سجل تدقيق زمني",
          ],
        },
        {
          id: "payments",
          code: "MOD-07",
          icon: "payments",
          group: "finance",
          title: "7. المحاسبة الثنائية والأقساط والديون",
          summary:
            "مركز مالي ثنائي يوازن بين ما لك عند الزبائن (+ المداخيل) وما عليك للموردين (- المصاريف) في 5 تبويبات.",
          highlights: [
            "النظرة الثنائية للخزينة: السيولة المتاحة، مستحقات الزبائن، ديون الموردين، والصافي",
            "محرك أقساط مرن (1 إلى 5 دفعات أسبوعية/شهرية/مخصصة) مع تعديل وتأجيل الأقساط",
            "دعم طرق الدفع الجزائرية (نقداً، BaridiMob، CCP) + سجل عمليات كامل مع عكس دفعة عند الخطأ",
          ],
        },
        {
          id: "reports",
          code: "MOD-08",
          icon: "reports",
          group: "finance",
          title: "8. التقارير التحليلية والتصدير (PDF / CSV)",
          summary:
            "5 تقارير تفصيلية تغطي المبيعات والمخزون والموردين والزبائن والدفعات مع تصدير فوري.",
          highlights: [
            "مخطط بياني لأفضل 7 منتجات مبيعاً وأفضل 7 زبائن VIP",
            "نسخ الجدول للحافظة بنقرة واحدة أو تصدير ملف CSV متوافق مع Excel",
            "طباعة وتصدير تقارير PDF نظيفة ومؤرخة رسمياً",
          ],
        },
        {
          id: "remote",
          code: "MOD-09",
          icon: "remote",
          group: "finance",
          title: "9. المتابعة والتحكم اللحظي عن بُعد من الهاتف",
          summary:
            "تحكم في متجرك لحظياً من هاتفك أو التابلت عبر رابط آمن ورمز QR محمي بكلمة مرور مستقلة.",
          highlights: [
            "استعراض وتعديل الطلبيات والزبائن والمخزون والفرني والموردين من الهاتف",
            "التقاط صور المنتجات ومواد المخزون مباشرة من كاميرا الهاتف ورفعها فورياً للحاسوب",
            "تشغيل تلقائي في الخلفية مع إدارة الأجهزة المتصلة وسجل أمان كامل",
          ],
        },
        {
          id: "settings",
          code: "MOD-10",
          icon: "settings",
          group: "finance",
          title: "10. الإعدادات، النسخ الاحتياطي، والبحث السريع",
          summary:
            "بيئة عمل متكاملة بالعربية (RTL) والفرنسية (LTR) مع أدوات حماية البيانات والنسخ الاحتياطي.",
          highlights: [
            "تخصيص بيانات ملصق الشحن (اسم المتجر، رقم خدمة ما بعد البيع، مركز الإرسال)",
            "إنشاء واستعادة النسخ الاحتياطية لقاعدة البيانات (.db) بنقرة واحدة",
            "حذف البيانات التجريبية فقط مع الاحتفاظ ببياناتك الحقيقية + بحث سريع Ctrl+K وجرس التنبيهات",
          ],
        },
      ],
    },
    pricingSection: {
      eyebrow: "تسعيرة واضحة وشفافة · بدون اشتراك شهري",
      title: "امتلك نسختك الدائمة — دفعة واحدة أو على 3 دفعات",
      subtitle:
        "جرّب البرنامج مجاناً لمدة 7 أيام أولاً على حاسوبك، ثم اختر طريقة الشراء التي تناسبك بدون أي اشتراكات شهرية متكررة.",
      noMonthlyNotice: "لا يوجد اشتراك شهري متكرر — رخصة دائمة مدى الحياة لنسختك الخاصة.",
      trialBanner: {
        badge: "الخطوة الأولى الإلزامية قبل الشراء",
        title: "تجربة مجانية كاملة لمدة 7 أيام (0 دج)",
        desc: "حمّل التطبيق الآن على حاسوبك Windows 10/11 واختبر جميع الأقسام العشرة وطباعة ملصقات الشحن على عملك الحقيقي لمدة 7 أيام مجاناً قبل دفع أي مبلغ.",
        cta: "تحميل النسخة التجريبية مجاناً",
        fileNote: "Windows 10 / 11 (64-bit) · nailsdztech-setup.exe · يعمل محلياً أوفلاين + تحديث تلقائي",
      },
      cashPlan: {
        id: "cash",
        badge: "الخيار الأوفر · وفّر 5,000 دج",
        eyebrow: "الخيار 01 · الشراء الكامل كاش",
        title: "دفعة واحدة — رخصة مدى الحياة",
        price: "28,000",
        currency: "دج",
        period: "دفعة واحدة فقط",
        savingsLine: "2.8 ملايين سنتيم · توفير 5,000 دج مقارنة بالتقسيط",
        subline: "بدون اشتراك شهري · بدون رسوم تجديد سنوية",
        bullets: [
          "تسليم رمز التفعيل الدائم مدى الحياة (8 خانات) فور تأكيد الدفع",
          "تخصيص مجاني لاسم التطبيق واللوغو ولون الثيم حسب علامتك التجارية",
          "جميع الوحدات الـ 10 مفتوحة بالكامل + التحكم عن بُعد من الهاتف",
          "دليل المستخدم المصوّر الكامل + مرافقة التثبيت عبر واتساب",
        ],
        selectLabel: "اختيار الدفع الكامل (28,000 دج)",
        selectedLabel: "تم اختيار الدفع الكامل (28,000 دج)",
      },
      installmentPlan: {
        id: "installment",
        badge: "تسهيلات الدفع · 3 دفعات",
        eyebrow: "الخيار 02 · الشراء بالتقسيط",
        title: "البيع على 3 دفعات ميسّرة",
        perInstallment: "11,000",
        currency: "دج",
        timesLabel: "× 3 دفعات",
        totalLine: "الإجمالي النهائي: 33,000 دج (3.3 ملايين سنتيم)",
        subline: "انطلق فوراً بأول دفعة وتملّك الرخصة الدائمة عند سداد الدفعة الثالثة",
        steps: [
          {
            step: "الدفعة 1",
            timing: "عند التثبيت والتفعيل",
            amount: "11,000 دج",
            note: "تفعيل فوري للشهر الأول (رمز 12 خانة)",
          },
          {
            step: "الدفعة 2",
            timing: "بعد مرور شهر واحد",
            amount: "11,000 دج",
            note: "تجديد التفعيل للشهر الثاني",
          },
          {
            step: "الدفعة 3",
            timing: "بعد مرور شهرين",
            amount: "11,000 دج",
            note: "تسليم الرخصة الدائمة مدى الحياة (8 خانات)",
          },
        ],
        bullets: [
          "جميع الميزات مفتوحة من اليوم الأول للتفعيل",
          "تخصيص الاسم واللوغو والثيم الخاص بعلامتك",
          "التخلف عن سداد أي دفعة يعلّق تجديد الرخصة دون استرجاع الدفعات السابقة",
        ],
        selectLabel: "اختيار خطة الـ 3 دفعات (11,000 × 3)",
        selectedLabel: "تم اختيار خطة الـ 3 دفعات (11,000 × 3)",
      },
    },
    termsSection: {
      eyebrow: "شروط قانونية صارمة وإلزامية قبل الشراء",
      title: "سياسة عدم استرجاع الأموال وإخلاء المسؤولية",
      subtitle:
        "يرجى قراءة هذه البنود بعناية فائقة قبل الدفع. إتمام الشراء يعني الموافقة الكاملة والنهائية وغير القابلة للنقض على جميع الشروط أدناه.",
      warningBanner:
        "تنبيه حاسم: لأننا نوفّر تجربة مجانية كاملة لمدة 7 أيام قبل الدفع، فإن جميع المبيعات نهائية 100% ولا يُقبل أي استرجاع للأموال تحت أي سبب.",
      clauses: [
        {
          code: "البند 01",
          title: "سياسة عدم استرجاع الأموال نهائياً (No-Refund Policy)",
          body: "بمجرد سداد المبلغ وإصدار أو تسليم رمز التفعيل — سواء في خيار الدفع الكامل (28,000 دج) أو في أي دفعة من دفعات التقسيط (11,000 دج) — تُعد عملية البيع نهائية وقطعية، ولا يحق للزبون المطالبة باسترجاع الأموال أو إلغاء الشراء أو التعويض المالي لأي سبب كان.",
        },
        {
          code: "البند 02",
          title: "إخلاء المسؤولية الكامل نظراً لتوفير التجربة المجانية (7 أيام)",
          body: "نحن نوفّر لكل زبون فترة تجربة مجانية كاملة لمدة 7 أيام تشمل جميع شاشات وميزات التطبيق للاختبار العملي على حاسوبه الخاص قبل الشراء. وبناءً عليه، فإن قرار الشراء يُعد إقراراً صريحاً من الزبون بالمعاينة التامة والرضا، ولا تتحمل Salon DZ Tech أي مسؤولية قانونية أو مالية عن عدم ملاءمة البرنامج لتوقعات الزبون اللاحقة، أو أخطاء الإدخال، أو سوء الاستخدام، أو النتائج التجارية والمحاسبية.",
        },
        {
          code: "البند 03",
          title: "شروط التقسيط الصارمة (3 دفعات × 11,000 دج)",
          body: "في صيغة التقسيط، يُسلّم رمز تفعيل شهري مؤقت مع الدفعة الأولى والثانية، ولا تُسلّم الرخصة الدائمة مدى الحياة إلا بعد سداد الدفعة الثالثة والأخيرة بالكامل (إجمالي 33,000 دج). في حال توقف الزبون أو تأخره عن سداد قسط مستحق، يتوقف تجديد الرخصة تلقائياً ولا يحق للزبون استرجاع أي مبالغ دُفعت سابقاً.",
        },
        {
          code: "البند 04",
          title: "مسؤولية البيانات والنسخ الاحتياطي المحلي (100% Offline)",
          body: "يُخزّن البرنامج كافة بيانات المتجر محلياً على حاسوب الزبون فقط دون أي نسخ على خوادمنا. يتحمل المستخدم وحده مسؤولية حفظ نسخ احتياطية دورية عبر ميزة النسخ الاحتياطي المدمجة (.db)، ولا تتحمل Salon DZ Tech أي مسؤولية عن فقدان البيانات نتيجة عطل الحاسوب أو الفورمات أو الفيروسات أو انقطاع الكهرباء.",
        },
        {
          code: "البند 05",
          title: "رخصة جهاز واحد وحماية الملكية الفكرية",
          body: "كل رمز تفعيل مرتبط إلكترونياً بجهاز حاسوب واحد فقط (HWID) ولا يجوز نقله أو مشاركته أو إعادة بيعه أو محاولة فك تشفير البرنامج. الشفرة المصدرية (Source Code) ملكية حصرية لـ Salon DZ Tech وأي محاولة تلاعب تؤدي لإلغاء الرخصة نهائياً دون تعويض.",
        },
        {
          code: "البند 06",
          title: "التوافق التقني وسلامة ساعة النظام",
          body: "البرنامج مخصّص لنظام Windows 10 / 11 (64-bit) فقط، ويلتزم المستخدم بالحفاظ على تاريخ وساعة الحاسوب مضبوطين بشكل صحيح لتجنّب تفعيل القفل الأمني التلقائي.",
        },
      ],
      confirmationTitle: "تأكيد الموافقة والانتقال للطلب عبر واتساب",
      selectedPlanLabel: "الخطة المختارة حالياً:",
      checkboxLabel:
        "أقرّ بأنني قرأت وفهمت كافة البنود أعلاه، وأنني على علم بتوفر فترة التجربة المجانية 7 أيام، وأوافق موافقة تامة ونهائية على سياسة عدم استرجاع الأموال وإخلاء المسؤولية.",
      uncheckedAlert:
        "يجب تفعيل خانة الموافقة على شروط عدم الاسترجاع وإخلاء المسؤولية أولاً قبل المتابعة للطلب.",
      orderWhatsappCta: "تأكيد الطلب وإرسال عبر واتساب",
      downloadFirstCta: "أفضّل تحميل التجربة المجانية 7 أيام أولاً",
      whatsappNotice: "طرق الدفع المعتمدة: BaridiMob · CCP · دفع مباشر. يُسلّم كود التفعيل فور تأكيد الدفع.",
      whatsappMessages: {
        cash: "مرحباً Salon DZ Tech، أرغب في شراء تطبيق Nails DZ Tech بصيغة الدفع الكامل كاش (28,000 دج — رخصة مدى الحياة مع تخصيص الاسم واللوغو واللون). أقرّ بأنني اطّلعت على التجربة المجانية 7 أيام وأوافق على شروط عدم استرجاع الأموال وإخلاء المسؤولية.",
        installment:
          "مرحباً Salon DZ Tech، أرغب في شراء تطبيق Nails DZ Tech بصيغة التقسيط على 3 دفعات (11,000 دج × 3 = 33,000 دج إجمالي). أقرّ بأنني اطّلعت على التجربة المجانية 7 أيام وأوافق على شروط التقسيط وعدم استرجاع الأموال وإخلاء المسؤولية.",
      },
    },
    installSection: {
      title: "التثبيت السريع والمتطلبات التقنية",
      subtitle: "ابدأ تجربتك المجانية خلال أقل من 3 دقائق على أي حاسوب ويندوز.",
      steps: [
        { num: "01", title: "تحميل المثبّت", desc: "اضغط على زر التحميل لحفظ ملف التثبيت الآمن على حاسوبك." },
        { num: "02", title: "التثبيت الفوري", desc: "شغّل ملف التثبيت ووافق على اتفاقية الاستخدام واتبع الخطوات." },
        { num: "03", title: "تجربة 7 أيام", desc: "استكشف التطبيق بالبيانات التجريبية ثم احذفها بنقرة واحدة عند الجاهزية." },
        { num: "04", title: "التفعيل والتخصيص", desc: "اختر 28,000 دج كاش أو 3 × 11,000 دج واستلم كود التفعيل ونسختك المخصّصة." },
      ],
      specsTitle: "المتطلبات التقنية",
      specs: [
        { label: "نظام التشغيل", value: "Windows 10 / 11 (64-bit)" },
        { label: "المعالج والذاكرة", value: "x64 (2.0 GHz+) · 4 GB RAM (8 GB مستحسن)" },
        { label: "المساحة المطلوبة", value: "~350 MB قرص صلب" },
        { label: "الطابعات المدعومة", value: "طابعة حرارية 10×15 سم + طابعة A4" },
        { label: "الإنترنت", value: "يعمل أوفلاين 100% (مطلوب للتفعيل والتحكم عن بُعد فقط)" },
      ],
    },
    guideSection: {
      badge: "دليل المستخدم المصوّر · 23 صفحة (وردي وأبيض)",
      title: "دليل استخدام تطبيق Nails DZ Tech",
      desc: "تصفّح الدليل الكامل المصوّر خطوة بخطوة لجميع شاشات تطبيق Nails DZ Tech (شاملاً كيفية التحميل وتخطي SmartScreen في 7 خطوات، ولوحة التحكم والمنتجات والمخزون و Vernis UV حتى الطلبيات وملصقات الشحن والمحاسبة والتحكم عن بُعد). اضغط على أي باب أدناه للانتقال مباشرة إلى صفحته.",
      downloadPdf: "تحميل الدليل (PDF)",
      openNewTab: "فتح في نافذة جديدة",
      printPdf: "طباعة الدليل",
      tocQuickJump: "الفهرس (ص 4)",
      fullscreen: "ملء الشاشة",
      exitFullscreen: "إنهاء ملء الشاشة",
      mobileNotice: "على الهاتف يمكنك تحميل ملف PDF أو فتحه في نافذة مستقلة لتصفّح أوضح.",
      chaptersTitle: "فهرس الدليل التفاعلي (11 باباً رئيسياً · 23 صفحة)",
      chaptersSubtitle: "انقر على أي باب للانتقال الفوري إلى صفحته داخل عارض الدليل.",
      pageLabel: "ص",
      backToNails: "العودة لصفحة تطبيق Nails",
      backHome: "الرئيسية",
      chapters: [
        { icon: "settings", title: "1. التنبيه، الأسعار وشروط الاستخدام", desc: "التجربة المجانية 7 أيام، شروط عدم الاسترجاع وإخلاء المسؤولية، وخيارا 28,000 دج كاش و 3×11,000 دج.", page: 3, pageRange: "3–5" },
        { icon: "orders", title: "2. كيفية التحميل والتثبيت (7 خطوات + SmartScreen)", desc: "شرح مصوّر كامل من الدخول للموقع والضغط على تحميل Nails DZ Tech حتى تخطي SmartScreen وتشغيل البرنامج.", page: 6, pageRange: "6–7" },
        { icon: "dashboard", title: "3. لوحة التحكم والإحصائيات الحية", desc: "بطاقات المؤشرات، زر التبديل (هذا الشهر / طيلة العمل)، تفصيل المداخيل والمصاريف، والمنحنيات والتنبيهات.", page: 8, pageRange: "8–9" },
        { icon: "products", title: "4. كتالوج المنتجات والفئات", desc: "إضافة وتعديل منتجات Press-on Nails بالصور وأسعار الجملة وإدارة الفئات الـ 3 وملف المنتج.", page: 10, pageRange: "10" },
        { icon: "stock", title: "5. المخزون المزدوج وتتبع Vernis UV", desc: "إدارة المواد والتغليف (-1/+1/+10) + إدارة العلب وتتبع كل قارورة طلاء برقم ولون وكمية متبقية.", page: 11, pageRange: "11–12" },
        { icon: "suppliers", title: "6. الموردون وسجل أسعار الشراء", desc: "إضافة الموردين، مقارنة أسعار الشراء التاريخية، وتسديد ديون الموردين كاش أو بدفعات دقيقة.", page: 13, pageRange: "13" },
        { icon: "clients", title: "7. الزبائن وبطاقة المتجر (CRM)", desc: "تسجيل المتاجر والصالونات في 58 ولاية ومتابعة إجمالي المشتريات والرصيد المفتوح.", page: 14, pageRange: "14" },
        { icon: "orders", title: "8. الطلبيات بـ 5 مراحل وملصقات الشحن", desc: "إنشاء طلبية POS، الترقية السريعة للمراحل، وطباعة ملصقات الشحن الحرارية 10×15 سم وفواتير A4.", page: 15, pageRange: "15–16" },
        { icon: "payments", title: "9. الدفعات، المحاسبة الثنائية والأقساط", desc: "موازنة مستحقات الزبائن ضد ديون الموردين، تعديل الأقساط، طرق الدفع وسجل العمليات.", page: 17, pageRange: "17–18" },
        { icon: "reports", title: "10. التقارير والتحليلات والتصدير", desc: "التقارير الـ 5، مخططات أفضل 7 منتجات وزبائن، النسخ السريع، وتصدير Excel CSV و PDF.", page: 19, pageRange: "19" },
        { icon: "remote", title: "11. التحكم عن بُعد، الإعدادات وتفعيل الرخصة", desc: "ربط الهاتف عبر QR والكاميرا، إعدادات الشحن والنسخ الاحتياطي (.db)، وتفعيل رموز 12 و 8 خانات.", page: 20, pageRange: "20–23" },
      ],
    },
  },
  fr: {
    dir: "ltr",
    metaTitle: "Nails DZ Tech — Logiciel de Gestion Press-on Nails & Beauté | Salon DZ Tech",
    metaDesc:
      "Application bureau Windows 100% hors-ligne pour la gestion Press-on Nails et gros beauté. Essai gratuit 7 jours, 28 000 DA comptant à vie ou 3 tranches de 11 000 DA.",
    ribbon: "Édition dédiée par Salon DZ Tech — Gestion Grossiste & Boutique Press-on Nails (Windows 10/11)",
    hero: {
      eyebrow: "NAILS DZ TECH · DESKTOP SUITE V1.0",
      titleLead: "Logiciel de Gestion Press-on Nails",
      titleAccent: "Nails DZ Tech",
      subtitle:
        "Application Windows 100% locale et ultra-rapide conçue pour les marques et grossistes Press-on Nails : catalogue produits, suivi capsules et flacons Vernis UV, workflow commandes en 5 étapes, étiquettes thermiques 58 Wilayas, comptabilité bilatérale et accès mobile à distance.",
      trialBadge: "Essai gratuit complet 7 jours — Sans abonnement mensuel",
      customBrandBannerTitle: "Personnalisation complète à votre marque offerte à l'achat",
      customBrandBannerDesc:
        "Lors de l'achat de votre licence, nous personnalisons le nom de l'application, votre logo et la couleur du thème à votre image.",
      downloadTrialCta: "Télécharger l'essai gratuit (7 jours)",
      pricingCta: "Tarifs & Paiement",
      guideCta: "Guide Utilisateur Illustré (PDF)",
      trustChips: [
        "100% Hors-Ligne sur Windows",
        "Étiquettes Colis 58 Wilayas",
        "Pilotage Mobile + Caméra Directe",
        "Zéro Abonnement Mensuel",
      ],
    },
    featuresSection: {
      eyebrow: "TOUS LES MODULES RÉELS (10 SECTIONS)",
      title: "Tout ce dont votre activité Press-on Nails a besoin",
      subtitle:
        "Chaque écran est pensé pour le terrain : vitesse maximale, zéro dépendance internet et contrôle financier complet.",
      tabs: {
        all: "Tous les modules (10)",
        operations: "Produits, Stock & Commandes",
        finance: "Finances, Rapports & Mobile",
      },
      items: [
        {
          id: "dashboard",
          code: "MOD-01",
          icon: "dashboard",
          group: "finance",
          title: "1. Tableau de Bord & KPIs Temps Réel",
          summary:
            "Vue globale instantanée avec bascule immédiate entre le mois en cours et tout l'historique cumulé.",
          highlights: [
            "Indicateurs clés : produits, alertes stock bas, fournisseurs et clientes",
            "Détail cliquable des recettes et dépenses par période",
            "Graphiques de ventes et répartition recouvrement / créances",
            "Alertes d'échéances en retard avec encaissement en 1 clic",
          ],
        },
        {
          id: "products",
          code: "MOD-02",
          icon: "products",
          group: "operations",
          title: "2. Catalogue Produits & Catégories",
          summary:
            "Gestion structurée des gammes Press-on Nails avec photos HD, tarifs gros et catégories personnalisables.",
          highlights: [
            "3 catégories prêtes (Main, Pied, Kits) + gestionnaire de catégories",
            "Fiche détaillée produit avec galerie photo, prix et activation",
            "Recherche instantanée et filtrage par catégorie ou archives",
          ],
        },
        {
          id: "stock",
          code: "MOD-03",
          icon: "stock",
          group: "operations",
          title: "3. Double Stock & Matrice Vernis UV",
          summary:
            "Gestion séparée entre consommables/packaging (Type 1) et boîtes/flacons individuels de vernis (Type 2).",
          highlights: [
            "Type 1 (capsules, colles, boîtes) : ajustements rapides -1 / +1 / +10 et seuils d'alerte",
            "Type 2 (Boîtes & Vernis UV) : suivi flacon par flacon (#001..), nuance et quantité restante",
            "Achats enregistrés au comptant (dépense caisse) ou en dette fournisseur + historique complet",
          ],
        },
        {
          id: "suppliers",
          code: "MOD-04",
          icon: "suppliers",
          group: "operations",
          title: "4. Fournisseurs & Historique Prix d'Achat",
          summary:
            "Répertoire complet de vos fournisseurs par Wilaya avec suivi historique des prix d'approvisionnement.",
          highlights: [
            "Fiches fournisseurs détaillées (Wilaya, contact, achats)",
            "Comparaison historique des prix d'achat par article",
            "Règlement des dettes fournisseurs par versements précis",
          ],
        },
        {
          id: "clients",
          code: "MOD-05",
          icon: "clients",
          group: "operations",
          title: "5. Répertoire Clientes & Salons (CRM)",
          summary:
            "Base de données des clientes et revendeurs sur les 58 Wilayas avec suivi du chiffre d'affaires et dettes.",
          highlights: [
            "Fiche cliente complète regroupant commandes et paiements",
            "Badge d'alerte instantané pour les soldes impayés",
            "Recherche rapide par boutique, téléphone ou Wilaya",
          ],
        },
        {
          id: "orders",
          code: "MOD-06",
          icon: "orders",
          group: "operations",
          title: "6. Commandes 5 Étapes & Étiquettes 10×15 cm",
          summary:
            "Création rapide en mode POS visuel, suivi par étape et impression thermique prête pour la livraison.",
          highlights: [
            "Saisie rapide POS avec remises et génération automatique d'échéancier",
            "Pipeline 5 étapes (Confirmée, Prête, Envoyée, Livrée, Annulée) en 1 clic",
            "Étiquettes colis thermiques 10×15 cm 58 Wilayas (Code 128 + QR + Domicile / Stopdesk)",
            "Factures A4 propres et historique des modifications",
          ],
        },
        {
          id: "payments",
          code: "MOD-07",
          icon: "payments",
          group: "finance",
          title: "7. Trésorerie Bilatérale & Échéanciers",
          summary:
            "Pilotage financier en 5 onglets : créances clientes (+ entrées) face aux dettes fournisseurs (- sorties).",
          highlights: [
            "Vue bilatérale : trésorerie, créances, dettes fournisseurs et solde net",
            "Échéanciers configurables (1 à 5 tranches) avec ajustement de date ou montant",
            "Modes Espèces, BaridiMob, CCP + journal complet avec annulation contrôlée",
          ],
        },
        {
          id: "reports",
          code: "MOD-08",
          icon: "reports",
          group: "finance",
          title: "8. Rapports Analytiques & Export PDF / CSV",
          summary:
            "5 rapports détaillés (ventes, stock, fournisseurs, clientes, paiements) prêts à exporter ou imprimer.",
          highlights: [
            "Graphiques Top 7 produits les plus vendus et meilleures clientes",
            "Copie presse-papiers en 1 clic et export CSV compatible Excel",
            "Impression et export PDF propres et horodatés",
          ],
        },
        {
          id: "remote",
          code: "MOD-09",
          icon: "remote",
          group: "finance",
          title: "9. Accès & Contrôle Mobile Temps Réel",
          summary:
            "Pilotez votre boutique depuis smartphone ou tablette via QR code sécurisé et mot de passe dédié.",
          highlights: [
            "Consultation et mise à jour des commandes, clientes, stock et vernis",
            "Prise de photo directe depuis la caméra du téléphone vers votre PC",
            "Maintien actif en arrière-plan, sessions connectées et journal de sécurité",
          ],
        },
        {
          id: "settings",
          code: "MOD-10",
          icon: "settings",
          group: "finance",
          title: "10. Paramètres, Sauvegardes & Recherche Ctrl+K",
          summary:
            "Interface bilingue Arabe (RTL) / Français (LTR), gestion des sauvegardes locales et confort quotidien.",
          highlights: [
            "Personnalisation des informations imprimées sur les étiquettes colis",
            "Sauvegarde et restauration complète de la base SQLite (.db)",
            "Suppression des données démo uniquement sans toucher aux vraies données + palette Ctrl+K",
          ],
        },
      ],
    },
    pricingSection: {
      eyebrow: "TARIFICATION CLAIRE · SANS ABONNEMENT MENSUEL",
      title: "Acquérez votre licence à vie — Comptant ou en 3 Tranches",
      subtitle:
        "Testez gratuitement pendant 7 jours sur votre PC avant de décider. Aucun abonnement mensuel récurrent.",
      noMonthlyNotice: "Zéro abonnement mensuel — Licence bureau définitive à vie.",
      trialBanner: {
        badge: "Étape 1 recommandée avant tout achat",
        title: "Essai gratuit complet de 7 jours (0 DA)",
        desc: "Téléchargez le logiciel sur Windows 10/11 et testez librement les 10 modules et l'impression d'étiquettes sur votre activité réelle avant de payer.",
        cta: "Télécharger l'essai gratuit (7 jours)",
        fileNote: "Windows 10 / 11 (64-bit) · nailsdztech-setup.exe · 100% Hors-Ligne + Mises à jour auto",
      },
      cashPlan: {
        id: "cash",
        badge: "Meilleure Offre · Économisez 5 000 DA",
        eyebrow: "OPTION 01 · PAIEMENT COMPTANT",
        title: "Paiement unique — Licence à Vie",
        price: "28 000",
        currency: "DA",
        period: "paiement unique",
        savingsLine: "2,8 Millions de centimes · 5 000 DA d'économie",
        subline: "Aucun abonnement mensuel · Aucun renouvellement",
        bullets: [
          "Code d'activation définitif à vie (8 caractères) livré immédiatement",
          "Personnalisation offerte : nom de boutique, logo et couleur du thème",
          "Tous les 10 modules débloqués + accès mobile à distance inclus",
          "Guide utilisateur illustré (PDF) + assistance installation WhatsApp",
        ],
        selectLabel: "Choisir le paiement comptant (28 000 DA)",
        selectedLabel: "Paiement comptant sélectionné (28 000 DA)",
      },
      installmentPlan: {
        id: "installment",
        badge: "Facilités · 3 Versements",
        eyebrow: "OPTION 02 · PAIEMENT EN 3 TRANCHES",
        title: "Achat échelonné en 3 paiements",
        perInstallment: "11 000",
        currency: "DA",
        timesLabel: "× 3 versements",
        totalLine: "Total global : 33 000 DA (3,3 Millions de centimes)",
        subline: "Démarrez dès le 1er versement et obtenez la licence à vie au 3e règlement",
        steps: [
          {
            step: "Tranche 1",
            timing: "À l'installation",
            amount: "11 000 DA",
            note: "Activation immédiate Mois 1 (code 12 caractères)",
          },
          {
            step: "Tranche 2",
            timing: "Après 1 mois",
            amount: "11 000 DA",
            note: "Renouvellement Mois 2",
          },
          {
            step: "Tranche 3",
            timing: "Après 2 mois",
            amount: "11 000 DA",
            note: "Remise du code définitif à vie (8 caractères)",
          },
        ],
        bullets: [
          "Toutes les fonctionnalités débloquées dès le 1er jour",
          "Personnalisation du nom, logo et thème de votre marque",
          "Tout défaut de paiement suspend le renouvellement sans remboursement des tranches versées",
        ],
        selectLabel: "Choisir le plan 3 tranches (11 000 × 3)",
        selectedLabel: "Plan 3 tranches sélectionné (11 000 × 3)",
      },
    },
    termsSection: {
      eyebrow: "CONDITIONS STRICTES & OBLIGATOIRES AVANT ACHAT",
      title: "Politique Stricte de Non-Remboursement & Exclusion de Responsabilité",
      subtitle:
        "Veuillez lire attentivement chaque clause avant de payer. Tout achat vaut acceptation ferme, définitive et irrévocable de ces conditions.",
      warningBanner:
        "Avis impératif : un essai gratuit complet de 7 jours étant mis à disposition avant l'achat, toute vente est définitive et strictement non remboursable.",
      clauses: [
        {
          code: "Clause 01",
          title: "Aucun remboursement sous aucun prétexte (No-Refund Policy)",
          body: "Dès réception du paiement et émission ou remise d'un code d'activation — que ce soit pour le paiement comptant (28 000 DA) ou pour toute tranche du plan en 3 fois (11 000 DA) — la vente est définitive, ferme, non remboursable et non annulable en toutes circonstances.",
        },
        {
          code: "Clause 02",
          title: "Décharge complète de responsabilité (Essai gratuit 7 jours fourni)",
          body: "Nous offrons une période d'essai gratuite complète de 7 jours permettant de vérifier toutes les fonctions sur votre propre PC avant tout paiement. L'achat constitue une validation définitive en connaissance de cause ; Salon DZ Tech décline toute responsabilité quant aux attentes subjectives après achat, erreurs de saisie, mauvaise utilisation ou décisions commerciales.",
        },
        {
          code: "Clause 03",
          title: "Règle stricte du paiement en 3 tranches (3 × 11 000 DA)",
          body: "En mode échelonné, une clé mensuelle temporaire est fournie aux tranches 1 et 2 ; la licence permanente à vie n'est délivrée qu'après règlement intégral de la 3e tranche (total 33 000 DA). En cas d'arrêt ou de non-paiement, le renouvellement est suspendu sans aucun remboursement des sommes déjà versées.",
        },
        {
          code: "Clause 04",
          title: "Responsabilité des données locales & sauvegardes",
          body: "Toutes vos données sont stockées exclusivement en local sur votre PC (aucune copie sur nos serveurs). L'utilisateur est seul responsable des sauvegardes régulières (.db) ; Salon DZ Tech n'est pas responsable des pertes dues à une panne matérielle, un formatage, un virus ou une coupure de courant.",
        },
        {
          code: "Clause 05",
          title: "Licence mono-poste & propriété intellectuelle",
          body: "Chaque licence est liée à un seul ordinateur (HWID). Toute copie, revente, partage ou tentative de contournement est strictement interdite et entraîne la révocation immédiate sans compensation. Le code source reste la propriété exclusive de Salon DZ Tech.",
        },
        {
          code: "Clause 06",
          title: "Environnement Windows & horloge système",
          body: "Compatible Windows 10 / 11 (64-bit). L'utilisateur doit maintenir la date et l'heure exactes du système afin d'éviter le déclenchement de la protection anti-falsification.",
        },
      ],
      confirmationTitle: "Validation des conditions & commande WhatsApp",
      selectedPlanLabel: "Formule sélectionnée :",
      checkboxLabel:
        "Je confirme avoir pris connaissance de l'essai gratuit 7 jours et j'accepte sans réserve la politique stricte de non-remboursement ainsi que la décharge de responsabilité ci-dessus.",
      uncheckedAlert:
        "Veuillez cocher la case d'acceptation des conditions de non-remboursement avant de poursuivre.",
      orderWhatsappCta: "Confirmer et commander sur WhatsApp",
      downloadFirstCta: "Télécharger d'abord l'essai gratuit 7 jours",
      whatsappNotice: "Paiement accepté : BaridiMob · CCP · Espèces. Code livré dès confirmation.",
      whatsappMessages: {
        cash: "Bonjour Salon DZ Tech, je souhaite acheter Nails DZ Tech en paiement comptant (28 000 DA — licence à vie avec personnalisation marque/logo/thème). Je confirme avoir pris connaissance de l'essai gratuit 7 jours et j'accepte les conditions strictes de non-remboursement et d'exclusion de responsabilité.",
        installment:
          "Bonjour Salon DZ Tech, je souhaite acheter Nails DZ Tech en 3 tranches (11 000 DA × 3 = 33 000 DA total). Je confirme avoir pris connaissance de l'essai gratuit 7 jours et j'accepte les conditions d'échéancier, de non-remboursement et d'exclusion de responsabilité.",
      },
    },
    installSection: {
      title: "Installation Express & Configuration Requise",
      subtitle: "Démarrez votre essai gratuit de 7 jours en moins de 3 minutes.",
      steps: [
        { num: "01", title: "Télécharger", desc: "Enregistrez l'installateur Windows officiel sur votre PC." },
        { num: "02", title: "Installer", desc: "Lancez le Setup, validez les conditions et terminez l'installation." },
        { num: "03", title: "Tester 7 jours", desc: "Testez tous les écrans avec les données démo puis supprimez la démo en 1 clic." },
        { num: "04", title: "Activer", desc: "Choisissez 28 000 DA comptant ou 3 × 11 000 DA et recevez votre licence." },
      ],
      specsTitle: "Configuration Requise",
      specs: [
        { label: "Système", value: "Windows 10 / 11 (64-bit)" },
        { label: "Processeur & RAM", value: "x64 (2.0 GHz+) · 4 Go RAM (8 Go conseillé)" },
        { label: "Espace Disque", value: "~350 Mo" },
        { label: "Imprimantes", value: "Thermique 10×15 cm + Laser / Jet A4" },
        { label: "Internet", value: "100% Hors-Ligne (requis pour activation et accès mobile)" },
      ],
    },
    guideSection: {
      badge: "Guide Utilisateur Illustré · 23 Pages (Rose & Blanc)",
      title: "Manuel Complet Nails DZ Tech",
      desc: "Parcourez le guide illustré pas à pas couvrant l'installation complète (7 étapes + SmartScreen) et les 10 écrans du logiciel Nails DZ Tech. Cliquez sur n'importe quel chapitre ci-dessous pour accéder directement à sa page.",
      downloadPdf: "Télécharger le Guide (PDF)",
      openNewTab: "Ouvrir dans un nouvel onglet",
      printPdf: "Imprimer le Guide",
      tocQuickJump: "Sommaire (p. 4)",
      fullscreen: "Plein écran",
      exitFullscreen: "Quitter plein écran",
      mobileNotice: "Sur mobile, téléchargez le PDF ou ouvrez-le en plein écran pour une lecture confortable.",
      chaptersTitle: "Sommaire interactif du guide (11 chapitres · 23 pages)",
      chaptersSubtitle: "Cliquez sur une carte pour sauter directement à la page correspondante.",
      pageLabel: "p.",
      backToNails: "Retour à Nails DZ Tech",
      backHome: "Accueil",
      chapters: [
        { icon: "settings", title: "1. Essai 7 Jours, Tarifs & Conditions", desc: "Essai gratuit 7 jours, clauses légales strictes et formules 28 000 DA vs 3×11 000 DA.", page: 3, pageRange: "3–5" },
        { icon: "orders", title: "2. Téléchargement & Installation (7 Étapes + SmartScreen)", desc: "Guide visuel complet depuis salondz.tech/download jusqu'à SmartScreen, l'assistant Setup et le lancement.", page: 6, pageRange: "6–7" },
        { icon: "dashboard", title: "3. Tableau de Bord & KPIs", desc: "Bascule Mois/Global, recettes/dépenses détaillées, graphiques et alertes d'échéances.", page: 8, pageRange: "8–9" },
        { icon: "products", title: "4. Catalogue Produits & Catégories", desc: "Ajout produits Press-on Nails, photos HD, prix de gros et catégories.", page: 10, pageRange: "10" },
        { icon: "stock", title: "5. Double Stock & Matrice Vernis UV", desc: "Consommables (-1/+1/+10) et suivi individuel des boîtes et flacons Vernis UV.", page: 11, pageRange: "11–12" },
        { icon: "suppliers", title: "6. Fournisseurs & Historique Prix", desc: "Répertoire fournisseurs, évolution des prix d'achat et règlements partiels.", page: 13, pageRange: "13" },
        { icon: "clients", title: "7. Clientes & Salons (CRM)", desc: "Gestion des boutiques 58 Wilayas, historique d'achats et soldes.", page: 14, pageRange: "14" },
        { icon: "orders", title: "8. Commandes 5 Étapes & Étiquettes Colis", desc: "Création POS, avancement en 1 clic et impression étiquettes 10×15 cm + A4.", page: 15, pageRange: "15–16" },
        { icon: "payments", title: "9. Trésorerie Bilatérale & Échéanciers", desc: "Créances clientes vs dettes fournisseurs, ajustement d'échéances et journal.", page: 17, pageRange: "17–18" },
        { icon: "reports", title: "10. Rapports & Exports CSV / PDF", desc: "5 onglets analytiques, graphiques Top 7, copie rapide et exports Excel/PDF.", page: 19, pageRange: "19" },
        { icon: "remote", title: "11. Accès Mobile, Paramètres & Licence", desc: "QR + caméra mobile, sauvegardes .db, nettoyage démo et activation 12 / 8 caractères.", page: 20, pageRange: "20–23" },
      ],
    },
  },
  en: {
    dir: "ltr",
    metaTitle: "Nails DZ Tech — Press-on Nails & Beauty Wholesale Desktop Suite | Salon DZ Tech",
    metaDesc:
      "100% offline Windows desktop software for Press-on Nails & beauty wholesale businesses. 7-day free trial, 28,000 DA lifetime cash or 3 × 11,000 DA installments.",
    ribbon: "Dedicated Edition by Salon DZ Tech — Press-on Nails & Beauty Wholesale Management (Windows 10/11)",
    hero: {
      eyebrow: "NAILS DZ TECH · DESKTOP SUITE V1.0",
      titleLead: "Press-on Nails Business Suite",
      titleAccent: "Nails DZ Tech",
      subtitle:
        "Fast, 100% offline Windows desktop software engineered for Press-on Nails & beauty wholesale shops: product catalog, raw materials & individual UV Vernis bottle tracking, 5-stage order workflow, 58-Wilaya 10×15cm thermal shipping labels, bilateral finance & installments, and real-time mobile remote access.",
      trialBadge: "Full 7-Day Free Trial — Zero Monthly Subscription",
      customBrandBannerTitle: "Free Custom Branding Included With Your Purchase",
      customBrandBannerDesc:
        "When you purchase your license, we customize the application name, your logo, and theme color to match your own brand identity.",
      downloadTrialCta: "Download 7-Day Free Trial",
      pricingCta: "Pricing & Payment Options",
      guideCta: "Illustrated User Guide (PDF)",
      trustChips: [
        "100% Offline Windows App",
        "58-Wilaya Thermal Shipping Labels",
        "Live Mobile Control + Direct Camera",
        "No Monthly Subscription",
      ],
    },
    featuresSection: {
      eyebrow: "ALL 10 PRODUCTION MODULES",
      title: "Every Tool Your Press-on Nails Business Needs",
      subtitle:
        "Built from real wholesale workflows — instant local speed, crisp thermal printing, and strict financial clarity.",
      tabs: {
        all: "All Modules (10)",
        operations: "Catalog, Stock & Orders",
        finance: "Finance, Reports & Mobile",
      },
      items: [
        {
          id: "dashboard",
          code: "MOD-01",
          icon: "dashboard",
          group: "finance",
          title: "1. Live Analytics Dashboard",
          summary:
            "Instant business visibility with a one-click toggle between Current Month and All-Time totals.",
          highlights: [
            "Real-time KPI cards: catalog count, low-stock alerts, suppliers, and clients",
            "Clickable Revenue & Expense breakdown modals",
            "Sales area trend chart & cash recovery breakdown",
            "Overdue and upcoming installment alerts with 1-click collection",
          ],
        },
        {
          id: "products",
          code: "MOD-02",
          icon: "products",
          group: "operations",
          title: "2. Press-on Nails Product Catalog",
          summary:
            "Organize all nail collections with HD photos, wholesale prices, and flexible categories.",
          highlights: [
            "3 core categories (Hand, Foot, Kits) plus customizable category manager",
            "Detailed product profile cards with pricing and active/archive toggle",
            "Instant search and category filter tabs",
          ],
        },
        {
          id: "stock",
          code: "MOD-03",
          icon: "stock",
          group: "operations",
          title: "3. Dual Stock & Individual UV Vernis Tracker",
          summary:
            "Separates bulk raw materials & packaging (Type 1) from individual boxes and UV polish bottles (Type 2).",
          highlights: [
            "Type 1 (capsules, glue, pads, boxes): quick -1 / +1 / +10 steppers & low-stock alerts",
            "Type 2 (Boxes & UV Vernis): track every bottle by number (#001..), shade, and remaining ml",
            "Record restocks as Cash Expense or Supplier Debt with full audit history",
          ],
        },
        {
          id: "suppliers",
          code: "MOD-04",
          icon: "suppliers",
          group: "operations",
          title: "4. Suppliers & Purchase Price History",
          summary:
            "Complete supplier directory across Wilayas with historical unit-cost tracking.",
          highlights: [
            "Supplier profiles with contact details, Wilaya, and purchase ledger",
            "Historical purchase price comparisons to protect margins",
            "Partial or full supplier debt settlement tracking",
          ],
        },
        {
          id: "clients",
          code: "MOD-05",
          icon: "clients",
          group: "operations",
          title: "5. Client & Salon Directory (CRM)",
          summary:
            "Manage partner salons and retail buyers across all 58 Wilayas with live debt balances.",
          highlights: [
            "Complete client dossier (Client Fiche) with order and payment history",
            "Instant visual debt indicator and debounced fast search",
            "Track total spend, paid amounts, and remaining balance",
          ],
        },
        {
          id: "orders",
          code: "MOD-06",
          icon: "orders",
          group: "operations",
          title: "6. 5-Stage Orders & 10×15cm Shipping Labels",
          summary:
            "Visual POS order builder, 1-click stage progression, and universal courier thermal labels.",
          highlights: [
            "Fast POS order entry with discounts and auto-generated installment schedules",
            "5-stage workflow (Confirmed, Ready, Sent, Delivered, Cancelled)",
            "10×15cm thermal shipping labels for 58 Wilayas (Code 128 + QR + Domicile / Stopdesk)",
            "Clean A4 invoices and audited order line amendments",
          ],
        },
        {
          id: "payments",
          code: "MOD-07",
          icon: "payments",
          group: "finance",
          title: "7. Bilateral Treasury & Installments",
          summary:
            "5-tab financial hub balancing customer receivables (+) against supplier payables (-).",
          highlights: [
            "Bilateral overview: cash in hand, receivables, payables, and net balance",
            "Flexible 1-to-5 installment engine with manual adjustment support",
            "Cash, BaridiMob & CCP payment logs with controlled reversal auditing",
          ],
        },
        {
          id: "reports",
          code: "MOD-08",
          icon: "reports",
          group: "finance",
          title: "8. Business Reports & PDF / CSV Export",
          summary:
            "5 dedicated analytical reports (Sales, Stock, Suppliers, Clients, Payments) with instant export.",
          highlights: [
            "Top 7 best-selling products and VIP client bar charts",
            "1-click clipboard copy and Excel-ready CSV export",
            "Dated, print-ready PDF financial summaries",
          ],
        },
        {
          id: "remote",
          code: "MOD-09",
          icon: "remote",
          group: "finance",
          title: "9. Real-Time Mobile & Tablet Remote Access",
          summary:
            "Monitor and update orders, stock, and sales from your phone via a password-protected QR link.",
          highlights: [
            "Manage orders, clients, stock, UV vernis, and suppliers live from mobile",
            "Capture product and stock photos directly from your phone camera",
            "Background tray operation, active device list, and security audit log",
          ],
        },
        {
          id: "settings",
          code: "MOD-10",
          icon: "settings",
          group: "finance",
          title: "10. Settings, Backups & Ctrl+K Quick Search",
          summary:
            "Bilingual Arabic (RTL) & French (LTR) interface with local SQLite backup & demo cleanup.",
          highlights: [
            "Customize shipping label sender name, after-sales phone, and departure hub",
            "One-click local database backup and restore (.db)",
            "Remove demo data only while preserving real records + Ctrl+K command palette",
          ],
        },
      ],
    },
    pricingSection: {
      eyebrow: "TRANSPARENT PRICING · ZERO MONTHLY FEES",
      title: "Own Your Lifetime License — Cash or 3 Installments",
      subtitle:
        "Test everything free for 7 days on your PC first, then choose a single cash payment or 3 simple installments.",
      noMonthlyNotice: "No recurring monthly subscription — lifetime desktop ownership.",
      trialBanner: {
        badge: "Step 1 — Try Before You Buy",
        title: "Full 7-Day Free Trial (0 DA)",
        desc: "Download on Windows 10/11 and test all 10 modules, inventory, and 58-Wilaya thermal shipping labels on your own business before paying anything.",
        cta: "Download 7-Day Free Trial",
        fileNote: "Windows 10 / 11 (64-bit) · nailsdztech-setup.exe · 100% Offline + Auto-Updates",
      },
      cashPlan: {
        id: "cash",
        badge: "Best Value · Save 5,000 DA",
        eyebrow: "OPTION 01 · FULL CASH PAYMENT",
        title: "One-Time Lifetime License",
        price: "28,000",
        currency: "DA",
        period: "one-time payment",
        savingsLine: "Save 5,000 DA vs installment plan",
        subline: "Zero monthly fees · Zero yearly renewals",
        bullets: [
          "Permanent 8-character lifetime activation key delivered immediately",
          "Free brand customization: your store name, logo, and theme color",
          "All 10 modules unlocked + real-time mobile remote access included",
          "Illustrated PDF User Guide + WhatsApp installation onboarding",
        ],
        selectLabel: "Select Cash Payment (28,000 DA)",
        selectedLabel: "Cash Payment Selected (28,000 DA)",
      },
      installmentPlan: {
        id: "installment",
        badge: "Flexible · 3 Installments",
        eyebrow: "OPTION 02 · 3-INSTALLMENT PLAN",
        title: "Pay Over 3 Installments",
        perInstallment: "11,000",
        currency: "DA",
        timesLabel: "× 3 payments",
        totalLine: "Total payable: 33,000 DA",
        subline: "Start immediately on Payment 1 and receive your lifetime key on Payment 3",
        steps: [
          {
            step: "Payment 1",
            timing: "At installation",
            amount: "11,000 DA",
            note: "Immediate Month 1 activation (12-char key)",
          },
          {
            step: "Payment 2",
            timing: "After 1 month",
            amount: "11,000 DA",
            note: "Month 2 renewal",
          },
          {
            step: "Payment 3",
            timing: "After 2 months",
            amount: "11,000 DA",
            note: "Permanent lifetime key delivered (8-char key)",
          },
        ],
        bullets: [
          "All 10 modules active from Day 1",
          "Custom store name, logo, and color theme branding",
          "Missing any installment halts license renewal without refund of prior payments",
        ],
        selectLabel: "Select 3-Installment Plan (11,000 × 3)",
        selectedLabel: "3-Installment Plan Selected (11,000 × 3)",
      },
    },
    termsSection: {
      eyebrow: "STRICT & MANDATORY LEGAL TERMS BEFORE PURCHASE",
      title: "Strict No-Refund Policy & Full Liability Disclaimer",
      subtitle:
        "Read every clause carefully before paying. Proceeding with purchase constitutes full, final, and irrevocable acceptance.",
      warningBanner:
        "Critical Notice: Because we provide a full 7-day free trial prior to purchase, all payments are 100% final and strictly non-refundable.",
      clauses: [
        {
          code: "Clause 01",
          title: "Strict No-Refund Policy",
          body: "Once payment is completed and an activation code is issued or delivered — whether under the 28,000 DA cash option or any 11,000 DA installment — the transaction is final, non-refundable, non-cancellable, and non-exchangeable under all circumstances.",
        },
        {
          code: "Clause 02",
          title: "Zero Liability Disclaimer (7-Day Free Trial Provided)",
          body: "We provide an unrestricted 7-day free trial so every buyer can evaluate the software on their own machine before paying. Purchasing confirms full inspection and satisfaction; Salon DZ Tech bears zero financial or legal liability for unmet subjective expectations, user entry mistakes, misuse, or business decisions.",
        },
        {
          code: "Clause 03",
          title: "Strict 3-Installment Rule (3 × 11,000 DA)",
          body: "Under the installment plan, temporary monthly activation codes are issued for Payments 1 and 2; the permanent lifetime key is delivered only after full payment of the 3rd installment (33,000 DA total). Defaulting on any installment automatically suspends renewal with zero refund of previous installments.",
        },
        {
          code: "Clause 04",
          title: "100% Local Data & Backup Responsibility",
          body: "All business records stay exclusively on your local PC (we never store your data on external servers). You are solely responsible for periodic .db backups; Salon DZ Tech is not liable for data loss caused by hardware failure, OS formatting, malware, or power outages.",
        },
        {
          code: "Clause 05",
          title: "Single-Device License & Intellectual Property",
          body: "Each license is bound to one Windows machine (HWID). Copying, sharing, reselling, or reverse-engineering is strictly forbidden and causes permanent revocation without compensation. Source code remains the exclusive property of Salon DZ Tech.",
        },
        {
          code: "Clause 06",
          title: "System Compatibility & Clock Integrity",
          body: "Built exclusively for Windows 10 / 11 (64-bit). Users must keep system date and time accurate to avoid triggering automatic anti-tampering protection.",
        },
      ],
      confirmationTitle: "Confirm Terms & Order via WhatsApp",
      selectedPlanLabel: "Selected Plan:",
      checkboxLabel:
        "I confirm that I am aware of the 7-day free trial and I fully accept the strict No-Refund Policy and Full Liability Disclaimer stated above.",
      uncheckedAlert:
        "You must check the confirmation box accepting the No-Refund & Liability Disclaimer before ordering.",
      orderWhatsappCta: "Confirm & Order on WhatsApp",
      downloadFirstCta: "Download the 7-Day Free Trial First",
      whatsappNotice: "Accepted payment methods: BaridiMob · CCP · Cash. Activation key delivered upon confirmation.",
      whatsappMessages: {
        cash: "Hello Salon DZ Tech, I would like to purchase Nails DZ Tech via Full Cash Payment (28,000 DA lifetime license with custom store name, logo, and theme). I confirm I am aware of the 7-day free trial and accept the strict No-Refund Policy and Liability Disclaimer.",
        installment:
          "Hello Salon DZ Tech, I would like to purchase Nails DZ Tech via the 3-Installment Plan (11,000 DA × 3 = 33,000 DA total). I confirm I am aware of the 7-day free trial and accept the installment rules, strict No-Refund Policy, and Liability Disclaimer.",
      },
    },
    installSection: {
      title: "Quick 4-Step Setup & System Requirements",
      subtitle: "Start your 7-day free trial in under 3 minutes on Windows.",
      steps: [
        { num: "01", title: "Download", desc: "Save the official Windows installer onto your computer." },
        { num: "02", title: "Install", desc: "Run the installer, accept the license, and complete setup." },
        { num: "03", title: "Try 7 Days", desc: "Explore with sample data, then clear demo data in 1 click when ready." },
        { num: "04", title: "Activate", desc: "Choose 28,000 DA cash or 3 × 11,000 DA and receive your branded license." },
      ],
      specsTitle: "Technical Requirements",
      specs: [
        { label: "Operating System", value: "Windows 10 / 11 (64-bit)" },
        { label: "CPU & RAM", value: "x64 (2.0 GHz+) · 4 GB RAM (8 GB recommended)" },
        { label: "Disk Space", value: "~350 MB" },
        { label: "Printers", value: "10×15cm Thermal Label + A4 Printer" },
        { label: "Internet", value: "100% Offline (only needed for activation & remote mobile)" },
      ],
    },
    guideSection: {
      badge: "Illustrated User Guide · 23 Pages (Pink & White)",
      title: "Nails DZ Tech Complete User Guide",
      desc: "Browse the illustrated step-by-step manual covering the 7-step Download & SmartScreen walkthrough plus all 10 screens of Nails DZ Tech. Click any chapter below to jump directly to its page.",
      downloadPdf: "Download Guide (PDF)",
      openNewTab: "Open in New Tab",
      printPdf: "Print Guide",
      tocQuickJump: "Contents (p. 4)",
      fullscreen: "Fullscreen",
      exitFullscreen: "Exit Fullscreen",
      mobileNotice: "On mobile, download the PDF or open it in a new tab for comfortable reading.",
      chaptersTitle: "Interactive Table of Contents (11 Chapters · 23 Pages)",
      chaptersSubtitle: "Click any chapter card to jump directly to that page inside the PDF viewer.",
      pageLabel: "p.",
      backToNails: "Back to Nails DZ Tech",
      backHome: "Home",
      chapters: [
        { icon: "settings", title: "1. Trial, Pricing & Strict Terms", desc: "7-day trial, no-refund legal terms, and 28,000 DA cash vs 3×11,000 DA plans.", page: 3, pageRange: "3–5" },
        { icon: "orders", title: "2. How to Download & Install (7 Steps + SmartScreen)", desc: "Visual walkthrough from salondz.tech/download through SmartScreen, Setup wizard, and first launch.", page: 6, pageRange: "6–7" },
        { icon: "dashboard", title: "3. Dashboard & Live Analytics", desc: "Month/All-Time switch, income & expense modals, charts, and overdue alerts.", page: 8, pageRange: "8–9" },
        { icon: "products", title: "4. Products Catalog & Categories", desc: "Adding Press-on Nails with HD photos, wholesale prices, and category manager.", page: 10, pageRange: "10" },
        { icon: "stock", title: "5. Dual Stock & UV Vernis Matrix", desc: "Consumables (-1/+1/+10) plus individual boxes and numbered UV polish bottles.", page: 11, pageRange: "11–12" },
        { icon: "suppliers", title: "6. Suppliers & Purchase Price History", desc: "Supplier profiles, historical cost tracking, and partial debt settlements.", page: 13, pageRange: "13" },
        { icon: "clients", title: "7. Clients & Partner Salons (CRM)", desc: "Managing shops across 58 Wilayas, purchase history, and open balances.", page: 14, pageRange: "14" },
        { icon: "orders", title: "8. 5-Stage Orders & Thermal Labels", desc: "POS order builder, 1-click stage transitions, and 10×15cm label + A4 printing.", page: 15, pageRange: "15–16" },
        { icon: "payments", title: "9. Bilateral Treasury & Installments", desc: "Customer receivables vs supplier payables, installment adjustments, and audit log.", page: 17, pageRange: "17–18" },
        { icon: "reports", title: "10. Reports & CSV / PDF Export", desc: "All 5 reports, Top 7 charts, clipboard copy, Excel CSV, and PDF printing.", page: 19, pageRange: "19" },
        { icon: "remote", title: "11. Mobile Access, Settings & Activation", desc: "QR mobile control + camera, .db backups, demo removal, and 12/8-char keys.", page: 20, pageRange: "20–23" },
      ],
    },
  },
};

export function resolveNailsLocale(locale: string): NailsLocale {
  if (locale === "fr") return "fr";
  if (locale === "en") return "en";
  return "ar";
}
