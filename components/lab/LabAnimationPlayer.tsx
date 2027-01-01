import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell
} from 'recharts';
import {
  Hash, Wifi, Cpu, Globe, Shield, Lock, Smartphone, Database,
  TrendingUp, PieChart as PieIcon, Users, MessageSquare, ArrowRight,
  Thermometer, CheckCircle2, AlertTriangle
} from 'lucide-react';
import { LabModule } from './LabTypes';
import { calculateCompoundGrowth, calculateBudgetSplit } from '../../utils/financeSim';

interface LabAnimationPlayerProps {
  module: LabModule;
  currentStep: number;
  isPlaying: boolean;
}

const ICONS: Record<string, React.ElementType> = {
  Hash, Wifi, Cpu, Globe, Shield, Lock, Smartphone, Database,
  TrendingUp, PieChart: PieIcon, Users, MessageSquare,
};

function computeSimpleHash(input: string): string {
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const part = (n: number) => (n >>> 0).toString(16).padStart(8, '0');
  return `${part(h1)}${part(h2)}${part(h1 ^ h2)}${part(h2 + h1)}`.toUpperCase();
}

const InteractiveGrowthStage: React.FC = () => {
  const [monthly, setMonthly] = useState(100);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(10);

  const series = useMemo(() => calculateCompoundGrowth(monthly, rate, years), [monthly, rate, years]);
  const latest = series[series.length - 1];

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 md:p-6 bg-gradient-to-br from-white via-emerald-50/40 to-sky-50/60 text-slate-900 gap-4">
      <div className="grid grid-cols-3 gap-2 md:gap-3">
        <div className="bg-white/90 border border-slate-200 rounded-2xl p-3 shadow-sm">
          <div className="text-[10px] font-extrabold uppercase text-slate-500">Contributed</div>
          <div className="text-base md:text-xl font-black text-slate-900 tabular-nums">
            ${latest.contributed.toLocaleString()}
          </div>
        </div>
        <div className="bg-white/90 border border-emerald-200 rounded-2xl p-3 shadow-sm">
          <div className="text-[10px] font-extrabold uppercase text-emerald-700">Growth Earned</div>
          <div className="text-base md:text-xl font-black text-emerald-600 tabular-nums">
            +${latest.interestEarned.toLocaleString()}
          </div>
        </div>
        <div className="bg-blue-600 text-white rounded-2xl p-3 shadow-sm">
          <div className="text-[10px] font-extrabold uppercase text-blue-100">Future Total</div>
          <div className="text-base md:text-xl font-black tabular-nums">
            ${latest.totalValue.toLocaleString()}
          </div>
        </div>
      </div>

      <div className="w-full h-44 md:h-52">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={series} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748b' }} />
            <YAxis tick={{ fontSize: 11, fill: '#64748b' }} width={52} />
            <Tooltip />
            <Area type="monotone" dataKey="contributed" stackId="1" stroke="#0284c7" fill="#bae6fd" name="Your Deposits ($)" />
            <Area type="monotone" dataKey="interestEarned" stackId="1" stroke="#059669" fill="#a7f3d0" name="Compound Growth ($)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white/80 border border-slate-200 rounded-2xl p-3">
        <label className="text-xs font-bold text-slate-700 flex flex-col gap-1">
          <span>Monthly Save: <strong className="text-blue-600">${monthly}</strong></span>
          <input type="range" min={25} max={500} step={25} value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="accent-blue-600 cursor-pointer" />
        </label>
        <label className="text-xs font-bold text-slate-700 flex flex-col gap-1">
          <span>Annual Return: <strong className="text-emerald-600">{rate}%</strong></span>
          <input type="range" min={2} max={15} step={1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="accent-emerald-600 cursor-pointer" />
        </label>
        <label className="text-xs font-bold text-slate-700 flex flex-col gap-1">
          <span>Time Horizon: <strong className="text-indigo-600">{years} yrs</strong></span>
          <input type="range" min={2} max={30} step={1} value={years} onChange={(e) => setYears(Number(e.target.value))} className="accent-indigo-600 cursor-pointer" />
        </label>
      </div>
    </div>
  );
};

