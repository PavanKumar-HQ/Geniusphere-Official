import React, { useState } from 'react';
import {
  ChevronLeft, FlaskConical, Play, Shield, Cpu, TrendingUp,
  Briefcase, Code2, Globe, Lock, FileSpreadsheet, MessageSquare, Coins, Search, Flame, Check
} from 'lucide-react';
import { motion as motionBase } from 'framer-motion';
import { useGamification } from '../hooks/useGamification';

const motion = motionBase as any;

interface LabsHubProps {
  onLaunchLab: (simulationId: string) => void;
  onOpenPython: () => void;
  onBack: () => void;
}

type LabCategory = 'All' | 'Technology' | 'Finance' | 'Professional';

interface LabEntry {
  id: string;
  title: string;
  category: Exclude<LabCategory, 'All'>;
  level: 'Beginner' | 'Intermediate';
  description: string;
  icon: React.FC<any>;
  isPython?: boolean;
}

const LABS_LIST: LabEntry[] = [
  {
    id: 'teach-the-machine',
    title: 'AI Lab 01: Teach the Machine',
    category: 'Technology',
    level: 'Beginner',
    description: 'Train a real feature-based classifier on animals, test unseen cases, and fix mistakes.',
    icon: Cpu,
  },
  {
    id: 'python-lab',
    title: 'Python Code Lab',
    category: 'Technology',
    level: 'Beginner',
    description: 'Write and run real Python 3 programs with syntax colors and error lines.',
    icon: Code2,
    isPython: true,
  },
  {
    id: 'cyber-lab',
    title: 'Cybersecurity Defense Lab',
    category: 'Technology',
    level: 'Intermediate',
    description: 'Simulate phishing, ransomware, SQL injection, and network defense.',
    icon: Shield,
  },
  {
    id: 'sim_ai_neural',
    title: 'AI & Neural Networks Lab',
    category: 'Technology',
    level: 'Beginner',
    description: 'Explore how neural networks learn patterns and make predictions.',
    icon: Cpu,
  },
  {
    id: 'sim_iot_smart',
    title: 'IoT Cybersecurity Lab',
    category: 'Technology',
    level: 'Intermediate',
    description: 'Secure smart home devices, sensors, and connected networks.',
    icon: Lock,
  },
  {
    id: 'sim_digital_privacy',
    title: 'Digital Privacy & Footprint Lab',
    category: 'Technology',
    level: 'Beginner',
    description: 'Learn how online tracking works and protect your digital identity.',
    icon: Lock,
  },
  {
    id: 'sim_blockchain_hash',
    title: 'TrustLink Blockchain Lab',
    category: 'Technology',
    level: 'Intermediate',
    description: 'Build blocks, test cryptographic hashes, and verify ledger chains.',
    icon: Cpu,
  },
  {
    id: 'sim_intro_finance',
    title: 'Introduction to Finance Lab',
    category: 'Finance',
    level: 'Beginner',
    description: 'Master saving, budgeting, and smart everyday money decisions.',
    icon: TrendingUp,
  },
  {
    id: 'sim_finance_budget',
    title: 'Banking & Accounts Lab',
    category: 'Finance',
    level: 'Beginner',
    description: 'Practice managing checking, savings, interest, and digital payments.',
    icon: TrendingUp,
  },
  {
    id: 'sim_fintech',
    title: 'Fintech Discovery Lab',
    category: 'Finance',
    level: 'Intermediate',
    description: 'See how modern payment apps, UPI, and digital wallets operate.',
    icon: Coins,
  },
  {
    id: 'sim_stock_market',
    title: 'Stock Market Basics Lab',
    category: 'Finance',
    level: 'Beginner',
    description: 'Simulate buying shares, tracking price trends, and diversifying.',
    icon: TrendingUp,
  },
  {
    id: 'sim_global_economy',
    title: 'Global Economics Lab',
    category: 'Finance',
    level: 'Intermediate',
    description: 'Explore supply, demand, trade, and inflation in a live simulation.',
    icon: Globe,
  },
  {
    id: 'sim_crypto',
    title: 'Cryptocurrency Lab',
    category: 'Finance',
    level: 'Intermediate',
    description: 'Understand how digital currencies, wallets, and keys work.',
    icon: Coins,
  },
  {
    id: 'sim_soft_comm',
    title: 'Communication Pro Lab',
    category: 'Professional',
    level: 'Beginner',
    description: 'Practice active listening, clear speaking, and team collaboration.',
    icon: MessageSquare,
  },
  {
    id: 'sim_prof_skills',
    title: 'Professional Skills Lab',
    category: 'Professional',
    level: 'Beginner',
    description: 'Build time management, leadership, and problem-solving habits.',
    icon: Briefcase,
  },
  {
    id: 'sim_social_profile',
    title: 'Social Profile Development Lab',
    category: 'Professional',
    level: 'Beginner',
    description: 'Craft a safe, impressive student portfolio and online profile.',
    icon: Briefcase,
  },
  {
    id: 'sim_office',
    title: 'Microsoft Office Skills Lab',
    category: 'Professional',
    level: 'Beginner',
    description: 'Practice real-world documents, spreadsheets, and presentations.',
    icon: FileSpreadsheet,
  },
];

