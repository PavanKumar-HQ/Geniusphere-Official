import React from 'react';
import { motion } from 'framer-motion';

interface TopicSvgVisualProps {
  simulationId: string;
  moduleIndex: number;
  moduleTitle: string;
  stepIndex: number;
  stepLabel: string;
  microcopy?: string;
}

export const TopicSvgVisual: React.FC<TopicSvgVisualProps> = ({
  simulationId,
  moduleIndex,
  moduleTitle,
  stepIndex,
  stepLabel,
  microcopy,
}) => {
  const accentColors = ['#2563eb', '#059669', '#d97706', '#7c3aed', '#0284c7', '#e11d48'];
  const moduleAccent = accentColors[moduleIndex % accentColors.length];

  const renderScene = () => {
    // 1. AI & Neural Network
    if (simulationId === 'sim_ai_neural') {
      const inputs = [44, 88, 132];
      const hidden = [64, 112];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`AI SVG: ${moduleTitle}`}>
          {inputs.map((iy) =>
            hidden.map((hy) => (
              <line key={`${iy}-${hy}`} x1="110" y1={iy} x2="270" y2={hy} stroke={stepIndex >= 1 ? moduleAccent : '#cbd5e1'} strokeWidth="2.5" strokeDasharray={stepIndex === 1 ? '6 4' : undefined} />
            ))
          )}
          {hidden.map((hy) => (
            <line key={`h-${hy}`} x1="270" y1={hy} x2="430" y2="88" stroke={stepIndex >= 2 ? '#10b981' : '#cbd5e1'} strokeWidth="2.5" />
          ))}
          <line x1="430" y1="88" x2="575" y2="88" stroke={stepIndex >= 3 ? '#10b981' : '#cbd5e1'} strokeWidth="4" />
          {inputs.map((iy, idx) => (
            <g key={iy}>
              <circle cx="110" cy={iy} r="15" fill={stepIndex === 0 ? moduleAccent : '#e0f2fe'} stroke={moduleAccent} strokeWidth="2.5" />
              <text x="110" y={iy + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex === 0 ? '#fff' : '#0369a1'}>In{idx + 1}</text>
            </g>
          ))}
          {hidden.map((hy, idx) => (
            <g key={hy}>
              <circle cx="270" cy={hy} r="18" fill={stepIndex === 1 ? moduleAccent : '#eff6ff'} stroke={moduleAccent} strokeWidth="2.5" />
              <text x="270" y={hy + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex === 1 ? '#fff' : '#1d4ed8'}>H{idx + 1}</text>
            </g>
          ))}
          <motion.path
            d="M430 48 L462 60 V90 C462 112 446 124 430 132 C414 124 398 112 398 90 V60 Z"
            fill={stepIndex >= 2 ? '#10b981' : '#ffffff'}
            stroke={stepIndex >= 2 ? '#059669' : '#64748b'}
            strokeWidth="3"
            animate={{ scale: stepIndex === 2 ? 1.07 : 1 }}
          />
          <text x="430" y="93" textAnchor="middle" fontSize="11" fontWeight="800" fill={stepIndex >= 2 ? '#fff' : '#334155'}>GUARD</text>
          <rect x="535" y="60" width="84" height="56" rx="14" fill={stepIndex >= 3 ? '#059669' : '#f8fafc'} stroke="#059669" strokeWidth="2.5" />
          <text x="577" y="92" textAnchor="middle" fontSize="11" fontWeight="800" fill={stepIndex >= 3 ? '#fff' : '#047857'}>SAFE OUT</text>
        </svg>
      );
    }

    // 2. Blockchain Linked Blocks
    if (simulationId === 'sim_blockchain_hash') {
      const startNum = 100 + moduleIndex * 3;
      const blocks = [0, 1, 2].map((i) => ({
        x: 60 + i * 195,
        id: `#${startNum + i}`,
        hash: `0x${((moduleIndex + 3) * (i + 7) * 197).toString(16).toUpperCase().padStart(4, '0')}`,
      }));
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Blockchain SVG: ${moduleTitle}`}>
          <line x1="195" y1="88" x2="255" y2="88" stroke={stepIndex >= 1 ? '#d97706' : '#cbd5e1'} strokeWidth="5" strokeDasharray="6 4" />
          <line x1="390" y1="88" x2="450" y2="88" stroke={stepIndex >= 2 ? '#10b981' : '#cbd5e1'} strokeWidth="5" strokeDasharray="6 4" />
          {blocks.map((b, i) => {
            const active = i === Math.min(2, stepIndex);
            const verified = stepIndex >= i + 1;
            return (
              <motion.g key={b.id} animate={{ y: active ? -4 : 0 }}>
                <rect x={b.x} y="42" width="135" height="92" rx="16" fill={active ? '#fef3c7' : verified ? '#ecfdf5' : '#ffffff'} stroke={active ? '#d97706' : verified ? '#10b981' : '#94a3b8'} strokeWidth="3" />
                <text x={b.x + 67} y="70" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">Block {b.id}</text>
                <rect x={b.x + 18} y="82" width="99" height="24" rx="6" fill="#0f172a" />
                <text x={b.x + 67} y="98" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#34d399">{b.hash}</text>
                <text x={b.x + 67} y="124" textAnchor="middle" fontSize="10" fontWeight="800" fill={verified ? '#059669' : '#64748b'}>{verified ? 'SEALED ✓' : 'HASHING'}</text>
              </motion.g>
            );
          })}
        </svg>
      );
    }

    // 3. Crypto Keypair & Digital Signature Vault
    if (simulationId === 'sim_crypto') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Crypto Wallet SVG: ${moduleTitle}`}>
          <circle cx="120" cy="88" r="40" fill={stepIndex === 0 ? '#fef3c7' : '#ffffff'} stroke="#d97706" strokeWidth="3" />
          <text x="120" y="84" textAnchor="middle" fontSize="11" fontWeight="900" fill="#92400e">KEYPAIR</text>
          <text x="120" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b45309">Priv + Pub</text>
          <line x1="160" y1="88" x2="275" y2="88" stroke={stepIndex >= 1 ? '#d97706' : '#cbd5e1'} strokeWidth="4" strokeDasharray="6 4" />
          <polygon points="340,42 396,88 340,134 284,88" fill={stepIndex === 1 || stepIndex === 2 ? '#fef3c7' : '#ffffff'} stroke="#d97706" strokeWidth="3" />
          <text x="340" y="92" textAnchor="middle" fontSize="11" fontWeight="900" fill="#92400e">SIGN TX</text>
          <line x1="396" y1="88" x2="495" y2="88" stroke={stepIndex >= 3 ? '#10b981' : '#cbd5e1'} strokeWidth="4" />
          <rect x="500" y="50" width="120" height="76" rx="16" fill={stepIndex >= 3 ? '#ecfdf5' : '#ffffff'} stroke="#059669" strokeWidth="3" />
          <text x="560" y="86" textAnchor="middle" fontSize="11" fontWeight="900" fill="#065f46">WALLET VAULT</text>
          <text x="560" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">{stepIndex >= 3 ? 'VERIFIED ✓' : 'LOCKED'}</text>
        </svg>
      );
    }

    // 4. IoT Sensor -> Waves -> Cloud -> Device
    if (simulationId === 'sim_iot_smart') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`IoT SVG: ${moduleTitle}`}>
          <rect x="60" y="54" width="110" height="72" rx="18" fill={stepIndex === 0 ? '#0284c7' : '#e0f2fe'} stroke="#0284c7" strokeWidth="3" />
          <text x="115" y="88" textAnchor="middle" fontSize="12" fontWeight="800" fill={stepIndex === 0 ? '#fff' : '#0369a1'}>SENSOR #{moduleIndex + 1}</text>
          <text x="115" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fill={stepIndex === 0 ? '#bae6fd' : '#0284c7'}>Telemetry</text>
          {[0, 1, 2].map((arc) => (
            <motion.path key={arc} d={`M ${205 + arc * 18} 68 Q ${220 + arc * 18} 90 ${205 + arc * 18} 112`} fill="none" stroke={stepIndex >= 1 ? '#0ea5e9' : '#cbd5e1'} strokeWidth="4" strokeLinecap="round" animate={{ opacity: stepIndex === 1 ? [0.3, 1, 0.3] : 1 }} transition={{ duration: 1, repeat: Infinity, delay: arc * 0.2 }} />
          ))}
          <path d="M310 112 H415 C428 112 436 102 436 90 C436 78 426 70 414 71 C408 54 390 44 370 48 C355 50 344 60 340 72 C324 72 310 82 310 96 Z" fill={stepIndex === 2 ? '#2563eb' : '#eff6ff'} stroke="#2563eb" strokeWidth="3" />
          <text x="372" y="94" textAnchor="middle" fontSize="11" fontWeight="800" fill={stepIndex === 2 ? '#fff' : '#1d4ed8'}>CLOUD RULE</text>
          <line x1="440" y1="90" x2="505" y2="90" stroke={stepIndex >= 3 ? '#10b981' : '#cbd5e1'} strokeWidth="4" strokeDasharray="6 4" />
          <rect x="510" y="54" width="115" height="72" rx="18" fill={stepIndex >= 3 ? '#10b981' : '#f8fafc'} stroke="#059669" strokeWidth="3" />
          <text x="567" y="88" textAnchor="middle" fontSize="12" fontWeight="800" fill={stepIndex >= 3 ? '#fff' : '#047857'}>ACTUATOR</text>
          <text x="567" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fill={stepIndex >= 3 ? '#d1fae5' : '#059669'}>{stepIndex >= 3 ? 'ACTIVE ✓' : 'STANDBY'}</text>
        </svg>
      );
    }

    // 5. Personal Finance Compound Snowball Curve
    if (simulationId === 'sim_intro_finance') {
      const pts = [{ x: 90, y: 132, lbl: 'Start' }, { x: 250, y: 112, lbl: 'Yr 5' }, { x: 410, y: 78, lbl: 'Yr 10' }, { x: 575, y: 34, lbl: 'Yr 20' }];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Compound Growth SVG: ${moduleTitle}`}>
          <line x1="65" y1="142" x2="610" y2="142" stroke="#cbd5e1" strokeWidth="2.5" />
          <path d="M90 132 Q 280 118, 410 78 T 575 34 L 575 142 L 90 142 Z" fill="rgba(16, 185, 129, 0.14)" />
          <motion.path d="M90 132 Q 280 118, 410 78 T 575 34" fill="none" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" animate={{ pathLength: (stepIndex + 1) / 4 }} transition={{ duration: 0.45 }} />
          {pts.map((p, i) => (
            <g key={p.lbl}>
              <circle cx={p.x} cy={p.y} r={i === stepIndex ? 11 : 7} fill={i <= stepIndex ? '#059669' : '#e2e8f0'} stroke="#ffffff" strokeWidth="2.5" />
              <text x={p.x} y="160" textAnchor="middle" fontSize="11" fontWeight="800" fill={i === stepIndex ? '#047857' : '#64748b'}>{p.lbl}</text>
            </g>
          ))}
        </svg>
      );
    }

    // 6. Stock Market Candlestick & Index Trend SVG
    if (simulationId === 'sim_stock_market') {
      const candles = [
        { x: 110, y: 95, h: 36, up: true },
        { x: 205, y: 74, h: 42, up: true },
        { x: 300, y: 84, h: 30, up: false },
        { x: 395, y: 56, h: 44, up: true },
        { x: 490, y: 40, h: 48, up: true },
        { x: 575, y: 28, h: 38, up: true },
      ];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Stock Market Candlestick SVG: ${moduleTitle}`}>
          <line x1="65" y1="145" x2="620" y2="145" stroke="#cbd5e1" strokeWidth="2" />
          {candles.map((c, idx) => (
            <g key={c.x} opacity={idx <= stepIndex + 2 ? 1 : 0.3}>
              <line x1={c.x} y1={c.y - 12} x2={c.x} y2={c.y + c.h + 12} stroke="#475569" strokeWidth="2.5" />
              <rect x={c.x - 14} y={c.y} width="28" height={c.h} rx="6" fill={c.up ? '#10b981' : '#f43f5e'} />
            </g>
          ))}
          <polyline points="110,108 205,86 300,98 395,70 490,52 575,38" fill="none" stroke="#2563eb" strokeWidth="3" strokeDasharray="5 4" />
        </svg>
      );
    }

    // 7. Budget 50 / 30 / 20 Bars SVG
    if (simulationId === 'sim_finance_budget') {
      const bars = [
        { label: '50% Needs', w: 230, color: '#2563eb', y: 34 },
        { label: '30% Wants', w: 145, color: '#f59e0b', y: 76 },
        { label: '20% Savings', w: 105, color: '#10b981', y: 118 },
      ];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Budget SVG: ${moduleTitle}`}>
          <rect x="55" y="46" width="110" height="82" rx="18" fill="#0f172a" />
          <text x="110" y="84" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">INCOME</text>
          <text x="110" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#93c5fd">100%</text>
          {bars.map((b, i) => (
            <g key={b.label}>
              <line x1="165" y1="88" x2="225" y2={b.y + 14} stroke={stepIndex >= i + 1 ? b.color : '#cbd5e1'} strokeWidth="3" />
              <rect x="230" y={b.y} width="360" height="28" rx="10" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="1.5" />
              <motion.rect x="230" y={b.y} height="28" rx="10" fill={b.color} animate={{ width: stepIndex >= i + 1 || stepIndex === 0 ? b.w : 28 }} transition={{ duration: 0.4 }} />
              <text x="242" y={b.y + 18} fontSize="11" fontWeight="800" fill="#ffffff">{b.label}</text>
            </g>
          ))}
        </svg>
      );
    }

    // 8. FinTech Phone QR -> Token Tunnel -> Bank
    if (simulationId === 'sim_fintech') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`FinTech Payment SVG: ${moduleTitle}`}>
          <rect x="70" y="34" width="76" height="108" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <rect x="86" y="54" width="44" height="44" rx="6" fill="#ffffff" />
          <text x="108" y="80" textAnchor="middle" fontSize="10" fontWeight="900" fill="#0284c7">QR</text>
          <text x="108" y="122" textAnchor="middle" fontSize="9" fontWeight="800" fill="#bae6fd">PAY APP</text>
          <line x1="146" y1="88" x2="275" y2="88" stroke="#0284c7" strokeWidth="4" strokeDasharray="6 4" />
          <rect x="280" y="56" width="120" height="64" rx="32" fill={stepIndex >= 1 ? '#0284c7' : '#e0f2fe'} stroke="#0284c7" strokeWidth="3" />
          <text x="340" y="92" textAnchor="middle" fontSize="11" fontWeight="900" fill={stepIndex >= 1 ? '#fff' : '#0369a1'}>1-TIME TOKEN</text>
          <line x1="400" y1="88" x2="500" y2="88" stroke={stepIndex >= 2 ? '#10b981' : '#cbd5e1'} strokeWidth="4" />
          <polygon points="555,40 615,70 495,70" fill="#059669" />
          <rect x="505" y="70" width="100" height="62" rx="8" fill={stepIndex >= 3 ? '#ecfdf5' : '#ffffff'} stroke="#059669" strokeWidth="2.5" />
          <text x="555" y="106" textAnchor="middle" fontSize="11" fontWeight="900" fill="#065f46">BANK SETTLED</text>
        </svg>
      );
    }

    // 9. Global Economics Supply & Trade Globe SVG
    if (simulationId === 'sim_global_economy') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Global Trade SVG: ${moduleTitle}`}>
          <circle cx="140" cy="88" r="46" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
          <ellipse cx="140" cy="88" rx="22" ry="46" fill="none" stroke="#0284c7" strokeWidth="2" />
          <line x1="94" y1="88" x2="186" y2="88" stroke="#0284c7" strokeWidth="2" />
          <motion.path d="M186 74 Q 330 22, 465 74" fill="none" stroke="#2563eb" strokeWidth="3.5" strokeDasharray="6 4" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }} />
          <rect x="290" y="34" width="90" height="32" rx="10" fill="#2563eb" />
          <text x="335" y="54" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">TRADE ROUTE</text>
          <rect x="470" y="52" width="145" height="72" rx="16" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
          <text x="542" y="84" textAnchor="middle" fontSize="11" fontWeight="900" fill="#92400e">SUPPLY / DEMAND</text>
          <text x="542" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b45309">Equilibrium Price</text>
        </svg>
      );
    }

    // 10. Privacy Shield SVG
    if (simulationId === 'sim_digital_privacy') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Privacy SVG: ${moduleTitle}`}>
          <rect x="65" y="42" width="150" height="92" rx="14" fill="#ffffff" stroke="#64748b" strokeWidth="2.5" />
          <text x="140" y="82" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">TRACKERS</text>
          <text x="140" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ef4444">Cookies &amp; GPS</text>
          <line x1="215" y1="88" x2="305" y2="88" stroke="#ef4444" strokeWidth="3.5" strokeDasharray="5 5" />
          <motion.path d="M345 36 L390 52 V92 C390 120 370 136 345 146 C320 136 300 120 300 92 V52 Z" fill={stepIndex >= 2 ? '#10b981' : '#e0e7ff'} stroke="#4f46e5" strokeWidth="3" />
          <text x="345" y="96" textAnchor="middle" fontSize="11" fontWeight="900" fill={stepIndex >= 2 ? '#ffffff' : '#312e81'}>2FA SHIELD</text>
          <line x1="395" y1="88" x2="465" y2="88" stroke={stepIndex >= 3 ? '#10b981' : '#cbd5e1'} strokeWidth="3.5" />
          <rect x="470" y="48" width="145" height="80" rx="16" fill={stepIndex >= 3 ? '#ecfdf5' : '#f8fafc'} stroke="#10b981" strokeWidth="2.5" />
          <text x="542" y="86" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">PRIVATE DATA</text>
          <text x="542" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">Protected ✓</text>
        </svg>
      );
    }

    // 11. Time Matrix 2x2 Quadrant Grid
    if (simulationId === 'sim_time_matrix') {
      const quads = [
        { x: 185, y: 26, title: 'Q1: DO NOW', bg: '#fee2e2', fg: '#991b1b' },
        { x: 350, y: 26, title: 'Q2: SCHEDULE', bg: '#dbeafe', fg: '#1e40af' },
        { x: 185, y: 92, title: 'Q3: DELEGATE', bg: '#fef3c7', fg: '#92400e' },
        { x: 350, y: 92, title: 'Q4: CUT NOISE', bg: '#f1f5f9', fg: '#475569' },
      ];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Time Matrix SVG: ${moduleTitle}`}>
          {quads.map((q, idx) => (
            <g key={q.title}>
              <rect x={q.x} y={q.y} width="155" height="58" rx="12" fill={q.bg} stroke={idx === stepIndex ? '#2563eb' : '#cbd5e1'} strokeWidth={idx === stepIndex ? '3.5' : '1.5'} />
              <text x={q.x + 77} y={q.y + 33} textAnchor="middle" fontSize="12" fontWeight="900" fill={q.fg}>{q.title}</text>
            </g>
          ))}
        </svg>
      );
    }

    // 12. Office Spreadsheet -> Chart
    if (simulationId === 'sim_office') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Office Formula SVG: ${moduleTitle}`}>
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
          <rect x="435" y="36" width="175" height="104" rx="14" fill="#f8fafc" stroke="#10b981" strokeWidth="2.5" />
          <rect x="465" y="76" width="24" height="46" rx="5" fill="#38bdf8" />
          <rect x="505" y="58" width="24" height="64" rx="5" fill="#2563eb" />
          <rect x="545" y="48" width="24" height="74" rx="5" fill="#10b981" />
        </svg>
      );
    }

    // 13. Communication Speech Bubbles & Soundwave SVG
    if (simulationId === 'sim_soft_comm') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Communication SVG: ${moduleTitle}`}>
          <rect x="75" y="42" width="160" height="74" rx="18" fill={stepIndex === 0 ? '#2563eb' : '#eff6ff'} stroke="#2563eb" strokeWidth="3" />
          <text x="155" y="84" textAnchor="middle" fontSize="12" fontWeight="900" fill={stepIndex === 0 ? '#fff' : '#1d4ed8'}>SPEAKER</text>
          {[0, 1, 2, 3].map((b) => (
            <rect key={b} x={275 + b * 24} y={66 - (b % 2) * 14} width="12" height={44 + (b % 2) * 28} rx="6" fill={stepIndex === 1 || stepIndex === 2 ? '#10b981' : '#cbd5e1'} />
          ))}
          <rect x="445" y="42" width="160" height="74" rx="18" fill={stepIndex >= 2 ? '#10b981' : '#ecfdf5'} stroke="#059669" strokeWidth="3" />
          <text x="525" y="84" textAnchor="middle" fontSize="12" fontWeight="900" fill={stepIndex >= 2 ? '#fff' : '#065f46'}>ACTIVE LISTENER</text>
        </svg>
      );
    }

    // 14. Career Team Sprint Ring SVG
    if (simulationId === 'sim_prof_skills') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Career Team Sprint SVG: ${moduleTitle}`}>
          <circle cx="340" cy="88" r="54" fill="none" stroke="#e2e8f0" strokeWidth="8" />
          <motion.circle cx="340" cy="88" r="54" fill="none" stroke="#7c3aed" strokeWidth="8" strokeDasharray="340" animate={{ strokeDashoffset: 340 - ((stepIndex + 1) / 4) * 340 }} />
          <text x="340" y="92" textAnchor="middle" fontSize="12" fontWeight="900" fill="#4c1d95">TEAM SPRINT</text>
          {[
            { x: 140, y: 52, t: '1. PLAN' },
            { x: 540, y: 52, t: '2. SYNC' },
            { x: 540, y: 124, t: '3. REVIEW' },
            { x: 140, y: 124, t: '4. SHIP' },
          ].map((n, i) => (
            <g key={n.t}>
              <rect x={n.x - 50} y={n.y - 18} width="100" height="36" rx="12" fill={i === stepIndex ? '#7c3aed' : '#ffffff'} stroke="#7c3aed" strokeWidth="2.5" />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill={i === stepIndex ? '#fff' : '#5b21b6'}>{n.t}</text>
            </g>
          ))}
        </svg>
      );
    }

    // 15. Digital Presence & Portfolio Showcase Window SVG
    return (
      <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Portfolio SVG: ${moduleTitle}`}>
        <rect x="130" y="26" width="420" height="122" rx="16" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
        <rect x="130" y="26" width="420" height="28" rx="16" fill="#e0f2fe" />
        <circle cx="152" cy="40" r="5" fill="#f43f5e" />
        <circle cx="168" cy="40" r="5" fill="#f59e0b" />
        <circle cx="184" cy="40" r="5" fill="#10b981" />
        <rect x="155" y="70" width="110" height="60" rx="12" fill={stepIndex >= 0 ? '#dbeafe' : '#f1f5f9'} stroke="#2563eb" strokeWidth="2" />
        <text x="210" y="104" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e40af">PROJECT</text>
        <rect x="285" y="70" width="110" height="60" rx="12" fill={stepIndex >= 1 ? '#fef3c7' : '#f1f5f9'} stroke="#d97706" strokeWidth="2" />
        <text x="340" y="104" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400e">STORY</text>
        <rect x="415" y="70" width="110" height="60" rx="12" fill={stepIndex >= 2 ? '#d1fae5' : '#f1f5f9'} stroke="#059669" strokeWidth="2" />
        <text x="470" y="104" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">BADGE ✓</text>
      </svg>
    );
  };

  return (
    <div className="w-full rounded-2xl bg-gradient-to-br from-sky-50/80 via-white to-indigo-50/80 border border-slate-200/80 p-3 md:p-4 space-y-2">
      {renderScene()}
      <div className="flex flex-wrap items-center justify-between gap-2 px-2 text-xs">
        <span className="font-extrabold text-blue-700">
          Lab {moduleIndex + 1} · Step {stepIndex + 1}: {stepLabel}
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
