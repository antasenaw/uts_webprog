'use client';

import { useState, useMemo } from 'react';
import { useToast } from '@/context/ToastContext';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Modal from '@/components/common/Modal';
import { quizQuestions as mockQuestions } from '@/data/mockData';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import type { QuizQuestion } from '@/types';

export default function AdminQuizPage() {
  const { addToast } = useToast();
  const [questions, setQuestions] = useState<QuizQuestion[]>(mockQuestions);
  const [selectedQuestion, setSelectedQuestion] = useState<QuizQuestion | null>(null);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [formData, setFormData] = useState({
    question: '',
    category: 'pinjol' as 'pinjol' | 'judol',
    weight: 2,
    options: [
      { label: '', score: 0 },
      { label: '', score: 0 },
      { label: '', score: 0 },
    ],
  });

  const totalScore = useMemo(() => {
    return questions.reduce((sum, q) => sum + q.weight, 0);
  }, [questions]);

  const openNewQuestionForm = () => {
    setIsEditMode(false);
    setFormData({
      question: '',
      category: 'pinjol',
      weight: 2,
      options: [
        { label: '', score: 0 },
        { label: '', score: 0 },
        { label: '', score: 0 },
      ],
    });
    setSelectedQuestion(null);
    setIsFormModalOpen(true);
  };

  const openEditForm = (question: QuizQuestion) => {
    setIsEditMode(true);
    setFormData({
      question: question.question,
      category: question.category,
      weight: question.weight,
      options: [...question.options],
    });
    setSelectedQuestion(question);
    setIsFormModalOpen(true);
  };

  const handleSaveQuestion = () => {
    if (!formData.question.trim()) {
      addToast('Pertanyaan harus diisi', 'error');
      return;
    }

    if (formData.options.some((o) => !o.label.trim())) {
      addToast('Semua opsi harus diisi', 'error');
      return;
    }

    if (isEditMode && selectedQuestion) {
      setQuestions(
        questions.map((q) =>
          q.id === selectedQuestion.id
            ? {
                ...q,
                question: formData.question,
                category: formData.category,
                weight: formData.weight,
                options: formData.options,
              }
            : q
        )
      );
      addToast('Pertanyaan berhasil diperbarui', 'success');
    } else {
      const newQuestion: QuizQuestion = {
        id: `q${questions.length + 1}`,
        question: formData.question,
        category: formData.category,
        weight: formData.weight,
        options: formData.options,
      };
      setQuestions([...questions, newQuestion]);
      addToast('Pertanyaan berhasil ditambahkan', 'success');
    }

    setIsFormModalOpen(false);
  };

  const handleDeleteQuestion = (questionId: string) => {
    if (questions.length <= 1) {
      addToast('Minimal harus ada 1 pertanyaan', 'error');
      return;
    }
    setQuestions(questions.filter((q) => q.id !== questionId));
    addToast('Pertanyaan berhasil dihapus', 'success');
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-main">Manajemen Kuis</h1>
          <p className="text-text-soft mt-1">Kelola pertanyaan deteksi risiko</p>
        </div>
        <Button variant="primary" onClick={openNewQuestionForm} className="gap-2">
          <Plus size={20} />
          Pertanyaan Baru
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="text-center">
            <p className="text-text-soft text-sm">Total Pertanyaan</p>
            <p className="text-4xl font-bold text-primary mt-2">{questions.length}</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-text-soft text-sm">Total Skor Maksimal</p>
            <p className="text-4xl font-bold text-success mt-2">{totalScore}</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-text-soft text-sm">Rata-rata Skor per Pertanyaan</p>
            <p className="text-4xl font-bold text-accent mt-2">
              {questions.length > 0 ? (totalScore / questions.length).toFixed(1) : 0}
            </p>
          </div>
        </Card>
      </div>

      {/* Questions List */}
      <Card>
        <div className="space-y-4">
          {questions.length > 0 ? (
            questions.map((question, idx) => (
              <div key={question.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
                        #{idx + 1}
                      </span>
                      <span className="text-xs text-text-soft capitalize">{question.category}</span>
                      <span className="text-xs font-semibold text-accent bg-accent/10 px-2 py-1 rounded">
                        Weight: {question.weight}
                      </span>
                    </div>
                    <p className="text-text-main font-medium mb-3">{question.question}</p>
                    <div className="space-y-2">
                      {question.options.map((option, optIdx) => (
                        <div key={optIdx} className="flex items-center gap-2 text-sm text-text-soft">
                          <span className="text-primary font-semibold">{String.fromCharCode(65 + optIdx)}.</span>
                          <span>{option.label}</span>
                          <span className="ml-auto text-xs font-semibold text-success bg-success/10 px-2 py-1 rounded">
                            +{option.score}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="shrink-0 flex gap-2">
                    <Button size="sm" variant="ghost" onClick={() => openEditForm(question)} className="text-primary">
                      <Edit2 size={16} />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDeleteQuestion(question.id)}
                      className="text-danger"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-8 text-center text-text-soft">Belum ada pertanyaan</div>
          )}
        </div>
      </Card>

      {/* Question Form Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={isEditMode ? 'Edit Pertanyaan' : 'Pertanyaan Baru'}
      >
        <div className="space-y-4 max-h-96 overflow-y-auto">
          <div>
            <label className="block text-sm font-medium text-text-main mb-2">Pertanyaan</label>
            <textarea
              value={formData.question}
              onChange={(e) => setFormData({ ...formData, question: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Pertanyaan kuis..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-main mb-2">Kategori</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as 'pinjol' | 'judol' })}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="pinjol">Pinjol</option>
                <option value="judol">Judol</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-main mb-2">Weight (Bobot)</label>
              <input
                type="number"
                min="1"
                max="5"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: parseInt(e.target.value) || 1 })}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-main mb-2">Opsi Jawaban</label>
            <div className="space-y-3">
              {formData.options.map((option, idx) => (
                <div key={idx} className="flex gap-2">
                  <span className="font-semibold text-primary py-2 px-3 bg-primary/10 rounded text-sm min-w-fit">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <input
                    type="text"
                    value={option.label}
                    onChange={(e) => {
                      const newOptions = [...formData.options];
                      newOptions[idx].label = e.target.value;
                      setFormData({ ...formData, options: newOptions });
                    }}
                    className="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                    placeholder="Teks opsi..."
                  />
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={option.score}
                    onChange={(e) => {
                      const newOptions = [...formData.options];
                      newOptions[idx].score = parseInt(e.target.value) || 0;
                      setFormData({ ...formData, options: newOptions });
                    }}
                    className="w-16 px-2 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                    placeholder="Poin"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-4 border-t border-border">
            <Button variant="outline" onClick={() => setIsFormModalOpen(false)}>
              Batal
            </Button>
            <Button variant="primary" onClick={handleSaveQuestion}>
              {isEditMode ? 'Simpan Perubahan' : 'Tambah Pertanyaan'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
