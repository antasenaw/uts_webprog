'use client';

import { useState } from 'react';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import ProgressBar from '@/components/quiz/ProgressBar';
import QuestionCard from '@/components/quiz/QuestionCard';
import { quizQuestions } from '@/data/mockData';
import { QuizAnswer } from '@/types';
import { useRouter } from 'next/navigation';

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);

  const isIdentityStep = step === 0;
  const isQuestionStep = step > 0 && step <= quizQuestions.length;

  const handleAnswerQuestion = (answer: QuizAnswer) => {
    setAnswers((prev) => {
      const existing = prev.find((a) => a.questionId === answer.questionId);
      if (existing) {
        return prev.map((a) => (a.questionId === answer.questionId ? answer : a));
      }
      return [...prev, answer];
    });
  };

  const handleNext = () => {
    if (isIdentityStep && (!name.trim() || !age.trim())) {
      alert('Nama dan umur harus diisi');
      return;
    }

    if (isQuestionStep) {
      const currentQuestion = quizQuestions[step - 1];
      if (!answers.find((a) => a.questionId === currentQuestion.id)) {
        alert('Silakan jawab pertanyaan terlebih dahulu');
        return;
      }
    }

    if (isQuestionStep && step === quizQuestions.length) {
      sessionStorage.setItem(
        'quizResult',
        JSON.stringify({
          name,
          age: parseInt(age),
          score: answers.reduce((sum, a) => sum + a.score, 0),
          maxScore: quizQuestions.length * 2,
        })
      );
      router.push('/deteksi-risiko/hasil');
      return;
    }

    setStep(step + 1);
  };

  const handlePrevious = () => {
    if (step > 0) setStep(step - 1);
  };

  const currentQuestion = isQuestionStep ? quizQuestions[step - 1] : null;
  const currentAnswer = currentQuestion ? answers.find((a) => a.questionId === currentQuestion.id) : undefined;

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-2xl mx-auto px-4 py-12">
          {!isIdentityStep && <ProgressBar current={step} total={quizQuestions.length} />}

          <Card className="mt-8">
            {isIdentityStep ? (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Sebelum Mulai</h2>
                <div>
                  <label className="block font-medium mb-2">Nama Anda</label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Nama lengkap" />
                </div>
                <div>
                  <label className="block font-medium mb-2">Umur Anda</label>
                  <input type="number" value={age} onChange={(e) => setAge(e.target.value)} className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Umur" min="1" />
                </div>
              </div>
            ) : isQuestionStep && currentQuestion ? (
              <QuestionCard question={currentQuestion} onAnswer={handleAnswerQuestion} currentAnswer={currentAnswer} />
            ) : null}

            <div className="flex gap-4 mt-8">
              {step > 0 && (
                <Button variant="outline" size="lg" onClick={handlePrevious} className="flex-1">
                  Kembali
                </Button>
              )}
              <Button variant="primary" size="lg" onClick={handleNext} className="flex-1">
                {isQuestionStep && step === quizQuestions.length ? 'Lihat Hasil' : 'Lanjut'}
              </Button>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}
