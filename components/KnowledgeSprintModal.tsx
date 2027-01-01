import React, { useState, useEffect } from 'react';
import { X, Zap, Clock, CheckCircle, Trophy, ArrowRight } from 'lucide-react';
import { motion as motionBase, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const motion = motionBase as any;

interface KnowledgeSprintModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAwardXp: (xp: number) => void;
}

const SPRINT_QUESTIONS = [
  {
    q: 'What does CPU stand for?',
    options: ['Central Processing Unit', 'Computer Personal Unit', 'Core Power Utility'],
    correct: 0,
  },
  {
    q: 'Which Python keyword defines a function?',
    options: ['func', 'def', 'define'],
    correct: 1,
  },
  {
    q: 'What is compound interest?',
    options: ['Interest only on initial money', 'Interest earned on both principal and past interest', 'A bank penalty fee'],
    correct: 1,
  },
  {
    q: 'What does HTTPS add over HTTP?',
    options: ['Faster video streaming', 'Encrypted, secure communication', 'Larger font sizes'],
    correct: 1,
  },
  {
    q: 'In Python, what does len([10, 20, 30]) return?',
    options: ['2', '3', '60'],
    correct: 1,
  },
  {
    q: 'What is diversification in investing?',
    options: ['Putting all money in one stock', 'Spreading investments to reduce risk', 'Spending cash quickly'],
    correct: 1,
  },
];

export const KnowledgeSprintModal: React.FC<KnowledgeSprintModalProps> = ({
  isOpen,
  onClose,
  onAwardXp,
}) => {
  const [timeLeft, setTimeLeft] = useState(60);
  const [index, setIndex] = useState(0);
  const [combo, setCombo] = useState(0);
  const [scoreXp, setScoreXp] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setTimeLeft(60);
    setIndex(0);
    setCombo(0);
    setScoreXp(0);
    setFinished(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || finished) return;
    if (timeLeft <= 0) {
      setFinished(true);
      if (scoreXp > 0) onAwardXp(scoreXp);
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [isOpen, timeLeft, finished, scoreXp, onAwardXp]);

  const handleAnswer = (optIdx: number) => {
    const current = SPRINT_QUESTIONS[index];
    const isCorrect = optIdx === current.correct;

    let nextXp = scoreXp;
    if (isCorrect) {
      const nextCombo = combo + 1;
      const multiplier = Math.min(3, nextCombo);
      const gained = 10 * multiplier;
      nextXp = scoreXp + gained;
      setCombo(nextCombo);
      setScoreXp(nextXp);
    } else {
      setCombo(0);
    }

    if (index + 1 >= SPRINT_QUESTIONS.length) {
      setFinished(true);
      if (nextXp > 0) {
        onAwardXp(nextXp);
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      }
    } else {
      setIndex((i) => i + 1);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[130] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 16 }}
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
            className="w-full max-w-lg bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-extrabold uppercase tracking-wider">
                  60s Knowledge Sprint
                </span>
                {combo > 1 && (
                  <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-extrabold tabular-nums">
                    {Math.min(3, combo)}x Combo
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-extrabold text-slate-700 flex items-center gap-1 tabular-nums">
                  <Clock size={14} className="text-blue-600" /> {timeLeft}s
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close sprint"
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {!finished ? (
              <div>
                <div className="text-xs font-bold text-slate-500 mb-2 tabular-nums">
                  Question {index + 1} of {SPRINT_QUESTIONS.length} • +{scoreXp} XP
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-5">
                  {SPRINT_QUESTIONS[index].q}
                </h3>
                <div className="space-y-2.5">
                  {SPRINT_QUESTIONS[index].options.map((opt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleAnswer(i)}
                      className="w-full text-left p-4 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-sm font-bold text-slate-800 flex items-center justify-between transition-colors"
                    >
                      <span>{opt}</span>
                      <ArrowRight size={15} className="text-slate-400" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <Trophy size={28} />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Sprint Complete!</h3>
                <p className="text-sm text-slate-600 mb-5">
                  You earned <strong className="text-emerald-600">+{scoreXp} XP</strong> in your active recall sprint.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-extrabold inline-flex items-center gap-2"
                >
                  <CheckCircle size={16} /> Collect XP
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
