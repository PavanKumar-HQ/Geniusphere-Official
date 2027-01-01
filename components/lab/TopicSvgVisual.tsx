import React from 'react';
import { motion } from 'framer-motion';

interface TopicSvgVisualProps {
  simulationId: string;
  moduleIndex: number;
  moduleTitle: string;
  stepIndex: number;
  stepLabel: string;
  stepLabels: string[];
  microcopy?: string;
  intensity?: number;
}

const TOPIC_START_OFFSET: Record<string, number> = {
  sim_ai_neural: 0,
  sim_blockchain_hash: 1,
  sim_iot_smart: 8,
  sim_office: 7,
  sim_digital_privacy: 5,
  sim_intro_finance: 3,
  sim_fintech: 2,
  sim_finance_budget: 4,
  sim_stock_market: 7,
  sim_crypto: 1,
  sim_global_economy: 2,
  sim_prof_skills: 9,
  sim_time_matrix: 6,
  sim_soft_comm: 8,
  sim_social_profile: 9,
};

function short(text: string, max = 14): string {
  if (!text) return '';
  return text.length > max ? `${text.slice(0, max - 2)}..` : text;
}

export const TopicSvgVisual: React.FC<TopicSvgVisualProps> = ({
  simulationId,
  moduleIndex,
  moduleTitle,
  stepIndex,
  stepLabel,
  stepLabels,
  microcopy,
  intensity = 70,
}) => {
  const scaleFactor = Math.max(0.35, Math.min(1.15, intensity / 75));
  const baseOffset = TOPIC_START_OFFSET[simulationId] ?? 0;
  const variant = (baseOffset + moduleIndex * 3) % 10;
  const s0 = short(stepLabels[0] || 'Input', 13);
  const s1 = short(stepLabels[1] || 'Process', 13);
  const s2 = short(stepLabels[2] || 'Check', 13);
  const s3 = short(stepLabels[3] || 'Output', 13);

  const renderScene = () => {
    switch (variant) {
      case 0: {
        // Multi-layer Neural / Node Mesh
        const inputs = [44, 88, 132];
        const hidden = [64, 112];
        return (
          <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={moduleTitle}>
            {inputs.map((iy) =>
              hidden.map((hy) => (
                <line key={`${iy}-${hy}`} x1="115" y1={iy} x2="275" y2={hy} stroke={stepIndex >= 1 ? '#2563eb' : '#cbd5e1'} strokeWidth="2.5" strokeDasharray={stepIndex === 1 ? '6 4' : undefined} />
              ))
            )}
            {hidden.map((hy) => (
              <line key={`h-${hy}`} x1="275" y1={hy} x2="430" y2="88" stroke={stepIndex >= 2 ? '#10b981' : '#cbd5e1'} strokeWidth="2.5" />
            ))}
            <line x1="430" y1="88" x2="575" y2="88" stroke={stepIndex >= 3 ? '#10b981' : '#cbd5e1'} strokeWidth="4" />
            {inputs.map((iy, idx) => (
              <circle key={iy} cx="115" cy={iy} r="14" fill={stepIndex === 0 ? '#2563eb' : '#e0f2fe'} stroke="#0284c7" strokeWidth="2.5" data-idx={idx} />
            ))}
            {hidden.map((hy) => (
              <circle key={hy} cx="275" cy={hy} r="17" fill={stepIndex === 1 ? '#2563eb' : '#eff6ff'} stroke="#2563eb" strokeWidth="2.5" />
            ))}
            <motion.path d="M430 48 L462 60 V90 C462 112 446 124 430 132 C414 124 398 112 398 90 V60 Z" fill={stepIndex >= 2 ? '#10b981' : '#ffffff'} stroke="#059669" strokeWidth="3" animate={{ scale: stepIndex === 2 ? 1.07 : 1 }} />
            <text x="430" y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex >= 2 ? '#fff' : '#047857'}>{short(s2, 9)}</text>
            <rect x="530" y="58" width="96" height="60" rx="14" fill={stepIndex >= 3 ? '#059669' : '#f8fafc'} stroke="#059669" strokeWidth="2.5" />
            <text x="578" y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex >= 3 ? '#fff' : '#047857'}>{s3}</text>
          </svg>
        );
      }

      case 1: {
        // 3 Linked Blocks Diagram
        const blocks = [
          { x: 60, lbl: s0, tag: `#${101 + moduleIndex}` },
          { x: 255, lbl: s1, tag: `#${102 + moduleIndex}` },
          { x: 450, lbl: s3, tag: `#${103 + moduleIndex}` },
        ];
        return (
          <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={moduleTitle}>
            <line x1="195" y1="88" x2="255" y2="88" stroke={stepIndex >= 1 ? '#d97706' : '#cbd5e1'} strokeWidth="5" strokeDasharray="6 4" />
            <line x1="390" y1="88" x2="450" y2="88" stroke={stepIndex >= 2 ? '#10b981' : '#cbd5e1'} strokeWidth="5" strokeDasharray="6 4" />
            {blocks.map((b, i) => {
              const active = i === Math.min(2, stepIndex);
              const done = stepIndex >= i + 1;
              return (
                <motion.g key={b.tag} animate={{ y: active ? -4 : 0 }}>
                  <rect x={b.x} y="42" width="135" height="92" rx="16" fill={active ? '#fef3c7' : done ? '#ecfdf5' : '#ffffff'} stroke={active ? '#d97706' : done ? '#10b981' : '#94a3b8'} strokeWidth="3" />
                  <text x={b.x + 67} y="68" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0f172a">{b.lbl}</text>
                  <rect x={b.x + 20} y="82" width="95" height="24" rx="6" fill="#0f172a" />
                  <text x={b.x + 67} y="98" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#34d399">{b.tag}</text>
                  <text x={b.x + 67} y="124" textAnchor="middle" fontSize="10" fontWeight="800" fill={done ? '#059669' : '#64748b'}>{done ? 'VERIFIED ✓' : 'ACTIVE'}</text>
                </motion.g>
              );
            })}
          </svg>
        );
      }

      case 2: {
        // Radial Hub & 4 Orbital Satellites
        const sats = [
          { x: 165, y: 44, t: s0 },
          { x: 515, y: 44, t: s1 },
          { x: 515, y: 132, t: s2 },
          { x: 165, y: 132, t: s3 },
        ];
        return (
          <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={moduleTitle}>
            {sats.map((s, idx) => (
              <g key={s.t + idx}>
                <line x1="340" y1="88" x2={s.x} y2={s.y} stroke={idx <= stepIndex ? '#2563eb' : '#cbd5e1'} strokeWidth="3" strokeDasharray={idx === stepIndex ? '5 4' : undefined} />
                <rect x={s.x - 58} y={s.y - 18} width="116" height="36" rx="18" fill={idx === stepIndex ? '#2563eb' : idx < stepIndex ? '#ecfdf5' : '#ffffff'} stroke={idx === stepIndex ? '#1d4ed8' : '#94a3b8'} strokeWidth="2.5" />
                <text x={s.x} y={s.y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill={idx === stepIndex ? '#fff' : '#1e293b'}>{s.t}</text>
              </g>
            ))}
            <circle cx="340" cy="88" r="34" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
            <text x="340" y="92" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">CORE HUB</text>
          </svg>
        );
      }

      case 3: {
        // Exponential Growth Area Curve
        const pts = [
          { x: 95, y: 130, t: s0 },
          { x: 255, y: 108, t: s1 },
          { x: 415, y: 74, t: s2 },
          { x: 575, y: 34, t: s3 },
        ];
        return (
          <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={moduleTitle}>
            <line x1="65" y1="142" x2="615" y2="142" stroke="#cbd5e1" strokeWidth="2.5" />
            <path d="M95 130 Q 280 116, 415 74 T 575 34 L 575 142 L 95 142 Z" fill="rgba(16, 185, 129, 0.14)" />
            <motion.path d="M95 130 Q 280 116, 415 74 T 575 34" fill="none" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" animate={{ pathLength: (stepIndex + 1) / 4 }} transition={{ duration: 0.45 }} />
            {pts.map((p, i) => (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r={i === stepIndex ? 11 : 7} fill={i <= stepIndex ? '#059669' : '#e2e8f0'} stroke="#fff" strokeWidth="2.5" />
                <text x={p.x} y="160" textAnchor="middle" fontSize="10" fontWeight="800" fill={i === stepIndex ? '#047857' : '#64748b'}>{p.t}</text>
              </g>
            ))}
          </svg>
        );
      }

      case 4: {
        // Proportional Horizontal Allocation Bars
        const bars = [
          { t: s1, w: 260, c: '#2563eb', y: 34 },
          { t: s2, w: 190, c: '#f59e0b', y: 76 },
          { t: s3, w: 140, c: '#10b981', y: 118 },
        ];
        return (
          <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={moduleTitle}>
            <rect x="55" y="46" width="120" height="82" rx="18" fill="#0f172a" />
            <text x="115" y="91" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">{s0}</text>
            {bars.map((b, i) => (
              <g key={i}>
                <line x1="175" y1="88" x2="225" y2={b.y + 14} stroke={stepIndex >= i + 1 ? b.c : '#cbd5e1'} strokeWidth="3" />
                <rect x="230" y={b.y} width="365" height="28" rx="10" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="1.5" />
                <motion.rect x="230" y={b.y} height="28" rx="10" fill={b.c} animate={{ width: stepIndex >= i + 1 || stepIndex === 0 ? b.w : 34 }} transition={{ duration: 0.4 }} />
                <text x="242" y={b.y + 18} fontSize="11" fontWeight="800" fill="#ffffff">{b.t}</text>
              </g>
            ))}
          </svg>
        );
      }

      case 5: {
        // Security Gate Shield Verification
        return (
          <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={moduleTitle}>
            <rect x="65" y="46" width="145" height="84" rx="14" fill="#ffffff" stroke="#64748b" strokeWidth="2.5" />
            <text x="137" y="92" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">{s0}</text>
            <line x1="210" y1="88" x2="295" y2="88" stroke="#f59e0b" strokeWidth="3.5" strokeDasharray="5 5" />
            <motion.path d="M340 36 L385 52 V92 C385 120 365 136 340 146 C315 136 295 120 295 92 V52 Z" fill={stepIndex >= 2 ? '#10b981' : '#e0e7ff'} stroke="#4f46e5" strokeWidth="3" />
            <text x="340" y="96" textAnchor="middle" fontSize="10" fontWeight="900" fill={stepIndex >= 2 ? '#fff' : '#312e81'}>{short(s2, 10)}</text>
            <line x1="390" y1="88" x2="465" y2="88" stroke={stepIndex >= 3 ? '#10b981' : '#cbd5e1'} strokeWidth="3.5" />
            <rect x="470" y="46" width="145" height="84" rx="16" fill={stepIndex >= 3 ? '#ecfdf5' : '#f8fafc'} stroke="#10b981" strokeWidth="2.5" />
            <text x="542" y="92" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">{s3}</text>
          </svg>
        );
      }

      case 6: {
        // 2x2 Quadrant Matrix Grid
        const quads = [
          { x: 185, y: 26, title: s0, bg: '#fee2e2', fg: '#991b1b' },
          { x: 350, y: 26, title: s1, bg: '#dbeafe', fg: '#1e40af' },
          { x: 185, y: 92, title: s2, bg: '#fef3c7', fg: '#92400e' },
          { x: 350, y: 92, title: s3, bg: '#d1fae5', fg: '#065f46' },
        ];
        return (
          <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={moduleTitle}>
            {quads.map((q, idx) => (
              <g key={idx}>
                <rect x={q.x} y={q.y} width="155" height="58" rx="12" fill={q.bg} stroke={idx === stepIndex ? '#2563eb' : '#cbd5e1'} strokeWidth={idx === stepIndex ? '3.5' : '1.5'} />
                <text x={q.x + 77} y={q.y + 33} textAnchor="middle" fontSize="11" fontWeight="900" fill={q.fg}>{q.title}</text>
              </g>
            ))}
          </svg>
        );
      }

      case 7: {
        // Ascending Vertical Bar Telemetry Chart
        const cols = [
          { x: 140, h: 40, t: s0, c: '#38bdf8' },
          { x: 255, h: 64, t: s1, c: '#3b82f6' },
          { x: 370, h: 86, t: s2, c: '#6366f1' },
          { x: 485, h: 108, t: s3, c: '#10b981' },
        ];
        return (
          <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={moduleTitle}>
            <line x1="95" y1="138" x2="585" y2="138" stroke="#cbd5e1" strokeWidth="2.5" />
            {cols.map((col, idx) => (
              <g key={idx} opacity={idx <= stepIndex ? 1 : 0.35}>
                <rect x={col.x - 28} y={138 - col.h} width="56" height={col.h} rx="10" fill={col.c} />
                <text x={col.x} y="158" textAnchor="middle" fontSize="10" fontWeight="800" fill="#334155">{col.t}</text>
              </g>
            ))}
          </svg>
        );
      }

      case 8: {
        // Wireless Broadcast Waves -> Cloud -> Receiver
        return (
          <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={moduleTitle}>
            <rect x="65" y="54" width="115" height="72" rx="18" fill={stepIndex === 0 ? '#0284c7' : '#e0f2fe'} stroke="#0284c7" strokeWidth="3" />
            <text x="122" y="94" textAnchor="middle" fontSize="11" fontWeight="800" fill={stepIndex === 0 ? '#fff' : '#0369a1'}>{s0}</text>
            {[0, 1, 2].map((arc) => (
              <motion.path key={arc} d={`M ${205 + arc * 18} 68 Q ${220 + arc * 18} 90 ${205 + arc * 18} 112`} fill="none" stroke={stepIndex >= 1 ? '#0ea5e9' : '#cbd5e1'} strokeWidth="4" strokeLinecap="round" animate={{ opacity: stepIndex === 1 ? [0.3, 1, 0.3] : 1 }} transition={{ duration: 1, repeat: Infinity, delay: arc * 0.2 }} />
            ))}
            <path d="M300 114 H425 C438 114 446 104 446 92 C446 80 436 72 424 73 C418 56 398 46 376 50 C360 52 348 62 342 74 C324 74 300 84 300 98 Z" fill={stepIndex === 2 ? '#2563eb' : '#eff6ff'} stroke="#2563eb" strokeWidth="3" />
            <text x="372" y="96" textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex === 2 ? '#fff' : '#1d4ed8'}>{s2}</text>
            <line x1="448" y1="90" x2="500" y2="90" stroke={stepIndex >= 3 ? '#10b981' : '#cbd5e1'} strokeWidth="4" strokeDasharray="6 4" />
            <rect x="505" y="54" width="115" height="72" rx="18" fill={stepIndex >= 3 ? '#10b981' : '#f8fafc'} stroke="#059669" strokeWidth="3" />
            <text x="562" y="94" textAnchor="middle" fontSize="11" fontWeight="800" fill={stepIndex >= 3 ? '#fff' : '#047857'}>{s3}</text>
          </svg>
        );
      }

      default: {
        // 4-Stage Cycle Ring Diagram
        const corners = [
          { x: 145, y: 50, t: s0 },
          { x: 535, y: 50, t: s1 },
          { x: 535, y: 126, t: s2 },
          { x: 145, y: 126, t: s3 },
        ];
        return (
          <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={moduleTitle}>
            <circle cx="340" cy="88" r="52" fill="none" stroke="#e2e8f0" strokeWidth="8" />
            <motion.circle cx="340" cy="88" r="52" fill="none" stroke="#7c3aed" strokeWidth="8" strokeDasharray="327" animate={{ strokeDashoffset: 327 - ((stepIndex + 1) / 4) * 327 }} />
            <text x="340" y="92" textAnchor="middle" fontSize="11" fontWeight="900" fill="#4c1d95">CYCLE</text>
            {corners.map((n, i) => (
              <g key={i}>
                <rect x={n.x - 56} y={n.y - 18} width="112" height="36" rx="12" fill={i === stepIndex ? '#7c3aed' : '#ffffff'} stroke="#7c3aed" strokeWidth="2.5" />
                <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill={i === stepIndex ? '#fff' : '#5b21b6'}>{n.t}</text>
              </g>
            ))}
          </svg>
        );
      }
    }
  };

  return (
    <div className="w-full rounded-2xl bg-gradient-to-br from-sky-50/90 via-white to-indigo-50/90 border border-slate-200/80 p-3 md:p-5 space-y-3 shadow-inner">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-extrabold text-slate-700 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>LAB {String(moduleIndex + 1).padStart(2, '0')} · INTERACTIVE SVG STAGE</span>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500">
          <span>Signal Load: <strong className="text-blue-700 tabular-nums">{Math.round(scaleFactor * 75)}%</strong></span>
        </div>
      </div>
      {renderScene()}
      <div className="flex flex-wrap items-center justify-between gap-2 px-2 text-xs bg-white/85 border border-slate-200/80 rounded-xl py-2">
        <span className="font-extrabold text-blue-700">
          Step {stepIndex + 1}: {stepLabel}
        </span>
        {microcopy && (
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold">
            {microcopy}
          </span>
        )}
      </div>
    </div>
  );
};
