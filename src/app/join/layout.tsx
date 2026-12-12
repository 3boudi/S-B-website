import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Salon DZ Tech — Digital Loyalty Registration | تسجيل بطاقة الولاء',
  description: 'Join your salon digital loyalty card program and add it directly to Google Wallet.',
  robots: { index: false, follow: false },
};

export default function JoinLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-[#f5f7f4] text-[#171a16] antialiased">
        {children}
      </body>
    </html>
  );
}
