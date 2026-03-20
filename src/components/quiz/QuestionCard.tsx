'use client';

import { QuizQuestion, QuizAnswer } from '@/types';

interface QuestionCardProps {
  question: QuizQuestion;
  onAnswer: (answer: QuizAnswer) => void;
  currentAnswer?: QuizAnswer;
}

export default function QuestionCard({ question, onAnswer, currentAnswer }: QuestionCardProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-text-main">{question.question}</h2>

      <div className="space-y-3">
        {question.options.map((option) => (
          <button
            key={option.score}
            onClick={() => onAnswer({ questionId: question.id, score: option.score })}
            className={`
              w-full p-4 rounded-lg border-2 text-left transition-all
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary
              ${
                currentAnswer?.score === option.score
                  ? 'border-primary bg-blue-50'
                  : 'border-border hover:border-primary'
              }
            `}
          >
            <p className="font-medium text-text-main">{option.label}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
