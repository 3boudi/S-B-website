export type AyloraLocale = "ar" | "fr" | "en";

export type DomainOptionId = "free" | "dz-com" | "online-site";
export type DesignTierId = "simple" | "mid" | "professional";

export interface LocalizedText {
  ar: string;
  fr: string;
  en: string;
}

export interface AyloraFeatureItem {
  id: string;
  label: LocalizedText;
  detail: LocalizedText;
  realPriceDa: number;
  priceDa: number;
}

export interface AyloraModule {
  num: string;
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  realTotalDa: number;
  totalDa: number;
  items: AyloraFeatureItem[];
}

export interface AyloraDesignTier {
  id: DesignTierId;
  title: LocalizedText;
  badge: LocalizedText;
  priceDa: number;
  features: LocalizedText[];
}

export interface AyloraDomainOption {
  id: DomainOptionId;
  label: string;
  annualUsd: number;
  note: LocalizedText;
  recommended?: boolean;
}

export interface AyloraTimelinePhase {
  id: string;
  days: number;
  percent: number;
  label: LocalizedText;
  detail: LocalizedText;
  tone: "emerald" | "charcoal" | "sand";
}

export interface AyloraTermItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const AYLORA_REAL_VALUE_DA = 33000;
export const AYLORA_BASE_TOTAL_DA = 20000;
export const AYLORA_LAUNCH_DISCOUNT_DA = AYLORA_REAL_VALUE_DA - AYLORA_BASE_TOTAL_DA; // 13,000 DA
export const AYLORA_DESIGN_MID_PRICE_DA = 4000;
export const AYLORA_DESIGN_PRO_PRICE_DA = 7000;
export const AYLORA_FIRST_PAYMENT_PCT = 15;
export const AYLORA_SECOND_PAYMENT_PCT = 85;
export const AYLORA_WHATSAPP_NUMBER = "213782549228";

export const AYLORA_COLLAB_OFFER = {
  creditDa: AYLORA_DESIGN_MID_PRICE_DA,
  title: {
    ar: "عرض Collab: احصل على Design Mid مجاناً",
    fr: "Offre Collab : Design Mid OFFERT (0 DA)",
    en: "Collab Offer: Get Design Mid FREE",
  },
  channels: {
    ar: "Video Collab على Instagram + Facebook + TikTok + Stories",
    fr: "Vidéo Collab sur Instagram + Facebook + TikTok + Stories",
    en: "Video Collab on Instagram + Facebook + TikTok + Stories",
  },
  description: {
    ar: "عند قبول نشر فيديو Collab مشترك على Instagram وFacebook وTikTok مع Stories، تحصل على ترقية Design Mid (الواجهة المخصصة والحركات والصوت التفاعلي) مجاناً بقيمة 4,000 DA (أو خصم 4,000 DA على باقة Professional).",
    fr: "En acceptant la publication d'une vidéo Collab sur Instagram, Facebook, TikTok + Stories, la formule Design Mid (interface sur mesure, animations et son UI) d'une valeur de 4,000 DA est offerte (ou -4,000 DA sur Professional).",
    en: "By accepting a co-published Collab video on Instagram, Facebook, TikTok + Stories, Design Mid (custom UI, animations & UI sound) worth 4,000 DA is included FREE (or 4,000 DA off Professional).",
  },
};

