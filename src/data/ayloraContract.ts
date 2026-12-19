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
export const AYLORA_ANNUAL_RENEWAL_DA = 7000;
export const AYLORA_DESIGN_MID_PRICE_DA = 4000;
export const AYLORA_DESIGN_PRO_PRICE_DA = 7000;
export const AYLORA_FIRST_PAYMENT_PCT = 30;
export const AYLORA_SECOND_PAYMENT_PCT = 70;
export const AYLORA_WHATSAPP_NUMBER = "213660996754";

export const AYLORA_PROVIDER = {
  company: "Salon DZ Tech",
  name: {
    ar: "آية هيدوك",
    fr: "Aya Hidouk",
    en: "Aya Hidouk",
  },
  phone: "0655098701",
  role: {
    ar: "مُمثّلة مقدّم الخدمة",
    fr: "Représentante du prestataire",
    en: "Service Provider Representative",
  },
};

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
    id: "revisions-limit",
    title: {
      ar: "حدّ التعديلات (جولتان فقط)",
      fr: "Limite de révisions (2 cycles)",
      en: "Revision Limit (2 Rounds Only)",
    },
    description: {
      ar: "يتضمن العرض جولتي تعديل (2 Revisions) فقط خلال فترة المراجعة؛ وأي تعديل إضافي أو تغيير جذري بعد الموافقة يُحسب بتكلفة إضافية.",
      fr: "L'offre inclut 2 séries de révisions uniquement pendant la validation ; tout ajout ou changement majeur après accord est facturé en supplément.",
      en: "Includes 2 revision rounds during the review phase only; extra changes or major redesigns after approval are billed separately.",
    },
  },
  {
    id: "content-delivery",
    title: {
      ar: "تسليم المحتوى (حد أقصى 20 منتجاً)",
      fr: "Livraison du contenu (max 20 produits)",
      en: "Content Handover (Max 20 Products)",
    },
    description: {
      ar: "يلتزم الزبون بتوفير الصور والأسعار قبل البدء (بحد أقصى 20 منتجاً في الباقة الأساسية)، وأي تأخير يمدد مدة الـ 7 أيام تلقائياً.",
      fr: "Le client fournit photos et prix avant le démarrage (20 produits maximum inclus) ; tout retard prolonge automatiquement le délai de 7 jours.",
      en: "Client provides photos and prices before kickoff (up to 20 products included); any delay automatically extends the 7-day timeline.",
    },
  },
  {
    id: "non-refundable-deposit",
    title: {
      ar: "الدفعة الأولى (30%) غير مسترجعة",
      fr: "Acompte de 30% non remboursable",
      en: "Non-Refundable 30% Deposit",
    },
    description: {
      ar: "دفعة الانطلاق (30%) تغطي تكاليف العمل والتجهيز الأولي، وهي غير قابلة للاسترداد بعد الشروع في العمل.",
      fr: "L'acompte de démarrage (30%) couvre les frais initiaux de conception et n'est pas remboursable une fois le travail lancé.",
      en: "The 30% kickoff deposit covers initial setup and build effort and is non-refundable once work begins.",
    },
  },
  {
    id: "collab-rule",
    title: {
      ar: "شرط عرض Collab (Design Mid مجاناً)",
      fr: "Condition Collab (Design Mid offert)",
      en: "Collab Condition (Design Mid FREE)",
    },
    description: {
      ar: "الالتزام بنشر Video Collab على Instagram + Facebook + TikTok + Stories خلال 48 ساعة من التسليم وعدم حذفه لمدة 90 يوماً على الأقل، وإلا تُدفع قيمة الترقية (4,000 DA).",
      fr: "Publication obligatoire de la vidéo Collab sur Instagram + Facebook + TikTok + Stories sous 48h et maintien 90 jours minimum, sinon le supplément (4,000 DA) est dû.",
      en: "Must publish the Video Collab on Instagram + Facebook + TikTok + Stories within 48h and keep it live for at least 90 days; otherwise the 4,000 DA upgrade fee applies.",
    },
  },
  {
    id: "delivery-on-payment",
    title: {
      ar: "التسليم مقابل السداد الكامل",
      fr: "Livraison finale contre solde (70%)",
      en: "Final Handover Upon Payment",
    },
    description: {
      ar: "يبقى الموقع على رابط المعاينة ولا يُسلّم نهائياً أو يُربط بالنطاق إلا بعد دفع الـ 70% المتبقية، مع حفظ حق العرض في معرض الأعمال (Portfolio).",
      fr: "Le site reste en prévisualisation et n'est livré ni relié au domaine qu'après paiement des 70% restants, avec droit de présentation au portfolio.",
      en: "Site stays on a preview link and is only transferred or connected to the domain after the remaining 70% is paid, reserving portfolio display rights.",
    },
  },
  {
    id: "maintenance-scope",
    title: {
      ar: "الصيانة، التجديد السنوي وخارج النطاق",
      fr: "Maintenance, renouvellement annuel & hors périmètre",
      en: "Maintenance, Annual Renewal & Out of Scope",
    },
    description: {
      ar: "صيانة الأخطاء التقنية مجانية لمدة 30 يوماً؛ والتجديد السنوي 7,000 DA / سنة (لاستمرارية الموقع والصيانة الدورية). أي ميزات مستقبلية (لوحة تحكم، قاعدة بيانات، Yalidine API) تُحسب كخدمة مستقلة.",
      fr: "Correction gratuite des bugs pendant 30 jours ; renouvellement annuel à 7,000 DA / an (continuité & maintenance). Toute fonction future (dashboard, base de données, API Yalidine) est facturée séparément.",
      en: "Free bug-fix support for 30 days; annual renewal is 7,000 DA / year (site continuity & routine maintenance). Future features (admin panel, database, Yalidine API) are quoted separately.",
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
      ar: "نظام الدفع (30% + 70%)",
      fr: "Modalité de Paiement (30% + 70%)",
      en: "Payment Schedule (30% + 70%)",
    },
    paymentStep1Title: {
      ar: "الدفعة الأولى — 30% (عند البدء)",
      fr: "1er versement — 30% (au démarrage)",
      en: "First payment — 30% (at kickoff)",
    },
    paymentStep1Desc: {
      ar: "تغطي مصاريف العمل والبناء والتجهيز الأولي للمشروع.",
      fr: "Couvre les frais de travail, de build et de mise en place initiale.",
      en: "Covers initial work, build, and setup expenses.",
    },
    paymentStep2Title: {
      ar: "الدفعة الثانية — 70% (بعد الاستلام)",
      fr: "2e versement — 70% (après livraison)",
      en: "Second payment — 70% (after delivery)",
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
      ar: "الاستضافة الأولية",
      fr: "Hébergement initial",
      en: "Initial hosting",
    },
    renewalLabel: {
      ar: "التجديد السنوي",
      fr: "Renouvellement annuel",
      en: "Annual renewal",
    },
    renewalValue: {
      ar: "7,000 DA / سنة",
      fr: "7,000 DA / an",
      en: "7,000 DA / yr",
    },
    pay1Label: {
      ar: "الدفعة 1 (30% — عند البدء)",
      fr: "Versement 1 (30% — Démarrage)",
      en: "Payment 1 (30% — Kickoff)",
    },
    pay2Label: {
      ar: "الدفعة 2 (70% — بعد الاستلام)",
      fr: "Versement 2 (70% — Livraison)",
      en: "Payment 2 (70% — Delivery)",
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
  signature: {
    sectionTitle: {
      ar: "أطراف العقد والتوقيع الإلكتروني",
      fr: "Parties au Contrat & Signature Électronique",
      en: "Contract Parties & Electronic Signature",
    },
    sectionSubtitle: {
      ar: "لتحميل العقد (PDF)، يُرجى كتابة الاسم الكامل ورقم الهاتف وإضافة التوقيع الإلكتروني أدناه.",
      fr: "Pour télécharger le contrat (PDF), veuillez renseigner votre nom complet, votre téléphone et signer ci-dessous.",
      en: "To download the contract (PDF), please enter your full name, phone number, and add your electronic signature below.",
    },
    party1Badge: {
      ar: "الطرف الأول — مقدّم الخدمة",
      fr: "Partie 1 — Prestataire",
      en: "Party 1 — Service Provider",
    },
    party2Badge: {
      ar: "الطرف الثاني — الزبون (AYLORA)",
      fr: "Partie 2 — Client (AYLORA)",
      en: "Party 2 — Client (AYLORA)",
    },
    fullNameLabel: {
      ar: "الاسم الكامل",
      fr: "Nom complet",
      en: "Full name",
    },
    fullNamePlaceholder: {
      ar: "اكتبي الاسم واللقب الكامل",
      fr: "Entrez le nom et prénom complets",
      en: "Enter full legal name",
    },
    phoneLabel: {
      ar: "رقم الهاتف",
      fr: "Numéro de téléphone",
      en: "Phone number",
    },
    phonePlaceholder: {
      ar: "05 / 06 / 07 XX XX XX XX",
      fr: "05 / 06 / 07 XX XX XX XX",
      en: "05 / 06 / 07 XX XX XX XX",
    },
    signatureLabel: {
      ar: "التوقيع الإلكتروني",
      fr: "Signature électronique",
      en: "Electronic signature",
    },
    signaturePlaceholder: {
      ar: "وقّعي هنا بالماوس أو بإصبعك",
      fr: "Signez ici à la souris ou au doigt",
      en: "Sign here with mouse or finger",
    },
    clearSignature: {
      ar: "مسح التوقيع",
      fr: "Effacer",
      en: "Clear",
    },
    signedOk: {
      ar: "تم تسجيل التوقيع الإلكتروني",
      fr: "Signature électronique enregistrée",
      en: "Electronic signature captured",
    },
    providerSignedNote: {
      ar: "مُوقّع ومُعتمد إلكترونياً",
      fr: "Signé et validé électroniquement",
      en: "Electronically signed & verified",
    },
    dateLabel: {
      ar: "التاريخ",
      fr: "Date",
      en: "Date",
    },
    downloadBtn: {
      ar: "تحميل / طباعة العقد (PDF)",
      fr: "Télécharger / Imprimer le contrat (PDF)",
      en: "Download / Print Contract (PDF)",
    },
    lockedBtn: {
      ar: "وقّعي العقد أولاً لتحميل PDF",
      fr: "Signez d'abord pour télécharger le PDF",
      en: "Sign first to download PDF",
    },
    missingHint: {
      ar: "المطلوب لفتح التحميل:",
      fr: "Requis pour débloquer le téléchargement :",
      en: "Required to unlock download:",
    },
    reqName: {
      ar: "الاسم الكامل",
      fr: "Nom complet",
      en: "Full name",
    },
    reqPhone: {
      ar: "رقم هاتف صحيح",
      fr: "Téléphone valide",
      en: "Valid phone",
    },
    reqSig: {
      ar: "التوقيع الإلكتروني",
      fr: "Signature électronique",
      en: "Electronic signature",
    },
    readyHint: {
      ar: "تم توقيع العقد والموافقة على كافة الشروط — يمكنك الآن حفظ PDF وإرسال الموافقة عبر WhatsApp.",
      fr: "Contrat signé et conditions acceptées — vous pouvez maintenant enregistrer le PDF et confirmer sur WhatsApp.",
      en: "Contract signed and terms accepted — you can now save the PDF and confirm on WhatsApp.",
    },
    acceptTermsLabel: {
      ar: "أوافق على كافة بنود العرض والشروط المذكورة أعلاه",
      fr: "J'accepte l'ensemble des clauses et conditions mentionnées ci-dessus",
      en: "I agree to all proposal terms and conditions stated above",
    },
    reqTerms: {
      ar: "الموافقة على الشروط",
      fr: "Accord sur les conditions",
      en: "Terms accepted",
    },
    confirmAndSendBtn: {
      ar: "تأكيد وإرسال عبر WhatsApp (مع رابط العقد)",
      fr: "Confirmer & Envoyer sur WhatsApp (avec lien)",
      en: "Confirm & Send on WhatsApp (with link)",
    },
    savingBtn: {
      ar: "جاري حفظ العقد وإنشاء الرابط...",
      fr: "Enregistrement & création du lien...",
      en: "Saving contract & generating link...",
    },
    saveError: {
      ar: "تعذر حفظ العقد حالياً. يرجى المحاولة مرة أخرى.",
      fr: "Impossible d'enregistrer le contrat. Veuillez réessayer.",
      en: "Could not save the contract right now. Please try again.",
    },
    savedTitle: {
      ar: "تم حفظ العقد الموقّع وإنشاء رابط خاص به بنجاح",
      fr: "Contrat signé enregistré avec succès — lien unique prêt",
      en: "Signed contract saved — unique direct link ready",
    },
    savedOpenLink: {
      ar: "فتح العقد",
      fr: "Ouvrir le contrat",
      en: "Open contract",
    },
    savedCopyLink: {
      ar: "نسخ الرابط",
      fr: "Copier le lien",
      en: "Copy link",
    },
    savedCopied: {
      ar: "تم النسخ",
      fr: "Copié",
      en: "Copied",
    },
    savedOpenWhatsapp: {
      ar: "إرسال الرابط عبر WhatsApp",
      fr: "Envoyer le lien sur WhatsApp",
      en: "Send link on WhatsApp",
    },
    lockedWarning: {
      ar: "يرجى إكمال الاسم الكامل، رقم الهاتف، التوقيع الإلكتروني، والموافقة على الشروط أولاً لتفعيل التحميل والإرسال.",
      fr: "Veuillez compléter le nom complet, le téléphone, la signature électronique et accepter les conditions avant de continuer.",
      en: "Please complete your full name, phone number, electronic signature, and accept the terms first to proceed.",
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
  collabEnabled: boolean,
  client?: { name?: string; phone?: string; signedUrl?: string }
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
  const clientName = client?.name?.trim();
  const clientPhone = client?.phone?.trim();
  const signedUrl = client?.signedUrl?.trim();

  let message: string;
  if (locale === "ar") {
    message = [
      "السلام عليكم، أؤكد موافقتي الرسمية على عقد ومواصفات موقع AYLORA:",
      ...(clientName ? [`- الاسم الكامل للموقّع: ${clientName}`] : []),
      ...(clientPhone ? [`- رقم الهاتف: ${clientPhone}`] : []),
      `- القيمة الحقيقية: ${formatDa(quote.realValueDa)}`,
      `- تخفيض خاص: -${formatDa(quote.launchDiscountDa)} ← ${formatDa(quote.baseTotalDa)}`,
      `- مستوى التصميم: ${quote.designTier.title.ar}`,
      `- عرض Collab: ${collabText}`,
      `- الإجمالي الصافي: ${formatDa(quote.netTotalDa)}`,
      `- الدفعة الأولى (30% عند البدء — غير مسترجعة): ${formatDa(quote.firstPaymentDa)}`,
      `- الدفعة الثانية (70% عند التسليم النهائي): ${formatDa(quote.secondPaymentDa)}`,
      `- النطاق المختار: ${domainText}`,
      `- التجديد السنوي: ${formatDa(AYLORA_ANNUAL_RENEWAL_DA)} / سنة`,
      "- مدة الإنجاز: 7 أيام (من تاريخ تسليم المحتوى)",
      "- الإقرار: أوافق على كافة بنود العرض والشروط المذكورة في العقد.",
      "",
      ...(signedUrl
        ? [`رابط العقد الموقّع (للمعاينة وتحميل PDF مباشرة):`, signedUrl]
        : ["ملاحظة: سأقوم بإرفاق ملف العقد (PDF) المحفوظ في هذه المحادثة."]),
    ].join("\n");
  } else if (locale === "fr") {
    message = [
      "Bonjour, je confirme officiellement mon accord pour le contrat du site AYLORA :",
      ...(clientName ? [`- Nom complet du signataire : ${clientName}`] : []),
      ...(clientPhone ? [`- Téléphone : ${clientPhone}`] : []),
      `- Valeur réelle : ${formatDa(quote.realValueDa)}`,
      `- Remise spéciale : -${formatDa(quote.launchDiscountDa)} → ${formatDa(quote.baseTotalDa)}`,
      `- Niveau de Design : ${quote.designTier.title.fr}`,
      `- Offre Collab : ${collabText}`,
      `- Total Net : ${formatDa(quote.netTotalDa)}`,
      `- 1er versement (30% démarrage — non remboursable) : ${formatDa(quote.firstPaymentDa)}`,
      `- 2e versement (70% livraison finale) : ${formatDa(quote.secondPaymentDa)}`,
      `- Domaine choisi : ${domainText}`,
      `- Renouvellement annuel : ${formatDa(AYLORA_ANNUAL_RENEWAL_DA)} / an`,
      "- Délai : 7 jours (à compter de la réception du contenu)",
      "- Confirmation : J'accepte l'ensemble des clauses et conditions du contrat.",
      "",
      ...(signedUrl
        ? ["Lien direct du contrat signé (consultation & PDF) :", signedUrl]
        : ["Note : Je joins le fichier PDF du contrat enregistré dans cette conversation."]),
    ].join("\n");
  } else {
    message = [
      "Hello, I officially confirm my agreement to the AYLORA website contract:",
      ...(clientName ? [`- Signer full name: ${clientName}`] : []),
      ...(clientPhone ? [`- Phone: ${clientPhone}`] : []),
      `- Real value: ${formatDa(quote.realValueDa)}`,
      `- Special discount: -${formatDa(quote.launchDiscountDa)} → ${formatDa(quote.baseTotalDa)}`,
      `- Design tier: ${quote.designTier.title.en}`,
      `- Collab offer: ${collabText}`,
      `- Net Total: ${formatDa(quote.netTotalDa)}`,
      `- First payment (30% kickoff — non-refundable): ${formatDa(quote.firstPaymentDa)}`,
      `- Second payment (70% final handover): ${formatDa(quote.secondPaymentDa)}`,
      `- Selected domain: ${domainText}`,
      `- Annual renewal: ${formatDa(AYLORA_ANNUAL_RENEWAL_DA)} / yr`,
      "- Timeline: 7 days (from content handover)",
      "- Confirmation: I agree to all contract terms and conditions.",
      "",
      ...(signedUrl
        ? ["Direct link to signed contract (view & download PDF):", signedUrl]
        : ["Note: I will attach the saved contract PDF file to this chat."]),
    ].join("\n");
  }

  return `https://wa.me/${AYLORA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
