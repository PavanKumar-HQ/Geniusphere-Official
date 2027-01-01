import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight, ChevronLeft, Play, Pause, RefreshCw,
  CheckCircle2, Info, Menu, X, Brain, Lightbulb, Award, Zap, AlertTriangle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { LAB_CONFIGS } from './LabData';
import { TEACHING_LAB_CONFIGS } from './TeachingLabData';
import { STUDENT_LAB_CONFIGS } from './StudentLabData';
import { LabAnimationPlayer } from './LabAnimationPlayer';
import { useGamification } from '../../hooks/useGamification';

const ALL_LAB_CONFIGS = { ...LAB_CONFIGS, ...TEACHING_LAB_CONFIGS, ...STUDENT_LAB_CONFIGS };

interface UniversalLabProps {
  simulationId: string;
  onClose: () => void;
}

export const UniversalLab: React.FC<UniversalLabProps> = ({ simulationId, onClose }) => {
  const config = ALL_LAB_CONFIGS[simulationId];
  const { awardPoints } = useGamification();

  const [selectedModuleId, setSelectedModuleId] = useState<string>(config?.modules?.[0]?.id || '');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [miniSimChoice, setMiniSimChoice] = useState<string | null>(null);
  const [quizChoice, setQuizChoice] = useState<string | null>(null);
  const [earnedBadges, setEarnedBadges] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('gs_universal_badges');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  if (!config) {
    return (
      <div className="fixed inset-0 z-[1001] bg-gradient-to-br from-sky-50 via-white to-emerald-50 text-slate-900 flex items-center justify-center flex-col p-6 text-center">
        <AlertTriangle size={44} className="text-amber-500 mb-3" />
        <h2 className="text-2xl font-extrabold mb-2">Lab Not Found</h2>
        <p className="text-slate-600 text-sm mb-6">Simulation ID: {simulationId}</p>
        <button
          type="button"
          onClick={onClose}
          className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-colors"
        >
          Back to Labs
        </button>
      </div>
    );
  }

  const currentModule = config.modules.find((m) => m.id === selectedModuleId) || config.modules[0];
  const totalSteps = currentModule.animationSteps.length;
  const hasBadge = earnedBadges.includes(currentModule.badge);

  useEffect(() => {
    setCurrentStep(0);
    setIsPlaying(false);
    setMiniSimChoice(null);
    setQuizChoice(null);
  }, [selectedModuleId]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < totalSteps - 1) return prev + 1;
        setIsPlaying(false);
        return prev;
      });
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying, totalSteps]);

  const handleCompleteBadge = () => {
    if (!hasBadge) {
      const next = [...earnedBadges, currentModule.badge];
      setEarnedBadges(next);
      localStorage.setItem('gs_universal_badges', JSON.stringify(next));
      awardPoints(25);
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.65 } });
    }
  };

  const selectedMiniOption = currentModule.miniSim?.options.find((o) => o.id === miniSimChoice);
  const isQuizCorrect = quizChoice && quizChoice === currentModule.quiz?.correctAnswer;

  return (
    <div className="fixed inset-0 z-[1001] bg-gradient-to-br from-sky-50 via-white to-emerald-50 text-slate-900 flex flex-col">
      {/* Sticky Light Liquid Glass Top Bar */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-xl border-b border-slate-200/80 px-4 md:px-6 py-3 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          {config.modules.length > 1 && (
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 shrink-0"
              aria-label="Open modules menu"
            >
              <Menu size={20} />
            </button>
          )}
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <Zap size={18} />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm md:text-base font-extrabold text-slate-900 truncate">{config.title}</h1>
            <p className="text-xs text-slate-500 truncate">{currentModule.title}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-full bg-white hover:bg-red-50 text-slate-700 hover:text-red-600 border border-slate-200 shadow-sm text-xs font-extrabold flex items-center gap-1.5 shrink-0 transition-colors"
        >
          <X size={15} />
          <span>Exit Lab</span>
        </button>
      </header>

      <div className="flex-1 flex min-h-0 relative">
        {/* Desktop Sidebar (when multiple modules exist) */}
        {config.modules.length > 1 && (
          <aside className="hidden lg:flex lg:w-72 shrink-0 flex-col border-r border-slate-200/80 bg-white/70 backdrop-blur-md p-4 overflow-y-auto">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-2 mb-3">
              Lab Modules ({config.modules.length})
            </div>
            <div className="space-y-2">
              {config.modules.map((mod) => {
                const active = mod.id === currentModule.id;
                const done = earnedBadges.includes(mod.badge);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedModuleId(mod.id)}
                    className={`w-full text-left p-3 rounded-2xl border transition-all flex items-center justify-between gap-2 ${
                      active
                        ? 'bg-blue-50 border-blue-300 text-blue-700 shadow-sm'
                        : 'bg-white/80 border-slate-200/70 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-sm font-bold leading-snug">{mod.title}</span>
                    {done ? (
                      <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                    ) : (
                      <ChevronRight size={16} className="shrink-0 opacity-60" />
                    )}
                  </button>
                );
              })}
            </div>
          </aside>
        )}

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm lg:hidden flex"
              onClick={() => setIsSidebarOpen(false)}
            >
              <motion.div
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                onClick={(e) => e.stopPropagation()}
                className="w-72 max-w-[85vw] h-full bg-white border-r border-slate-200 p-4 overflow-y-auto shadow-2xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Modules</span>
                  <button type="button" onClick={() => setIsSidebarOpen(false)} className="p-1.5 rounded-lg bg-slate-100">
                    <X size={18} />
                  </button>
                </div>
                <div className="space-y-2">
                  {config.modules.map((mod) => (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => {
                        setSelectedModuleId(mod.id);
                        setIsSidebarOpen(false);
                      }}
                      className={`w-full text-left p-3 rounded-2xl border text-sm font-bold ${
                        mod.id === currentModule.id ? 'bg-blue-50 border-blue-300 text-blue-700' : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      {mod.title}
                    </button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Workspace */}
        <main className="flex-1 min-w-0 overflow-y-auto p-4 md:p-8 pb-24">
          <div className="max-w-5xl mx-auto space-y-5">
            {/* Title & Kid-Friendly Analogy */}
            <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-5 md:p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  Interactive Simulation
                </span>
                {hasBadge && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                    <Award size={14} /> Badge: {currentModule.badge}
                  </span>
                )}
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">{currentModule.title}</h2>
              <p className="text-slate-600 text-sm md:text-base mb-4">{currentModule.description}</p>
              <div className="bg-amber-50/80 border border-amber-200/80 rounded-2xl p-4 text-sm text-slate-800">
                <span className="font-extrabold text-amber-800 mr-1.5">Simple Analogy:</span>
                {currentModule.analogy}
              </div>
            </div>

            {/* Visual Stage + Step Controls */}
            <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-4 md:p-6 shadow-sm space-y-4">
              <div className="relative w-full min-h-[260px] sm:aspect-video bg-slate-950 rounded-2xl border border-slate-200 overflow-hidden shadow-md">
                <LabAnimationPlayer module={currentModule} currentStep={currentStep} isPlaying={isPlaying} />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setCurrentStep(0);
                    }}
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
                    aria-label="Reset simulation"
                  >
                    <RefreshCw size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold flex items-center gap-2 shadow-sm"
                  >
                    {isPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
                    {isPlaying ? 'Pause' : 'Play Sim'}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
                    disabled={currentStep === 0}
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700"
                    aria-label="Previous step"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <span className="text-xs font-bold text-slate-600 tabular-nums px-2">
                    Step {currentStep + 1} / {totalSteps}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentStep((s) => Math.min(totalSteps - 1, s + 1))}
                    disabled={currentStep >= totalSteps - 1}
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700"
                    aria-label="Next step"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>

              <div className="bg-sky-50/70 border border-sky-200/80 rounded-2xl p-4 flex items-start gap-3">
                <Info size={18} className="text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-blue-700 mb-0.5">
                    {currentModule.animationSteps[currentStep]?.label}
                  </div>
                  <p className="text-sm text-slate-700">{currentModule.animationSteps[currentStep]?.text}</p>
                </div>
              </div>
            </div>

            {/* Key Concepts + Mini-Challenge + Quiz */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-5 shadow-sm space-y-4">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <Brain size={16} className="text-blue-600" /> Key Concepts
                </h3>
                <div className="space-y-2.5">
                  {currentModule.keyPoints.map((pt, i) => (
                    <div key={i} className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                      <div className="text-xs font-extrabold uppercase text-slate-900">{pt.title}</div>
                      <div className="text-xs text-slate-600 mt-0.5">{pt.description}</div>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/70">
                  <div className="text-xs font-extrabold uppercase text-amber-800 flex items-center gap-1.5 mb-1">
                    <Lightbulb size={14} /> Did You Know?
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{currentModule.funFact}</p>
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-5 shadow-sm space-y-4 flex flex-col justify-between">
                <div className="space-y-4">
                  {currentModule.miniSim && (
                    <div>
                      <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 mb-2">
                        Quick Decision Lab
                      </h3>
                      <p className="text-sm text-slate-700 mb-3">{currentModule.miniSim.description}</p>
                      <div className="space-y-2">
                        {currentModule.miniSim.options.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setMiniSimChoice(opt.id)}
                            className={`w-full text-left p-3 rounded-xl border text-xs font-bold transition-all ${
                              miniSimChoice === opt.id
                                ? opt.isCorrect
                                  ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                                  : 'bg-red-50 border-red-400 text-red-900'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {opt.text}
                          </button>
                        ))}
                      </div>
                      {selectedMiniOption && (
                        <p className={`mt-2 text-xs font-semibold p-2.5 rounded-xl ${
                          selectedMiniOption.isCorrect ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'
                        }`}>
                          {selectedMiniOption.isCorrect ? currentModule.miniSim.feedback.correct : currentModule.miniSim.feedback.incorrect}
                        </p>
                      )}
                    </div>
                  )}

                  {currentModule.quiz && (
                    <div className="pt-2 border-t border-slate-200">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                        Knowledge Check
                      </h3>
                      <p className="text-sm font-bold text-slate-900 mb-2.5">{currentModule.quiz.question}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {currentModule.quiz.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setQuizChoice(opt)}
                            className={`p-2.5 rounded-xl border text-xs font-bold text-left transition-all ${
                              quizChoice === opt
                                ? opt === currentModule.quiz.correctAnswer
                                  ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                                  : 'bg-red-50 border-red-400 text-red-900'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      {isQuizCorrect && (
                        <p className="mt-2 text-xs font-semibold text-emerald-700">
                          {currentModule.quiz.explanation}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleCompleteBadge}
                  disabled={hasBadge}
                  className={`w-full py-3.5 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all ${
                    hasBadge
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 cursor-default'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20'
                  }`}
                >
                  <Award size={18} />
                  {hasBadge ? `Badge Unlocked: ${currentModule.badge}` : `Complete Lab & Earn "${currentModule.badge}" (+25 XP)`}
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
