import Link from 'next/link';
import Button from '@/components/common/Button';
import { AlertCircle, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-linear-to-br from-primary/5 to-accent/5 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-danger/20 rounded-full blur-xl" />
            <AlertCircle size={80} className="text-danger relative" />
          </div>
        </div>

        <h1 className="text-6xl font-bold text-text-main mb-2">404</h1>
        <h2 className="text-3xl font-semibold text-text-main mb-4">Halaman Tidak Ditemukan</h2>
        
        <p className="text-text-soft text-lg mb-8 max-w-md mx-auto">
          Maaf, halaman yang Anda cari tidak ada. Silakan kembali ke halaman utama atau navigasi ke halaman lain.
        </p>

        <div className="flex gap-4 justify-center">
          <Link href="/">
            <Button variant="primary" size="lg" className="gap-2">
              <Home size={20} />
              Kembali ke Beranda
            </Button>
          </Link>
          <Link href="/edukasi">
            <Button variant="outline" size="lg">
              Lihat Edukasi
            </Button>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-text-soft text-sm">
            Masih butuh bantuan? <Link href="/lapor" className="text-primary hover:underline font-semibold">Laporkan masalah</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
