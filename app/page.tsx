'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import { ShieldAlert, TrendingUp, FileText, AlertCircle } from 'lucide-react';
import { articles, dashboardStats } from '@/data/mockData';
import { formatDate } from '@/lib/utils';

export default function Home() {
  const [counts, setCounts] = useState({ articles: 0, reports: 0, tests: 0, verified: 0 });

  useEffect(() => {
    const targets = { articles: dashboardStats.activeArticles, reports: dashboardStats.totalReports, tests: dashboardStats.totalRiskTests, verified: dashboardStats.verifiedReports };
    const duration = 2000;
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setCounts({ articles: Math.floor(targets.articles * progress), reports: Math.floor(targets.reports * progress), tests: Math.floor(targets.tests * progress), verified: Math.floor(targets.verified * progress) });
      if (progress === 1) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: ShieldAlert, title: 'Deteksi Risiko', description: 'Tes interaktif untuk mengetahui tingkat risiko Anda', href: '/deteksi-risiko' },
    { icon: FileText, title: 'Lapor Aktivitas', description: 'Laporkan ancaman dengan aman dan anonim', href: '/lapor' },
    { icon: TrendingUp, title: 'Simulasi Hutang', description: 'Simulasikan dampak finansial pinjol dan judi', href: '/simulasi' },
    { icon: AlertCircle, title: 'Edukasi Digital', description: 'Pelajari tips keamanan digital', href: '/edukasi' },
  ];

  const latestArticles = articles.slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-gradient-to-r from-primary to-slate-900 text-white py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-5xl font-bold mb-6">Jangan Sampai Terjerat Pinjol Ilegal & Judi Online</h1>
                <p className="text-xl text-slate-300 mb-8">AntiJerat membantu Anda mengenali risiko digital dan melaporkan ancaman dengan aman.</p>
                <div className="flex gap-4">
                  <Link href="/deteksi-risiko"><Button variant="primary" size="lg" className="bg-[#0a0a0a] text-primary">Cek Risiko Saya</Button></Link>
                  <Link href="/lapor"><Button variant="danger" size="lg">Laporkan Sekarang</Button></Link>
                </div>
              </div>
              <div className="flex justify-center">
                <svg viewBox="0 0 200 240" className="w-64 h-80 animate-pulse" xmlns="http://www.w3.org/2000/svg">
                  <path d="M100 20 L160 50 L160 120 C160 180 100 220 100 220 C100 220 40 180 40 120 L40 50 Z" fill="none" stroke="white" strokeWidth="2" />
                  <circle cx="100" cy="110" r="35" fill="none" stroke="white" strokeWidth="2" />
                  <path d="M90 110 L98 118 L115 100" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12">Fitur Unggulan</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {features.map((feature) => { const Icon = feature.icon; return (
                <Link key={feature.href} href={feature.href}>
                  <Card className="h-full hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer">
                    <Icon size={24} className="text-primary mb-3" />
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-text-soft text-sm">{feature.description}</p>
                  </Card>
                </Link>
              ); })}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-r from-primary to-slate-900">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12">Dampak AntiJerat</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="text-center"><p className="text-4xl font-bold text-primary">{counts.articles}+</p><p className="text-text-soft text-sm mt-2">Artikel Edukatif</p></Card>
              <Card className="text-center"><p className="text-4xl font-bold text-danger">{counts.reports}+</p><p className="text-text-soft text-sm mt-2">Laporan Diterima</p></Card>
              <Card className="text-center"><p className="text-4xl font-bold text-accent">{counts.tests}+</p><p className="text-text-soft text-sm mt-2">Tes Risiko</p></Card>
              <Card className="text-center"><p className="text-4xl font-bold text-success">{counts.verified}+</p><p className="text-text-soft text-sm mt-2">Terverifikasi</p></Card>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12">Artikel Terbaru</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {latestArticles.map((article) => (
                <Link key={article.id} href={`/edukasi/${article.id}`}>
                  <Card className="h-full hover:shadow-lg transition-all cursor-pointer flex flex-col">
                    <div className={`w-full h-40 rounded-lg mb-4 ${article.thumbnailColor}`} />
                    <div className="flex-1">
                      <div className="flex gap-2 mb-2 items-center"><span className="text-xs font-semibold px-2 py-1 bg-slate-900 text-primary rounded">{article.category}</span><span className="text-xs text-text-soft">{article.readTime} min</span></div>
                      <h3 className="font-semibold text-lg mb-2">{article.title}</h3>
                      <p className="text-text-soft text-sm mb-4">{article.excerpt}</p>
                      <p className="text-xs text-text-soft">{formatDate(article.date)}</p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
            <div className="text-center"><Link href="/edukasi"><Button variant="outline" size="lg">Lihat Semua Artikel</Button></Link></div>
          </div>
        </section>

        <section id="tentang" className="py-20 bg-gradient-to-r from-primary to-slate-900 scroll-mt-16">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-8">Tentang AntiJerat</h2>
            <Card className="space-y-6">
              <p className="text-lg leading-relaxed">AntiJerat adalah platform independen untuk meningkatkan literasi digital masyarakat Indonesia, melindungi dari pinjol ilegal dan judi online.</p>
              <ul className="space-y-3">
                <li className="flex gap-3"><span className="text-primary font-bold">✓</span><span>Mengenali ciri-ciri pinjol ilegal</span></li>
                <li className="flex gap-3"><span className="text-primary font-bold">✓</span><span>Memahami bahaya judi online</span></li>
                <li className="flex gap-3"><span className="text-primary font-bold">✓</span><span>Melaporkan aktivitas mencurigakan</span></li>
                <li className="flex gap-3"><span className="text-primary font-bold">✓</span><span>Melindungi data pribadi</span></li>
              </ul>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