const InteractiveBudgetStage: React.FC = () => {
  const [income, setIncome] = useState(1000);
  const [needs, setNeeds] = useState(50);
  const [wants, setWants] = useState(30);
  const savings = Math.max(0, 100 - needs - wants);
  const split = useMemo(() => calculateBudgetSplit(income, needs, wants, savings), [income, needs, wants, savings]);

  const chartData = [
    { name: 'Needs', value: split.needsAmount, color: '#2563eb' },
    { name: 'Wants', value: split.wantsAmount, color: '#f59e0b' },
    { name: 'Savings', value: split.savingsAmount, color: '#10b981' },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 md:p-6 bg-gradient-to-br from-white via-sky-50/50 to-emerald-50/50 text-slate-900 gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <div className="h-44 md:h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={42} outerRadius={72} paddingAngle={4}>
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-2.5">
          <div className="p-3 rounded-2xl bg-blue-50 border border-blue-200 flex justify-between text-xs font-extrabold text-blue-900">
            <span>Needs ({needs}%)</span>
            <span className="tabular-nums">${split.needsAmount}</span>
          </div>
          <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 flex justify-between text-xs font-extrabold text-amber-900">
            <span>Wants ({wants}%)</span>
            <span className="tabular-nums">${split.wantsAmount}</span>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex justify-between text-xs font-extrabold text-emerald-900">
            <span>Savings ({savings}%)</span>
            <span className="tabular-nums">${split.savingsAmount}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white/80 border border-slate-200 rounded-2xl p-3">
        <label className="text-xs font-bold text-slate-700 flex flex-col gap-1">
          <span>Monthly Income: <strong className="text-slate-900">${income}</strong></span>
          <input type="range" min={200} max={5000} step={100} value={income} onChange={(e) => setIncome(Number(e.target.value))} className="accent-slate-900 cursor-pointer" />
        </label>
        <label className="text-xs font-bold text-slate-700 flex flex-col gap-1">
          <span>Needs: <strong className="text-blue-600">{needs}%</strong></span>
          <input
            type="range"
            min={20}
            max={70}
            value={needs}
            onChange={(e) => {
              const nextNeeds = Number(e.target.value);
              setNeeds(nextNeeds);
              if (nextNeeds + wants > 100) setWants(100 - nextNeeds);
            }}
            className="accent-blue-600 cursor-pointer"
          />
        </label>
        <label className="text-xs font-bold text-slate-700 flex flex-col gap-1">
          <span>Wants: <strong className="text-amber-600">{wants}%</strong></span>
          <input
            type="range"
            min={5}
            max={100 - needs}
            value={wants}
            onChange={(e) => setWants(Number(e.target.value))}
            className="accent-amber-500 cursor-pointer"
          />
        </label>
      </div>
    </div>
  );
};

const InteractiveHashStage: React.FC = () => {
  const [text, setText] = useState('Geniusphere Block #104');
  const hash = useMemo(() => computeSimpleHash(text), [text]);

  return (
    <div className="w-full h-full flex flex-col justify-center p-5 md:p-8 bg-gradient-to-br from-white via-amber-50/40 to-sky-50/50 text-slate-900 gap-4">
      <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
        Live Avalanche Effect Sandbox
      </div>
      <label className="block">
        <span className="text-xs font-bold text-slate-600 mb-1 block">Type anything (try changing 1 letter):</span>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-300 text-sm font-bold text-slate-900 focus:outline-none focus:border-blue-500"
        />
      </label>
      <div className="p-4 rounded-2xl bg-slate-900 text-emerald-300 font-mono text-xs md:text-sm break-all border border-slate-800 shadow-inner">
        <div className="text-[10px] text-slate-400 uppercase mb-1">Generated Digital Fingerprint (Hash)</div>
        {hash}
      </div>
    </div>
  );
};

