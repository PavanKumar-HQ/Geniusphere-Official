import React, { useState } from 'react';
import { motion as motionBase, AnimatePresence } from 'framer-motion';
import { GraduationCap, Brain, Shield, CheckCircle, ArrowRight, LayoutGrid, User } from 'lucide-react';

const motion = motionBase as any;

interface LoginFlowProps {
  onComplete: (mode: 'explorer' | 'workspace' | 'teacher') => void;
}

export const LoginFlow: React.FC<LoginFlowProps> = ({ onComplete }) => {
  const [step, setStep] = useState<'login' | 'mode'>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedMode, setSelectedMode] = useState<'explorer' | 'workspace' | 'teacher' | null>(null);

  const handleLogin = () => {
    setIsLoading(true);
    // Simulate network request/loading
    setTimeout(() => {
      setIsLoading(false);
      setStep('mode');
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      {/* 
         NOTE: Background is now handled globally in App.tsx by BackgroundEffects.
         We just need a slight tint here for focus.
      */}
      <div className="absolute inset-0 bg-sky-100/60 backdrop-blur-sm -z-10" />

      {/* Floating Background Elements (Interactive) */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-20 left-20 text-blue-500/20 hidden md:block"
      >
        <GraduationCap size={120} />
      </motion.div>
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, delay: 1 }}
        className="absolute bottom-20 right-20 text-indigo-200 hidden md:block"
      >
        <Brain size={120} />
      </motion.div>

      <div className="w-full max-w-md relative z-10">
        <AnimatePresence mode="wait">
          {step === 'login' ? (
            <motion.div
              key="login-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, x: -50 }}
              className="p-8 rounded-3xl shadow-2xl shadow-blue-200/60 bg-white/95 backdrop-blur-xl border border-slate-200"
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-blue-500/25 mb-6">
                  <Shield className="text-white" size={32} />
                </div>
                <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Geniusphere</h1>
                <p className="text-slate-600 text-base">Your friendly playground for future-ready skills.</p>
              </div>

              <div className="space-y-6">
                <p className="text-center text-slate-600 text-sm leading-relaxed">
                  Explore interactive labs, fun challenges, and bite-sized lessons designed for curious minds.
                </p>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleLogin}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all flex items-center justify-center gap-2 text-lg min-h-[52px]"
                >
                  {isLoading ? 'Opening...' : 'Enter App'}
                  {!isLoading && <ArrowRight size={20} />}
                </motion.button>
              </div>

            </motion.div>
          ) : (
            <motion.div
              key="mode-select"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-8 rounded-3xl shadow-2xl shadow-blue-200/60 bg-white/95 backdrop-blur-xl border border-slate-200"
            >
              <h2 className="text-2xl font-extrabold text-slate-900 mb-2 text-center">Choose Your Experience</h2>
              <p className="text-slate-600 text-sm text-center mb-8">Pick how you want to use Geniusphere today.</p>

              <div className="space-y-4">
                {/* Student View */}
                <button
                  type="button"
                  onClick={() => setSelectedMode('explorer')}
                  className={`w-full text-left p-4 rounded-2xl border cursor-pointer transition-all relative overflow-hidden ${selectedMode === 'explorer'
                    ? 'bg-sky-50 border-blue-500 ring-2 ring-blue-500/30'
                    : 'bg-slate-50 border-slate-200 hover:border-blue-300'
                    }`}
                >
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-violet-500 to-blue-500 flex items-center justify-center shrink-0">
                      <LayoutGrid size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-slate-900 font-bold">Student Mode</h3>
                      <p className="text-xs text-slate-600">Explore courses, games, and interactive labs.</p>
                    </div>
                    {selectedMode === 'explorer' && <CheckCircle className="ml-auto text-blue-600 shrink-0" size={20} />}
                  </div>
                </button>

                {/* Teacher Mode */}
                <button
                  type="button"
                  onClick={() => setSelectedMode('teacher')}
                  className={`w-full text-left p-4 rounded-2xl border cursor-pointer transition-all relative overflow-hidden ${selectedMode === 'teacher'
                    ? 'bg-purple-50 border-purple-500 ring-2 ring-purple-500/30'
                    : 'bg-slate-50 border-slate-200 hover:border-purple-300'
                    }`}
                >
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center shrink-0">
                      <GraduationCap size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-slate-900 font-bold">Teacher Mode</h3>
                      <p className="text-xs text-slate-600">Manage classes, lessons, and students.</p>
                    </div>
                    {selectedMode === 'teacher' && <CheckCircle className="ml-auto text-purple-600 shrink-0" size={20} />}
                  </div>
                </button>

                {/* Admin Dashboard */}
                <button
                  type="button"
                  onClick={() => setSelectedMode('workspace')}
                  className={`w-full text-left p-4 rounded-2xl border cursor-pointer transition-all relative overflow-hidden ${selectedMode === 'workspace'
                    ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/30'
                    : 'bg-slate-50 border-slate-200 hover:border-emerald-300'
                    }`}
                >
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center shrink-0">
                      <User size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-slate-900 font-bold">Admin Console</h3>
                      <p className="text-xs text-slate-600">Manage content, courses, and analytics.</p>
                    </div>
                    {selectedMode === 'workspace' && <CheckCircle className="ml-auto text-emerald-600 shrink-0" size={20} />}
                  </div>
                </button>
              </div>

              <motion.button
                disabled={!selectedMode}
                whileHover={selectedMode ? { scale: 1.02 } : {}}
                whileTap={selectedMode ? { scale: 0.98 } : {}}
                onClick={() => selectedMode && onComplete(selectedMode)}
                className={`w-full mt-8 py-4 rounded-2xl font-bold transition-all min-h-[52px] ${selectedMode
                  ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/25'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
              >
                Launch App
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};