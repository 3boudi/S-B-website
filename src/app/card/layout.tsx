import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Salon DZ Tech — Digital Loyalty Card | بطاقة الولاء الرقمية',
  description: 'Your live salon digital loyalty card with QR code and Google Wallet support.',
  robots: { index: false, follow: false },
};

export default function CardLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-[#f4f7f3] text-[#171a16] antialiased">
        {children}
      </body>
    </html>
  );
}
