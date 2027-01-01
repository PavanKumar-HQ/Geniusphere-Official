import React, { useRef } from 'react';
import { Cpu, TrendingUp, Briefcase, ArrowRight } from 'lucide-react';
import { SECTORS } from '../constants';
import { motion as motionBase, useScroll, useTransform } from 'framer-motion';

const motion = motionBase as any;

const iconMap: Record<string, React.FC<any>> = {
  'Cpu': Cpu,
  'TrendingUp': TrendingUp,
  'Briefcase': Briefcase
};

interface SectorTilesProps {
  onExplore: (sectorName: string) => void;
}

export const SectorTiles: React.FC<SectorTilesProps> = ({ onExplore }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  // Parallax Values
  const backgroundY = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const lightY = useTransform(scrollYProgress, [0, 1], [50, -100]);

  return (
    <section ref={ref} className="py-14 md:py-24 relative overflow-hidden">
      {/* Isometric Grid Background with Parallax */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 iso-grid-bg opacity-50 pointer-events-none" 
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="text-blue-600 text-sm font-extrabold tracking-widest uppercase mb-2 block">Departments</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
            Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">Sectors</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Interactive learning paths designed to give you a clear, hands-on view of future skills.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {SECTORS.map((sector, index) => {
            const Icon = iconMap[sector.iconName];
            return (
              <motion.div 
                key={sector.id}
                onClick={() => onExplore(sector.name)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onExplore(sector.name)}
                role="button"
                tabIndex={0}
                aria-label={`Explore the ${sector.name} sector`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ 
                  type: "spring", 
                  stiffness: 90, 
                  damping: 18, 
                  delay: index * 0.1 
                }}
                whileHover={{ 
                  y: -8,
                  scale: 1.02,
                  zIndex: 10
                }}
                className="group relative liquid-glass rounded-[2rem] p-8 h-80 flex flex-col justify-between cursor-pointer transition-all duration-300 overflow-hidden"
              >
                {/* Internal Glass Reflection (Glossy Sheen) */}
                <div className="absolute -inset-[150%] bg-gradient-to-r from-transparent via-white/10 to-transparent rotate-45 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none" />
                
                {/* Sector Color Glow */}
                <div className={`absolute -inset-0.5 bg-gradient-to-br ${sector.gradient} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500 -z-10`} />

                {/* 3D Floating Icon Bubble */}
                <motion.div 
                  transformTemplate={({ rotateY }) => `translateZ(40px) rotateY(${rotateY})`}
                  className={`w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center shadow-sm mb-6 group-hover:bg-gradient-to-br ${sector.gradient}`}
                >
                  <Icon size={32} className="text-blue-600 group-hover:text-white transition-colors" />
                </motion.div>

                <div className="transform translate-z-20 relative z-10">
                  <h3 className="text-xl lg:text-2xl font-extrabold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors leading-snug break-words">{sector.name}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium">
                    {sector.overview}
                  </p>
                </div>

                <motion.div 
                  className="flex items-center gap-3 text-blue-600 font-bold mt-auto pt-6 border-t border-slate-200 transition-colors"
                >
                  <span className="text-sm uppercase tracking-wider">Enter Sector</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <ArrowRight size={18} className="text-blue-600" />
                  </motion.div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};