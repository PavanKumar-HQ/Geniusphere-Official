
import React from 'react';
import { motion as motionBase } from 'framer-motion';
import { Target, Users, Zap, PieChart, BookOpen, Award, ShieldCheck, FileText, Star } from 'lucide-react';
import { FEATURES } from '../constants';

const motion = motionBase as any;

const iconMap: Record<string, React.FC<any>> = {
  'PieChart': PieChart,
  'BookOpen': BookOpen,
  'Award': Award,
  'ShieldCheck': ShieldCheck,
  'Zap': Zap,
  'Target': Target,
  'Users': Users,
  'FileText': FileText
};

export const WhatIsGeniusphere: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
              What really <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">sets us apart</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto mb-10">
              The Geniusphere ecosystem is built on pillars of excellence, designed to help students, professionals, and organizations develop essential skills.
            </p>

            {/* Social Proof Stats Bar */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-8 text-sm"
            >
               <div className="flex items-center gap-2">
                   <span className="text-amber-600 font-extrabold text-2xl tabular-nums">150+</span>
                   <span className="text-slate-700 text-base font-medium">students reached</span>
               </div>
               <div className="hidden md:block w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
               <div className="text-slate-700 text-base font-medium flex items-center gap-1.5">
                 Rated <span className="text-amber-500 font-extrabold inline-flex items-center gap-1"><Star size={16} className="fill-amber-400 text-amber-500" /> 4.9/5</span> by schools and students
               </div>
            </motion.div>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8"
          >
            {FEATURES.map((feature, idx) => {
              const Icon = iconMap[feature.iconName] || Zap;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  className="glass-card p-6 rounded-2xl flex flex-row items-start gap-5 transition-all duration-300"
                >
                  {/* Icon Container */}
                  <div className="w-14 h-14 shrink-0 rounded-2xl bg-amber-100 flex items-center justify-center border border-amber-200">
                    <Icon className="text-amber-600" size={24} />
                  </div>
                  
                  {/* Text Content */}
                  <div className="flex-1 text-left">
                    <h3 className="text-slate-900 font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed font-medium">
                        {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 text-center"
          >
            <p className="text-softMint font-medium tracking-wide">The result: A smarter, more confident, job-ready learner.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
