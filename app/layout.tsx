import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { ToastProvider } from '@/context/ToastContext';
import { ReportProvider } from '@/context/ReportContext';
import Toast from '@/components/common/Toast';
import ScrollToTop from '@/components/common/ScrollToTop';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'AntiJerat - Platform Literasi Digital',
  description:
    'Platform edukasi digital, deteksi risiko, dan pelaporan pinjol ilegal dan judi online di Indonesia',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-surface text-text-main antialiased">
        <AuthProvider>
          <ReportProvider>
            <ToastProvider>
              <ScrollToTop />
              <Toast />
              {children}
            </ToastProvider>
          </ReportProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