export const AYLORA_MODULES: AyloraModule[] = [
  {
    num: "01",
    id: "design-showcase",
    title: {
      ar: "تصميم المتجر والهوية البصرية (Design Simple)",
      fr: "Design Vitrine & Identité (Design Simple)",
      en: "Storefront Design & Brand UI (Design Simple)",
    },
    subtitle: {
      ar: "واجهة أنيقة وسريعة متجاوبة مع الهاتف والحاسوب بـ AR / FR",
      fr: "Interface élégante, rapide et responsive mobile/desktop en AR / FR",
      en: "Clean, fast responsive storefront for mobile & desktop in AR / FR",
    },
    realTotalDa: 13000,
    totalDa: 8000,
    items: [
      {
        id: "responsive-ui",
        label: {
          ar: "تصميم عصري متجاوب (موبايل + حاسوب) بهوية AYLORA",
          fr: "Design responsive moderne (mobile + desktop) aux couleurs AYLORA",
          en: "Modern responsive UI (mobile + desktop) tailored to AYLORA",
        },
        detail: {
          ar: "تناسق تام للألوان والخطوط مع دعم العربية (RTL) والفرنسية (LTR) وتجربة تصفح مريحة على الهاتف.",
          fr: "Harmonie typographique et colorimétrique avec support arabe (RTL) et français (LTR) optimisé mobile.",
          en: "Cohesive colors and typography with native Arabic (RTL) and French (LTR) mobile ergonomics.",
        },
        realPriceDa: 9000,
        priceDa: 5000,
      },
      {
        id: "brand-hero",
        label: {
          ar: "قسم تعريفي بالعلامة وأبرز التشكيلات",
          fr: "Section d'accueil éditoriale & collections phares",
          en: "Brand hero & featured collections section",
        },
        detail: {
          ar: "عرض واضح لهوية AYLORA، جودة المنتجات، وزر مباشر لتصفح الكتالوج.",
          fr: "Mise en avant claire de l'identité AYLORA, des atouts et d'un accès direct au catalogue.",
          en: "Clear presentation of AYLORA's identity, highlights, and direct catalog action.",
        },
        realPriceDa: 4000,
        priceDa: 3000,
      },
    ],
  },
  {
    num: "02",
    id: "catalog",
    title: {
      ar: "كتالوج عرض المنتجات والتفاصيل",
      fr: "Catalogue Produits & Fiches Détaillées",
      en: "Product Catalog & Detail Views",
    },
    subtitle: {
      ar: "عرض منظم للمنتجات والأسعار والصور والتصنيفات",
      fr: "Présentation claire des articles, prix, photos et catégories",
      en: "Structured display of products, prices, photos, and categories",
    },
    realTotalDa: 8000,
    totalDa: 5000,
    items: [
      {
        id: "product-grid",
        label: {
          ar: "عرض المنتجات بالصور والأسعار والتصنيفات",
          fr: "Grille produits avec photos, prix et catégories",
          en: "Product grid with images, pricing, and categories",
        },
        detail: {
          ar: "بطاقات منتجات واضحة وسريعة التحميل مع فلترة حسب الفئة لسهولة اختيار الزبونة.",
          fr: "Fiches produits rapides avec filtrage par catégorie pour faciliter le choix client.",
          en: "Fast-loading product cards with category filtering for effortless browsing.",
        },
        realPriceDa: 5000,
        priceDa: 3000,
      },
      {
        id: "product-variants",
        label: {
          ar: "عرض المقاسات والألوان وتفاصيل كل منتج",
          fr: "Affichage des tailles, couleurs & descriptifs",
          en: "Size, color options & product details",
        },
        detail: {
          ar: "تحديد الخيارات المتاحة (المقاس، اللون، الوصف) قبل تعبئة نموذج الطلب مباشرة.",
          fr: "Sélection des variantes disponibles (taille, couleur, description) avant commande.",
          en: "Select available options (size, color, description) right before ordering.",
        },
        realPriceDa: 3000,
        priceDa: 2000,
      },
    ],
  },
  {
    num: "03",
    id: "whatsapp-form",
    title: {
      ar: "نموذج الطلب الذكي + الإرسال إلى WhatsApp",
      fr: "Formulaire de Commande & Envoi WhatsApp",
      en: "Smart Order Form & WhatsApp Dispatch",
    },
    subtitle: {
      ar: "يمتلئ الفورم بدقة ويُرسل الطلب مُنسقاً مباشرة إلى واتساب الصالون/المتجر",
      fr: "Le client remplit le formulaire et la commande part formatée sur WhatsApp",
      en: "Customers fill the form and the formatted order sends straight to WhatsApp",
    },
    realTotalDa: 8500,
    totalDa: 5000,
    items: [
      {
        id: "order-form-58",
        label: {
          ar: "نموذج طلب كامل (الاسم، الهاتف، الولاية 58، البلدية، الكمية)",
          fr: "Formulaire complet (Nom, Téléphone, 58 Wilayas, Commune, Quantité)",
          en: "Complete order form (Name, Phone, 58 Wilayas, Commune, Quantity)",
        },
        detail: {
          ar: "تحقق تلقائي من صحة رقم الهاتف والحقول المطلوبة مع اختيار التوصيل (مكتب أو منزل).",
          fr: "Validation automatique du numéro et des champs requis avec choix Stop-Desk ou Domicile.",
          en: "Automatic phone/field validation with Stop-Desk or home delivery selection.",
        },
        realPriceDa: 6000,
        priceDa: 3000,
      },
      {
        id: "wa-formatter",
        label: {
          ar: "توليد رسالة WhatsApp احترافية ومُرتبة بكل تفاصيل الطلب",
          fr: "Génération d'un message WhatsApp structuré prêt à confirmer",
          en: "Formatted WhatsApp order message ready for confirmation",
        },
        detail: {
          ar: "عند الضغط على إرسال، يفتح WhatsApp برسالة تتضمن المنتج، الخيارات، الكمية، السعر ومعلومات الزبون.",
          fr: "Au clic, WhatsApp s'ouvre avec un récapitulatif propre : article, options, quantité, prix et client.",
          en: "On submit, WhatsApp opens with a structured summary: item, options, qty, total & customer info.",
        },
        realPriceDa: 2500,
        priceDa: 2000,
      },
    ],
  },
  {
    num: "04",
    id: "launch-ssl",
    title: {
      ar: "النشر، الحماية SSL، والتهيئة الأساسية",
      fr: "Mise en Ligne, SSL & Performance",
      en: "Deployment, SSL & Core Optimization",
    },
    subtitle: {
      ar: "موقع سريع وآمن جاهز للمشاركة في Instagram وTikTok وFacebook",
      fr: "Site rapide et sécurisé prêt pour vos liens Instagram, TikTok & Facebook",
      en: "Fast, secure site ready for Instagram, TikTok & Facebook traffic",
    },
    realTotalDa: 3500,
    totalDa: 2000,
    items: [
      {
        id: "hosting-ssl",
        label: {
          ar: "نشر على استضافة مجانية (0 DA) + شهادة أمان SSL",
          fr: "Déploiement sur hébergement gratuit (0 DA) + certificat SSL",
          en: "Free hosting deployment (0 DA) + HTTPS SSL certificate",
        },
        detail: {
          ar: "اتصال مشفر HTTPS وسرعة تحميل عالية تضمن عدم خسارة الزبائن القادمين من الإعلانات.",
          fr: "Connexion HTTPS sécurisée et chargement rapide pour maximiser la conversion.",
          en: "Full HTTPS security and fast load times to convert social media visitors.",
        },
        realPriceDa: 3500,
        priceDa: 2000,
      },
    ],
  },
];

