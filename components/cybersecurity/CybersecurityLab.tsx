import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Shield, Lock, Zap, AlertTriangle, Terminal,
    ChevronRight, ChevronLeft, Play, Pause, RefreshCw,
    CheckCircle, XCircle, Info, Hash, Menu, X,
    PanelLeftClose, PanelLeftOpen, Award, HelpCircle, ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ATTACK_MODULES } from '../../cybersecurity_constants';
import { AnimationPlayer } from './AnimationPlayer';
import { useGamification } from '../../hooks/useGamification';
import type { AttackModuleData } from '../../cybersecurity_types';

interface CybersecurityLabProps {
    onClose: () => void;
}

export const CybersecurityLab: React.FC<CybersecurityLabProps> = ({ onClose }) => {
    const { awardPoints } = useGamification();
    const [selectedModuleId, setSelectedModuleId] = useState<string>(ATTACK_MODULES[0].id);
    const [currentStep, setCurrentStep] = useState(0);
    const [showDefense, setShowDefense] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [selectedSimOption, setSelectedSimOption] = useState<string | null>(null);
    const [selectedQuizOption, setSelectedQuizOption] = useState<string | null>(null);
    const [completedIds, setCompletedIds] = useState<string[]>(() => {
        try {
            const saved = localStorage.getItem('gs_studio_completed');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    // Derived state
    const currentModule = ATTACK_MODULES.find(m => m.id === selectedModuleId) || ATTACK_MODULES[0];
    const totalSteps = currentModule.animationSteps.length;
    const completionKey = `cyber-lab:${currentModule.id}`;
    const isCompleted = completedIds.includes(completionKey);
    const masteredCount = ATTACK_MODULES.filter((m) => completedIds.includes(`cyber-lab:${m.id}`)).length;

    // Reset state when module changes
    useEffect(() => {
        setCurrentStep(0);
        setShowDefense(false);
        setIsPlaying(false);
        setSelectedSimOption(null);
        setSelectedQuizOption(null);
    }, [selectedModuleId]);

    const handleCompleteModule = () => {
        if (!isCompleted) {
            const next = [...completedIds, completionKey];
            setCompletedIds(next);
            try {
                localStorage.setItem('gs_studio_completed', JSON.stringify(next));
            } catch {
                // ignore storage errors
            }
            awardPoints(25);
            confetti({ particleCount: 70, spread: 60, origin: { y: 0.65 } });
        }
    };

    // Animation timer
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isPlaying) {
            interval = setInterval(() => {
                if (currentStep < totalSteps - 1) {
                    setCurrentStep(prev => prev + 1);
                } else {
                    if (!showDefense) {
                        setShowDefense(true);
                    } else {
                        setIsPlaying(false);
                    }
                }
            }, 3000); // 3 seconds per step
        }
        return () => clearInterval(interval);
    }, [isPlaying, currentStep, totalSteps, showDefense]);

    // Handlers
    const handleNext = () => {
        if (currentStep < totalSteps - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            setShowDefense(true);
        }
    };

    const handlePrev = () => {
        if (showDefense) {
            setShowDefense(false);
        } else if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const togglePlay = () => setIsPlaying(!isPlaying);
    const handleReset = () => {
        setIsPlaying(false);
        setCurrentStep(0);
        setShowDefense(false);
    }

    return (
        <div className="fixed inset-0 z-[1000] bg-gradient-to-br from-sky-50 via-white to-emerald-50 text-slate-900 overflow-hidden flex flex-col md:flex-row">
            {/* Global Exit Button - Standardized Light Liquid Glass */}
            <div className="fixed top-4 right-4 z-[999999] pointer-events-auto">
                <button
                    onClick={(e) => { e.stopPropagation(); onClose(); }}
                    className="px-4 py-2.5 bg-white/90 backdrop-blur-xl hover:bg-red-50 text-slate-800 hover:text-red-600 rounded-full transition-all shadow-lg active:scale-95 border border-slate-200 flex items-center gap-1.5 text-xs font-extrabold"
                    title="Exit Lab"
                    aria-label="Exit Lab"
                >
                    <X size={16} />
                    <span>Exit Lab</span>
                </button>
            </div>

            {/* Sidebar - Module List */}
            {!isSidebarCollapsed && (
            <div className={`
                fixed inset-0 z-50 bg-white/95 backdrop-blur-xl transition-transform duration-300 md:relative md:translate-x-0 md:w-80 md:border-r md:border-slate-200/80 md:flex md:flex-col md:h-full md:z-auto
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="p-5 border-b border-slate-200/80 bg-white/80 backdrop-blur-md sticky top-0 z-10 space-y-3">
                    <div className="flex justify-between items-start gap-2">
                        <div>
                            <div className="flex items-center gap-2.5 mb-1">
                                <div className="p-2 bg-rose-50 rounded-xl border border-rose-200">
                                    <Shield className="text-rose-600 w-5 h-5" />
                                </div>
                                <h2 className="text-lg font-extrabold tracking-tight text-slate-900">Cybersecurity Lab</h2>
                            </div>
                            <p className="text-xs text-slate-500 font-semibold">Select a threat to simulate</p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setIsSidebarCollapsed(true)}
                            className="hidden md:inline-flex p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200"
                            title="Hide sidebar menu"
                            aria-label="Hide sidebar menu"
                        >
                            <PanelLeftClose size={16} />
                        </button>
                        {/* Close Sidebar Button (Mobile) */}
                        <button
                            type="button"
                            onClick={() => setIsSidebarOpen(false)}
                            className="md:hidden p-2 text-slate-600 hover:text-slate-900 bg-slate-100 rounded-lg"
                        >
                            <X size={20} />
                        </button>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                        <div className="flex items-center justify-between text-[11px] font-extrabold text-slate-700 mb-1">
                            <span>THREAT MASTERY</span>
                            <span className="text-emerald-600 tabular-nums">{masteredCount}/{ATTACK_MODULES.length}</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                            <div
                                className="h-full bg-emerald-500 transition-all"
                                style={{ width: `${Math.round((masteredCount / Math.max(1, ATTACK_MODULES.length)) * 100)}%` }}
                            />
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
                    {ATTACK_MODULES.map((module) => {
                        const modDone = completedIds.includes(`cyber-lab:${module.id}`);
                        return (
                        <button
                            key={module.id}
                            onClick={() => {
                                setSelectedModuleId(module.id);
                                setIsSidebarOpen(false);
                            }}
                            className={`w-full text-left p-3 rounded-2xl border transition-all duration-200 group relative overflow-hidden ${selectedModuleId === module.id
                                ? 'bg-blue-50 border-blue-300 shadow-sm'
                                : 'bg-white/80 border-slate-200/70 hover:bg-slate-50'
                                }`}
                        >
                            <div className="relative z-10 flex items-center justify-between gap-2">
                                <span className={`text-sm font-bold ${selectedModuleId === module.id ? 'text-blue-700' : 'text-slate-700 group-hover:text-slate-900'}`}>
                                    {module.title}
                                </span>
                                <div className="flex items-center gap-1.5 shrink-0">
                                    {modDone && <CheckCircle size={14} className="text-emerald-600" />}
                                    {selectedModuleId === module.id && <ChevronRight size={16} className="text-blue-600" />}
                                </div>
                            </div>
                        </button>
                        );
                    })}
                </div>

                <div className="p-4 border-t border-slate-200/80">
                    <button onClick={onClose} className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors text-sm">
                        Exit Lab
                    </button>
                </div>
            </div>
            )}

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full relative overflow-y-auto">

                {/* Header */}
                <div className="p-4 md:p-8 pb-0 pr-24">
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full">
                            {/* Mobile Top Row: Back Button + Menu Toggle */}
                            <div className="flex items-center justify-between w-full sm:w-auto">
                                <button
                                    onClick={onClose}
                                    className="md:hidden p-2 -ml-2 text-slate-600 hover:text-slate-900 flex items-center gap-2"
                                >
                                    <ChevronLeft size={24} />
                                    <span className="text-sm font-bold">Exit</span>
                                </button>

                                <button
                                    className="md:hidden p-2 text-slate-700 bg-white rounded-lg border border-slate-200 shadow-sm"
                                    onClick={() => setIsSidebarOpen(true)}
                                >
                                    <Menu size={20} />
                                </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                {isSidebarCollapsed && (
                                    <button
                                        type="button"
                                        onClick={() => setIsSidebarCollapsed(false)}
                                        className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-extrabold shadow-sm"
                                        aria-label="Open sidebar menu"
                                    >
                                        <PanelLeftOpen size={15} />
                                        <span>Open Menu</span>
                                    </button>
                                )}
                                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-blue-50 text-blue-700 border border-blue-200 uppercase">MODULE: {currentModule.id}</span>
                                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1">
                                    <Terminal size={10} /> INTERACTIVE SIMULATION
                                </span>
                            </div>
                        </div>
                    </div>

                    <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">{currentModule.title}</h1>
                    <p className="text-slate-600 max-w-2xl text-sm md:text-base leading-relaxed border-l-4 border-blue-500 pl-4">
                        {currentModule.simpleDefinition}
                    </p>
                </div>

                {/* Animation Stage */}
                <div className="flex-1 p-6 md:p-10 flex flex-col lg:flex-row gap-8 min-h-0">

                    {/* Player Container */}
                    <div className="flex-1 flex flex-col gap-4">
                        <div className="relative w-full aspect-video bg-black rounded-2xl border border-white/10 shadow-2xl overflow-hidden group">
                            {/* Scanlines Effect */}
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 pointer-events-none bg-[length:100%_4px,3px_100%] opacity-20" />

                            <div className="absolute top-4 left-4 z-20 flex gap-2">
                                <div className="flex items-center gap-2 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10 text-xs font-mono">
                                    <div className={`w-2 h-2 rounded-full ${showDefense ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-red-500 shadow-[0_0_10px_#ef4444] animate-pulse'}`}></div>
                                    <span className={showDefense ? 'text-green-400' : 'text-red-400'}>
                                        {showDefense ? 'DEFENSE_ACTIVE' : 'ATTACK_IN_PROGRESS'}
                                    </span>
                                </div>
                            </div>

                            <AnimationPlayer
                                module={currentModule}
                                currentStep={currentStep}
                                showDefense={showDefense}
                                reducedMotion={false}
                                isFocusPaused={!isPlaying}
                                focusPoint={currentModule.animationSteps[currentStep]?.focusPoint}
                            />
                        </div>

                        {/* Controls */}
                        <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                            <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                                <button onClick={handleReset} className="p-3 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700 transition-colors">
                                    <RefreshCw size={20} />
                                </button>
                                <button onClick={togglePlay} className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-md active:scale-95">
                                    {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                                    {isPlaying ? 'Pause' : 'Play Sim'}
                                </button>
                            </div>

                            <div className="flex items-center gap-4 w-full justify-between sm:justify-end">
                                <div className="hidden sm:flex items-center gap-1.5 flex-1 justify-center px-4">
                                    {currentModule.animationSteps.map((st, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => {
                                                setIsPlaying(false);
                                                setShowDefense(false);
                                                setCurrentStep(idx);
                                            }}
                                            aria-label={`Jump to step ${idx + 1}: ${st.label}`}
                                            className={`h-2 rounded-full transition-all duration-300 ${idx === currentStep && !showDefense
                                                ? 'w-8 bg-blue-600'
                                                : idx < currentStep || showDefense
                                                    ? 'w-3 bg-blue-400'
                                                    : 'w-3 bg-slate-200 hover:bg-slate-300'
                                                }`}
                                        />
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlaying(false);
                                            setCurrentStep(totalSteps - 1);
                                            setShowDefense(true);
                                        }}
                                        aria-label="Jump to Defense Strategy"
                                        className={`h-2 rounded-full transition-all duration-300 ${showDefense ? 'w-8 bg-emerald-500' : 'w-3 bg-slate-200 hover:bg-emerald-200'}`}
                                    />
                                </div>

                                <div className="flex items-center gap-2 ml-auto sm:ml-0">
                                    <button onClick={handlePrev} disabled={currentStep === 0 && !showDefense} className="p-3 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700 transition-colors disabled:opacity-30">
                                        <ChevronLeft size={24} />
                                    </button>
                                    <button onClick={handleNext} disabled={showDefense} className="p-3 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700 transition-colors disabled:opacity-30">
                                        <ChevronRight size={24} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Current Step Description */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={showDefense ? 'defense' : currentStep}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="bg-white/90 backdrop-blur-xl border border-slate-200/80 p-4 rounded-2xl shadow-sm"
                            >
                                <div className="flex gap-3">
                                    <div className={`mt-1 p-2 rounded-xl h-fit ${showDefense ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-blue-50 text-blue-700 border border-blue-200'}`}>
                                        {showDefense ? <CheckCircle size={20} /> : <Info size={20} />}
                                    </div>
                                    <div>
                                        <h4 className={`text-sm font-extrabold mb-1 uppercase tracking-wider ${showDefense ? 'text-emerald-700' : 'text-blue-700'}`}>
                                            {showDefense ? 'Defense Strategy' : `Step ${currentStep + 1}: ${currentModule.animationSteps[currentStep]?.label}`}
                                        </h4>
                                        <p className="text-slate-600 text-sm leading-relaxed">
                                            {showDefense
                                                ? currentModule.animationSteps[currentModule.animationSteps.length - 1].text
                                                : currentModule.animationSteps[currentStep]?.text}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                        {/* Interactive Scenario Challenge (miniSim) & Knowledge Check (quiz) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {currentModule.miniSim && (
                                <div className="bg-white/95 border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-3">
                                    <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 flex items-center gap-1.5">
                                        <ShieldCheck size={15} /> Live Threat Decision
                                    </div>
                                    <p className="text-xs font-semibold text-slate-700 leading-relaxed">
                                        {currentModule.miniSim.description}
                                    </p>
                                    <div className="space-y-2">
                                        {currentModule.miniSim.options.map((opt) => {
                                            const picked = selectedSimOption === opt.id;
                                            return (
                                                <button
                                                    key={opt.id}
                                                    type="button"
                                                    onClick={() => setSelectedSimOption(opt.id)}
                                                    className={`w-full text-left p-3 rounded-xl border text-xs font-bold transition-all ${
                                                        picked
                                                            ? opt.isCorrect
                                                                ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                                                                : 'bg-rose-50 border-rose-300 text-rose-900'
                                                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                                                    }`}
                                                >
                                                    {opt.text}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    {selectedSimOption && (() => {
                                        const chosen = currentModule.miniSim.options.find((o) => o.id === selectedSimOption);
                                        const ok = Boolean(chosen?.isCorrect);
                                        return (
                                            <div className={`p-3 rounded-xl border text-xs font-semibold ${ok ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-amber-50 border-amber-200 text-amber-800'}`}>
                                                {ok ? currentModule.miniSim.feedback.correct : currentModule.miniSim.feedback.incorrect}
                                            </div>
                                        );
                                    })()}
                                </div>
                            )}

                            {currentModule.quiz && (
                                <div className="bg-white/95 border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-3">
                                    <div className="text-xs font-extrabold uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
                                        <HelpCircle size={15} /> Quick Security Check
                                    </div>
                                    <p className="text-xs font-bold text-slate-900 leading-relaxed">
                                        {currentModule.quiz.question}
                                    </p>
                                    <div className="space-y-2">
                                        {currentModule.quiz.options.map((opt) => {
                                            const picked = selectedQuizOption === opt;
                                            const isRight = opt === currentModule.quiz.correctAnswer;
                                            return (
                                                <button
                                                    key={opt}
                                                    type="button"
                                                    onClick={() => setSelectedQuizOption(opt)}
                                                    className={`w-full text-left p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                                                        picked
                                                            ? isRight
                                                                ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                                                                : 'bg-rose-50 border-rose-300 text-rose-900'
                                                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                                                    }`}
                                                >
                                                    {opt}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    {selectedQuizOption && (
                                        <div className={`p-3 rounded-xl border text-xs font-semibold ${selectedQuizOption === currentModule.quiz.correctAnswer ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-amber-50 border-amber-200 text-amber-800'}`}>
                                            {currentModule.quiz.explanation}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Info Side Panel */}
                    <div className="w-full lg:w-80 flex flex-col gap-4">

                        {/* Kid Friendly Explanation */}
                        <div className="bg-amber-50/90 border border-amber-200/80 p-5 rounded-2xl relative overflow-hidden">
                            <h3 className="text-amber-900 font-extrabold mb-2 flex items-center gap-2 text-sm uppercase tracking-wider">
                                <Zap size={16} className="text-amber-600" /> Simplified
                            </h3>
                            <p className="text-slate-700 text-sm italic">"{currentModule.kidFriendly}"</p>
                        </div>

                        {/* Defensive Measures */}
                        <div className="bg-white/90 backdrop-blur-xl border border-emerald-200/80 p-5 rounded-2xl shadow-sm">
                            <h3 className="text-emerald-700 font-extrabold mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                                <Lock size={16} className="text-emerald-600" /> Defense Protocols
                            </h3>
                            <ul className="space-y-3">
                                {currentModule.defenses.map((defense, i) => (
                                    <li key={i} className="flex gap-3 text-sm">
                                        <div className="mt-1.5 w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                                        <div>
                                            <strong className="text-slate-900 block text-xs uppercase tracking-wide mb-0.5">{defense.point}</strong>
                                            <span className="text-slate-600 text-xs">{defense.description}</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Fun Fact */}
                        <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 p-5 rounded-2xl shadow-sm">
                            <h3 className="text-slate-700 font-extrabold mb-2 flex items-center gap-2 text-xs uppercase tracking-wider">
                                <Hash size={14} className="text-blue-600" /> Did You Know?
                            </h3>
                            <p className="text-slate-600 text-xs leading-relaxed">
                                {currentModule.funFact}
                            </p>
                        </div>

                        <div className="mt-auto bg-white/90 border border-slate-200/80 p-4 rounded-2xl text-center shadow-sm space-y-3">
                            <div className="text-[10px] text-slate-500 uppercase tracking-widest font-extrabold">Completion Badge</div>
                            <div className="mx-auto w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-md">
                                <Shield className="text-white" size={28} />
                            </div>
                            <div className="font-extrabold text-slate-900 text-sm">{currentModule.badge}</div>
                            <button
                                type="button"
                                onClick={handleCompleteModule}
                                disabled={isCompleted}
                                className={`w-full py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all ${
                                    isCompleted
                                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 cursor-default'
                                        : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                                }`}
                            >
                                <Award size={15} />
                                {isCompleted ? 'Completed (+25 XP)' : 'Complete & Earn +25 XP'}
                            </button>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
};
