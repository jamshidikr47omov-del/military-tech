import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MILITARY TECHNOLOGY — Zamonaviy Harbiy Texnologiyalar Platformasi',
  description: 'Harbiy ta\'lim, CHQBT, talabalar va mutaxassislar uchun professional harbiy-texnologik ta\'lim portali',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" className="dark">
      <body className="min-h-screen bg-midnight font-sans antialiased text-white">
        {children}
      </body>
    </html>
  );
}