export const AYLORA_DESIGN_TIERS: AyloraDesignTier[] = [
  {
    id: "simple",
    title: {
      ar: "Design Simple (الأساسي)",
      fr: "Design Simple (Inclus)",
      en: "Design Simple (Included)",
    },
    badge: {
      ar: "مشمول في 20,000 DA",
      fr: "Inclus dans les 20,000 DA",
      en: "Included in 20,000 DA",
    },
    priceDa: 0,
    features: [
      {
        ar: "تصميم نظيف ومتجاوب للموبايل والحاسوب",
        fr: "Interface épurée et responsive mobile/desktop",
        en: "Clean responsive layout for mobile & desktop",
      },
      {
        ar: "عرض المنتجات + نموذج الطلب إلى WhatsApp",
        fr: "Catalogue produits + formulaire de commande WhatsApp",
        en: "Product catalog + WhatsApp order form",
      },
    ],
  },
  {
    id: "mid",
    title: {
      ar: "Design Mid (تفاعلي + صوت + واجهة مخصصة)",
      fr: "Design Mid (Animations + Son + Sur mesure)",
      en: "Design Mid (Animations + Sound + Custom UI)",
    },
    badge: {
      ar: "مجاني مع عرض Collab",
      fr: "OFFERT avec l'offre Collab",
      en: "FREE with Collab Offer",
    },
    priceDa: AYLORA_DESIGN_MID_PRICE_DA,
    features: [
      {
        ar: "واجهة مخصصة بهوية فاخرة أكثر تميزاً لعلامة AYLORA",
        fr: "Interface sur mesure avec identité visuelle renforcée",
        en: "Custom-crafted interface with elevated brand identity",
      },
      {
        ar: "حركات انتقال سلسة (Animations) ومؤثرات صوتية خفيفة (Sound UI)",
        fr: "Animations fluides & micro-effets sonores interactifs (Sound UI)",
        en: "Smooth scroll/hover animations & subtle interactive UI sound effects",
      },
      {
        ar: "تجربة تفاعلية أرقى لزيادة ثقة الزبون عند الطلب",
        fr: "Expérience interactive premium pour renforcer la confiance",
        en: "Elevated interactive feel designed to boost customer trust",
      },
    ],
  },
  {
    id: "professional",
    title: {
      ar: "Design Professional (متقدم + ميزات احترافية)",
      fr: "Design Professional (Avancé + Fonctions Pro)",
      en: "Design Professional (Advanced + Pro Features)",
    },
    badge: {
      ar: "+7,000 DA",
      fr: "+7,000 DA",
      en: "+7,000 DA",
    },
    priceDa: AYLORA_DESIGN_PRO_PRICE_DA,
    features: [
      {
        ar: "حركات متقدمة (Advanced Animations) ومؤثرات بصرية وصوتية متكاملة",
        fr: "Animations avancées, transitions fluides & design sonore complet",
        en: "Advanced motion choreography, transitions & full UI sound polish",
      },
      {
        ar: "ميزات متقدمة: معاينة سريعة للمنتج، سلة متعددة المنتجات قبل WhatsApp، وتجربة عرض فاخرة",
        fr: "Fonctions avancées : aperçu rapide, panier multi-produits vers WhatsApp & mise en scène luxe",
        en: "Advanced features: quick-view modal, multi-item cart to WhatsApp & luxury presentation",
      },
    ],
  },
];

