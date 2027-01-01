import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, CheckCircle2, Play, Pause, RotateCcw, Menu, X,
  ChevronRight, Lightbulb, Award, ShieldCheck, AlertTriangle, Lock
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { AI_MODULES } from './constants';
import { AIModule, ModuleCategory } from './types';
import { useGamification } from '../../hooks/useGamification';

const CATEGORY_STYLES: Record<ModuleCategory, string> = {
  [ModuleCategory.SECURITY]: 'bg-rose-50 text-rose-700 border-rose-200',
  [ModuleCategory.PRACTICAL]: 'bg-sky-50 text-sky-700 border-sky-200',
  [ModuleCategory.ETHICS]: 'bg-amber-50 text-amber-700 border-amber-200',
  [ModuleCategory.PRIVACY]: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const App: React.FC<{ onClose?: () => void }> = ({ onClose }) => {
  const [activeModuleId, setActiveModuleId] = useState<string>(AI_MODULES[0].id);
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [enabledDefenses, setEnabledDefenses] = useState<Record<number, boolean>>({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('gs_ai_lab_completed');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const { awardPoints } = useGamification();

  const activeModule: AIModule = AI_MODULES.find((m) => m.id === activeModuleId) || AI_MODULES[0];
  const activeDefenseCount = activeModule.defense.filter((_, idx) => enabledDefenses[idx]).length;
  const allDefensesEnabled = activeDefenseCount === activeModule.defense.length;
  const isCompleted = completedIds.includes(activeModule.id);

  useEffect(() => {
    if (!isSimulating) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => {
        if (prev < activeModule.flow.length - 1) return prev + 1;
        setIsSimulating(false);
        return prev;
      });
    }, 1100);
    return () => clearInterval(timer);
  }, [isSimulating, activeModule.flow.length]);

  const handleSelectModule = (id: string) => {
    setActiveModuleId(id);
    setIsSimulating(false);
    setActiveStep(0);
    setEnabledDefenses({});
    setIsSidebarOpen(false);
  };

  const handleRunSimulation = () => {
    if (isSimulating) {
      setIsSimulating(false);
      return;
    }
    setActiveStep(0);
    setIsSimulating(true);
  };

  const handleReset = () => {
    setIsSimulating(false);
    setActiveStep(0);
    setEnabledDefenses({});
  };

  const handleToggleDefense = (idx: number) => {
    setEnabledDefenses((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCompleteModule = () => {
    if (!isCompleted) {
      const next = [...completedIds, activeModule.id];
      setCompletedIds(next);
      localStorage.setItem('gs_ai_lab_completed', JSON.stringify(next));
      awardPoints(25);
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.65 } });
    }
  };

  const handleExit = () => {
    if (onClose) onClose();
    else window.history.back();
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-sky-50 via-white to-emerald-50 text-slate-900 flex flex-col">
      {/* Unified Light Liquid Glass Top Bar */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-xl border-b border-slate-200/80 px-4 md:px-6 py-3 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 shrink-0"
            aria-label="Open modules menu"
          >
            <Menu size={20} />
          </button>
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <Shield size={18} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-sm md:text-base font-extrabold text-slate-900 truncate">
                AI Safety &amp; Security Lab
              </h1>
              <span className="hidden sm:inline-flex text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                {completedIds.length}/{AI_MODULES.length} Completed
              </span>
            </div>
            <p className="text-xs text-slate-500 truncate">{activeModule.title}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleExit}
          className="px-4 py-2 rounded-full bg-white hover:bg-red-50 text-slate-700 hover:text-red-600 border border-slate-200 shadow-sm text-xs font-extrabold flex items-center gap-1.5 shrink-0 transition-colors"
        >
          <X size={15} />
          <span>Exit Lab</span>
        </button>
      </header>

      <div className="flex-1 flex min-h-0 relative">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:w-72 shrink-0 flex-col border-r border-slate-200/80 bg-white/70 backdrop-blur-md p-4 overflow-y-auto">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-2 mb-3">
            Lab Modules ({AI_MODULES.length})
          </div>
          <div className="space-y-2">
            {AI_MODULES.map((mod) => {
              const active = mod.id === activeModule.id;
              const done = completedIds.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleSelectModule(mod.id)}
                  className={`w-full text-left p-3 rounded-2xl border transition-all flex items-start justify-between gap-2 ${
                    active
                      ? 'bg-blue-50/90 border-blue-300 shadow-sm'
                      : 'bg-white/80 border-slate-200/70 hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0">
                    <div className={`text-sm font-bold leading-snug ${active ? 'text-blue-700' : 'text-slate-800'}`}>
                      {mod.title}
                    </div>
                    <span className={`inline-block mt-1.5 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border ${CATEGORY_STYLES[mod.category]}`}>
                      {mod.category}
                    </span>
                  </div>
                  {done ? (
                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <ChevronRight size={16} className={`shrink-0 mt-0.5 ${active ? 'text-blue-600' : 'text-slate-400'}`} />
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Mobile / Tablet Drawer */}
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
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Lab Modules ({AI_MODULES.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsSidebarOpen(false)}
                    className="p-1.5 rounded-lg bg-slate-100 text-slate-600"
                    aria-label="Close modules menu"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="space-y-2">
                  {AI_MODULES.map((mod) => {
                    const active = mod.id === activeModule.id;
                    const done = completedIds.includes(mod.id);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => handleSelectModule(mod.id)}
                        className={`w-full text-left p-3 rounded-2xl border transition-all flex items-start justify-between gap-2 ${
                          active
                            ? 'bg-blue-50 border-blue-300'
                            : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <div>
                          <div className={`text-sm font-bold ${active ? 'text-blue-700' : 'text-slate-800'}`}>
                            {mod.title}
                          </div>
                          <span className={`inline-block mt-1 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${CATEGORY_STYLES[mod.category]}`}>
                            {mod.category}
                          </span>
                        </div>
                        {done && <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Interactive Lab Workspace */}
        <main className="flex-1 min-w-0 overflow-y-auto p-4 md:p-8 pb-24">
          <div className="max-w-4xl mx-auto space-y-5">
            {/* Scenario & Mission Card */}
            <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-5 md:p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className={`text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border ${CATEGORY_STYLES[activeModule.category]}`}>
                  {activeModule.category} Lab
                </span>
                {isCompleted && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                    <Award size={14} /> Completed (+25 XP)
                  </span>
                )}
              </div>

              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
                {activeModule.title}
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-4">
                {activeModule.scenario}
              </p>

              <div className="bg-sky-50/80 border border-sky-200/80 rounded-2xl p-4">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-sky-700 mb-1">
                  Your Mission
                </div>
                <p className="text-slate-800 text-sm font-semibold">{activeModule.task}</p>
              </div>
            </div>

            {/* Interactive Simulation Stage */}
            <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-5 md:p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">Interactive Simulation</h3>
                  <p className="text-xs text-slate-500">
                    Run the simulation and toggle defense rules below to protect the AI system.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <RotateCcw size={14} /> Reset
                  </button>
                  <button
                    type="button"
                    onClick={handleRunSimulation}
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold flex items-center gap-2 shadow-md shadow-blue-500/20 transition-colors"
                  >
                    {isSimulating ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                    {isSimulating ? 'Pause' : 'Run Simulation'}
                  </button>
                </div>
              </div>

              {/* Visual Status Banner */}
              <div className={`rounded-2xl p-4 mb-5 border flex items-center justify-between gap-3 ${
                allDefensesEnabled
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}>
                <div className="flex items-center gap-3">
                  {allDefensesEnabled ? (
                    <ShieldCheck size={22} className="text-emerald-600 shrink-0" />
                  ) : (
                    <AlertTriangle size={22} className="text-amber-600 shrink-0" />
                  )}
                  <div>
                    <div className="text-sm font-extrabold">
                      {allDefensesEnabled
                        ? 'System Protected! All defenses are active.'
                        : `${activeDefenseCount} of ${activeModule.defense.length} defenses enabled`}
                    </div>
                    <div className="text-xs opacity-80">
                      {allDefensesEnabled
                        ? 'The AI guardrail safely intercepted and neutralized the issue.'
                        : 'Enable all defense protocols below to secure this AI model.'}
                    </div>
                  </div>
                </div>
                <Lock size={18} className={allDefensesEnabled ? 'text-emerald-600 shrink-0' : 'text-amber-500 shrink-0'} />
              </div>

              {/* Step-by-Step Pipeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {activeModule.flow.map((stepText, idx) => {
                  const isCurrent = idx === activeStep;
                  const isDone = idx < activeStep || (!isSimulating && activeStep === activeModule.flow.length - 1);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setIsSimulating(false);
                        setActiveStep(idx);
                      }}
                      className={`text-left p-3.5 rounded-2xl border transition-all ${
                        isCurrent
                          ? 'bg-blue-50 border-blue-400 shadow-sm'
                          : isDone
                            ? 'bg-emerald-50/70 border-emerald-200'
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className={`text-[10px] font-extrabold uppercase tracking-wider ${
                          isCurrent ? 'text-blue-700' : isDone ? 'text-emerald-700' : 'text-slate-400'
                        }`}>
                          Step {idx + 1}
                        </span>
                        {isDone && <CheckCircle2 size={14} className="text-emerald-600" />}
                      </div>
                      <p className="text-xs font-semibold text-slate-800 leading-snug">{stepText}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom 2-Column Interactive Controls & Knowledge */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Interactive Defense Checklist */}
              <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-5 shadow-sm">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 mb-3 flex items-center gap-2">
                  <ShieldCheck size={16} className="text-emerald-600" /> Apply Defense Protocols
                </h3>
                <div className="space-y-2.5">
                  {activeModule.defense.map((rule, idx) => {
                    const checked = Boolean(enabledDefenses[idx]);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleToggleDefense(idx)}
                        className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                          checked
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span className="text-sm font-semibold">{rule}</span>
                        <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 ${
                          checked ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-300 text-slate-600'
                        }`}>
                          {checked ? 'Active' : 'Enable'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Did You Know + Complete XP Button */}
              <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-5 shadow-sm flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 mb-3 flex items-center gap-2">
                    <Lightbulb size={16} className="text-amber-500" /> Did You Know?
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed bg-amber-50/70 border border-amber-200/70 rounded-2xl p-4">
                    {activeModule.didYouKnow || 'AI safety combines clear rules, human review, and smart testing.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCompleteModule}
                  disabled={isCompleted}
                  className={`w-full py-3.5 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all ${
                    isCompleted
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 cursor-default'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20'
                  }`}
                >
                  <Award size={18} />
                  {isCompleted ? 'Module Completed (+25 XP Earned)' : 'Complete Module (+25 XP)'}
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