export const LabsHub: React.FC<LabsHubProps> = ({ onLaunchLab, onOpenPython, onBack }) => {
  const [category, setCategory] = useState<LabCategory>('All');
  const [search, setSearch] = useState('');
  const { streak } = useGamification();

  const [lastLabId, setLastLabId] = useState<string>(() => {
    try {
      return localStorage.getItem('gs_last_lab_id') || 'teach-the-machine';
    } catch {
      return 'teach-the-machine';
    }
  });

  const handleOpen = (lab: LabEntry) => {
    setLastLabId(lab.id);
    localStorage.setItem('gs_last_lab_id', lab.id);
    if (lab.isPython) {
      onOpenPython();
    } else {
      onLaunchLab(lab.id);
    }
  };

  const featuredLab = LABS_LIST.find((l) => l.id === lastLabId) || LABS_LIST[2];

  const filtered = LABS_LIST.filter((l) => {
    const matchCat = category === 'All' || l.category === category;
    const matchQuery =
      !search.trim() ||
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQuery;
  });

  const badgeStyles: Record<Exclude<LabCategory, 'All'>, string> = {
    Technology: 'bg-teal-50 text-teal-700 border-teal-200',
    Finance: 'bg-blue-50 text-blue-700 border-blue-200',
    Professional: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  };

  const iconStyles: Record<Exclude<LabCategory, 'All'>, string> = {
    Technology: 'bg-teal-600',
    Finance: 'bg-blue-700',
    Professional: 'bg-indigo-700',
  };

  return (
    <section className="pt-24 md:pt-28 pb-20 container mx-auto px-4 md:px-6 relative z-10">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors mb-4 text-xs font-extrabold uppercase tracking-wider min-h-[36px]"
      >
        <ChevronLeft size={16} /> Back to Home
      </button>

      {/* Header + Code Sandbox Shortcut */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <FlaskConical size={24} />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              Interactive <span className="text-blue-600">Labs</span>
            </h1>
            <p className="text-slate-600 text-sm md:text-base">
              Experiment, simulate, and verify real-world concepts in your browser.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenPython}
          className="px-5 py-3 rounded-full bg-white border border-slate-200 hover:border-blue-300 text-slate-900 text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-sm w-full md:w-fit min-h-[44px]"
        >
          <Code2 size={16} className="text-blue-600" /> Python Code Sandbox
        </button>
      </div>

      {/* Continue Your Lab + Streak Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
        <div className="lg:col-span-2 glass-card rounded-3xl p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className={`w-14 h-14 rounded-2xl ${iconStyles[featuredLab.category]} text-white flex items-center justify-center shrink-0 shadow-sm`}>
              <featuredLab.icon size={26} />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                Continue Your Lab
              </span>
              <h2 className="text-lg font-extrabold text-slate-900 truncate">{featuredLab.title}</h2>
              <p className="text-xs text-slate-600 line-clamp-1">{featuredLab.description}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleOpen(featuredLab)}
            className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 shrink-0 w-full sm:w-auto min-h-[44px]"
          >
            Continue Lab <Play size={13} fill="currentColor" />
          </button>
        </div>

        <div className="rounded-3xl bg-emerald-50/90 border border-emerald-200 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
              <Flame size={15} className="text-amber-500" /> Your Lab Streak
            </span>
            <span className="text-xs font-extrabold text-emerald-700 tabular-nums">{streak || 1} Days</span>
          </div>
          <div className="grid grid-cols-7 gap-1.5 mt-2">
            {[1, 2, 3, 4, 5, 6, 7].map((day) => {
              const active = day <= Math.min(7, streak || 1);
              return (
                <div key={day} className="flex flex-col items-center gap-1">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                      active ? 'bg-emerald-600 text-white' : 'bg-white border border-emerald-200 text-slate-400'
                    }`}
                  >
                    {active ? <Check size={12} /> : day}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Filters + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {(['All', 'Technology', 'Finance', 'Professional'] as LabCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all min-h-[40px] ${
                category === cat
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search labs..."
            aria-label="Search labs"
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Labs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((lab) => {
          const Icon = lab.icon;
          return (
            <motion.article
              key={lab.id}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
              onClick={() => handleOpen(lab)}
              className="glass-card rounded-3xl p-5 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl ${iconStyles[lab.category]} text-white flex items-center justify-center shadow-sm`}>
                    <Icon size={20} />
                  </div>
                  <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border ${badgeStyles[lab.category]}`}>
                    {lab.category}
                  </span>
                </div>

                <h2 className="text-base font-extrabold text-slate-900 mb-1.5 group-hover:text-blue-600 transition-colors">
                  {lab.title}
                </h2>
                <p className="text-slate-600 text-xs leading-relaxed mb-5">
                  {lab.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">{lab.level}</span>
                <span className="text-xs font-extrabold text-blue-600 inline-flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform">
                  <Play size={13} fill="currentColor" /> Launch Lab
                </span>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