export const AYLORA_TIMELINE_PHASES: AyloraTimelinePhase[] = [
  {
    id: "build",
    days: 5,
    percent: 71,
    tone: "emerald",
    label: {
      ar: "5 أيام — التصميم والبناء",
      fr: "5 Jours — Design & Développement",
      en: "5 Days — Design & Build",
    },
    detail: {
      ar: "تصميم الواجهة، إعداد كتالوج المنتجات، وبناء نموذج الطلب المرتبط بـ WhatsApp.",
      fr: "Création de l'interface, intégration du catalogue et du formulaire WhatsApp.",
      en: "UI craft, product catalog setup, and WhatsApp order form integration.",
    },
  },
  {
    id: "qa",
    days: 1,
    percent: 15,
    tone: "charcoal",
    label: {
      ar: "1 يوم — المراجعة والاختبار",
      fr: "1 Jour — Tests & Ajustements",
      en: "1 Day — Review & QA",
    },
    detail: {
      ar: "تجربة النموذج على الهاتف والحاسوب وتطبيق ملاحظاتك النهائية.",
      fr: "Test complet sur mobile/desktop et application de vos retours.",
      en: "Mobile & desktop testing plus your final feedback adjustments.",
    },
  },
  {
    id: "launch",
    days: 1,
    percent: 14,
    tone: "sand",
    label: {
      ar: "1 يوم — الإطلاق والتسليم",
      fr: "1 Jour — Mise en ligne",
      en: "1 Day — Launch & Handover",
    },
    detail: {
      ar: "رفع الموقع، تفعيل الرابط، والتأكد من وصول طلبات WhatsApp بشكل مثالي.",
      fr: "Déploiement, activation du lien et vérification des commandes WhatsApp.",
      en: "Go-live, domain/link setup, and live WhatsApp order verification.",
    },
  },
];

export const AYLORA_DOMAIN_OPTIONS: AyloraDomainOption[] = [
  {
    id: "free",
    label: "aylora.netlify.app",
    annualUsd: 0,
    recommended: true,
    note: {
      ar: "نطاق فرعي مجاني للبداية (0 DA)",
      fr: "Sous-domaine gratuit pour démarrer (0 DA)",
      en: "Free starter subdomain (0 DA)",
    },
  },
  {
    id: "dz-com",
    label: "aylora-dz.com",
    annualUsd: 15,
    note: {
      ar: "نطاق احترافي خاص بالعلامة",
      fr: "Domaine professionnel dédié à la marque",
      en: "Dedicated professional brand domain",
    },
  },
  {
    id: "online-site",
    label: "aylora.online / .site",
    annualUsd: 30,
    note: {
      ar: "نطاق بديل عصري باسم العلامة",
      fr: "Extension moderne dédiée à la marque",
      en: "Modern dedicated brand extension",
    },
  },
];

