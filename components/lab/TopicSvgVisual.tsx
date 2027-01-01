import React from 'react';
import { motion } from 'framer-motion';

interface TopicSvgVisualProps {
  simulationId: string;
  stepIndex: number;
  stepLabel: string;
  microcopy?: string;
}

export const TopicSvgVisual: React.FC<TopicSvgVisualProps> = ({
  simulationId,
  stepIndex,
  stepLabel,
  microcopy,
}) => {
  const renderScene = () => {
    // 1. AI & Neural Network Guardrails
    if (simulationId === 'sim_ai_neural') {
      const inputs = [44, 88, 132];
      const hidden = [64, 112];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label="AI Neural Guardrail SVG">
          {inputs.map((iy) =>
            hidden.map((hy) => (
              <line key={`${iy}-${hy}`} x1="110" y1={iy} x2="270" y2={hy} stroke={stepIndex >= 1 ? '#3b82f6' : '#cbd5e1'} strokeWidth="2.5" strokeDasharray={stepIndex === 1 ? '6 4' : undefined} />
            ))
          )}
          {hidden.map((hy) => (
            <line key={`h-${hy}`} x1="270" y1={hy} x2="430" y2="88" stroke={stepIndex >= 2 ? '#10b981' : '#cbd5e1'} strokeWidth="2.5" />
          ))}
          <line x1="430" y1="88" x2="575" y2="88" stroke={stepIndex >= 3 ? '#10b981' : '#cbd5e1'} strokeWidth="4" />

          {inputs.map((iy, idx) => (
            <g key={iy}>
              <circle cx="110" cy={iy} r="15" fill={stepIndex === 0 ? '#2563eb' : '#e0f2fe'} stroke="#0284c7" strokeWidth="2.5" />
              <text x="110" y={iy + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex === 0 ? '#fff' : '#0369a1'}>In{idx + 1}</text>
            </g>
          ))}
          {hidden.map((hy, idx) => (
            <g key={hy}>
              <circle cx="270" cy={hy} r="18" fill={stepIndex === 1 ? '#2563eb' : '#eff6ff'} stroke="#2563eb" strokeWidth="2.5" />
              <text x="270" y={hy + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex === 1 ? '#fff' : '#1d4ed8'}>N{idx + 1}</text>
            </g>
          ))}

          {/* Guardrail Shield Polygon */}
          <motion.path
            d="M430 48 L462 60 V90 C462 112 446 124 430 132 C414 124 398 112 398 90 V60 Z"
            fill={stepIndex >= 2 ? '#10b981' : '#ffffff'}
            stroke={stepIndex >= 2 ? '#059669' : '#64748b'}
            strokeWidth="3"
            animate={{ scale: stepIndex === 2 ? 1.08 : 1 }}
          />
          <text x="430" y="93" textAnchor="middle" fontSize="11" fontWeight="800" fill={stepIndex >= 2 ? '#fff' : '#334155'}>LOCK</text>

          <rect x="540" y="60" width="76" height="56" rx="14" fill={stepIndex >= 3 ? '#059669' : '#f8fafc'} stroke="#059669" strokeWidth="2.5" />
          <text x="578" y="92" textAnchor="middle" fontSize="11" fontWeight="800" fill={stepIndex >= 3 ? '#fff' : '#047857'}>SAFE AI</text>
        </svg>
      );
    }

    // 2. Blockchain & Crypto Linked Blocks
    if (simulationId === 'sim_blockchain_hash' || simulationId === 'sim_crypto') {
      const blocks = [
        { x: 60, id: '#102', hash: '0x4F9A' },
        { x: 255, id: '#103', hash: '0x8C2E' },
        { x: 450, id: '#104', hash: '0x1D7B' },
      ];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label="Linked Blockchain SVG">
          <line x1="195" y1="88" x2="255" y2="88" stroke={stepIndex >= 1 ? '#d97706' : '#cbd5e1'} strokeWidth="5" strokeDasharray="6 4" />
          <line x1="390" y1="88" x2="450" y2="88" stroke={stepIndex >= 2 ? '#10b981' : '#cbd5e1'} strokeWidth="5" strokeDasharray="6 4" />
          {blocks.map((b, i) => {
            const active = i === Math.min(2, stepIndex);
            const verified = stepIndex >= i + 1;
            return (
              <motion.g key={b.id} animate={{ y: active ? -4 : 0 }}>
                <rect
                  x={b.x}
                  y="42"
                  width="135"
                  height="92"
                  rx="16"
                  fill={active ? '#fef3c7' : verified ? '#ecfdf5' : '#ffffff'}
                  stroke={active ? '#d97706' : verified ? '#10b981' : '#94a3b8'}
                  strokeWidth="3"
                />
                <text x={b.x + 67} y="70" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">Block {b.id}</text>
                <rect x={b.x + 18} y="82" width="99" height="24" rx="6" fill="#0f172a" />
                <text x={b.x + 67} y="98" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#34d399">{b.hash}</text>
                <text x={b.x + 67} y="124" textAnchor="middle" fontSize="10" fontWeight="800" fill={verified ? '#059669' : '#64748b'}>
                  {verified ? 'SEALED ✓' : 'HASHING...'}
                </text>
              </motion.g>
            );
          })}
        </svg>
      );
    }

    // 3. IoT Sensor -> Radio Waves -> Cloud -> Device
    if (simulationId === 'sim_iot_smart') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label="IoT Smart Sensor SVG">
          {/* Sensor Node */}
          <rect x="60" y="54" width="110" height="72" rx="18" fill={stepIndex === 0 ? '#0284c7' : '#e0f2fe'} stroke="#0284c7" strokeWidth="3" />
          <text x="115" y="88" textAnchor="middle" fontSize="12" fontWeight="800" fill={stepIndex === 0 ? '#fff' : '#0369a1'}>SENSOR</text>
          <text x="115" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fill={stepIndex === 0 ? '#bae6fd' : '#0284c7'}>28°C / 35%</text>

          {/* Wi-Fi Arcs */}
          {[0, 1, 2].map((arc) => (
            <motion.path
              key={arc}
              d={`M ${205 + arc * 18} 68 Q ${220 + arc * 18} 90 ${205 + arc * 18} 112`}
              fill="none"
              stroke={stepIndex >= 1 ? '#0ea5e9' : '#cbd5e1'}
              strokeWidth="4"
              strokeLinecap="round"
              animate={{ opacity: stepIndex === 1 ? [0.3, 1, 0.3] : 1 }}
              transition={{ duration: 1, repeat: Infinity, delay: arc * 0.2 }}
            />
          ))}

          {/* Cloud Rule Engine */}
          <path
            d="M310 112 H415 C428 112 436 102 436 90 C436 78 426 70 414 71 C408 54 390 44 370 48 C355 50 344 60 340 72 C324 72 310 82 310 96 Z"
            fill={stepIndex === 2 ? '#2563eb' : '#eff6ff'}
            stroke="#2563eb"
            strokeWidth="3"
          />
          <text x="372" y="94" textAnchor="middle" fontSize="11" fontWeight="800" fill={stepIndex === 2 ? '#fff' : '#1d4ed8'}>CLOUD RULE</text>

          <line x1="440" y1="90" x2="505" y2="90" stroke={stepIndex >= 3 ? '#10b981' : '#cbd5e1'} strokeWidth="4" strokeDasharray="6 4" />

          {/* Smart Actuator */}
          <rect x="510" y="54" width="115" height="72" rx="18" fill={stepIndex >= 3 ? '#10b981' : '#f8fafc'} stroke="#059669" strokeWidth="3" />
          <text x="567" y="88" textAnchor="middle" fontSize="12" fontWeight="800" fill={stepIndex >= 3 ? '#fff' : '#047857'}>SMART AC</text>
          <text x="567" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fill={stepIndex >= 3 ? '#d1fae5' : '#059669'}>
            {stepIndex >= 3 ? 'ACTIVE ✓' : 'STANDBY'}
          </text>
        </svg>
      );
    }

    // 4. Compound Growth & Stock Market Exponential SVG Curve
    if (simulationId === 'sim_intro_finance' || simulationId === 'sim_stock_market') {
      const pts = [
        { x: 90, y: 132, lbl: 'Start' },
        { x: 250, y: 112, lbl: 'Year 5' },
        { x: 410, y: 78, lbl: 'Year 10' },
        { x: 575, y: 34, lbl: 'Year 20' },
      ];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label="Compound Growth Curve SVG">
          <line x1="65" y1="142" x2="610" y2="142" stroke="#cbd5e1" strokeWidth="2.5" />
          <line x1="65" y1="24" x2="65" y2="142" stroke="#cbd5e1" strokeWidth="2.5" />
          <path d="M90 132 Q 280 118, 410 78 T 575 34 L 575 142 L 90 142 Z" fill="rgba(16, 185, 129, 0.14)" />
          <motion.path
            d="M90 132 Q 280 118, 410 78 T 575 34"
            fill="none"
            stroke="#059669"
            strokeWidth="4.5"
            strokeLinecap="round"
            initial={{ pathLength: 0.2 }}
            animate={{ pathLength: (stepIndex + 1) / 4 }}
            transition={{ duration: 0.45 }}
          />
          {pts.map((p, i) => (
            <g key={p.lbl}>
              <circle cx={p.x} cy={p.y} r={i === stepIndex ? 11 : 7} fill={i <= stepIndex ? '#059669' : '#e2e8f0'} stroke="#ffffff" strokeWidth="2.5" />
              <text x={p.x} y="160" textAnchor="middle" fontSize="11" fontWeight="800" fill={i === stepIndex ? '#047857' : '#64748b'}>{p.lbl}</text>
            </g>
          ))}
        </svg>
      );
    }

    // 5. Budget 50 / 30 / 20 Flow Bars SVG
    if (simulationId === 'sim_finance_budget') {
      const bars = [
        { label: '50% Needs', w: 230, color: '#2563eb', y: 34 },
        { label: '30% Wants', w: 145, color: '#f59e0b', y: 76 },
        { label: '20% Savings', w: 105, color: '#10b981', y: 118 },
      ];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label="Budget Allocation Bars SVG">
          <rect x="55" y="46" width="110" height="82" rx="18" fill="#0f172a" />
          <text x="110" y="84" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">INCOME</text>
          <text x="110" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#93c5fd">100%</text>
          {bars.map((b, i) => (
            <g key={b.label}>
              <line x1="165" y1="88" x2="225" y2={b.y + 14} stroke={stepIndex >= i + 1 ? b.color : '#cbd5e1'} strokeWidth="3" />
              <rect x="230" y={b.y} width="360" height="28" rx="10" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="1.5" />
              <motion.rect
                x="230"
                y={b.y}
                height="28"
                rx="10"
                fill={b.color}
                animate={{ width: stepIndex >= i + 1 || stepIndex === 0 ? b.w : 28 }}
                transition={{ duration: 0.4 }}
              />
              <text x="242" y={b.y + 18} fontSize="11" fontWeight="800" fill="#ffffff">{b.label}</text>
            </g>
          ))}
        </svg>
      );
    }

    // 6. Privacy Shield & Encryption SVG
    if (simulationId === 'sim_digital_privacy') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label="Digital Privacy Shield SVG">
          <rect x="65" y="42" width="150" height="92" rx="14" fill="#ffffff" stroke="#64748b" strokeWidth="2.5" />
          <text x="140" y="82" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">WEB TRACKERS</text>
          <text x="140" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ef4444">Cookies &amp; GPS Probe</text>

          <line x1="215" y1="88" x2="305" y2="88" stroke="#ef4444" strokeWidth="3.5" strokeDasharray="5 5" />

          <motion.path
            d="M345 36 L390 52 V92 C390 120 370 136 345 146 C320 136 300 120 300 92 V52 Z"
            fill={stepIndex >= 2 ? '#10b981' : '#e0e7ff'}
            stroke="#4f46e5"
            strokeWidth="3"
            animate={{ scale: stepIndex === 2 ? 1.08 : 1 }}
          />
          <text x="345" y="96" textAnchor="middle" fontSize="11" fontWeight="900" fill={stepIndex >= 2 ? '#ffffff' : '#312e81'}>2FA + SHIELD</text>

          <line x1="395" y1="88" x2="465" y2="88" stroke={stepIndex >= 3 ? '#10b981' : '#cbd5e1'} strokeWidth="3.5" />
          <rect x="470" y="48" width="145" height="80" rx="16" fill={stepIndex >= 3 ? '#ecfdf5' : '#f8fafc'} stroke="#10b981" strokeWidth="2.5" />
          <text x="542" y="86" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">PRIVATE DATA</text>
          <text x="542" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">Protected ✓</text>
        </svg>
      );
    }

    // 7. Time Matrix 2x2 Quadrant Grid SVG
    if (simulationId === 'sim_time_matrix') {
      const quads = [
        { x: 185, y: 26, title: 'Q1: DO NOW', bg: '#fee2e2', fg: '#991b1b' },
        { x: 350, y: 26, title: 'Q2: SCHEDULE', bg: '#dbeafe', fg: '#1e40af' },
        { x: 185, y: 92, title: 'Q3: DELEGATE', bg: '#fef3c7', fg: '#92400e' },
        { x: 350, y: 92, title: 'Q4: CUT NOISE', bg: '#f1f5f9', fg: '#475569' },
      ];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label="Time Management 4-Quadrant Matrix SVG">
          {quads.map((q, idx) => (
            <g key={q.title}>
              <rect
                x={q.x}
                y={q.y}
                width="155"
                height="58"
                rx="12"
                fill={q.bg}
                stroke={idx === stepIndex ? '#2563eb' : '#cbd5e1'}
                strokeWidth={idx === stepIndex ? '3.5' : '1.5'}
              />
              <text x={q.x + 77} y={q.y + 33} textAnchor="middle" fontSize="12" fontWeight="900" fill={q.fg}>{q.title}</text>
            </g>
          ))}
        </svg>
      );
    }

    // 8. Spreadsheet Grid -> Bar Chart SVG (Office)
    if (simulationId === 'sim_office') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label="Spreadsheet Formula to Chart SVG">
          <rect x="65" y="36" width="160" height="104" rx="12" fill="#ffffff" stroke="#3b82f6" strokeWidth="2.5" />
          <line x1="65" y1="68" x2="225" y2="68" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="65" y1="102" x2="225" y2="102" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="145" y1="36" x2="145" y2="140" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="105" y="56" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e293b">Math</text>
          <text x="185" y="56" textAnchor="middle" fontSize="11" fontWeight="800" fill="#2563eb">88</text>
          <text x="105" y="90" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e293b">Code</text>
          <text x="185" y="90" textAnchor="middle" fontSize="11" fontWeight="800" fill="#2563eb">95</text>
          <text x="145" y="126" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="800" fill="#059669">=SUM(B1:B2)</text>

          <line x1="225" y1="88" x2="430" y2="88" stroke={stepIndex >= 1 ? '#2563eb' : '#cbd5e1'} strokeWidth="4" strokeDasharray="6 4" />
          <rect x="295" y="66" width="90" height="44" rx="12" fill={stepIndex === 1 || stepIndex === 2 ? '#2563eb' : '#eff6ff'} stroke="#2563eb" strokeWidth="2" />
          <text x="340" y="92" textAnchor="middle" fontSize="11" fontWeight="800" fill={stepIndex === 1 || stepIndex === 2 ? '#fff' : '#1d4ed8'}>FORMULA</text>

          <rect x="435" y="36" width="175" height="104" rx="14" fill="#f8fafc" stroke="#10b981" strokeWidth="2.5" />
          <rect x="465" y="76" width="24" height="46" rx="5" fill="#38bdf8" />
          <rect x="505" y="58" width="24" height="64" rx="5" fill="#2563eb" />
          <rect x="545" y="48" width="24" height="74" rx="5" fill="#10b981" />
        </svg>
      );
    }

    // 9. FinTech Payment / Global Supply / Career / Communication Custom Vector Pipeline
    return (
      <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label="Interactive Process SVG">
        <path d="M95 88 C 190 42, 260 134, 340 88 C 420 42, 490 134, 585 88" fill="none" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
        <motion.path
          d="M95 88 C 190 42, 260 134, 340 88 C 420 42, 490 134, 585 88"
          fill="none"
          stroke="#2563eb"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0.1 }}
          animate={{ pathLength: (stepIndex + 1) / 4 }}
          transition={{ duration: 0.45 }}
        />
        {[95, 258, 421, 585].map((cx, idx) => {
          const active = idx === stepIndex;
          const done = idx < stepIndex;
          return (
            <g key={cx}>
              <rect
                x={cx - 24}
                y="64"
                width="48"
                height="48"
                rx="14"
                fill={active ? '#2563eb' : done ? '#10b981' : '#ffffff'}
                stroke={active ? '#1d4ed8' : done ? '#059669' : '#94a3b8'}
                strokeWidth="3"
              />
              <text x={cx} y="93" textAnchor="middle" fontSize="14" fontWeight="900" fill={active || done ? '#fff' : '#334155'}>
                {done ? '✓' : idx + 1}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <div className="w-full rounded-2xl bg-gradient-to-br from-sky-50/80 via-white to-indigo-50/80 border border-slate-200/80 p-3 md:p-4 space-y-2">
      {renderScene()}
      <div className="flex flex-wrap items-center justify-between gap-2 px-2 text-xs">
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
