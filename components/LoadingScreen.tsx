import React, { useState, useEffect } from 'react';
import { motion as motionBase } from 'framer-motion';

const motion = motionBase as any;

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 250);
          return 100;
        }
        return Math.min(prev + 14, 100);
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6"
      style={{
        background: 'linear-gradient(135deg, #E0F2FE 0%, #EEF2FF 40%, #FFFBEB 75%, #DCFCE7 100%)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="glass-card rounded-3xl p-8 md:p-10 max-w-sm w-full text-center"
      >
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-20 h-20 rounded-2xl overflow-hidden mx-auto mb-5 border-2 border-white shadow-md"
        >
          <img
            src="/geniusphere-logo.jpg"
            alt="Geniusphere"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-1">
          Geniusphere
        </h1>
        <p className="text-xs font-bold text-slate-500 mb-6">
          Preparing your learning workspace...
        </p>

        <div className="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden mb-3">
          <motion.div
            className="h-full bg-blue-600 rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut', duration: 0.12 }}
          />
        </div>

        <span className="text-xs font-extrabold text-blue-600 tabular-nums">
          {Math.round(progress)}%
        </span>
      </motion.div>
    </div>
  );
};