export const AYLORA_TERMS: AyloraTermItem[] = [
  {
    id: "scope-clarity",
    title: {
      ar: "نطاق واضح بسعر 20,000 DA",
      fr: "Périmètre clair à 20,000 DA",
      en: "Clear 20,000 DA scope",
    },
    description: {
      ar: "يشمل التصميم، كتالوج العرض، ونموذج الطلب إلى WhatsApp. لا يشمل لوحة تحكم، قاعدة بيانات، أو ربط Yalidine API (متاحة كترقية لاحقاً).",
      fr: "Inclut design, catalogue vitrine et formulaire WhatsApp. Hors dashboard, base de données ou API Yalidine (évolutif plus tard).",
      en: "Includes design, showcase catalog & WhatsApp order form. Excludes admin dashboard, database or Yalidine API (upgradable later).",
    },
  },
  {
    id: "collab-rule",
    title: {
      ar: "شروط ترقية Collab المجانية",
      fr: "Conditions de l'offre Collab",
      en: "Collab upgrade terms",
    },
    description: {
      ar: "يُمنح Design Mid مجاناً مقابل نشر Video Collab على Instagram + Facebook + TikTok مع Stories عند إطلاق الموقع.",
      fr: "Le Design Mid est offert en échange d'une vidéo Collab sur Instagram + Facebook + TikTok + Stories au lancement.",
      en: "Design Mid is granted free in exchange for a launch Video Collab on Instagram + Facebook + TikTok + Stories.",
    },
  },
  {
    id: "transparent",
    title: {
      ar: "بدون مصاريف استضافة مخفية",
      fr: "Zéro frais d'hébergement caché",
      en: "Zero hidden hosting fees",
    },
    description: {
      ar: "الاستضافة مجانية بـ 0 DA. التكلفة الإضافية الوحيدة الاختيارية هي شراء اسم نطاق سنوي ($).",
      fr: "Hébergement gratuit à 0 DA. Le seul coût annuel optionnel est le nom de domaine ($).",
      en: "Hosting is 0 DA. The only optional recurring cost is an annual custom domain ($).",
    },
  },
];

export interface AyloraQuoteResult {
  realValueDa: number;
  launchDiscountDa: number;
  baseTotalDa: number;
  designTier: AyloraDesignTier;
  designUpgradeDa: number;
  collabCreditDa: number;
  netTotalDa: number;
  firstPaymentPct: number;
  firstPaymentDa: number;
  secondPaymentPct: number;
  secondPaymentDa: number;
  domain: AyloraDomainOption;
}

export function calculateAyloraQuote(params: {
  domainId: DomainOptionId;
  designTierId: DesignTierId;
  collabEnabled: boolean;
}): AyloraQuoteResult {
  const domain =
    AYLORA_DOMAIN_OPTIONS.find((opt) => opt.id === params.domainId) ??
    AYLORA_DOMAIN_OPTIONS[0];
  const designTier =
    AYLORA_DESIGN_TIERS.find((t) => t.id === params.designTierId) ??
    AYLORA_DESIGN_TIERS[0];

  const designUpgradeDa = designTier.priceDa;
  const collabCreditDa = params.collabEnabled
    ? Math.min(designUpgradeDa, AYLORA_COLLAB_OFFER.creditDa)
    : 0;

  const netTotalDa = AYLORA_BASE_TOTAL_DA + designUpgradeDa - collabCreditDa;
  const firstPaymentDa = Math.round(
    (netTotalDa * AYLORA_FIRST_PAYMENT_PCT) / 100
  );
  const secondPaymentDa = netTotalDa - firstPaymentDa;

  return {
    realValueDa: AYLORA_REAL_VALUE_DA,
    launchDiscountDa: AYLORA_LAUNCH_DISCOUNT_DA,
    baseTotalDa: AYLORA_BASE_TOTAL_DA,
    designTier,
    designUpgradeDa,
    collabCreditDa,
    netTotalDa,
    firstPaymentPct: AYLORA_FIRST_PAYMENT_PCT,
    firstPaymentDa,
    secondPaymentPct: AYLORA_SECOND_PAYMENT_PCT,
    secondPaymentDa,
    domain,
  };
}

export function formatDa(amount: number): string {
  return `${amount.toLocaleString("en-US")} DA`;
}

