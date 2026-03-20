'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Link from 'next/link';

export default function ReportSuccessPage() {
  const router = useRouter();
  const [reportId, setReportId] = useState('');

  useEffect(() => {
    const id = sessionStorage.getItem('reportId');
    if (!id) {
      router.replace('/lapor');
      return;
    }
    queueMicrotask(() => {
      setReportId(id);
    });
  }, [router]);

  if (!reportId) return null;

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-2xl mx-auto px-4 py-12">
          <Card className="text-center space-y-6">
            <svg viewBox="0 0 100 100" className="w-24 h-24 mx-auto" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="45" fill="none" stroke="#16A34A" strokeWidth="2" />
              <path d="M35 50 L45 60 L65 40" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            <div>
              <h1 className="text-4xl font-bold text-success mb-2">Laporan Berhasil Dikirim!</h1>
              <p className="text-text-soft text-lg">Terima kasih telah membantu melindungi masyarakat Indonesia dari ancaman digital.</p>
            </div>

            <div className="p-6 bg-muted rounded-lg">
              <p className="text-text-soft text-sm mb-2">Nomor Referensi Laporan Anda</p>
              <p className="text-3xl font-bold text-primary">{reportId}</p>
              <p className="text-xs text-text-soft mt-2">Simpan nomor ini untuk follow-up</p>
            </div>

            <div className="space-y-3 py-6">
              <p className="text-text-main">Laporan Anda akan diproses dalam 2-3 hari kerja. Kami akan menghubungi Anda jika ada perkembangan terbaru.</p>
              <p className="text-text-soft text-sm">Jika memiliki informasi tambahan, silakan hubungi kami melalui email info@antijerat.id</p>
            </div>

            <div className="flex gap-4 pt-6">
              <Link href="/" className="flex-1">
                <Button variant="outline" size="lg" className="w-full">
                  Kembali ke Beranda
                </Button>
              </Link>
              <Link href="/edukasi" className="flex-1">
                <Button variant="primary" size="lg" className="w-full">
                  Baca Artikel
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}
