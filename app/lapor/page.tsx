'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import Card from '@/components/common/Card';
import ReportForm, { ReportFormData } from '@/components/report/ReportForm';
import { useReports } from '@/context/ReportContext';
import { useToast } from '@/context/ToastContext';

export default function ReportPage() {
  const router = useRouter();
  const { addReport } = useReports();
  const { addToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: ReportFormData) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const reportId = `AJ-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
    
    addReport({
      reporterName: data.reporterName,
      contact: data.contact,
      isAnonymous: data.isAnonymous,
      reportType: data.reportType,
      category: data.category,
      targetValue: data.targetValue,
      description: data.description,
      evidenceFile: data.evidenceFile,
    });

    sessionStorage.setItem('reportId', reportId);
    addToast('Laporan berhasil dikirim!', 'success');
    setIsSubmitting(false);
    router.push('/lapor/sukses');
  };

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="bg-linear-to-r from-primary to-slate-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4">Laporkan Ancaman Digital</h1>
            <p className="text-xl text-slate-300">Lapor pinjol ilegal, judi online, atau penipuan digital dengan aman dan anonim</p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-4 py-12">
          <Card>
            <ReportForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
          </Card>

          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Info:</strong> Semua laporan ditangani dengan serius dan data Anda dilindungi. Anda dapat lapor secara anonim untuk keamanan tambahan.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