export const AYLORA_UI_COPY = {
  header: {
    pdf: {
      ar: "طباعة / PDF",
      fr: "PDF",
      en: "PDF",
    },
    privateLabel: {
      ar: "عرض مشروع — AYLORA",
      fr: "Proposition — AYLORA",
      en: "Project Proposal — AYLORA",
    },
  },
  hero: {
    eyebrow: {
      ar: "عرض تطوير متجر واجهة + طلبات WhatsApp",
      fr: "Proposition Site Vitrine E-Commerce & Commandes WhatsApp",
      en: "Storefront Website & WhatsApp Order Proposal",
    },
    title: {
      ar: "AYLORA — العرض المبسّط والعملي",
      fr: "AYLORA — Offre Essentielle & Sur Mesure",
      en: "AYLORA — Essential Storefront Proposal",
    },
    subtitle: {
      ar: "موقع بتصميم أنيق ومتجاوب لعرض منتجات AYLORA مع نموذج طلب ذكي يملؤه الزبون ويُرسل مباشرة إلى WhatsApp.",
      fr: "Un site au design soigné pour présenter les produits AYLORA avec formulaire de commande envoyé directement sur WhatsApp.",
      en: "A refined, responsive storefront showcasing AYLORA products with an order form sent straight to WhatsApp.",
    },
    kpiTotal: {
      ar: "السعر المخفّض (Design Simple)",
      fr: "Prix réduit (Design Simple)",
      en: "Special Offer (Design Simple)",
    },
    kpiDiscountBadge: {
      ar: "تخفيض خاص -13,000 DA (-39%)",
      fr: "Remise spéciale -13,000 DA (-39%)",
      en: "Special discount -13,000 DA (-39%)",
    },
    kpiTotalSub: {
      ar: "القيمة الحقيقية 33,000 DA — خُفّضت إلى 20,000 DA",
      fr: "Valeur réelle 33,000 DA — ramenée à 20,000 DA",
      en: "Real value 33,000 DA — lowered to 20,000 DA",
    },
    kpiCollab: {
      ar: "ميزة عرض Collab",
      fr: "Avantage Offre Collab",
      en: "Collab Offer Bonus",
    },
    kpiCollabValue: {
      ar: "Design Mid مجاناً",
      fr: "Design Mid Offert",
      en: "Design Mid FREE",
    },
    kpiCollabSub: {
      ar: "فيديو IG + FB + TikTok + Stories",
      fr: "Vidéo IG + FB + TikTok + Stories",
      en: "IG + FB + TikTok Video + Stories",
    },
    kpiTimeline: {
      ar: "مدة الإنجاز",
      fr: "Délai de Livraison",
      en: "Delivery Timeline",
    },
    kpiDaysValue: {
      ar: "7 أيام",
      fr: "7 Jours",
      en: "7 Days",
    },
    kpiDaysBreak: {
      ar: "(5 أيام + 1 يوم + 1 يوم)",
      fr: "(5j + 1j + 1j)",
      en: "(5d + 1d + 1d)",
    },
  },
  modules: {
    sectionTitle: {
      ar: "ما سنقوم ببنائه في الباقة الأساسية (20,000 DA)",
      fr: "Ce que nous construisons dans l'offre de base (20,000 DA)",
      en: "What We Build in the Base Package (20,000 DA)",
    },
    sectionSubtitle: {
      ar: "اضغط على أي بند لعرض شرحه، أو اعرض كل التفاصيل دفعة واحدة.",
      fr: "Cliquez sur une ligne pour voir son détail, ou développez tout.",
      en: "Tap any item to see details, or expand all at once.",
    },
    expandAll: {
      ar: "عرض كل التفاصيل",
      fr: "Tout développer",
      en: "Expand all",
    },
    collapseAll: {
      ar: "طيّ التفاصيل",
      fr: "Tout réduire",
      en: "Collapse all",
    },
    ledgerProofLabel: {
      ar: "القيمة الحقيقية ← بعد التخفيض الخاص",
      fr: "Valeur réelle → après remise spéciale",
      en: "Real value → after special discount",
    },
  },
  timeline: {
    sectionTitle: {
      ar: "الجدول الزمني للتنفيذ",
      fr: "Calendrier d'Exécution",
      en: "Execution Timeline",
    },
    sectionSubtitle: {
      ar: "تسليم سريع ومتكامل خلال 7 أيام من الانطلاق حتى الإطلاق.",
      fr: "Livraison complète en 7 jours du démarrage à la mise en ligne.",
      en: "Fast end-to-end delivery across 7 days from kickoff to launch.",
    },
  },
  configurator: {
    sectionTitle: {
      ar: "اختر مستوى التصميم وعرض Collab",
      fr: "Choisissez votre niveau de Design & Offre Collab",
      en: "Choose Your Design Tier & Collab Offer",
    },
    designTitle: {
      ar: "مستوى التصميم والواجهة",
      fr: "Niveau de Design & Interface",
      en: "Design & Interface Tier",
    },
    designSubtitle: {
      ar: "يمكنك الاكتفاء بـ Design Simple الموجود في العقد أو الترقية إلى Mid / Professional.",
      fr: "Gardez le Design Simple inclus ou passez à Mid / Professional.",
      en: "Keep the included Design Simple or upgrade to Mid / Professional.",
    },
    includedLabel: {
      ar: "مشمول (+0 DA)",
      fr: "Inclus (+0 DA)",
      en: "Included (+0 DA)",
    },
    freeWithCollabLabel: {
      ar: "مجاني بـ Collab (0 DA)",
      fr: "OFFERT via Collab (0 DA)",
      en: "FREE via Collab (0 DA)",
    },
    collabTitle: {
      ar: "عرض التعاون الإعلامي (Collab)",
      fr: "Offre Collaboration (Collab)",
      en: "Collab Partnership Offer",
    },
    collabNote: {
      ar: "اقبل نشر Video Collab على Instagram + Facebook + TikTok + Stories واحصل على Design Mid مجاناً!",
      fr: "Acceptez la vidéo Collab sur Instagram + Facebook + TikTok + Stories et obtenez Design Mid gratuitement !",
      en: "Accept the Video Collab on Instagram + Facebook + TikTok + Stories and get Design Mid for FREE!",
    },
    domainTitle: {
      ar: "اسم النطاق (سنوي — اختياري)",
      fr: "Nom de domaine (Annuel — optionnel)",
      en: "Domain Name (Annual — optional)",
    },
    hostingNote: {
      ar: "الاستضافة مشمولة بـ 0 DA",
      fr: "Hébergement inclus à 0 DA",
      en: "Hosting included at 0 DA",
    },
    recommended: {
      ar: "مُوصى به",
      fr: "Recommandé",
      en: "Recommended",
    },
    perYear: {
      ar: "/ سنة",
      fr: "/ an",
      en: "/ yr",
    },
    paymentTitle: {
      ar: "نظام الدفع (15% + 85%)",
      fr: "Modalité de Paiement (15% + 85%)",
      en: "Payment Schedule (15% + 85%)",
    },
    paymentStep1Title: {
      ar: "الدفعة الأولى — 15% (عند البدء)",
      fr: "1er versement — 15% (au démarrage)",
      en: "First payment — 15% (at kickoff)",
    },
    paymentStep1Desc: {
      ar: "تغطي مصاريف العمل والبناء والتجهيز الأولي للمشروع.",
      fr: "Couvre les frais de travail, de build et de mise en place initiale.",
      en: "Covers initial work, build, and setup expenses.",
    },
    paymentStep2Title: {
      ar: "الدفعة الثانية — 85% (بعد الاستلام)",
      fr: "2e versement — 85% (après livraison)",
      en: "Second payment — 85% (after delivery)",
    },
    paymentStep2Desc: {
      ar: "تُدفع عند التسليم في اليوم السابع بعد المراجعة والاختبار.",
      fr: "Réglé à la livraison au Jour 7 après validation et tests.",
      en: "Paid upon delivery on Day 7 after final review and testing.",
    },
  },
  receipt: {
    title: {
      ar: "الملخص النهائي — AYLORA",
      fr: "Récapitulatif Final — AYLORA",
      en: "Final Summary — AYLORA",
    },
    realValueLabel: {
      ar: "السعر الحقيقي في السوق",
      fr: "Valeur réelle du projet",
      en: "Real market value",
    },
    launchDiscountLabel: {
      ar: "تخفيض خاص لعلامة AYLORA",
      fr: "Remise spéciale AYLORA",
      en: "Special AYLORA discount",
    },
    baseProject: {
      ar: "الباقة الأساسية بعد التخفيض",
      fr: "Offre de base après remise",
      en: "Discounted base package",
    },
    designUpgrade: {
      ar: "ترقية التصميم",
      fr: "Mise à niveau Design",
      en: "Design Upgrade",
    },
    collabBonus: {
      ar: "هدية Collab (Design Mid مجاناً)",
      fr: "Avantage Collab (Design Mid offert)",
      en: "Collab Bonus (Design Mid FREE)",
    },
    netTotal: {
      ar: "الإجمالي النهائي للدفع",
      fr: "Total Net à Payer",
      en: "Net Total Due",
    },
    selectedDesign: {
      ar: "التصميم المختار",
      fr: "Design choisi",
      en: "Selected design",
    },
    selectedDomain: {
      ar: "النطاق المختار",
      fr: "Domaine choisi",
      en: "Selected domain",
    },
    hostingLabel: {
      ar: "الاستضافة",
      fr: "Hébergement",
      en: "Hosting",
    },
    pay1Label: {
      ar: "الدفعة 1 (15% — عند البدء)",
      fr: "Versement 1 (15% — Démarrage)",
      en: "Payment 1 (15% — Kickoff)",
    },
    pay2Label: {
      ar: "الدفعة 2 (85% — بعد الاستلام)",
      fr: "Versement 2 (85% — Livraison)",
      en: "Payment 2 (85% — Delivery)",
    },
    whatsappCta: {
      ar: "تأكيد العرض عبر WhatsApp",
      fr: "Valider sur WhatsApp",
      en: "Confirm on WhatsApp",
    },
    printCta: {
      ar: "طباعة / حفظ PDF",
      fr: "Imprimer / PDF",
      en: "Print / Save PDF",
    },
  },
  terms: {
    sectionTitle: {
      ar: "شروط وتفاصيل الاتفاق",
      fr: "Conditions & Détails de l'Accord",
      en: "Terms & Agreement Details",
    },
  },
  footer: {
    note: {
      ar: "Salon DZ Tech × AYLORA — جميع المبالغ بالدينار الجزائري (DA) باستثناء رسوم النطاق السنوية الاختيارية ($).",
      fr: "Salon DZ Tech × AYLORA — Tous les montants sont en DA hors nom de domaine annuel optionnel ($).",
      en: "Salon DZ Tech × AYLORA — All project fees are in DA excluding optional annual domain ($).",
    },
  },
};

