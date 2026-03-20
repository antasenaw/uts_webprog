import { notFound } from 'next/navigation';
import { articles } from '@/data/mockData';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import Card from '@/components/common/Card';
import Link from 'next/link';
import { Share2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default async function ArticleDetail({ params }: { params: { id: string } }) {
  const article = articles.find((a) => a.id === params.id);
  if (!article) notFound();

  const related = articles.filter((a) => a.category === article.category && a.id !== article.id).slice(0, 2);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className={`w-full h-80 rounded-lg mb-8 ${article.thumbnailColor}`} />

          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-sm font-semibold px-3 py-1 bg-blue-100 text-primary rounded capitalize">{article.category}</span>
              <p className="text-sm text-text-soft mt-3">{formatDate(article.date)} • {article.readTime} min baca</p>
            </div>
            <CopyLinkButton />
          </div>

          <h1 className="text-4xl font-bold mb-8 text-text-main">{article.title}</h1>

          <Card className="prose prose-sm max-w-none mb-12">
            {article.content.split('\n\n').map((para, idx) => (
              <p key={idx} className="text-text-main leading-relaxed mb-4">{para}</p>
            ))}
          </Card>

          {related.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Artikel Terkait</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {related.map((art) => (
                  <Link key={art.id} href={`/edukasi/${art.id}`}>
                    <Card className="h-full hover:shadow-lg transition-all cursor-pointer">
                      <div className={`w-full h-32 rounded-lg mb-3 ${art.thumbnailColor}`} />
                      <h3 className="font-semibold mb-2">{art.title}</h3>
                      <p className="text-text-soft text-sm">{art.excerpt}</p>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

function CopyLinkButton() {
  const handleCopy = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      alert('Link disalin!');
    }
  };

  return (
    <button onClick={handleCopy} className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-primary rounded-lg hover:bg-blue-100 transition-colors">
      <Share2 size={18} />
      Salin
    </button>
  );
}
