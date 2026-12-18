export type AyloraLocale = "ar" | "fr" | "en";

export type DomainOptionId = "free" | "dz-com" | "online-site";
export type PaymentPlanId = "standard" | "installments_3m";

export interface LocalizedText {
  ar: string;
  fr: string;
  en: string;
}

export interface AyloraFeatureItem {
  id: string;
  label: LocalizedText;
  detail: LocalizedText;
  priceDa: number;
}

export interface AyloraModule {
  num: string;
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  totalDa: number;
  items: AyloraFeatureItem[];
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

export const AYLORA_BASE_TOTAL_DA = 125000;
export const AYLORA_COLLAB_DISCOUNT_DA = 9000;
export const AYLORA_FIRST_PAYMENT_PCT = 15;
export const AYLORA_SECOND_PAYMENT_PCT = 85;
export const AYLORA_INSTALLMENT_MONTHS = 3;
export const AYLORA_INSTALLMENT_MONTHLY_FEE_DA = 2000;
export const AYLORA_INSTALLMENT_TOTAL_FEE_DA =
  AYLORA_INSTALLMENT_MONTHS * AYLORA_INSTALLMENT_MONTHLY_FEE_DA; // 6,000 DA
export const AYLORA_WHATSAPP_NUMBER = "213782549228";

export const AYLORA_COLLAB_OFFER = {
  discountDa: AYLORA_COLLAB_DISCOUNT_DA,
  title: {
    ar: "تخفيض Collab + Stories في جميع المنصات",
    fr: "Offre Collab + Stories sur tous les réseaux",
    en: "Collab Video + Stories Across All Media",
  },
  channels: {
    ar: "Instagram (Reel + Story) + TikTok (Video + Story) + Facebook (Reel + Story)",
    fr: "Instagram (Reel + Story) + TikTok (Vidéo + Story) + Facebook (Reel + Story)",
    en: "Instagram (Reel + Story) + TikTok (Video + Story) + Facebook (Reel + Story)",
  },
  description: {
    ar: "فيديو تعاون مشترك مع نشر Stories على جميع حسابات التواصل الاجتماعي الخاصة بالعلامة عند الإطلاق.",
    fr: "Vidéo en collaboration croisée accompagnée de Stories publiées sur l'ensemble des réseaux sociaux de la marque.",
    en: "Co-published launch video plus Stories across all brand social media channels.",
  },
};

export const AYLORA_MODULES: AyloraModule[] = [
  {
    num: "01",
    id: "ecommerce",
    title: {
      ar: "متجر إلكتروني مخصص AYLORA",
      fr: "Site E-Commerce Personnalisé AYLORA",
      en: "Custom E-Commerce Store AYLORA",
    },
    subtitle: {
      ar: "واجهة فاخرة سريعة ومتجاوبة للبيع بالتجزئة عبر 58 ولاية",
      fr: "Vitrine haut de gamme rapide et responsive pour la vente aux 58 wilayas",
      en: "Fast, luxury responsive storefront engineered for all 58 wilayas",
    },
    totalDa: 46000,
    items: [
      {
        id: "ui-ux",
        label: {
          ar: "تصميم واجهة وتجربة مستخدم ثنائية اللغة (AR/FR)",
          fr: "UI/UX sur mesure bilingue AR/FR",
          en: "Custom bilingual UI/UX (AR/FR)",
        },
        detail: {
          ar: "هوية بصرية راقية مخصصة لعلامة AYLORA مع دعم RTL/LTR الكامل وسرعة تصفح عالية على الهاتف.",
          fr: "Direction artistique dédiée à AYLORA avec support RTL/LTR natif et fluidité mobile optimale.",
          en: "Dedicated AYLORA brand direction with native RTL/LTR support and mobile-first ergonomics.",
        },
        priceDa: 11000,
      },
      {
        id: "brand-home",
        label: {
          ar: "صفحة رئيسية لعرض العلامة والتشكيلات المميزة",
          fr: "Page d'accueil éditoriale & identité",
          en: "Editorial brand home & collections",
        },
        detail: {
          ar: "عرض احترافي للتشكيلات، الأكثر مبيعاً، وآراء الزبونات بأسلوب تحريري أنيق.",
          fr: "Mise en scène des collections, best-sellers et réassurance dans un style épuré.",
          en: "Clean showcase of collections, best-sellers, and social trust highlights.",
        },
        priceDa: 5000,
      },
      {
        id: "catalog",
        label: {
          ar: "كتالوج منتجات ذكي مع فلاتر ومقاسات وألوان",
          fr: "Catalogue produits, filtres & variantes",
          en: "Product catalog, filters & variants",
        },
        detail: {
          ar: "تصنيفات مرنة، مقاسات وألوان متعددة، صور عالية الدقة، وحالة توفر المخزون لحظياً.",
          fr: "Catégories dynamiques, déclinaisons, galerie HD et disponibilité en temps réel.",
          en: "Dynamic categories, size/color variants, HD gallery, and live stock availability.",
        },
        priceDa: 9000,
      },
      {
        id: "cart-58",
        label: {
          ar: "سلة مشتريات وطلب سريع عبر 58 ولاية",
          fr: "Panier & commande express 58 wilayas",
          en: "Cart & express 58-wilaya checkout",
        },
        detail: {
          ar: "نموذج طلب بسيط يحسب سعر التوصيل تلقائياً حسب الولاية والبلدية (مكتب أو منزل).",
          fr: "Tunnel de commande court avec calcul automatique du tarif wilaya/commune.",
          en: "Streamlined checkout calculating shipping fees automatically by wilaya and commune.",
        },
        priceDa: 9000,
      },
      {
        id: "rt-sync",
        label: {
          ar: "مزامنة فورية للطلبات والمنتجات والأسعار",
          fr: "Synchronisation temps réel boutique / bureau",
          en: "Real-time store & desktop sync",
        },
        detail: {
          ar: "تحديث تلقائي ومباشر للمخزون والطلبات بين المتجر الإلكتروني وبرنامج الإدارة.",
          fr: "Mise à jour instantanée des stocks, prix et commandes avec le logiciel desktop.",
          en: "Instant two-way updates of stock, pricing, and orders with the desktop software.",
        },
        priceDa: 7000,
      },
      {
        id: "security-ssl",
        label: {
          ar: "حماية وأمان وشهادة SSL وتهيئة SEO أساسية",
          fr: "Sécurité, certificat SSL & SEO de base",
          en: "Security, SSL certificate & core SEO",
        },
        detail: {
          ar: "اتصال مشفّر بالكامل، حماية ضد السبام، وتهيئة وصفية للظهور الجيد في محركات البحث.",
          fr: "Chiffrement HTTPS complet, protection anti-abus et balisage SEO propre.",
          en: "Full HTTPS encryption, anti-abuse guards, and clean search engine metadata.",
        },
        priceDa: 5000,
      },
    ],
  },
  {
    num: "02",
    id: "b2b",
    title: {
      ar: "فضاء الموزعين والبيع بالجملة (B2B) الخاص",
      fr: "Espace Revendeurs B2B Privé",
      en: "Private B2B Reseller Portal",
    },
    subtitle: {
      ar: "بوابة مغلقة بأسعار جملة خاصة للموزعين المعتمدين فقط",
      fr: "Portail fermé avec tarification de gros réservée aux revendeurs validés",
      en: "Gated wholesale portal with private pricing for approved resellers only",
    },
    totalDa: 21000,
    items: [
      {
        id: "reseller-approval",
        label: {
          ar: "تسجيل واعتماد حسابات الموزعين يدوياً",
          fr: "Validation manuelle des comptes revendeurs",
          en: "Manual reseller account approval",
        },
        detail: {
          ar: "يقدم الموزع طلبه ولا يدخل للأسعار الخاصة إلا بعد موافقة الإدارة من برنامج المكتب.",
          fr: "Le revendeur demande l'accès et reste bloqué jusqu'à approbation par l'admin.",
          en: "Resellers apply online and remain gated until approved in the desktop admin.",
        },
        priceDa: 6000,
      },
      {
        id: "private-prices",
        label: {
          ar: "أسعار جملة مخفية عن الزبون العادي",
          fr: "Grille tarifaire de gros confidentielle",
          en: "Confidential wholesale price tiers",
        },
        detail: {
          ar: "عرض أسعار مخصصة تلقائياً لكل موزع معتمد دون كشفها للعامة.",
          fr: "Affichage automatique des prix B2B uniquement aux comptes authentifiés.",
          en: "Automatic B2B price rendering visible strictly to authenticated resellers.",
        },
        priceDa: 7000,
      },
      {
        id: "bulk-moq",
        label: {
          ar: "سلة كميات كبيرة مع الحد الأدنى للطلب (MOQ)",
          fr: "Panier gros volumes & minimum (MOQ)",
          en: "Bulk cart with minimum order rules (MOQ)",
        },
        detail: {
          ar: "طلب سريع بالكميات والحزم مع التحقق التلقائي من الحد الأدنى قبل الإرسال.",
          fr: "Commande rapide en lots avec contrôle automatique des quantités minimales.",
          en: "Rapid pack ordering with automated minimum quantity validation before submit.",
        },
        priceDa: 4000,
      },
      {
        id: "reseller-debts",
        label: {
          ar: "حساب الموزع وسجل الطلبات والديون",
          fr: "Suivi commandes, paiements & soldes dus",
          en: "Order history, payments & balance tracking",
        },
        detail: {
          ar: "اطلاع الموزع على طلبياته السابقة، المبالغ المدفوعة، والرصيد المتبقي بكل وضوح.",
          fr: "Espace personnel affichant l'historique des achats, règlements et créances.",
          en: "Self-service ledger showing past orders, payments received, and open balances.",
        },
        priceDa: 4000,
      },
    ],
  },
  {
    num: "03",
    id: "desktop",
    title: {
      ar: "برنامج الإدارة المكتبي + المزامنة الفورية",
      fr: "Logiciel de Gestion Desktop + Sync",
      en: "Desktop Management Software + Sync",
    },
    subtitle: {
      ar: "تطبيق ويندوز متكامل لإدارة المخزون، الطلبيات، الموزعين، والتقارير",
      fr: "Application Windows complète pour piloter stock, commandes, B2B et finances",
      en: "Complete Windows app to manage stock, orders, B2B accounts, and reports",
    },
    totalDa: 42000,
    items: [
      {
        id: "dashboard-kpi",
        label: {
          ar: "لوحة تحكم ومؤشرات أداء يومية وشهرية",
          fr: "Tableau de bord & indicateurs clés",
          en: "Executive dashboard & daily KPIs",
        },
        detail: {
          ar: "ملخص المبيعات، الطلبيات الجديدة، الأرباح الصافية، وتنبيهات نفاد المخزون.",
          fr: "Synthèse du chiffre d'affaires, commandes entrantes, bénéfices et alertes stock.",
          en: "Revenue snapshots, incoming orders, net profit, and low-stock alerts.",
        },
        priceDa: 7000,
      },
      {
        id: "products-crud",
        label: {
          ar: "إدارة كاملة للمنتجات والتصنيفات والصور",
          fr: "Gestion complète produits, prix & photos",
          en: "Full product, pricing & media manager",
        },
        detail: {
          ar: "إضافة، تعديل، أو إخفاء أي منتج مع تحديث فوري لسعر التجزئة والجملة على الموقع.",
          fr: "Ajout, modification et publication instantanée des tarifs détail et gros.",
          en: "Add, edit, and publish retail or wholesale pricing to the live store instantly.",
        },
        priceDa: 5000,
      },
      {
        id: "orders-workflow",
        label: {
          ar: "معالجة وتأكيد طلبيات التجزئة والجملة",
          fr: "Gestion & validation des commandes",
          en: "Order processing & confirmation workflow",
        },
        detail: {
          ar: "متابعة حالات الطلب من الاستلام والتأكيد الهاتفي حتى الإرسال والتسليم.",
          fr: "Cycle de vie complet : nouvelle commande, confirmation, expédition et livraison.",
          en: "Full lifecycle tracking from new order and call confirmation to delivery.",
        },
        priceDa: 6000,
      },
      {
        id: "stock-control",
        label: {
          ar: "تتبع دقيق للمخزون والحركات اليومية",
          fr: "Suivi précis du stock & mouvements",
          en: "Accurate inventory & movement log",
        },
        detail: {
          ar: "خصم تلقائي عند البيع مع سجل كامل للإدخال والإخراج وتنبيهات الكمية المنخفضة.",
          fr: "Décrémentation automatique à la vente avec historique des entrées et sorties.",
          en: "Auto-deduction on sale with full inbound/outbound history and alerts.",
        },
        priceDa: 5000,
      },
      {
        id: "b2b-admin",
        label: {
          ar: "إدارة الموزعين والموردين والديون",
          fr: "Gestion revendeurs, fournisseurs & dettes",
          en: "Resellers, suppliers & debt ledger",
        },
        detail: {
          ar: "اعتماد الحسابات الجديدة، تسجيل الدفعات الجزئية، وحساب المتبقي بدقة.",
          fr: "Validation des comptes B2B, encaissements partiels et suivi des soldes.",
          en: "Approve B2B accounts, record partial payments, and track exact balances.",
        },
        priceDa: 5000,
      },
      {
        id: "expenses-profit",
        label: {
          ar: "إدارة المصاريف وحساب الأرباح الصافية",
          fr: "Suivi des charges & bénéfices nets",
          en: "Expense tracking & net profit",
        },
        detail: {
          ar: "تصنيف مصاريف الشراء والتسويق والتسيير لمعرفة الربح الحقيقي للمتجر.",
          fr: "Catégorisation des dépenses pour connaître la marge nette réelle.",
          en: "Categorized operating expenses to measure true net business margin.",
        },
        priceDa: 5000,
      },
      {
        id: "reports-print",
        label: {
          ar: "تقارير مالية وطباعة الفواتير والوصولات",
          fr: "Rapports financiers & impression factures",
          en: "Financial reports & invoice printing",
        },
        detail: {
          ar: "تصدير التقارير وطباعة فواتير وبطاقات طلب أنيقة بشعار AYLORA.",
          fr: "Exportation de synthèses et impression de factures aux couleurs d'AYLORA.",
          en: "Summary exports and crisp branded invoice/receipt printing for AYLORA.",
        },
        priceDa: 5000,
      },
      {
        id: "backup-roles",
        label: {
          ar: "نسخ احتياطي آمن وصلاحيات مستخدمين",
          fr: "Sauvegardes sécurisées & rôles d'accès",
          en: "Secure backups & user access roles",
        },
        detail: {
          ar: "حماية البيانات بنسخ احتياطية منظمة وتخصيص صلاحيات المدير والمساعدين.",
          fr: "Protection des données par sauvegardes et séparation des droits d'équipe.",
          en: "Protected data snapshots and role separation for owner and staff.",
        },
        priceDa: 4000,
      },
    ],
  },
  {
    num: "04",
    id: "yalidine",
    title: {
      ar: "الربط البرمجي مع Yalidine API والتوصيل",
      fr: "Intégration Yalidine API & Livraison",
      en: "Yalidine API & Delivery Integration",
    },
    subtitle: {
      ar: "أتمتة إرسال الطرود وتتبعها عبر 58 ولاية بضغطة زر",
      fr: "Automatisation de l'expédition et du suivi des colis sur 58 wilayas",
      en: "Automated parcel dispatch and live tracking across all 58 wilayas",
    },
    totalDa: 16000,
    items: [
      {
        id: "yalidine-dispatch",
        label: {
          ar: "إرسال الطلبيات إلى Yalidine بنقرة واحدة",
          fr: "Création des colis Yalidine en 1 clic",
          en: "One-click Yalidine parcel creation",
        },
        detail: {
          ar: "تحويل الطلب المؤكد مباشرة إلى طرد جاهز مع رقم تتبع فوري دون إدخال يدوي.",
          fr: "Envoi direct des commandes confirmées avec génération immédiate du tracking.",
          en: "Push confirmed orders straight into Yalidine with instant tracking IDs.",
        },
        priceDa: 5000,
      },
      {
        id: "yalidine-rates",
        label: {
          ar: "تعريفات التوصيل التلقائية (مكتب / منزل)",
          fr: "Tarifs automatiques Stop-Desk & Domicile",
          en: "Auto Stop-Desk & home delivery rates",
        },
        detail: {
          ar: "عرض السعر الصحيح لكل ولاية وبلدية ومكاتب الاستلام المتاحة.",
          fr: "Calcul exact par wilaya, commune et sélection des bureaux Stop-Desk.",
          en: "Exact pricing per wilaya and commune with Stop-Desk office picker.",
        },
        priceDa: 4000,
      },
      {
        id: "yalidine-labels",
        label: {
          ar: "جلب وطباعة ملصقات الشحن (Bordereaux)",
          fr: "Impression des bordereaux d'expédition",
          en: "Shipping label (bordereau) printing",
        },
        detail: {
          ar: "فتح وطباعة بوليصة الشحن الرسمية لكل طلب أو مجموعة طلبات مباشرة.",
          fr: "Accès et impression directe des étiquettes officielles Yalidine.",
          en: "Direct preview and printing of official Yalidine shipping labels.",
        },
        priceDa: 4000,
      },
      {
        id: "yalidine-status",
        label: {
          ar: "تتبع حالة الطرد والمرتجعات تلقائياً",
          fr: "Suivi des statuts & gestion des retours",
          en: "Live status tracking & return sync",
        },
        detail: {
          ar: "تحديث حالة كل طلب (قيد التوصيل، مسلّم، مرتجع) لتسهيل التحصيل والمتابعة.",
          fr: "Synchronisation de l'état de livraison pour un suivi clair des retours.",
          en: "Live delivery status updates to streamline cash collection and returns.",
        },
        priceDa: 3000,
      },
    ],
  },
];

export const AYLORA_TIMELINE_PHASES: AyloraTimelinePhase[] = [
  {
    id: "build",
    days: 21,
    percent: 84,
    tone: "emerald",
    label: {
      ar: "21 يوماً — التصميم والتطوير الكامل",
      fr: "21 Jours — Développement Complet",
      en: "21 Days — Full Design & Development",
    },
    detail: {
      ar: "بناء المتجر الإلكتروني، فضاء B2B، البرنامج المكتبي، والربط مع Yalidine API.",
      fr: "Boutique e-commerce, espace B2B, logiciel desktop et intégration Yalidine API.",
      en: "E-commerce storefront, B2B portal, desktop app, and Yalidine API integration.",
    },
  },
  {
    id: "qa",
    days: 3,
    percent: 12,
    tone: "charcoal",
    label: {
      ar: "3 أيام — الاختبار والمراجعة",
      fr: "3 Jours — Tests & Validation",
      en: "3 Days — QA Testing & Review",
    },
    detail: {
      ar: "فحص شامل لكل السيناريوهات، مراجعة العميل، وتطبيق التعديلات النهائية.",
      fr: "Vérification complète de bout en bout, revue client et ajustements finaux.",
      en: "End-to-end testing, client walkthrough, and final polish adjustments.",
    },
  },
  {
    id: "launch",
    days: 1,
    percent: 4,
    tone: "sand",
    label: {
      ar: "يوم واحد — التسليم والتدريب",
      fr: "1 Jour — Livraison & Formation",
      en: "1 Day — Launch & Training",
    },
    detail: {
      ar: "الإطلاق الرسمي، ربط النطاق، التثبيت، والتدريب العملي للفريق.",
      fr: "Mise en ligne, domaine, installation et formation pratique de l'équipe.",
      en: "Go-live, domain setup, desktop installation, and hands-on team training.",
    },
  },
];

export const AYLORA_DOMAIN_OPTIONS: AyloraDomainOption[] = [
  {
    id: "free",
    label: "aylora.netlify.app",
    annualUsd: 0,
    note: {
      ar: "نطاق فرعي مجاني للبداية",
      fr: "Sous-domaine gratuit pour démarrer",
      en: "Free starter subdomain",
    },
  },
  {
    id: "dz-com",
    label: "aylora-dz.com",
    annualUsd: 15,
    recommended: true,
    note: {
      ar: "مُوصى به لهوية احترافية",
      fr: "Recommandé pour une image professionnelle",
      en: "Recommended professional brand domain",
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
    id: "ownership",
    title: {
      ar: "تثبيت وتدريب كاملان مشمولان",
      fr: "Installation & formation incluses",
      en: "Full setup & training included",
    },
    description: {
      ar: "تثبيت برنامج المكتب، ربط النطاق وYalidine، وحصة تدريب تطبيقية للفريق يوم التسليم.",
      fr: "Installation desktop, configuration du domaine et de Yalidine, plus formation pratique à la remise.",
      en: "Desktop setup, domain and Yalidine configuration, plus practical staff training on handover.",
    },
  },
  {
    id: "support",
    title: {
      ar: "متابعة تقنية ما بعد الإطلاق",
      fr: "Accompagnement post-lancement",
      en: "Post-launch technical support",
    },
    description: {
      ar: "تصحيح أي خلل تقني وضمان استقرار النظام بعد الإطلاق دون تكاليف إضافية.",
      fr: "Correction des anomalies techniques et suivi de stabilité après mise en ligne sans frais.",
      en: "Bug fixes and stability follow-up after launch at zero extra cost.",
    },
  },
  {
    id: "transparent",
    title: {
      ar: "تكاليف واضحة دون مفاجآت",
      fr: "Tarification claire sans surprise",
      en: "Transparent costs, zero surprises",
    },
    description: {
      ar: "الاستضافة الأولية بـ 0 DA. الرسوم السنوية الوحيدة الاختيارية هي اسم النطاق المختار ($).",
      fr: "Hébergement initial à 0 DA. Le seul coût annuel optionnel correspond au nom de domaine ($).",
      en: "Initial hosting is 0 DA. The only optional recurring cost is the chosen domain ($).",
    },
  },
];

export interface AyloraInstallmentRow {
  month: number;
  baseShareDa: number;
  monthlyFeeDa: number;
  totalDueDa: number;
}

export interface AyloraQuoteResult {
  baseTotalDa: number;
  collabDiscountDa: number;
  projectNetDa: number;
  paymentPlan: PaymentPlanId;
  firstPaymentPct: number;
  firstPaymentDa: number;
  remainingPrincipalPct: number;
  remainingPrincipalDa: number;
  installmentFeeTotalDa: number;
  installmentRows: AyloraInstallmentRow[];
  grandTotalPayableDa: number;
  domain: AyloraDomainOption;
}

/**
 * Splits a principal amount into 3 clean 50 DA multiples whose sum is EXACTLY `principal`.
 * Any remaining 50 DA step(s) go onto Month 1 (and Month 2 if needed) so there is 0 DA rounding error.
 */
function splitRemainingIntoThree(principal: number): [number, number, number] {
  const unit = 50;
  const totalUnits = Math.round(principal / unit);
  if (totalUnits * unit === principal) {
    const baseUnits = Math.floor(totalUnits / 3);
    const remUnits = totalUnits - baseUnits * 3;
    return [
      (baseUnits + (remUnits >= 1 ? 1 : 0)) * unit,
      (baseUnits + (remUnits >= 2 ? 1 : 0)) * unit,
      baseUnits * unit,
    ];
  }
  const base = Math.floor(principal / 3);
  const rem = principal - base * 3;
  return [base + (rem >= 1 ? 1 : 0), base + (rem >= 2 ? 1 : 0), base];
}

export function calculateAyloraQuote(params: {
  domainId: DomainOptionId;
  collabEnabled: boolean;
  paymentPlan: PaymentPlanId;
}): AyloraQuoteResult {
  const domain =
    AYLORA_DOMAIN_OPTIONS.find((opt) => opt.id === params.domainId) ??
    AYLORA_DOMAIN_OPTIONS[1];
  const collabDiscountDa = params.collabEnabled ? AYLORA_COLLAB_DISCOUNT_DA : 0;
  const projectNetDa = AYLORA_BASE_TOTAL_DA - collabDiscountDa;

  const firstPaymentDa = Math.round(
    (projectNetDa * AYLORA_FIRST_PAYMENT_PCT) / 100
  );
  const remainingPrincipalDa = projectNetDa - firstPaymentDa;

  const isInstallments = params.paymentPlan === "installments_3m";
  const [m1, m2, m3] = splitRemainingIntoThree(remainingPrincipalDa);
  const installmentRows: AyloraInstallmentRow[] = isInstallments
    ? [m1, m2, m3].map((share, idx) => ({
        month: idx + 1,
        baseShareDa: share,
        monthlyFeeDa: AYLORA_INSTALLMENT_MONTHLY_FEE_DA,
        totalDueDa: share + AYLORA_INSTALLMENT_MONTHLY_FEE_DA,
      }))
    : [];

  const installmentFeeTotalDa = isInstallments
    ? AYLORA_INSTALLMENT_TOTAL_FEE_DA
    : 0;
  const grandTotalPayableDa = projectNetDa + installmentFeeTotalDa;

  return {
    baseTotalDa: AYLORA_BASE_TOTAL_DA,
    collabDiscountDa,
    projectNetDa,
    paymentPlan: params.paymentPlan,
    firstPaymentPct: AYLORA_FIRST_PAYMENT_PCT,
    firstPaymentDa,
    remainingPrincipalPct: AYLORA_SECOND_PAYMENT_PCT,
    remainingPrincipalDa,
    installmentFeeTotalDa,
    installmentRows,
    grandTotalPayableDa,
    domain,
  };
}

export function formatDa(amount: number): string {
  return `${amount.toLocaleString("en-US")} DA`;
}

export const AYLORA_UI_COPY = {
  gate: {
    badge: {
      ar: "وصول خاص ومحمي",
      fr: "Accès Privé & Protégé",
      en: "Private & Protected Access",
    },
    title: {
      ar: "دخول خاص إلى العقد",
      fr: "Accès Privé au Contrat",
      en: "Private Contract Access",
    },
    subtitle: {
      ar: "أدخل رمز الدخول الشخصي للاطلاع على تفاصيل المشروع والتسعيرة.",
      fr: "Entrez votre code d'accès personnel pour consulter la proposition détaillée.",
      en: "Enter your personal access code to view the project scope and pricing.",
    },
    placeholder: {
      ar: "أدخل رمز الدخول",
      fr: "Code d'accès",
      en: "Enter access code",
    },
    submit: {
      ar: "فتح العقد",
      fr: "Déverrouiller le contrat",
      en: "Unlock Contract",
    },
    submitting: {
      ar: "جاري التحقق...",
      fr: "Vérification...",
      en: "Verifying...",
    },
    errorInvalid: {
      ar: "رمز الدخول غير صحيح. يرجى المحاولة مجدداً.",
      fr: "Code d'accès incorrect. Veuillez réessayer.",
      en: "Incorrect access code. Please try again.",
    },
    errorGeneric: {
      ar: "حدث خطأ أثناء التحقق. أعد المحاولة بعد لحظة.",
      fr: "Une erreur est survenue. Veuillez réessayer dans un instant.",
      en: "A verification error occurred. Please try again shortly.",
    },
    footerNote: {
      ar: "وثيقة سرية مخصصة حصرياً لعلامة AYLORA",
      fr: "Document confidentiel réservé exclusivement à AYLORA",
      en: "Confidential document prepared exclusively for AYLORA",
    },
  },
  header: {
    pdf: {
      ar: "طباعة / PDF",
      fr: "PDF",
      en: "PDF",
    },
    lock: {
      ar: "قفل",
      fr: "Verrouiller",
      en: "Lock",
    },
    privateLabel: {
      ar: "وثيقة خاصة — AYLORA",
      fr: "Document privé — AYLORA",
      en: "Private document — AYLORA",
    },
  },
  hero: {
    eyebrow: {
      ar: "عرض سعر ودفتر شروط — نسخة خاصة",
      fr: "Proposition commerciale & cahier des charges",
      en: "Commercial proposal & project scope",
    },
    title: {
      ar: "AYLORA — العرض التقني والمالي",
      fr: "AYLORA — Proposition & Cahier des Charges",
      en: "AYLORA — Proposal & Scope of Work",
    },
    subtitle: {
      ar: "متجر إلكتروني مخصص، فضاء موزعين B2B خاص، برنامج إدارة مكتبي مع مزامنة فورية، وربط Yalidine API عبر 58 ولاية.",
      fr: "Site E-Commerce Personnalisé, Espace Revendeurs B2B, Logiciel de Gestion Desktop & Intégration Yalidine API.",
      en: "Custom E-Commerce Store, Private B2B Reseller Portal, Desktop Management App & Yalidine API Integration.",
    },
    kpiTotal: {
      ar: "السعر الأساسي المفصل",
      fr: "Valeur Totale Détaillée",
      en: "Total Itemized Value",
    },
    kpiTotalSub: {
      ar: "4 وحدات متكاملة (22 ميزة)",
      fr: "4 modules complets (22 fonctions)",
      en: "4 complete modules (22 features)",
    },
    kpiDiscount: {
      ar: "تخفيض Collab + Stories",
      fr: "Remise Collab + Stories",
      en: "Collab + Stories Discount",
    },
    kpiDiscountSub: {
      ar: "فيديو + ستوري في كل المنصات",
      fr: "Vidéo + Stories tous réseaux",
      en: "Video + Stories across all media",
    },
    kpiTimeline: {
      ar: "مدة الإنجاز الكاملة",
      fr: "Délai Total",
      en: "Total Delivery Time",
    },
    kpiDaysValue: {
      ar: "25 يوماً",
      fr: "25 Jours",
      en: "25 Days",
    },
    kpiDaysBreak: {
      ar: "(21 يوم + 3 أيام + 1 يوم)",
      fr: "(21j + 3j + 1j)",
      en: "(21d + 3d + 1d)",
    },
  },
  modules: {
    sectionTitle: {
      ar: "تفصيل الوحدات والتسعيرة",
      fr: "Détail des Modules & Tarification",
      en: "Itemized Modules & Pricing",
    },
    sectionSubtitle: {
      ar: "اضغط على أي بند لعرض شرحه المختصر، أو افتح كل التفاصيل دفعة واحدة.",
      fr: "Cliquez sur une ligne pour voir son descriptif, ou développez tout en un clic.",
      en: "Click any item to view its description, or expand all details at once.",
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
      ar: "مجموع الوحدات الأربع",
      fr: "Somme des 4 modules",
      en: "Sum of all 4 modules",
    },
  },
  timeline: {
    sectionTitle: {
      ar: "الجدول الزمني للتنفيذ",
      fr: "Calendrier d'Exécution",
      en: "Execution Timeline",
    },
    sectionSubtitle: {
      ar: "توزيع واضح للمراحل على مدار 25 يوماً من الانطلاق حتى التسليم والتدريب.",
      fr: "Répartition transparente des phases sur 25 jours du lancement à la livraison.",
      en: "Transparent phase breakdown across 25 days from kickoff to handover.",
    },
  },
  configurator: {
    sectionTitle: {
      ar: "تهيئة العرض وخطة الدفع",
      fr: "Configuration & Modalités de Paiement",
      en: "Quote Configurator & Payment Plan",
    },
    domainTitle: {
      ar: "اسم النطاق (سنوي — مستقل عن تكلفة الإنجاز)",
      fr: "Nom de domaine (Annuel — séparé du projet)",
      en: "Domain name (Annual — separate from project fee)",
    },
    hostingNote: {
      ar: "الاستضافة الأولية مشمولة بـ 0 DA",
      fr: "Hébergement initial inclus à 0 DA",
      en: "Initial hosting included at 0 DA",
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
    collabTitle: {
      ar: "تخفيض التعاون الإعلامي (Collab)",
      fr: "Réduction Collaboration (Collab)",
      en: "Collab Partnership Discount",
    },
    collabNote: {
      ar: "يخفض إجمالي المشروع مباشرة بـ 9,000 DA (من 125,000 إلى 116,000 DA) وقابل للدمج مع التقسيط.",
      fr: "Déduit 9,000 DA du projet (125,000 → 116,000 DA), cumulable avec le paiement en 3 mois.",
      en: "Deducts 9,000 DA from the project (125,000 → 116,000 DA), combinable with 3-month installments.",
    },
    paymentTitle: {
      ar: "طريقة الدفع (الدفع المباشر أو التقسيط على 3 أشهر)",
      fr: "Mode de Paiement (Direct ou Échelonné sur 3 mois)",
      en: "Payment Method (Standard or 3-Month Installments)",
    },
    planStandardTitle: {
      ar: "دفع مباشر (15% + 85%)",
      fr: "Paiement direct (15% + 85%)",
      en: "Standard (15% + 85%)",
    },
    planStandardBadge: {
      ar: "0 DA رسوم",
      fr: "0 DA de frais",
      en: "0 DA fees",
    },
    planInstallmentsTitle: {
      ar: "تقسيط على 3 أشهر",
      fr: "Échelonné sur 3 mois",
      en: "3-Month Installments",
    },
    planInstallmentsBadge: {
      ar: "+2,000 DA / شهر",
      fr: "+2,000 DA / mois",
      en: "+2,000 DA / mo",
    },
    paymentStep1Title: {
      ar: "الدفعة الأولى — 15% (قبل الانطلاق)",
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
      ar: "تُدفع في اليوم 25 بعد المراجعة النهائية، التثبيت، والتدريب.",
      fr: "Réglé au Jour 25 après validation finale, installation et formation.",
      en: "Paid on Day 25 following final review, installation, and training.",
    },
    installmentExplain: {
      ar: "يُدفع 15% قبل الانطلاق، وتُقسّم الـ 85% المتبقية على 3 دفعات شهرية مع إضافة 2,000 DA عن كل شهر (+6,000 DA إجمالاً).",
      fr: "15% au démarrage, puis les 85% restants répartis sur 3 mensualités avec +2,000 DA par mois (+6,000 DA au total).",
      en: "15% paid at kickoff; the remaining 85% is divided across 3 monthly payments with +2,000 DA added per month (+6,000 DA total).",
    },
    monthLabels: {
      1: {
        ar: "الشهر 1 (عند الاستلام)",
        fr: "Mois 1 (à la livraison)",
        en: "Month 1 (on delivery)",
      },
      2: {
        ar: "الشهر 2 (+30 يوماً)",
        fr: "Mois 2 (+30 jours)",
        en: "Month 2 (+30 days)",
      },
      3: {
        ar: "الشهر 3 (+60 يوماً)",
        fr: "Mois 3 (+60 jours)",
        en: "Month 3 (+60 days)",
      },
    } as Record<number, LocalizedText>,
    installmentMathPrefix: {
      ar: "القسط الأساسي",
      fr: "Part 85%",
      en: "85% share",
    },
  },
  receipt: {
    title: {
      ar: "الملخص النهائي — AYLORA",
      fr: "Récapitulatif Final — AYLORA",
      en: "Final Summary — AYLORA",
    },
    baseProject: {
      ar: "السعر الأساسي للمشروع",
      fr: "Total Projet de base",
      en: "Base Project Total",
    },
    discountCollab: {
      ar: "تخفيض Collab + Stories",
      fr: "Remise Collab + Stories",
      en: "Collab + Stories Discount",
    },
    installmentFee: {
      ar: "رسوم التقسيط (3 × 2,000 DA)",
      fr: "Frais échelonnement (3 × 2,000 DA)",
      en: "Installment fee (3 × 2,000 DA)",
    },
    netTotal: {
      ar: "الإجمالي النهائي للدفع",
      fr: "Total Final à Payer",
      en: "Final Total Payable",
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
    pay1Label: {
      ar: "قبل الانطلاق (15% — العمل والبناء)",
      fr: "Démarrage (15% — Travail & build)",
      en: "Kickoff (15% — Work & build)",
    },
    pay2Label: {
      ar: "بعد الاستلام (85% — اليوم 25)",
      fr: "Après livraison (85% — Jour 25)",
      en: "After delivery (85% — Day 25)",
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
      ar: "التزامات وضمانات التنفيذ",
      fr: "Engagements & Garanties",
      en: "Commitments & Guarantees",
    },
  },
  mobileBar: {
    planStandard: {
      ar: "15% + 85%",
      fr: "15% + 85%",
      en: "15% + 85%",
    },
    planInstallments: {
      ar: "تقسيط 3 أشهر",
      fr: "3 Mois",
      en: "3 Months",
    },
    collabBadge: {
      ar: "Collab -9k",
      fr: "Collab -9k",
      en: "Collab -9k",
    },
    summaryBtn: {
      ar: "الملخص",
      fr: "Détails",
      en: "Summary",
    },
    confirmBtn: {
      ar: "تأكيد",
      fr: "Valider",
      en: "Confirm",
    },
  },
  footer: {
    note: {
      ar: "Salon DZ Tech × AYLORA — جميع مبالغ المشروع بالدينار الجزائري (DA) باستثناء رسوم النطاق السنوية ($).",
      fr: "Salon DZ Tech × AYLORA — Tous les montants du projet sont en DA hors nom de domaine annuel ($).",
      en: "Salon DZ Tech × AYLORA — All project fees are in DA excluding the optional annual domain ($).",
    },
  },
};

export function buildAyloraWhatsAppUrl(
  locale: AyloraLocale,
  quote: AyloraQuoteResult,
  collabEnabled: boolean
): string {
  const collabLine = collabEnabled
    ? locale === "ar"
      ? "تخفيض Collab + Stories في كل المنصات (-9,000 DA)"
      : locale === "fr"
        ? "Offre Collab + Stories tous réseaux (-9,000 DA)"
        : "Collab Video + Stories all media (-9,000 DA)"
    : locale === "ar"
      ? "بدون تخفيض Collab"
      : locale === "fr"
        ? "Sans remise Collab"
        : "No Collab discount";

  const domainText = `${quote.domain.label} ($${quote.domain.annualUsd}/${locale === "ar" ? "سنة" : locale === "fr" ? "an" : "yr"})`;
  const isInstallments = quote.paymentPlan === "installments_3m";

  let paymentLines: string[];
  if (isInstallments) {
    const [r1, r2, r3] = quote.installmentRows;
    if (locale === "ar") {
      paymentLines = [
        `- طريقة الدفع: تقسيط على 3 أشهر (+2,000 DA / شهر = +6,000 DA)`,
        `- الإجمالي النهائي للدفع: ${formatDa(quote.grandTotalPayableDa)}`,
        `  • الدفعة الأولى (15% قبل الانطلاق): ${formatDa(quote.firstPaymentDa)}`,
        `  • الشهر 1 (عند الاستلام): ${formatDa(r1.totalDueDa)}`,
        `  • الشهر 2 (+30 يوماً): ${formatDa(r2.totalDueDa)}`,
        `  • الشهر 3 (+60 يوماً): ${formatDa(r3.totalDueDa)}`,
      ];
    } else if (locale === "fr") {
      paymentLines = [
        `- Mode de paiement : Échelonné sur 3 mois (+2,000 DA / mois = +6,000 DA)`,
        `- Total Final à Payer : ${formatDa(quote.grandTotalPayableDa)}`,
        `  • Démarrage (15% travail & build) : ${formatDa(quote.firstPaymentDa)}`,
        `  • Mois 1 (livraison) : ${formatDa(r1.totalDueDa)}`,
        `  • Mois 2 (+30 jours) : ${formatDa(r2.totalDueDa)}`,
        `  • Mois 3 (+60 jours) : ${formatDa(r3.totalDueDa)}`,
      ];
    } else {
      paymentLines = [
        `- Payment Plan: 3-Month Installments (+2,000 DA / mo = +6,000 DA)`,
        `- Final Total Payable: ${formatDa(quote.grandTotalPayableDa)}`,
        `  • Kickoff (15% work & build): ${formatDa(quote.firstPaymentDa)}`,
        `  • Month 1 (on delivery): ${formatDa(r1.totalDueDa)}`,
        `  • Month 2 (+30 days): ${formatDa(r2.totalDueDa)}`,
        `  • Month 3 (+60 days): ${formatDa(r3.totalDueDa)}`,
      ];
    }
  } else {
    if (locale === "ar") {
      paymentLines = [
        `- طريقة الدفع: مباشر (15% + 85% — بدون رسوم إضافية)`,
        `- الإجمالي النهائي للدفع: ${formatDa(quote.grandTotalPayableDa)}`,
        `  • الدفعة الأولى (15% مصاريف العمل والبناء): ${formatDa(quote.firstPaymentDa)}`,
        `  • الدفعة الثانية (85% بعد الاستلام): ${formatDa(quote.remainingPrincipalDa)}`,
      ];
    } else if (locale === "fr") {
      paymentLines = [
        `- Mode de paiement : Direct (15% + 85% — 0 DA de frais)`,
        `- Total Final à Payer : ${formatDa(quote.grandTotalPayableDa)}`,
        `  • 1er versement (15% travail & build) : ${formatDa(quote.firstPaymentDa)}`,
        `  • 2e versement (85% après livraison) : ${formatDa(quote.remainingPrincipalDa)}`,
      ];
    } else {
      paymentLines = [
        `- Payment Plan: Standard (15% + 85% — 0 DA fees)`,
        `- Final Total Payable: ${formatDa(quote.grandTotalPayableDa)}`,
        `  • First payment (15% work & build): ${formatDa(quote.firstPaymentDa)}`,
        `  • Second payment (85% after delivery): ${formatDa(quote.remainingPrincipalDa)}`,
      ];
    }
  }

  let message: string;
  if (locale === "ar") {
    message = [
      "السلام عليكم، أؤكد عرض مشروع AYLORA:",
      `- السعر الأساسي: ${formatDa(quote.baseTotalDa)}`,
      `- التخفيض: ${collabLine}`,
      ...paymentLines,
      `- النطاق المختار: ${domainText}`,
      "- مدة الإنجاز: 25 يوماً (21 + 3 + 1)",
    ].join("\n");
  } else if (locale === "fr") {
    message = [
      "Bonjour, je valide la proposition du projet AYLORA :",
      `- Total de base : ${formatDa(quote.baseTotalDa)}`,
      `- Remise : ${collabLine}`,
      ...paymentLines,
      `- Domaine choisi : ${domainText}`,
      "- Délai : 25 jours (21 + 3 + 1)",
    ].join("\n");
  } else {
    message = [
      "Hello, I confirm the AYLORA project proposal:",
      `- Base total: ${formatDa(quote.baseTotalDa)}`,
      `- Discount: ${collabLine}`,
      ...paymentLines,
      `- Selected domain: ${domainText}`,
      "- Timeline: 25 days (21 + 3 + 1)",
    ].join("\n");
  }

  return `https://wa.me/${AYLORA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
