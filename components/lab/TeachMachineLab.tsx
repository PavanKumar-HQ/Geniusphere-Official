import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, RotateCcw, Play, Pause, CheckCircle2, AlertTriangle, Sparkles,
  Search, Sliders, Award, ChevronLeft, ChevronRight, HelpCircle, Info, Menu,
  PanelLeftClose, PanelLeftOpen
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  ALL_FEATURES,
  ALL_LABELS,
  ANIMAL_FEATURE_LABELS,
  TEACH_MACHINE_QUIZ,
  TEST_ANIMALS,
  TRAINING_ANIMALS,
  predictExample,
  trainClassifier,
  type AnimalExample,
  type AnimalLabel,
  type TrainedModel,
} from '../../utils/teachMachineClassifier';
import { AnimalIllustration, ModuleSpecificStage } from './TeachMachineArtwork';
import { useGamification } from '../../hooks/useGamification';

interface TeachMachineLabProps {
  onClose?: () => void;
}

const STEPS = [
  { id: 'explore', num: 1, title: 'Explore Problem' },
  { id: 'train', num: 2, title: 'Train Classifier' },
  { id: 'test', num: 3, title: 'Test Unseen' },
  { id: 'investigate', num: 4, title: 'Investigate Errors' },
  { id: 'improve', num: 5, title: 'Improve Data' },
  { id: 'assess', num: 6, title: 'Assessment' },
] as const;

const SIDEBAR_MODULES = [
  { id: 'm1-explore', title: 'Explore: Cat, Dog & Bird', step: 0 },
  { id: 'm2-label-train', title: 'Label & Train Basics', step: 1 },
  { id: 'm3-test-ginger', title: 'Test Unseen: Ginger (Cat)', step: 2, testId: 'test-ginger-cat' },
  { id: 'm4-test-buddy', title: 'Test Unseen: Buddy (Dog)', step: 2, testId: 'test-lab-dog' },
  { id: 'm5-test-chirpy', title: 'Test Unseen: Chirpy (Bird)', step: 2, testId: 'test-sparrow-bird' },
  { id: 'm6-investigate-fenn', title: 'Investigate: Fenn Error', step: 3, testId: 'test-fenn-dog' },
  { id: 'm7-improve-husky', title: 'Fix Data: Add Husky & Retrain', step: 4, testId: 'test-fenn-dog' },
  { id: 'm8-edge-penguin', title: 'Edge Case: Pingu (Penguin)', step: 2, testId: 'test-penguin-bird' },
  { id: 'm9-mislabel-test', title: 'Label-Flip Experiment', step: 1 },
  { id: 'm10-assessment', title: 'Final Mastery Assessment (5 Qs)', step: 5 },
] as const;

const COMPLETION_KEY = 'teach-the-machine:lab-01';

