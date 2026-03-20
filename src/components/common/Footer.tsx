import Link from 'next/link';
import { ShieldCheck, Mail, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck size={24} />
              <span className="text-xl font-bold">AntiJerat</span>
            </div>
            <p className="text-white/80 text-sm">
              Platform literasi digital dan pelaporan ancaman judi online dan pinjol ilegal di Indonesia.
            </p>
          </div>

          {/* Navigasi */}
          <div>
            <h4 className="font-semibold mb-4">Navigasi</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/edukasi" className="hover:text-white transition-colors">
                  Edukasi
                </Link>
              </li>
              <li>
                <Link href="/deteksi-risiko" className="hover:text-white transition-colors">
                  Deteksi Risiko
                </Link>
              </li>
              <li>
                <Link href="/simulasi" className="hover:text-white transition-colors">
                  Simulasi
                </Link>
              </li>
            </ul>
          </div>

          {/* Kategori */}
          <div>
            <h4 className="font-semibold mb-4">Artikel</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href="/edukasi?category=pinjol" className="hover:text-white transition-colors">
                  Pinjol Ilegal
                </Link>
              </li>
              <li>
                <Link href="/edukasi?category=judol" className="hover:text-white transition-colors">
                  Judi Online
                </Link>
              </li>
              <li>
                <Link href="/edukasi?category=keamanan" className="hover:text-white transition-colors">
                  Keamanan Digital
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="font-semibold mb-4">Kontak</h4>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:info@antijerat.id" className="hover:text-white transition-colors">
                  info@antijerat.id
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+6212345678" className="hover:text-white transition-colors">
                  +62 123 4567 89
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 pt-8 pb-4">
          {/* Disclaimer */}
          <p className="text-sm text-white/70 mb-4">
            <strong>Disclaimer:</strong> AntiJerat adalah platform edukasi independen yang bertujuan meningkatkan literasi digital masyarakat Indonesia. Data dan rekomendasi kami bersifat informatif. Untuk tindakan hukum, silakan hubungi otoritas terkait seperti OJK atau Kepolisian.
          </p>

          {/* Copyright */}
          <div className="text-center text-sm text-white/70">
            <p>&copy; {currentYear} AntiJerat. Semua hak dilindungi.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
