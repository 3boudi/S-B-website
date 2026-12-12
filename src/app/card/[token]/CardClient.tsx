'use client';

import React, { useEffect, useState, useCallback } from 'react';
import QRCode from 'qrcode';
import { LOYALTY_API_BASE, type PublicCardInfo, type PublicSalonInfo } from '@/lib/loyaltyApi';

interface CardBundle {
  salon: PublicSalonInfo;
  card: PublicCardInfo;
  google_wallet_save_url: string | null;
  google_wallet_available: boolean;
  apple_wallet_status: string;
}

export default function CardClient({ cardToken }: { cardToken: string }) {
  const [bundle, setBundle] = useState<CardBundle | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [offlineFallback, setOfflineFallback] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const renderQr = useCallback(async (payload: string) => {
    try {
      const url = await QRCode.toDataURL(payload, {
        errorCorrectionLevel: 'M',
        width: 280,
        margin: 2,
        color: { dark: '#111827', light: '#FFFFFF' },
      });
      setQrDataUrl(url);
    } catch {}
  }, []);

  const fetchCard = useCallback(async () => {
    setLoading(true);
    setError('');
    setOfflineFallback(false);
    const cacheKey = `sdz_card_cache_${cardToken}`;
    const prefetchKey = `sdz_card_prefetch_${cardToken}`;

    try {
      const prefetched = sessionStorage.getItem(prefetchKey);
      if (prefetched) {
        sessionStorage.removeItem(prefetchKey);
        const parsed = JSON.parse(prefetched) as CardBundle;
        if (parsed?.card && parsed?.salon) {
          setBundle(parsed);
          localStorage.setItem(cacheKey, JSON.stringify(parsed));
          if (parsed.card.qr_payload) await renderQr(parsed.card.qr_payload);
        }
      }
    } catch {}

    try {
      const res = await fetch(
        `${LOYALTY_API_BASE}/api/v1/public/card/${encodeURIComponent(cardToken)}`,
        { cache: 'no-store' }
      );
      const data = await res.json();
      if (!res.ok || !data?.card || !data?.salon) {
        setError('لم يتم العثور على هذه البطاقة أو تم إلغاؤها.');
        setLoading(false);
        return;
      }
      const next: CardBundle = {
        salon: data.salon,
        card: data.card,
        google_wallet_save_url: data.google_wallet_save_url || null,
        google_wallet_available: Boolean(data.google_wallet_available),
        apple_wallet_status: data.apple_wallet_status || 'not_configured',
      };
      setBundle(next);
      try {
        localStorage.setItem(cacheKey, JSON.stringify(next));
      } catch {}
      if (next.card.qr_payload) await renderQr(next.card.qr_payload);
    } catch {
      try {
        const cached = localStorage.getItem(cacheKey);
        if (cached) {
          const parsed = JSON.parse(cached) as CardBundle;
          setBundle(parsed);
          setOfflineFallback(true);
          if (parsed.card?.qr_payload) await renderQr(parsed.card.qr_payload);
        } else {
          setError('تعذر الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً.');
        }
      } catch {
        setError('تعذر الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً.');
      }
    } finally {
      setLoading(false);
    }
  }, [cardToken, renderQr]);

  useEffect(() => {
    fetchCard();
  }, [fetchCard]);

  if (loading && !bundle) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4">
        <div className="text-sm font-bold text-gray-500">جاري تحميل بطاقة الولاء...</div>
      </main>
    );
  }

  if (!bundle) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-sm w-full bg-white rounded-3xl p-6 text-center shadow-lg border border-black/5">
          <div className="text-base font-black text-red-600 mb-2">{error || 'البطاقة غير متاحة'}</div>
          <button
            type="button"
            onClick={fetchCard}
            className="mt-3 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold"
          >
            إعادة المحاولة
          </button>
        </div>
      </main>
    );
  }

  const { salon, card, google_wallet_save_url: saveUrl } = bundle;
  const primary = /^#[0-9A-Fa-f]{6}$/.test(salon.primary_color || '') ? salon.primary_color : '#09B300';
  const secondary = /^#[0-9A-Fa-f]{6}$/.test(salon.secondary_color || '') ? salon.secondary_color : '#1B1C18';
  const lang = salon.language || 'ar';
  const isRtl = lang === 'ar';
  const required = Math.max(1, Number(salon.visits_required) || 6);
  const current = Math.max(0, Number(card.current_visits) || 0);
  const progressPct = Math.min(100, Math.round((Math.min(current, required) / required) * 100));
  const rewardReady = Number(card.rewards_available) > 0;
  const maxStamps = Math.min(required, 10);

  return (
    <main dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col items-center justify-center p-4 gap-4">
      {offlineFallback && (
        <div className="max-w-md w-full px-4 py-2 rounded-2xl bg-amber-100 text-amber-900 text-xs font-bold text-center">
          وضع عدم الاتصال — يمكنك عرض رمز QR للمسح داخل الصالون، وسيتحدّث الرصيد عند عودة الإنترنت.
        </div>
      )}

      {/* Live Digital Loyalty Card (Zero External Images) */}
      <div
        className="w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-black/10 bg-white"
      >
        <div
          className="p-6 text-white relative"
          style={{ background: `linear-gradient(145deg, ${primary} 0%, ${secondary} 145%)` }}
        >
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="6" cy="6" r="3" />
                  <circle cx="6" cy="18" r="3" />
                  <line x1="20" y1="4" x2="8.12" y2="15.88" />
                  <line x1="14.47" y1="14.48" x2="20" y2="20" />
                  <line x1="8.12" y1="8.12" x2="12" y2="12" />
                </svg>
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold opacity-85 truncate">{salon.program_name}</div>
                <h1 className="text-xl font-black truncate">{salon.salon_name}</h1>
              </div>
            </div>
            <button
              type="button"
              onClick={fetchCard}
              className="px-3 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-[11px] font-extrabold cursor-pointer"
            >
              {isRtl ? 'تحديث' : 'Refresh'}
            </button>
          </div>

          <div className="flex items-baseline justify-between mb-2">
            <span className="text-xs font-bold opacity-90">{salon.points_label}</span>
            <span className="text-3xl font-black">
              {current} <span className="text-base opacity-80">/ {required}</span>
            </span>
          </div>

          <div className="h-2.5 rounded-full bg-white/20 overflow-hidden mb-4">
            <div className="h-full bg-white rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
          </div>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {Array.from({ length: maxStamps }).map((_, idx) => {
              const filled = idx < current;
              return (
                <div
                  key={idx}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black border border-white/35"
                  style={{
                    background: filled ? '#ffffff' : 'rgba(255,255,255,0.16)',
                    color: filled ? primary : 'rgba(255,255,255,0.75)',
                  }}
                >
                  {filled ? '✓' : idx + 1}
                </div>
              );
            })}
            {required > 10 && <span className="text-xs font-bold self-center opacity-85">+{required - 10}</span>}
          </div>

          <div className="p-3.5 rounded-2xl bg-black/25 border border-white/20">
            <div className="text-[11px] font-bold opacity-85">
              {rewardReady ? salon.reward_ready_text : (isRtl ? 'المكافأة القادمة' : 'Next Reward')}
            </div>
            <div className="text-base font-black mt-0.5">{salon.reward_title}</div>
          </div>
        </div>

        {/* Customer QR Section (Zero PII — Opaque SDZ1 Token) */}
        <div className="p-6 text-center bg-white">
          <div className="text-xs font-bold text-gray-500">{isRtl ? 'صاحب البطاقة' : 'Member'}</div>
          <div className="text-lg font-black text-gray-900">{card.display_name}</div>
          <div className="text-xs font-mono font-bold text-gray-500 mt-0.5">{card.membership_code}</div>

          {card.status !== 'active' ? (
            <div className="my-5 p-4 rounded-2xl bg-red-50 text-red-700 text-xs font-extrabold">
              هذه البطاقة موقوفة حالياً — يرجى مراجعة الصالون.
            </div>
          ) : (
            <div className="my-4 inline-flex flex-col items-center p-3.5 rounded-2xl border-2 border-dashed border-gray-200 bg-white">
              {qrDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={qrDataUrl} alt="Customer Loyalty QR" className="w-52 h-52 block" />
              ) : (
                <div className="w-52 h-52 flex items-center justify-center text-xs text-gray-400">QR...</div>
              )}
              <span className="text-[11px] font-bold text-gray-500 mt-2">
                {isRtl ? 'أظهر هذا الرمز للحلاق عند كل زيارة' : 'Show this QR code to your barber on each visit'}
              </span>
            </div>
          )}

          {/* Wallet Buttons */}
          <div className="space-y-2.5 mt-2">
            {saveUrl ? (
              <a
                href={saveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-2xl bg-[#1f1f1f] hover:bg-black text-white font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-md transition"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="5" width="20" height="14" rx="3" fill="#4285F4" />
                  <path d="M2 10h20v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-6z" fill="#34A853" />
                  <path d="M2 13h20v3a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-3z" fill="#FBBC05" />
                  <path d="M14 14h8v2a3 3 0 0 1-3 3h-5v-5z" fill="#EA4335" />
                </svg>
                <span>{isRtl ? 'إضافة إلى Google Wallet' : 'Add to Google Wallet'}</span>
              </a>
            ) : (
              <div className="p-3 rounded-2xl bg-gray-100 text-gray-600 text-xs font-bold">
                {isRtl
                  ? 'بطاقتك الرقمية جاهزة للاستخدام المباشر الآن — احفظ هذه الصفحة على الشاشة الرئيسية لهاتفك.'
                  : 'Your digital card is ready now — save this page to your phone Home Screen.'}
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                if (typeof navigator !== 'undefined' && navigator.clipboard) {
                  navigator.clipboard.writeText(window.location.href).then(() => {
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  });
                }
              }}
              className="w-full py-3 px-4 rounded-2xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-800 font-bold text-xs cursor-pointer"
            >
              {copied
                ? (isRtl ? 'تم نسخ رابط بطاقتك ✓' : 'Card link copied ✓')
                : (isRtl ? 'نسخ رابط بطاقتي (للحفظ على iPhone / المتصفح)' : 'Copy My Card Link (Save on iPhone / Browser)')}
            </button>

            <div className="pt-1 text-[11px] font-bold text-gray-400">
              Apple Wallet — {isRtl ? 'قريباً (غير مفعّل حالياً)' : 'Coming Soon'}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
