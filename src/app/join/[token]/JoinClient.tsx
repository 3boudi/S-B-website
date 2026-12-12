'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LOYALTY_API_BASE, type PublicSalonInfo } from '@/lib/loyaltyApi';

export default function JoinClient({ joinToken }: { joinToken: string }) {
  const router = useRouter();
  const [salon, setSalon] = useState<PublicSalonInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(
          `${LOYALTY_API_BASE}/api/v1/public/salon/${encodeURIComponent(joinToken)}`
        );
        const data = await res.json();
        if (!active) return;
        if (!res.ok || !data?.salon) {
          setError('تعذر العثور على رابط الصالون — تأكد من مسح رمز QR الصحيح.');
          setSalon(null);
        } else {
          setSalon(data.salon);
        }
      } catch {
        if (active) setError('تعذر الاتصال بالخادم حالياً — تحقق من الإنترنت وحاول مجدداً.');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [joinToken]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || submitting) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch(`${LOYALTY_API_BASE}/api/v1/public/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          join_token: joinToken,
          display_name: name.trim(),
          phone: phone.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.card_token) {
        setError(
          data?.error === 'REGISTRATION_DISABLED'
            ? 'التسجيل الجديد متوقف حالياً من إدارة الصالون.'
            : data?.error === 'INVALID_INPUT'
              ? 'يرجى إدخال الاسم ورقم الهاتف الجزائري الصحيح (مثال: 0550112233).'
              : 'تعذر إتمام التسجيل — حاول مرة أخرى.'
        );
        return;
      }
      try {
        sessionStorage.setItem(
          `sdz_card_prefetch_${data.card_token}`,
          JSON.stringify({
            salon,
            card: data.card,
            google_wallet_save_url: data.google_wallet_save_url || null,
            google_wallet_available: Boolean(salon?.google_wallet_available || data.google_wallet_save_url),
            apple_wallet_status: data.apple_wallet_status || 'not_configured',
          })
        );
      } catch {}
      router.push(`/card/${encodeURIComponent(data.card_token)}`);
    } catch {
      setError('انقطع الاتصال بالإنترنت — حاول مجدداً.');
    } finally {
      setSubmitting(false);
    }
  };

  const primary = salon?.primary_color && /^#[0-9A-Fa-f]{6}$/.test(salon.primary_color) ? salon.primary_color : '#09B300';
  const secondary = salon?.secondary_color && /^#[0-9A-Fa-f]{6}$/.test(salon.secondary_color) ? salon.secondary_color : '#1B1C18';
  const lang = salon?.language || 'ar';
  const isRtl = lang === 'ar';

  return (
    <main
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-black/5 overflow-hidden">
        {/* Header Banner (Pure CSS + Inline SVG, Zero Images) */}
        <div
          className="p-6 text-white text-center relative"
          style={{ background: `linear-gradient(145deg, ${primary} 0%, ${secondary} 145%)` }}
        >
          <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="6" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <line x1="20" y1="4" x2="8.12" y2="15.88" />
              <line x1="14.47" y1="14.48" x2="20" y2="20" />
              <line x1="8.12" y1="8.12" x2="12" y2="12" />
            </svg>
          </div>
          <div className="text-xs font-bold uppercase tracking-wider opacity-90">
            {salon?.program_name || 'بطاقة الولاء الرقمية'}
          </div>
          <h1 className="text-2xl font-black mt-1">
            {loading ? '...' : salon?.salon_name || 'Salon DZ Tech'}
          </h1>
          {salon && (
            <div className="mt-3 inline-block px-3.5 py-1.5 rounded-full bg-black/25 text-xs font-bold">
              {salon.visits_required} {salon.points_label} ← {salon.reward_title}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-6">
          {loading ? (
            <div className="py-10 text-center text-sm text-gray-500 font-semibold">
              جاري تجهيز بطاقة الصالون...
            </div>
          ) : !salon ? (
            <div className="py-6 text-center">
              <p className="text-sm font-bold text-red-600">{error}</p>
            </div>
          ) : !salon.is_active || salon.allow_self_registration === false ? (
            <div className="py-6 text-center space-y-2">
              <div className="text-base font-black text-gray-900">التسجيل متوقف مؤقتاً</div>
              <p className="text-sm text-gray-600">
                أوقف صاحب الصالون التسجيل الذاتي مؤقتاً. يرجى التواصل مع الاستقبال داخل الصالون.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {salon.reward_description && (
                <div className="p-3.5 rounded-2xl bg-[#f5f8f4] border border-emerald-900/10 text-xs text-gray-700 font-semibold leading-relaxed">
                  {salon.reward_description}
                </div>
              )}

              <div>
                <label className="block text-xs font-extrabold text-gray-700 mb-1.5">
                  {isRtl ? 'الاسم الكامل' : lang === 'fr' ? 'Votre nom' : 'Full Name'}
                </label>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isRtl ? 'مثال: أمين بن علي' : 'e.g. Amine Benali'}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-gray-50 text-sm font-bold focus:outline-none focus:bg-white focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-gray-700 mb-1.5">
                  {isRtl ? 'رقم الهاتف' : lang === 'fr' ? 'Numéro de téléphone' : 'Phone Number'}
                </label>
                <input
                  type="tel"
                  required
                  maxLength={20}
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0550 11 22 33"
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-gray-50 text-sm font-bold focus:outline-none focus:bg-white focus:border-emerald-600"
                />
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-2xl text-white font-black text-sm shadow-lg transition active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                style={{ background: primary }}
              >
                {submitting
                  ? (isRtl ? 'جاري إصدار بطاقتك...' : 'Creating your card...')
                  : (isRtl ? 'إصدار بطاقة الولاء الرقمية مجاناً' : lang === 'fr' ? 'Obtenir ma carte digitale' : 'Get My Digital Loyalty Card')}
              </button>

              <p className="text-[11px] text-center text-gray-500 font-semibold leading-relaxed">
                {isRtl
                  ? 'بدون تحميل أي تطبيق — يمكنك حفظ البطاقة مباشرة في Google Wallet أو على شاشة هاتفك.'
                  : 'No app download required — save directly to Google Wallet or your phone home screen.'}
              </p>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