const InteractiveIoTStage: React.FC = () => {
  const [temp, setTemp] = useState(28);
  const acActive = temp >= 26;

  return (
    <div className="w-full h-full flex flex-col justify-center p-5 md:p-8 bg-gradient-to-br from-white via-sky-50/60 to-emerald-50/50 text-slate-900 gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center shadow-sm">
          <Thermometer className={`mx-auto mb-2 ${acActive ? 'text-rose-500' : 'text-sky-600'}`} size={26} />
          <div className="text-xs font-extrabold text-slate-700">Room Sensor</div>
          <div className="text-xl font-black text-slate-900 tabular-nums">{temp}°C</div>
        </div>
        <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-center">
          <Wifi className="mx-auto mb-2 text-blue-600" size={24} />
          <div className="text-xs font-extrabold text-blue-800">Rule Engine</div>
          <div className="text-[11px] text-blue-700 font-semibold mt-0.5">If Temp &ge; 26°C &rarr; Cool</div>
        </div>
        <div className={`p-4 rounded-2xl border text-center transition-colors ${acActive ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'}`}>
          {acActive ? (
            <CheckCircle2 className="mx-auto mb-2 text-emerald-600" size={26} />
          ) : (
            <AlertTriangle className="mx-auto mb-2 text-slate-400" size={26} />
          )}
          <div className="text-xs font-extrabold text-slate-800">Smart Cooling</div>
          <div className={`text-xs font-bold mt-0.5 ${acActive ? 'text-emerald-700' : 'text-slate-500'}`}>
            {acActive ? 'ON (Cooling Room)' : 'STANDBY (Eco Mode)'}
          </div>
        </div>
      </div>

      <label className="bg-white/90 border border-slate-200 rounded-2xl p-4 flex flex-col gap-2 text-xs font-bold text-slate-700">
        <span>Adjust Room Temperature: <strong className="text-blue-600">{temp}°C</strong></span>
        <input type="range" min={18} max={36} value={temp} onChange={(e) => setTemp(Number(e.target.value))} className="accent-blue-600 cursor-pointer" />
      </label>
    </div>
  );
};

export const LabAnimationPlayer: React.FC<LabAnimationPlayerProps> = ({ module, currentStep }) => {
  if (module.animationType === 'growth_chart') {
    return <InteractiveGrowthStage />;
  }
  if (module.animationType === 'budget_pie') {
    return <InteractiveBudgetStage />;
  }
  if (module.animationType === 'hashing') {
    return <InteractiveHashStage />;
  }
  if (module.animationType === 'iot_sensor') {
    return <InteractiveIoTStage />;
  }

  const IconComp = (module.icon && ICONS[module.icon]) || Cpu;
  const steps = module.animationSteps;
  const current = steps[currentStep] || steps[0];

  return (
    <div className="w-full h-full flex flex-col justify-between p-5 md:p-7 bg-gradient-to-br from-white via-sky-50/50 to-indigo-50/60 text-slate-900 gap-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-extrabold text-blue-700">
          <IconComp size={14} /> Step {currentStep + 1} of {steps.length}
        </span>
        {current?.microcopy && (
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            {current.microcopy}
          </span>
        )}
      </div>

      {/* Modern Light Process Nodes */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-auto">
        {steps.map((step, idx) => {
          const isCurrent = idx === currentStep;
          const isPast = idx < currentStep;
          return (
            <motion.div
              key={step.label}
              animate={{ scale: isCurrent ? 1.03 : 1 }}
              transition={{ duration: 0.2 }}
              className={`p-3 rounded-2xl border transition-colors flex flex-col justify-between gap-2 ${
                isCurrent
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                  : isPast
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-white border-slate-200 text-slate-600'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-extrabold uppercase ${isCurrent ? 'text-blue-100' : 'text-slate-400'}`}>
                  Step {idx + 1}
                </span>
                {idx < steps.length - 1 && (
                  <ArrowRight size={13} className={isCurrent ? 'text-white' : 'text-slate-300'} />
                )}
              </div>
              <div className="text-xs font-extrabold leading-snug">{step.label}</div>
            </motion.div>
          );
        })}
      </div>

      <div className="bg-white/90 border border-slate-200 rounded-2xl p-4 text-sm font-semibold text-slate-800">
        {current?.text}
      </div>
    </div>
  );
};
