// ============================================
// SALON SLUG ENGINE — Server-Side DNS Subdomain Normalizer (Next.js)
// ============================================
// Exact mirror of salonSlug.cjs for server-side validation & anti-hijack safety.
// ============================================

export const CUSTOM_DOMAIN_BASE = 'salondz.tech';

export const RESERVED_SLUGS = new Set([
  'www', 'api', 'app', 'admin', 'mail', 'smtp', 'imap', 'pop', 'ftp',
  'cdn', 'static', 'assets', 'img', 'images', 'media', 'video', 'videos',
  'download', 'downloads', 'tv', 'live', 'blog', 'shop', 'store', 'docs',
  'help', 'support', 'status', 'auth', 'login', 'sso', 'billing', 'pay',
  'webhook', 'webhooks', 'ns', 'ns1', 'ns2', 'dns', 'mx', 'vpn', 'proxy',
  'dev', 'staging', 'test', 'demo', 'beta', 'salondz', 'salondztech',
  'salonalgeria', 'default', 'root', 'localhost',
]);

const ARABIC_WORD_MAP: ReadonlyArray<readonly [string, string]> = [
  ['صالون', 'salon'],
  ['سالون', 'salon'],
  ['حلاقة', 'barber'],
  ['حلاق', 'barber'],
  ['تجميل', 'beauty'],
  ['جمال', 'beauty'],
  ['الملكي', 'royal'],
  ['ملكي', 'royal'],
  ['الملك', 'royal'],
  ['النخبة', 'elite'],
  ['نخبة', 'elite'],
  ['الأناقة', 'elegance'],
  ['الاناقة', 'elegance'],
  ['أناقة', 'elegance'],
  ['اناقة', 'elegance'],
  ['الأمير', 'amir'],
  ['الامير', 'amir'],
  ['أمير', 'amir'],
  ['امير', 'amir'],
  ['النجوم', 'star'],
  ['نجوم', 'star'],
  ['نجم', 'star'],
  ['الذهبي', 'gold'],
  ['ذهبي', 'gold'],
  ['الماسي', 'diamond'],
  ['ماسي', 'diamond'],
  ['الكلاسيكي', 'classic'],
  ['كلاسيكي', 'classic'],
  ['العصري', 'modern'],
  ['عصري', 'modern'],
  ['للرجال', 'men'],
  ['الرجال', 'men'],
  ['رجالي', 'men'],
  ['للنساء', 'women'],
  ['النساء', 'women'],
  ['نسائي', 'women'],
  ['كوافيور', 'coiffeur'],
  ['كوافير', 'coiffeur'],
  ['الجزائر', 'dz'],
  ['سبا', 'spa'],
];

const ARABIC_CHAR_MAP: Record<string, string> = {
  'ا': 'a', 'أ': 'a', 'إ': 'i', 'آ': 'a', 'ٱ': 'a',
  'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'h',
  'خ': 'kh', 'د': 'd', 'ذ': 'dh', 'ر': 'r', 'ز': 'z',
  'س': 's', 'ش': 'sh', 'ص': 's', 'ض': 'd', 'ط': 't',
  'ظ': 'z', 'ع': 'a', 'غ': 'gh', 'ف': 'f', 'ق': 'q',
  'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h',
  'ة': 'a', 'و': 'o', 'ؤ': 'o', 'ي': 'i', 'ى': 'a',
  'ئ': 'i', 'ء': '',
  '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
  '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
};

export function transliterateToAscii(raw: unknown): string {
  let str = String(raw ?? '').trim();
  if (!str) return '';

  str = str.replace(/[\u064B-\u065F\u0670\u0640]/g, '');

  for (const [ar, latin] of ARABIC_WORD_MAP) {
    const re = new RegExp(`(^|[\\s\\-_.,/|+&])${ar}(?=$|[\\s\\-_.,/|+&])`, 'g');
    str = str.replace(re, `$1${latin}`);
  }

  str = str.normalize('NFKD').replace(/[\u0300-\u036f]/g, '');

  let out = '';
  for (const ch of str) {
    out += ARABIC_CHAR_MAP[ch] !== undefined ? ARABIC_CHAR_MAP[ch] : ch;
  }
  return out;
}

export function salonNameToSlug(salonName: unknown): string {
  const ascii = transliterateToAscii(salonName).toLowerCase();
  let slug = ascii
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

  if (!slug) {
    return 'my-salon';
  }
  if (slug.length < 3) {
    slug = `salon-${slug}`;
  }
  if (slug.length > 36) {
    slug = slug.slice(0, 36).replace(/-+$/g, '');
  }
  if (RESERVED_SLUGS.has(slug)) {
    slug = `${slug}-salon`;
  }
  return slug;
}

export function buildSalonDomainInfo(salonName: unknown, baseDomain = CUSTOM_DOMAIN_BASE) {
  const hasCustomName = typeof salonName === 'string' && salonName.trim().length > 0;
  const slug = salonNameToSlug(salonName);
  const hostname = `${slug}.${baseDomain}`;
  return {
    slug,
    hostname,
    url: `https://${hostname}`,
    hasCustomName,
    isDefaultFallback: !hasCustomName,
  };
}
