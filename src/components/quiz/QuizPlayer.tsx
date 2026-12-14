'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { QuizQuestion } from '@/types';
import { Locale } from '@/lib/constants';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Award,
  Sparkles,
  AlertCircle
} from 'lucide-react';

interface QuizPlayerProps {
  questions: QuizQuestion[];
  topicTitle?: string;
}

export function QuizPlayer({ questions, topicTitle = 'Umumiy Harbiy-Texnik Test' }: QuizPlayerProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations('quiz');

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showExplanation, setShowExplanation] = useState<Record<number, boolean>>({});
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = questions[currentIndex];
  const total = questions.length;

  const currentQuestionText = currentQ.question[locale] || currentQ.question.uz;
  const currentOptions = currentQ.options[locale] || currentQ.options.uz;
  const currentExplanation = currentQ.explanation[locale] || currentQ.explanation.uz;

  const handleSelectOption = (optionIndex: number) => {
    if (selectedAnswers[currentIndex] !== undefined) return; // already answered
    setSelectedAnswers((prev) => ({ ...prev, [currentIndex]: optionIndex }));
    setShowExplanation((prev) => ({ ...prev, [currentIndex]: true }));
  };

  const handleNext = () => {
    if (currentIndex < total - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setShowExplanation({});
    setIsFinished(false);
  };

  // Calculate score
  const correctCount = Object.entries(selectedAnswers).reduce((acc, [idx, ans]) => {
    const qIndex = parseInt(idx, 10);
    return ans === questions[qIndex].correctAnswerIndex ? acc + 1 : acc;
  }, 0);

  const scorePercent = Math.round((correctCount / total) * 100);

  if (isFinished) {
    return (
      <div className="max-w-2xl mx-auto p-8 rounded-3xl border border-white/10 bg-deep-blue/80 shadow-2xl text-center space-y-6 animate-in zoom-in-95 duration-200">
        <Sparkles className="w-16 h-16 text-gold mx-auto" />

        <div className="space-y-2">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
            {t('resultTitle')}
          </h2>
          <p className="text-sm text-gray-300">
            Siz {topicTitle} bo'yicha barcha savollarga javob berib bo'ldingiz!
          </p>
        </div>

        {/* Score Box */}
        <div className="p-6 rounded-2xl border border-gold/30 bg-gold/5 max-w-sm mx-auto space-y-2">
          <div className="text-4xl sm:text-5xl font-extrabold font-heading text-gradient-gold">
            {scorePercent}%
          </div>
          <div className="text-xs font-mono uppercase tracking-wider text-gray-300">
            {t('score', { score: correctCount, total })}
          </div>
        </div>

        <div className="text-xs text-gray-400 max-w-md mx-auto">
          {scorePercent >= 80 ? (
            <span className="text-emerald-400 font-semibold">
              A'lo natija! Siz harbiy-texnik bilimlar bo'yicha yuqori malakani namoyon etdingiz.
            </span>
          ) : scorePercent >= 60 ? (
            <span className="text-sky-400 font-semibold">
              Yaxshi natija! O'rganishni davom ettiring va darslarni takrorlang.
            </span>
          ) : (
            <span className="text-amber-400 font-semibold">
              Qoniqarli. CHQBT ta'lim markazi darslarini qayta o'qib chiqishni tavsiya qilamiz.
            </span>
          )}
        </div>

        <div className="pt-4 flex justify-center">
          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gold hover:bg-gold-light text-midnight font-bold text-sm uppercase tracking-wider shadow-lg shadow-gold/20 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t('retry')}</span>
          </button>
        </div>
      </div>
    );
  }

  const selectedAnswer = selectedAnswers[currentIndex];
  const hasAnswered = selectedAnswer !== undefined;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top Header & Progress */}
      <div className="flex items-center justify-between text-xs text-gray-400">
        <span className="font-bold text-gold uppercase tracking-wider">
          {topicTitle}
        </span>
        <span className="font-mono">
          {t('question', { current: currentIndex + 1, total })}
        </span>
      </div>

      {/* Progress Line */}
      <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-gold to-gold-light transition-all duration-300 rounded-full"
          style={{ width: `${((currentIndex + 1) / total) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="p-6 sm:p-8 rounded-3xl border border-white/10 bg-deep-blue/80 shadow-2xl space-y-6">
        <h2 className="font-heading text-lg sm:text-xl font-bold text-white leading-snug">
          {currentQuestionText}
        </h2>

        {/* Options List */}
        <div className="space-y-3">
          {currentOptions.map((opt, optIndex) => {
            const isChosen = selectedAnswer === optIndex;
            const isCorrect = optIndex === currentQ.correctAnswerIndex;

            let buttonStyle = 'border-white/10 bg-midnight/60 text-gray-200 hover:bg-midnight hover:border-white/20';

            if (hasAnswered) {
              if (isCorrect) {
                buttonStyle = 'border-emerald-500 bg-emerald-500/20 text-emerald-300 font-bold';
              } else if (isChosen && !isCorrect) {
                buttonStyle = 'border-rose-500 bg-rose-500/20 text-rose-300 font-bold';
              } else {
                buttonStyle = 'border-white/5 bg-midnight/30 text-gray-500 opacity-60';
              }
            }

            return (
              <button
                key={optIndex}
                disabled={hasAnswered}
                onClick={() => handleSelectOption(optIndex)}
                className={`w-full p-4 rounded-2xl border text-left text-sm font-medium transition-all flex items-center justify-between ${buttonStyle}`}
              >
                <span>{opt}</span>
                {hasAnswered && isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                )}
                {hasAnswered && isChosen && !isCorrect && (
                  <XCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation Box upon answering */}
        {hasAnswered && (
          <div className="p-4 rounded-xl border border-white/10 bg-midnight/80 space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center gap-1.5 text-xs font-bold text-gold">
              <AlertCircle className="w-4 h-4" />
              <span>{t('explanation')}</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              {currentExplanation}
            </p>
          </div>
        )}

        {/* Navigation Controls */}
        <div className="pt-4 border-t border-white/5 flex items-center justify-between">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-gray-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('prevQuestion')}</span>
          </button>

          <button
            onClick={handleNext}
            disabled={!hasAnswered}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-gold-light text-midnight font-bold text-xs uppercase tracking-wider disabled:opacity-40 disabled:pointer-events-none shadow-lg shadow-gold/20 transition-all"
          >
            <span>{currentIndex < total - 1 ? t('nextQuestion') : t('finishQuiz')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
