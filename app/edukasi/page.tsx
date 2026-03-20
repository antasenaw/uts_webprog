'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import Card from '@/components/common/Card';
import EmptyState from '@/components/common/EmptyState';
import { articles } from '@/data/mockData';
import { formatDate } from '@/lib/utils';
import { Search, X } from 'lucide-react';

export default function EducationPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'pinjol' | 'judol' | 'keamanan'>('all');
  const [isDismissed, setIsDismissed] = useState(false);

  const filtered = useMemo(() => {
    let result = articles;
    if (activeCategory !== 'all') {
      result = result.filter((a) => a.category === activeCategory);
    }
    if (searchQuery) {
      result = result.filter((a) => a.title.toLowerCase().includes(searchQuery.toLowerCase()) || a.excerpt.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    return result;
  }, [searchQuery, activeCategory]);

  const categories = [
    { id: 'all', label: 'Semua' },
    { id: 'pinjol', label: 'Pinjol Ilegal' },
    { id: 'judol', label: 'Judi Online' },
    { id: 'keamanan', label: 'Keamanan Digital' },
  ] as const;

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-linear-to-r from-primary to-slate-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4">Pusat Edukasi Digital</h1>
            <p className="text-xl text-slate-300">Pelajari tentang pinjol ilegal, judi online, dan keamanan digital</p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 py-12">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-soft" size={20} />
              <input
                type="text"
                placeholder="Cari artikel..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat.id ? 'bg-primary text-white' : 'bg-muted text-text-main hover:bg-gray-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          {filtered.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {filtered.map((article) => (
                <Link key={article.id} href={`/edukasi/${article.id}`}>
                  <Card className="h-full hover:shadow-lg transition-all cursor-pointer flex flex-col">
                    <div className={`w-full h-40 rounded-lg mb-4 ${article.thumbnailColor}`} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold px-2 py-1 bg-slate-900 text-primary rounded capitalize">{article.category}</span>
                        <span className="text-xs text-text-soft">{article.readTime} min</span>
                      </div>
                      <h3 className="font-semibold text-lg mb-2">{article.title}</h3>
                      <p className="text-text-soft text-sm mb-4 flex-1">{article.excerpt}</p>
                      <p className="text-xs text-text-soft">{formatDate(article.date)}</p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState message="Tidak ada artikel yang sesuai dengan pencarian Anda" />
          )}

          {/* Emergency Banner */}
          {!isDismissed && (
            <div className="fixed bottom-4 right-4 bg-danger text-white px-6 py-4 rounded-lg shadow-lg max-w-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold mb-1">Butuh Bantuan Darurat?</p>
                  <p className="text-sm">Hubungi OJK: 1500046 atau Polda terdekat</p>
                </div>
                <button onClick={() => setIsDismissed(true)} className="shrink-0">
                  <X size={20} />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
