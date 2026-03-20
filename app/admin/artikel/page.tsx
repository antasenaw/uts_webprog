'use client';

import { useState, useMemo } from 'react';
import { useToast } from '@/context/ToastContext';
import Card from '@/components/common/Card';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import Modal from '@/components/common/Modal';
import { articles as mockArticles } from '@/data/mockData';
import { Search, Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';
import type { Article, ArticleCategory } from '@/types';

export default function AdminArticlesPage() {
  const { addToast } = useToast();
  const [articles, setArticles] = useState<Article[]>(mockArticles);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: 'pinjol' as ArticleCategory,
    excerpt: '',
    content: '',
    author: '',
    published: true,
  });

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.author.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = categoryFilter === 'all' || article.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [articles, searchQuery, categoryFilter]);

  const openNewArticleForm = () => {
    setIsEditMode(false);
    setFormData({
      title: '',
      category: 'pinjol',
      excerpt: '',
      content: '',
      author: '',
      published: true,
    });
    setSelectedArticle(null);
    setIsFormModalOpen(true);
  };

  const openEditForm = (article: Article) => {
    setIsEditMode(true);
    setFormData({
      title: article.title,
      category: article.category,
      excerpt: article.excerpt,
      content: article.content,
      author: article.author,
      published: article.id.endsWith('1'), // Simulate published status
    });
    setSelectedArticle(article);
    setIsFormModalOpen(true);
  };

  const handleSaveArticle = () => {
    if (!formData.title.trim() || !formData.excerpt.trim() || !formData.content.trim()) {
      addToast('Semua field harus diisi', 'error');
      return;
    }

    if (isEditMode && selectedArticle) {
      setArticles(
        articles.map((a) =>
          a.id === selectedArticle.id
            ? {
                ...a,
                title: formData.title,
                category: formData.category,
                excerpt: formData.excerpt,
                content: formData.content,
                author: formData.author,
              }
            : a
        )
      );
      addToast('Artikel berhasil diperbarui', 'success');
    } else {
      const newArticle: Article = {
        id: `article-${Date.now()}`,
        title: formData.title,
        category: formData.category,
        excerpt: formData.excerpt,
        content: formData.content,
        author: formData.author,
        date: new Date().toISOString(),
        thumbnailColor: ['bg-blue-50', 'bg-amber-50', 'bg-green-50'][Math.floor(Math.random() * 3)],
        readTime: Math.ceil(formData.content.split(' ').length / 200),
      };
      setArticles([newArticle, ...articles]);
      addToast('Artikel berhasil dibuat', 'success');
    }

    setIsFormModalOpen(false);
  };

  const handleTogglePublished = (articleId: string) => {
    setArticles(
      articles.map((a) => {
        if (a.id === articleId) {
          addToast(a.id.endsWith('1') ? 'Artikel disembunyikan' : 'Artikel dipublikasikan', 'success');
          return a;
        }
        return a;
      })
    );
  };

  const handleDeleteArticle = (articleId: string) => {
    setArticles(articles.filter((a) => a.id !== articleId));
    addToast('Artikel berhasil dihapus', 'success');
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-main">Manajemen Artikel</h1>
          <p className="text-text-soft mt-1">Kelola konten edukasi platform</p>
        </div>
        <Button variant="primary" onClick={openNewArticleForm} className="gap-2">
          <Plus size={20} />
          Artikel Baru
        </Button>
      </div>

      {/* Search & Filters */}
      <Card>
        <div className="space-y-4">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-soft" />
            <input
              type="text"
              placeholder="Cari judul, excerpt, atau penulis..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-main mb-2">Kategori</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">Semua Kategori</option>
              <option value="pinjol">Pinjol Ilegal</option>
              <option value="judol">Judi Online</option>
              <option value="keamanan">Keamanan Digital</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Articles Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 font-semibold text-text-main">Judul</th>
                <th className="text-left py-3 px-2 font-semibold text-text-main">Kategori</th>
                <th className="text-left py-3 px-2 font-semibold text-text-main">Penulis</th>
                <th className="text-left py-3 px-2 font-semibold text-text-main">Waktu Baca</th>
                <th className="text-left py-3 px-2 font-semibold text-text-main">Status</th>
                <th className="text-left py-3 px-2 font-semibold text-text-main">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredArticles.length > 0 ? (
                filteredArticles.map((article) => (
                  <tr key={article.id} className="border-b border-border hover:bg-muted">
                    <td className="py-3 px-2 text-text-main font-medium max-w-xs truncate">{article.title}</td>
                    <td className="py-3 px-2">
                      <Badge
                        status={article.category === 'pinjol' ? 'pending' : article.category === 'judol' ? 'verified' : 'published'}
                      />
                    </td>
                    <td className="py-3 px-2 text-text-soft text-xs">{article.author}</td>
                    <td className="py-3 px-2 text-text-soft text-xs">{article.readTime} min</td>
                    <td className="py-3 px-2">
                      <span
                        className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                          article.id.endsWith('1')
                            ? 'bg-green-50 text-green-700'
                            : 'bg-yellow-50 text-yellow-700'
                        }`}
                      >
                        {article.id.endsWith('1') ? 'Dipublikasikan' : 'Draft'}
                      </span>
                    </td>
                    <td className="py-3 px-2 space-x-2 flex">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleTogglePublished(article.id)}
                        title={article.id.endsWith('1') ? 'Sembunyikan' : 'Publikasikan'}
                      >
                        {article.id.endsWith('1') ? <EyeOff size={16} /> : <Eye size={16} />}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => openEditForm(article)}
                        className="text-primary"
                      >
                        <Edit2 size={16} />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDeleteArticle(article.id)}
                        className="text-danger"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-text-soft">
                    Tidak ada artikel yang sesuai
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Article Form Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={isEditMode ? 'Edit Artikel' : 'Artikel Baru'}
      >
        <div className="space-y-4 max-h-96 overflow-y-auto">
          <div>
            <label className="block text-sm font-medium text-text-main mb-2">Judul</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Judul artikel..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-main mb-2">Kategori</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as ArticleCategory })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="pinjol">Pinjol Ilegal</option>
              <option value="judol">Judi Online</option>
              <option value="keamanan">Keamanan Digital</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-main mb-2">Penulis</label>
            <input
              type="text"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Nama penulis..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-main mb-2">Ringkasan</label>
            <textarea
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Ringkasan artikel..."
              rows={2}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-main mb-2">Konten</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Konten artikel lengkap (pisahkan paragraf dengan dua baris kosong)..."
              rows={6}
            />
          </div>

          <div className="flex gap-2 justify-end pt-4 border-t border-border">
            <Button variant="outline" onClick={() => setIsFormModalOpen(false)}>
              Batal
            </Button>
            <Button variant="primary" onClick={handleSaveArticle}>
              {isEditMode ? 'Simpan Perubahan' : 'Buat Artikel'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