export function buildAyloraWhatsAppUrl(
  locale: AyloraLocale,
  quote: AyloraQuoteResult,
  collabEnabled: boolean
): string {
  const collabText = collabEnabled
    ? locale === "ar"
      ? "نعم (Video Collab IG + FB + TikTok + Stories ← Design Mid مجاناً)"
      : locale === "fr"
        ? "Oui (Vidéo Collab IG + FB + TikTok + Stories → Design Mid offert)"
        : "Yes (Video Collab IG + FB + TikTok + Stories → Design Mid FREE)"
    : locale === "ar"
      ? "لا (بدون عرض Collab)"
      : locale === "fr"
        ? "Non (sans offre Collab)"
        : "No (without Collab offer)";

  const domainText = `${quote.domain.label} ($${quote.domain.annualUsd}/${locale === "ar" ? "سنة" : locale === "fr" ? "an" : "yr"})`;

  let message: string;
  if (locale === "ar") {
    message = [
      "السلام عليكم، أؤكد عرض موقع AYLORA:",
      `- القيمة الحقيقية: ${formatDa(quote.realValueDa)}`,
      `- تخفيض خاص: -${formatDa(quote.launchDiscountDa)} ← ${formatDa(quote.baseTotalDa)}`,
      `- مستوى التصميم: ${quote.designTier.title.ar}`,
      `- عرض Collab: ${collabText}`,
      `- الإجمالي الصافي: ${formatDa(quote.netTotalDa)}`,
      `- الدفعة الأولى (15% عند البدء): ${formatDa(quote.firstPaymentDa)}`,
      `- الدفعة الثانية (85% بعد الاستلام): ${formatDa(quote.secondPaymentDa)}`,
      `- النطاق المختار: ${domainText}`,
      "- مدة الإنجاز: 7 أيام",
    ].join("\n");
  } else if (locale === "fr") {
    message = [
      "Bonjour, je valide la proposition du site AYLORA :",
      `- Valeur réelle : ${formatDa(quote.realValueDa)}`,
      `- Remise spéciale : -${formatDa(quote.launchDiscountDa)} → ${formatDa(quote.baseTotalDa)}`,
      `- Niveau de Design : ${quote.designTier.title.fr}`,
      `- Offre Collab : ${collabText}`,
      `- Total Net : ${formatDa(quote.netTotalDa)}`,
      `- 1er versement (15% démarrage) : ${formatDa(quote.firstPaymentDa)}`,
      `- 2e versement (85% livraison) : ${formatDa(quote.secondPaymentDa)}`,
      `- Domaine choisi : ${domainText}`,
      "- Délai : 7 jours",
    ].join("\n");
  } else {
    message = [
      "Hello, I confirm the AYLORA website proposal:",
      `- Real value: ${formatDa(quote.realValueDa)}`,
      `- Special discount: -${formatDa(quote.launchDiscountDa)} → ${formatDa(quote.baseTotalDa)}`,
      `- Design tier: ${quote.designTier.title.en}`,
      `- Collab offer: ${collabText}`,
      `- Net Total: ${formatDa(quote.netTotalDa)}`,
      `- First payment (15% kickoff): ${formatDa(quote.firstPaymentDa)}`,
      `- Second payment (85% delivery): ${formatDa(quote.secondPaymentDa)}`,
      `- Selected domain: ${domainText}`,
      "- Timeline: 7 days",
    ].join("\n");
  }

  return `https://wa.me/${AYLORA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
