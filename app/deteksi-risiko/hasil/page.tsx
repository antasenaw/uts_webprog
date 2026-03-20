'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import ResultCard from '@/components/quiz/ResultCard';
import { RiskResult } from '@/types';
import Link from 'next/link';
import { calculateRiskLevel } from '@/lib/utils';
import { riskRecommendations } from '@/data/mockData';

export default function QuizResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<RiskResult | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('quizResult');
    if (!stored) {
      router.replace('/deteksi-risiko');
      return;
    }

    const parsed = JSON.parse(stored);
    const level = calculateRiskLevel(parsed.score);
    
    queueMicrotask(() => {
      const newResult: RiskResult = {
        ...parsed,
        level,
        recommendations: riskRecommendations[level],
      };
      setResult(newResult);
    });
  }, [router]);

  if (!result) return null;

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-2xl mx-auto px-4 py-12">
          <Card>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2">Hasil Tes Risiko Anda, {result.name}</h1>
              <p className="text-text-soft">Umur: {result.age} tahun</p>
            </div>

            <ResultCard score={result.score} maxScore={result.maxScore} level={result.level} />

            {result.recommendations.length > 0 && (
              <div className="mt-12 pt-8 border-t border-border">
                <h2 className="text-2xl font-bold mb-6">Rekomendasi untuk Anda</h2>
                <div className="space-y-4">
                  {result.recommendations.map((rec, idx) => (
                    <div key={idx} className="flex gap-3 p-4 bg-muted rounded-lg">
                      <span className="text-primary font-bold shrink-0">✓</span>
                      <p className="text-text-main">{rec}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-4 mt-12">
              <Link href="/deteksi-risiko" className="flex-1">
                <Button variant="outline" size="lg" className="w-full">
                  Ulangi Tes
                </Button>
              </Link>
              <Link href="/edukasi" className="flex-1">
                <Button variant="primary" size="lg" className="w-full">
                  Pelajari Lebih Lanjut
                </Button>
              </Link>
              <Link href="/lapor" className="flex-1">
                <Button variant="danger" size="lg" className="w-full">
                  Laporkan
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