export const TeachMachineLab: React.FC<TeachMachineLabProps> = ({ onClose }) => {
  const { awardPoints } = useGamification();
  const [stepIdx, setStepIdx] = useState(0);
  const [activeSidebarId, setActiveSidebarId] = useState<string>(SIDEBAR_MODULES[0].id);
  const [visitedSidebarIds, setVisitedSidebarIds] = useState<string[]>([SIDEBAR_MODULES[0].id]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Training examples state
  const [trainingExamples, setTrainingExamples] = useState<AnimalExample[]>(() =>
    TRAINING_ANIMALS.map((a) => ({ ...a, features: { ...a.features } }))
  );
  const [trainedModel, setTrainedModel] = useState<TrainedModel>(() => trainClassifier([]));
  const [hasTrainedOnce, setHasTrainedOnce] = useState(false);
  const [isTrainingPulse, setIsTrainingPulse] = useState(false);
  const [simStep, setSimStep] = useState(0);
  const [isSimPlaying, setIsSimPlaying] = useState(false);

  // Testing state
  const [selectedTestId, setSelectedTestId] = useState<string>(TEST_ANIMALS[0].id);
  const [investigationClueOpen, setInvestigationClueOpen] = useState(false);

  // Quiz state (5 questions)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [completed, setCompleted] = useState<boolean>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('gs_studio_completed') || '[]');
      return Array.isArray(saved) && saved.includes(COMPLETION_KEY);
    } catch {
      return false;
    }
  });

  const selectedCount = useMemo(
    () => trainingExamples.filter((ex) => ex.selectedForTraining && ex.userLabel !== null).length,
    [trainingExamples]
  );

  const labelCounts = useMemo(() => {
    const counts: Record<AnimalLabel, number> = { cat: 0, dog: 0, bird: 0 };
    for (const ex of trainingExamples) {
      if (ex.selectedForTraining && ex.userLabel) counts[ex.userLabel] += 1;
    }
    return counts;
  }, [trainingExamples]);

  const activeTestAnimal = useMemo(
    () => TEST_ANIMALS.find((t) => t.id === selectedTestId) || TEST_ANIMALS[0],
    [selectedTestId]
  );

  const prediction = useMemo(
    () => predictExample(trainedModel, activeTestAnimal),
    [trainedModel, activeTestAnimal]
  );

  const fennTestAnimal = useMemo(
    () => TEST_ANIMALS.find((t) => t.id === 'test-fenn-dog') || TEST_ANIMALS[3],
    []
  );
  const fennPrediction = useMemo(
    () => predictExample(trainedModel, fennTestAnimal),
    [trainedModel, fennTestAnimal]
  );

  const isDirtySinceTrain = useMemo(() => {
    if (!hasTrainedOnce) return true;
    const currentIds = trainingExamples
      .filter((e) => e.selectedForTraining && e.userLabel !== null)
      .map((e) => `${e.id}:${e.userLabel}`)
      .join('|');
    const trainedSignature = trainedModel.trainingIds
      .map((id) => {
        const found = trainingExamples.find((e) => e.id === id);
        return `${id}:${found?.userLabel ?? ''}`;
      })
      .join('|');
    return currentIds !== trainedSignature;
  }, [hasTrainedOnce, trainingExamples, trainedModel]);

  const handleToggleSelect = (id: string) => {
    setTrainingExamples((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, selectedForTraining: !ex.selectedForTraining } : ex))
    );
  };

  const handleChangeLabel = (id: string, label: AnimalLabel) => {
    setTrainingExamples((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, userLabel: label } : ex))
    );
  };

  useEffect(() => {
    if (!isSimPlaying) return;
    const timer = setInterval(() => {
      setSimStep((prev) => {
        if (prev < 4) return prev + 1;
        setIsSimPlaying(false);
        return prev;
      });
    }, 2000);
    return () => clearInterval(timer);
  }, [isSimPlaying]);

  const handleTrain = () => {
    setIsTrainingPulse(true);
    const nextModel = trainClassifier(trainingExamples);
    setTrainedModel(nextModel);
    setHasTrainedOnce(true);
    setSimStep(0);
    setIsSimPlaying(true);
    setTimeout(() => setIsTrainingPulse(false), 450);
  };

  const handleReset = () => {
    setTrainingExamples(TRAINING_ANIMALS.map((a) => ({ ...a, features: { ...a.features } })));
    setTrainedModel(trainClassifier([]));
    setHasTrainedOnce(false);
    setSimStep(0);
    setIsSimPlaying(false);
    setSelectedTestId(TEST_ANIMALS[0].id);
    setInvestigationClueOpen(false);
    setQuizAnswers({});
    setStepIdx(0);
  };

  const answeredCount = Object.keys(quizAnswers).length;
  const quizScore = TEACH_MACHINE_QUIZ.reduce(
    (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  const handleCompleteLab = () => {
    if (!completed) {
      try {
        const saved = JSON.parse(localStorage.getItem('gs_studio_completed') || '[]');
        const next = Array.isArray(saved) ? Array.from(new Set([...saved, COMPLETION_KEY])) : [COMPLETION_KEY];
        localStorage.setItem('gs_studio_completed', JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      awardPoints(50);
      setCompleted(true);
      confetti({ particleCount: 75, spread: 65, origin: { y: 0.65 } });
    }
  };

  const renderTrainingCards = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
      {trainingExamples.map((animal) => {
        const activeFeatures = ALL_FEATURES.filter((f) => animal.features[f]);
        const isMislabelled = animal.userLabel !== animal.trueLabel;
        return (
          <div
            key={animal.id}
            className={`rounded-2xl border p-4 transition-all flex flex-col justify-between gap-3 ${
              animal.selectedForTraining
                ? 'bg-white border-teal-600 shadow-sm ring-1 ring-teal-100'
                : 'bg-[#F5F1EA] border-stone-300/80 opacity-85'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-2xl bg-[#FAF7F2] border border-stone-200 flex items-center justify-center shrink-0">
                  <AnimalIllustration variant={animal.artVariant} className="w-14 h-14" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">{animal.name}</h3>
                  <p className="text-xs text-slate-600">{animal.subtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleToggleSelect(animal.id)}
                aria-pressed={animal.selectedForTraining}
                className={`px-3 py-1.5 rounded-full text-xs font-extrabold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                  animal.selectedForTraining
                    ? 'bg-teal-700 text-white border-teal-700 hover:bg-teal-800'
                    : 'bg-white text-slate-700 border-stone-300 hover:bg-stone-100'
                }`}
              >
                {animal.selectedForTraining ? 'Selected ✓' : 'Include'}
              </button>
            </div>

            {/* Visible Features */}
            <div className="flex flex-wrap gap-1.5">
              {activeFeatures.map((f) => (
                <span
                  key={f}
                  className="px-2 py-0.5 rounded-md bg-stone-100 border border-stone-200 text-[11px] font-bold text-slate-700"
                >
                  {ANIMAL_FEATURE_LABELS[f]}
                </span>
              ))}
            </div>

            {/* Label Selector */}
            <div className="pt-2 border-t border-stone-200/80 flex items-center justify-between gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Label:
              </span>
              <div className="flex items-center gap-1" role="group" aria-label={`Label for ${animal.name}`}>
                {ALL_LABELS.map((lbl) => {
                  const active = animal.userLabel === lbl;
                  return (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => handleChangeLabel(animal.id, lbl)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-extrabold capitalize border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                        active
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-white text-slate-700 border-stone-300 hover:bg-stone-100'
                      }`}
                    >
                      {lbl}
                    </button>
                  );
                })}
              </div>
            </div>
            {isMislabelled && animal.selectedForTraining && (
              <div className="text-[11px] font-bold text-[#C2410C] bg-orange-50 border border-orange-200 rounded-lg px-2.5 py-1">
                Heads up: labelled as "{animal.userLabel}" (true animal: {animal.trueLabel})
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  const handleSelectSidebarModule = (mod: (typeof SIDEBAR_MODULES)[number]) => {
    setActiveSidebarId(mod.id);
    setVisitedSidebarIds((prev) => (prev.includes(mod.id) ? prev : [...prev, mod.id]));
    setStepIdx(mod.step);
    if ('testId' in mod && mod.testId) {
      setSelectedTestId(mod.testId);
    }
    setSimStep(0);
    setIsSimPlaying(trainedModel.totalExamples > 0);
    setIsSidebarOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[1001] bg-[#FAF7F2] text-slate-900 flex flex-col overflow-hidden">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-30 bg-[#FFFDF9]/95 backdrop-blur border-b border-stone-200 px-4 md:px-6 py-3 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            className="md:hidden p-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-slate-700 shrink-0"
            aria-label="Open 10 workshop assessments menu"
          >
            <Menu size={20} />
          </button>
          {isSidebarCollapsed && (
            <button
              type="button"
              onClick={() => setIsSidebarCollapsed(false)}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-xs font-extrabold shrink-0"
              aria-label="Show sidebar menu"
            >
              <PanelLeftOpen size={16} />
              <span>Open Menu</span>
            </button>
          )}
          <div className="min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-teal-800">
              Technology · Artificial Intelligence <span className="hidden sm:inline text-slate-500">· Classes 7–9 · 15–20 mins</span>
            </div>
            <h1 className="text-base md:text-xl font-extrabold text-slate-900 mt-0.5 truncate">
              AI Lab 01: Teach the Machine
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-3.5 py-2 rounded-full bg-white hover:bg-stone-100 text-slate-700 border border-stone-300 text-xs font-extrabold flex items-center gap-1.5 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full bg-white hover:bg-red-50 text-slate-700 hover:text-red-700 border border-stone-300 text-xs font-extrabold flex items-center gap-1.5 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              <X size={15} />
              <span>Exit Lab</span>
            </button>
          )}
        </div>
      </header>

      {/* 6-Step Progress Bar (wraps cleanly, zero horizontal scrollbar friction) */}
      <nav aria-label="Lab steps" className="bg-[#FFFDF9] border-b border-stone-200 px-4 md:px-6 py-2.5">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center gap-1.5">
          {STEPS.map((st, idx) => {
            const active = idx === stepIdx;
            const done = idx < stepIdx || (idx === 5 && completed);
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`px-3.5 py-2 rounded-full text-xs font-extrabold border transition-all flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                  active
                    ? 'bg-teal-700 text-white border-teal-700 shadow-sm'
                    : done
                      ? 'bg-teal-50 text-teal-800 border-teal-200 hover:bg-teal-100'
                      : 'bg-white text-slate-600 border-stone-300 hover:bg-stone-100'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full text-[11px] font-black flex items-center justify-center ${
                    active ? 'bg-white text-teal-800' : done ? 'bg-teal-600 text-white' : 'bg-stone-200 text-slate-700'
                  }`}
                >
                  {st.num}
                </span>
                <span>{st.title}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Split Layout: Collapsible Left Sidebar (10 Workshop Modules & Assessments) + Scrollable Main Stage */}
      <div className="flex-1 flex min-h-0 relative">
        {!isSidebarCollapsed && (
        <aside className="hidden md:flex md:w-72 shrink-0 flex-col border-r border-stone-200 bg-[#FFFDF9] overflow-y-auto p-3.5">
          <div className="mb-3 p-3 rounded-2xl bg-[#FAF7F2] border border-stone-200">
            <div className="flex items-center justify-between text-[11px] font-extrabold text-slate-700 mb-2">
              <span>WORKSHOP MODULES</span>
              <div className="flex items-center gap-2">
                <span className="text-teal-700 tabular-nums">{visitedSidebarIds.length}/{SIDEBAR_MODULES.length}</span>
                <button
                  type="button"
                  onClick={() => setIsSidebarCollapsed(true)}
                  className="p-1 rounded-lg bg-white hover:bg-stone-200 text-slate-600 border border-stone-200"
                  title="Drop sidebar menu to expand workspace"
                  aria-label="Hide sidebar menu"
                >
                  <PanelLeftClose size={14} />
                </button>
              </div>
            </div>
            <div className="h-2 w-full rounded-full bg-stone-200 overflow-hidden">
              <div
                className="h-full bg-teal-600 transition-all"
                style={{ width: `${Math.round((visitedSidebarIds.length / SIDEBAR_MODULES.length) * 100)}%` }}
              />
            </div>
          </div>
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-2 mb-2">
            10 Workshop Tasks &amp; Assessments
          </div>
          <div className="space-y-1.5">
            {SIDEBAR_MODULES.map((mod, idx) => {
              const active = mod.id === activeSidebarId;
              const visited = visitedSidebarIds.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleSelectSidebarModule(mod)}
                  className={`w-full text-left p-3 rounded-2xl border transition-all flex items-start justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                    active
                      ? 'bg-teal-700 border-teal-700 text-white shadow-sm'
                      : 'bg-[#FAF7F2] border-stone-200 text-slate-700 hover:bg-stone-100'
                  }`}
                >
                  <span className="text-xs font-extrabold leading-snug">
                    {idx + 1}. {mod.title}
                  </span>
                  {visited && (
                    <CheckCircle2 size={14} className={active ? 'text-white shrink-0' : 'text-teal-600 shrink-0'} />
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
              className="fixed inset-0 z-50 bg-slate-900/40 md:hidden flex"
              onClick={() => setIsSidebarOpen(false)}
            >
              <motion.div
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                onClick={(e) => e.stopPropagation()}
                className="w-72 max-w-[85vw] h-full bg-[#FFFDF9] border-r border-stone-200 p-4 overflow-y-auto shadow-2xl"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    10 Workshop Assessments
                  </span>
                  <button type="button" onClick={() => setIsSidebarOpen(false)} className="p-1.5 rounded-lg bg-stone-100">
                    <X size={18} />
                  </button>
                </div>
                <div className="space-y-1.5">
                  {SIDEBAR_MODULES.map((mod, idx) => (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => handleSelectSidebarModule(mod)}
                      className={`w-full text-left p-3 rounded-2xl border text-xs font-extrabold ${
                        mod.id === activeSidebarId
                          ? 'bg-teal-700 border-teal-700 text-white'
                          : 'bg-[#FAF7F2] border-stone-200 text-slate-700'
                      }`}
                    >
                      {idx + 1}. {mod.title}
                    </button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 min-w-0 overflow-y-auto px-4 md:px-8 py-6 md:py-8 pb-28">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Persistent AI Training Workshop Status Machine */}
        <section className="bg-[#FFFDF9] border border-stone-200 rounded-3xl p-4 md:p-6 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-teal-800">
                AI Training Workshop
              </h2>
              <p className="text-xs text-slate-600">
                Simplified educational simulation — predictions are computed live from your selected training examples.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-600">
              <span>
                Cats: <strong className="text-slate-900">{labelCounts.cat}</strong> · Dogs: <strong className="text-slate-900">{labelCounts.dog}</strong> · Birds: <strong className="text-slate-900">{labelCounts.bird}</strong>
              </span>
              {trainedModel.totalExamples > 0 && (
                <span className="text-teal-800 font-extrabold">
                  · Trained on {trainedModel.totalExamples} examples
                </span>
              )}
            </div>
          </div>

          <ModuleSpecificStage
            activeModuleId={activeSidebarId}
            simStep={simStep}
            isPlaying={isSimPlaying}
            isTraining={isTrainingPulse}
            trainedModel={trainedModel}
            testAnimal={activeTestAnimal}
            prediction={prediction}
          />

          {/* Step-by-Step Simulation Playback Controls */}
          <div className="bg-[#FAF7F2] border border-stone-200 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsSimPlaying(false);
                  setSimStep(0);
                }}
                aria-label="Reset pipeline animation"
                className="p-2.5 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-slate-700"
              >
                <RotateCcw size={15} />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!isSimPlaying && simStep >= 4) setSimStep(0);
                  setIsSimPlaying(!isSimPlaying);
                }}
                className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold flex items-center gap-1.5"
              >
                {isSimPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                <span>{isSimPlaying ? 'Pause Sim' : 'Play Sim'}</span>
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 flex-1 justify-center">
              {[0, 1, 2, 3, 4].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setIsSimPlaying(false);
                    setSimStep(idx);
                  }}
                  aria-label={`Simulation step ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === simStep ? 'w-8 bg-teal-700' : idx < simStep ? 'w-3 bg-teal-400' : 'w-3 bg-stone-300'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setIsSimPlaying(false);
                  setSimStep((s) => Math.max(0, s - 1));
                }}
                disabled={simStep === 0}
                aria-label="Previous simulation step"
                className="p-2 rounded-xl bg-white hover:bg-stone-100 disabled:opacity-40 border border-stone-300 text-slate-700"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsSimPlaying(false);
                  setSimStep((s) => Math.min(4, s + 1));
                }}
                disabled={simStep >= 4}
                aria-label="Next simulation step"
                className="p-2 rounded-xl bg-white hover:bg-stone-100 disabled:opacity-40 border border-stone-300 text-slate-700"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Step-by-Step Live Explanation */}
          {(() => {
            const topInf = prediction.influences[0];
            const stepExplanations = [
              `Step 1 · Feature Extraction: The scanner reads visible traits on ${activeTestAnimal.name} (${ALL_FEATURES.filter((f) => activeTestAnimal.features[f]).map((f) => ANIMAL_FEATURE_LABELS[f]).join(', ')}).`,
              `Step 2 · Training Memory Lookup: The Naive Bayes engine checks your ${trainedModel.totalExamples} selected training examples (${trainedModel.classCounts.cat} Cats, ${trainedModel.classCounts.dog} Dogs, ${trainedModel.classCounts.bird} Birds) to see how often each feature appeared.`,
              trainedModel.totalExamples > 0
                ? `Step 3 · Probability Calculation: Comparing all features produces Cat ${prediction.scores.cat}%, Dog ${prediction.scores.dog}%, and Bird ${prediction.scores.bird}%.`
                : 'Step 3 · Probability Calculation: No training examples are loaded yet. Go to Step 2 and press Train Classifier!',
              topInf
                ? `Step 4 · Strongest Deciding Clue: "${topInf.label}" had the biggest impact (${topInf.contribution >= 0 ? '+' : ''}${topInf.contribution}) pushing toward ${prediction.predictedLabel?.toUpperCase()}.`
                : 'Step 4 · Strongest Deciding Clue: Train the model to inspect which feature influenced the score most.',
              prediction.predictedLabel
                ? prediction.isCorrect
                  ? `Step 5 · Verified Match: Predicted ${prediction.predictedLabel.toUpperCase()} (${prediction.confidence}% confidence) — matches the actual animal (${activeTestAnimal.trueLabel})!`
                  : `Step 5 · Misclassification Alert: Predicted ${prediction.predictedLabel.toUpperCase()} (${prediction.confidence}%), but ${activeTestAnimal.name} is actually a ${activeTestAnimal.trueLabel.toUpperCase()}. Check Step 4 & Step 5 to fix your training data!`
                : 'Step 5 · Prediction Verdict: Waiting for training data before making a prediction.',
            ];
            return (
              <div className="p-3.5 rounded-2xl bg-white border border-stone-200 text-xs font-semibold text-slate-700 flex items-start gap-2.5">
                <Info size={16} className="text-teal-700 shrink-0 mt-0.5" />
                <span>{stepExplanations[simStep]}</span>
              </div>
            );
          })()}
        </section>

        <AnimatePresence mode="wait">
          {/* STEP 1: EXPLORE THE CLASSIFICATION PROBLEM */}
          {stepIdx === 0 && (
            <motion.section
              key="step-explore"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="bg-[#FFFDF9] border border-stone-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6"
            >
              <div className="space-y-3">
                <div className="text-xs font-extrabold uppercase tracking-wider text-teal-800">
                  Step 1 of 6 · Explore the Classification Problem
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
                  How can a machine tell a Cat, a Dog, and a Bird apart?
                </h2>
                <blockquote className="p-4 rounded-2xl bg-[#FAF7F2] border-l-4 border-teal-700 text-sm md:text-base font-semibold text-slate-800 leading-relaxed">
                  "A machine-learning system can learn patterns from examples. It uses those patterns to make predictions about new examples. Its predictions are not always correct."
                </blockquote>
                <p className="text-sm text-slate-700 leading-relaxed">
                  In this workshop, you will train a simplified animal classifier using visible features like <strong>whiskers</strong>, <strong>pointy or floppy ears</strong>, <strong>beaks</strong>, <strong>wings</strong>, <strong>feathers</strong>, and <strong>fur</strong>. Then you will test it on unfamiliar animals, investigate mistakes, and improve your dataset.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    variant: 'tabby-cat' as const,
                    title: 'Cats',
                    clues: 'Whiskers, pointy ears, soft fur, tail',
                  },
                  {
                    variant: 'golden-dog' as const,
                    title: 'Dogs',
                    clues: 'Floppy or pointy ears, soft fur, tail, no whiskers',
                  },
                  {
                    variant: 'bluejay-bird' as const,
                    title: 'Birds',
                    clues: 'Hard beak, wings, feathers',
                  },
                ].map((cat) => (
                  <div key={cat.title} className="rounded-2xl bg-[#FAF7F2] border border-stone-200 p-4 flex items-center gap-4">
                    <AnimalIllustration variant={cat.variant} className="w-16 h-16 shrink-0" />
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">{cat.title}</h3>
                      <p className="text-xs text-slate-600 mt-0.5">{cat.clues}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* STEP 2: TRAIN THE CLASSIFIER */}
          {stepIdx === 1 && (
            <motion.section
              key="step-train"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="bg-[#FFFDF9] border border-stone-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-teal-800">
                    Step 2 of 6 · Train Using Labelled Examples
                  </div>
                  <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 mt-2">
                    Select & Label Your Training Examples
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Toggle which animals enter the training set, adjust labels if you want to test how labels affect learning, then press <strong>Train Classifier</strong>.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleTrain}
                  className="px-6 py-3 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-sm shadow-sm flex items-center gap-2 min-h-[46px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                >
                  <Play size={16} fill="currentColor" />
                  <span>{hasTrainedOnce ? 'Retrain Classifier' : 'Train Classifier'} ({selectedCount})</span>
                </button>
              </div>

              {selectedCount === 0 && (
                <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200 text-xs font-bold text-[#9A3412] flex items-center gap-2">
                  <AlertTriangle size={16} />
                  <span>Your training set is currently empty. Select at least one labelled example and click Train Classifier.</span>
                </div>
              )}

              {hasTrainedOnce && !isDirtySinceTrain && trainedModel.totalExamples > 0 && (
                <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-200 text-xs font-bold text-teal-900 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-teal-700" />
                  <span>Classifier trained on {trainedModel.totalExamples} selected examples! Move to Step 3 to test it on unseen animals.</span>
                </div>
              )}

              {renderTrainingCards()}
            </motion.section>
          )}

          {/* STEP 3: TEST ON UNFAMILIAR EXAMPLES */}
          {stepIdx === 2 && (
            <motion.section
              key="step-test"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="bg-[#FFFDF9] border border-stone-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-teal-800">
                    Step 3 of 6 · Test on Unfamiliar Examples
                  </div>
                  <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 mt-2">
                    Pick an Unseen Animal to Predict
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    The classifier has never seen these test animals during training. Watch which features push its prediction!
                  </p>
                </div>
                {isDirtySinceTrain && (
                  <button
                    type="button"
                    onClick={handleTrain}
                    className="px-4 py-2.5 rounded-xl bg-[#E05A47] hover:bg-[#C94A38] text-white text-xs font-extrabold"
                  >
                    Retrain with Updated Data ({selectedCount})
                  </button>
                )}
              </div>

              {/* Unseen Test Animal Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {TEST_ANIMALS.map((t) => {
                  const active = t.id === activeTestAnimal.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setSelectedTestId(t.id);
                        setSimStep(0);
                        setIsSimPlaying(trainedModel.totalExamples > 0);
                      }}
                      className={`p-3 rounded-2xl border text-left transition-all flex flex-col items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                        active
                          ? 'bg-white border-teal-700 ring-2 ring-teal-100 shadow-sm'
                          : 'bg-[#FAF7F2] border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      <AnimalIllustration variant={t.artVariant} className="w-14 h-14" />
                      <div className="text-center">
                        <div className="text-xs font-extrabold text-slate-900 capitalize">{t.name}</div>
                        <div className="text-[10px] text-slate-500">{t.subtitle}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Prediction Result Card */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-2xl bg-[#FAF7F2] border border-stone-200 p-5 space-y-4">
                  <div className="flex items-center gap-4">
                    <AnimalIllustration variant={activeTestAnimal.artVariant} className="w-20 h-20 shrink-0" />
                    <div>
                      <div className="text-xs font-extrabold uppercase text-slate-500">Unseen Test Example</div>
                      <h3 className="text-lg font-extrabold text-slate-900 capitalize">{activeTestAnimal.name}</h3>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {ALL_FEATURES.filter((f) => activeTestAnimal.features[f]).map((f) => (
                          <span key={f} className="px-2 py-0.5 rounded bg-white border border-stone-200 text-[11px] font-bold text-slate-700">
                            {ANIMAL_FEATURE_LABELS[f]}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {prediction.predictedLabel === null ? (
                    <div className="p-4 rounded-xl bg-orange-50 border border-orange-200 text-xs font-bold text-[#9A3412]">
                      {prediction.reason} Go to Step 2 and press Train Classifier first.
                    </div>
                  ) : (
                    <div
                      className={`p-4 rounded-2xl border space-y-2 ${
                        prediction.isCorrect
                          ? 'bg-teal-50 border-teal-300 text-teal-950'
                          : 'bg-orange-50 border-orange-300 text-orange-950'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold uppercase">
                          Predicted: <strong className="text-base">{prediction.predictedLabel.toUpperCase()}</strong>
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-white border border-stone-200 text-xs font-black">
                          {prediction.confidence}% Confidence
                        </span>
                      </div>
                      <div className="text-xs font-bold flex items-center gap-1.5">
                        {prediction.isCorrect ? (
                          <>
                            <CheckCircle2 size={15} className="text-teal-700" />
                            <span>Correct! Actual animal is {activeTestAnimal.trueLabel}.</span>
                          </>
                        ) : (
                          <>
                            <AlertTriangle size={15} className="text-[#E05A47]" />
                            <span>
                              Incorrect prediction (actual animal is {activeTestAnimal.trueLabel}). Investigate why in Step 4!
                            </span>
                          </>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-700 leading-relaxed pt-1 border-t border-black/10">
                        {prediction.confidenceExplanation}
                      </p>
                    </div>
                  )}
                </div>

                {/* Feature Influence Breakdown */}
                <div className="rounded-2xl bg-[#FAF7F2] border border-stone-200 p-5 space-y-3">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Sliders size={14} className="text-teal-700" />
                    Which Features Influenced This Prediction?
                  </h4>
                  {prediction.influences.length === 0 ? (
                    <p className="text-xs text-slate-500">Train the classifier to inspect feature weights.</p>
                  ) : (
                    <div className="space-y-2">
                      {prediction.influences.map((inf) => (
                        <div key={inf.feature} className="bg-white border border-stone-200 rounded-xl p-2.5 flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-800">{inf.label}</span>
                          <span
                            className={`font-extrabold px-2 py-0.5 rounded-full ${
                              inf.contribution >= 0
                                ? 'bg-teal-50 text-teal-800'
                                : 'bg-orange-50 text-[#C2410C]'
                            }`}
                          >
                            {inf.contribution >= 0 ? `+${inf.contribution} supports` : `${inf.contribution} against`}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="text-[11px] text-slate-600">{prediction.reason}</p>
                </div>
              </div>
            </motion.section>
          )}

          {/* STEP 4: INVESTIGATE INCORRECT PREDICTIONS */}
          {stepIdx === 3 && (
            <motion.section
              key="step-investigate"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="bg-[#FFFDF9] border border-stone-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-5"
            >
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#C2410C]">
                Step 4 of 6 · Investigate Incorrect Predictions
              </div>
              <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
                Detective Check: Why Did the Classifier Get Confused on Fenn?
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
                <div className="rounded-2xl bg-[#FAF7F2] border border-stone-200 p-5 flex items-center gap-4">
                  <AnimalIllustration variant="fenn-dog" className="w-24 h-24 shrink-0" />
                  <div className="space-y-2">
                    <h3 className="text-base font-extrabold text-slate-900">Fenn (Unseen Fox-Eared Pup)</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {ALL_FEATURES.filter((f) => fennTestAnimal.features[f]).map((f) => (
                        <span key={f} className="px-2 py-0.5 rounded bg-white border border-stone-200 text-[11px] font-bold text-slate-700">
                          {ANIMAL_FEATURE_LABELS[f]}
                        </span>
                      ))}
                    </div>
                    <div className="text-xs font-extrabold text-slate-800 pt-1">
                      Current Model Prediction:{' '}
                      <span className={fennPrediction.isCorrect ? 'text-teal-700' : 'text-[#E05A47]'}>
                        {fennPrediction.predictedLabel ? `${fennPrediction.predictedLabel.toUpperCase()} (${fennPrediction.confidence}%)` : 'Not trained yet'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#FAF7F2] border border-stone-200 p-5 space-y-3">
                  <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                    <Search size={16} className="text-teal-700" />
                    Investigate Before Jumping to Conclusions
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Compare Fenn’s features with the dogs currently selected in your training set. Notice which ear shape your training dogs have!
                  </p>
                  <button
                    type="button"
                    onClick={() => setInvestigationClueOpen(!investigationClueOpen)}
                    className="px-4 py-2 rounded-xl bg-white border border-stone-300 hover:bg-stone-100 text-xs font-extrabold text-slate-800"
                  >
                    {investigationClueOpen ? 'Hide Investigation Hint' : 'Show Investigation Hint'}
                  </button>
                  {investigationClueOpen && (
                    <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 text-xs font-semibold text-teal-900">
                      In the starter training set, Sunny and Biscuit both have <strong>Floppy Ears</strong>, while all three Cats have <strong>Pointy Ears</strong>. Look for an unselected dog in Step 5 that has Pointy Ears!
                    </div>
                  )}
                </div>
              </div>
            </motion.section>
          )}

          {/* STEP 5: IMPROVE THE TRAINING DATA */}
          {stepIdx === 4 && (
            <motion.section
              key="step-improve"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="bg-[#FFFDF9] border border-stone-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-teal-800">
                    Step 5 of 6 · Improve the Training Data &amp; Retrain
                  </div>
                  <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 mt-2">
                    Add Missing Examples (Like Koda the Husky) & Retrain
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleTrain}
                  className="px-6 py-3 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-sm shadow-sm flex items-center gap-2"
                >
                  <Sparkles size={16} />
                  <span>Retrain Classifier ({selectedCount})</span>
                </button>
              </div>

              {/* Live Fenn Result Banner */}
              <div
                className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${
                  fennPrediction.isCorrect
                    ? 'bg-teal-50 border-teal-300 text-teal-950'
                    : 'bg-orange-50 border-orange-300 text-orange-950'
                }`}
              >
                <div className="text-xs font-extrabold">
                  Live Check on Fenn (Fox-Eared Pup):{' '}
                  {fennPrediction.predictedLabel
                    ? `${fennPrediction.predictedLabel.toUpperCase()} (${fennPrediction.confidence}% confidence) — ${
                        fennPrediction.isCorrect ? 'Fixed! Correctly identified as Dog.' : 'Still misclassified — try including Koda (Husky) and clicking Retrain!'
                      }`
                    : 'Click Retrain Classifier to check Fenn.'}
                </div>
              </div>

              {renderTrainingCards()}

              {/* Required 5-Point Post-Experiment Summary */}
              <div className="rounded-2xl bg-[#FAF7F2] border border-stone-200 p-5 space-y-3">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-teal-800 flex items-center gap-1.5">
                  <Info size={15} /> What You Just Learned
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700">
                  <li className="bg-white p-3 rounded-xl border border-stone-200">
                    <strong>Training Data:</strong> The labelled examples the classifier studies to discover which features belong to each category.
                  </li>
                  <li className="bg-white p-3 rounded-xl border border-stone-200">
                    <strong>Prediction:</strong> A calculated best guess on a new item based on patterns learned from training examples—not a guarantee.
                  </li>
                  <li className="bg-white p-3 rounded-xl border border-stone-200">
                    <strong>Why Unseen Examples Matter:</strong> Testing on unfamiliar animals proves whether the model learned general patterns instead of memorizing.
                  </li>
                  <li className="bg-white p-3 rounded-xl border border-stone-200">
                    <strong>Why Errors Happen:</strong> Incomplete data (no pointy-eared dogs) or wrong labels teach misleading patterns.
                  </li>
                  <li className="bg-white p-3 rounded-xl border border-stone-200 md:col-span-2">
                    <strong>Improving Data Helps, Without Perfection:</strong> Adding diverse, accurately labelled examples reduces mistakes, though unusual edge cases can still surprise a model.
                  </li>
                </ul>
              </div>
            </motion.section>
          )}

          {/* STEP 6: SHORT ASSESSMENT */}
          {stepIdx === 5 && (
            <motion.section
              key="step-assess"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="bg-[#FFFDF9] border border-stone-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-teal-800">
                    Step 6 of 6 · Short Assessment
                  </div>
                  <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 mt-2">
                    Check Your Understanding (5 Questions)
                  </h2>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-stone-100 border border-stone-200 text-xs font-extrabold text-slate-800">
                  Score: {quizScore} / {TEACH_MACHINE_QUIZ.length}
                </span>
              </div>

              <div className="space-y-4">
                {TEACH_MACHINE_QUIZ.map((q, qIdx) => {
                  const picked = quizAnswers[q.id];
                  const isAnswered = picked !== undefined;
                  const isRight = picked === q.correctIndex;
                  return (
                    <div key={q.id} className="rounded-2xl bg-[#FAF7F2] border border-stone-200 p-4 md:p-5 space-y-3">
                      <div className="text-sm font-extrabold text-slate-900 flex items-start gap-2">
                        <HelpCircle size={16} className="text-teal-700 shrink-0 mt-0.5" />
                        <span>
                          {qIdx + 1}. {q.question}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {q.options.map((opt, optIdx) => {
                          const selected = picked === optIdx;
                          const correctOpt = optIdx === q.correctIndex;
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                              className={`text-left p-3 rounded-xl border text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                                selected
                                  ? correctOpt
                                    ? 'bg-teal-50 border-teal-500 text-teal-950'
                                    : 'bg-orange-50 border-orange-400 text-orange-950'
                                  : 'bg-white border-stone-200 text-slate-700 hover:bg-stone-100'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {isAnswered && (
                        <div
                          className={`p-3 rounded-xl border text-xs font-semibold ${
                            isRight
                              ? 'bg-teal-50 border-teal-200 text-teal-900'
                              : 'bg-orange-50 border-orange-200 text-orange-900'
                          }`}
                        >
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleCompleteLab}
                disabled={answeredCount < TEACH_MACHINE_QUIZ.length && !completed}
                className={`w-full py-4 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all min-h-[50px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                  completed
                    ? 'bg-teal-100 text-teal-900 border border-teal-300 cursor-default'
                    : answeredCount < TEACH_MACHINE_QUIZ.length
                      ? 'bg-stone-200 text-stone-500 cursor-not-allowed'
                      : 'bg-teal-700 hover:bg-teal-800 text-white shadow-md'
                }`}
              >
                <Award size={18} />
                {completed
                  ? 'AI Lab 01 Completed! (+50 XP Saved)'
                  : answeredCount < TEACH_MACHINE_QUIZ.length
                    ? `Answer all 5 questions to complete (${answeredCount}/5)`
                    : 'Complete AI Lab 01 & Save Progress (+50 XP)'}
              </button>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Bottom Step Navigation */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
            disabled={stepIdx === 0}
            className="px-4 py-2.5 rounded-xl bg-white border border-stone-300 disabled:opacity-40 text-xs font-extrabold text-slate-700 flex items-center gap-1.5 min-h-[42px]"
          >
            <ChevronLeft size={16} />
            <span>Previous Step</span>
          </button>

          <button
            type="button"
            onClick={() => setStepIdx((s) => Math.min(STEPS.length - 1, s + 1))}
            disabled={stepIdx >= STEPS.length - 1}
            className="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:opacity-40 text-white text-xs font-extrabold flex items-center gap-1.5 min-h-[42px]"
          >
            <span>Next Step</span>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      </main>
      </div>
    </div>
  );
};

export default TeachMachineLab;
