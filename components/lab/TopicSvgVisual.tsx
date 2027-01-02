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
  visualVariant?: string;
}

function short(text: string, max = 14): string {
  if (!text) return '';
  return text.length > max ? `${text.slice(0, max - 2)}..` : text;
}

function getDomainPalette(simulationId: string) {
  if (simulationId.includes('ai')) return { primary: '#2563eb', secondary: '#0ea5e9', accent: '#10b981', soft: '#eff6ff' };
  if (simulationId.includes('blockchain') || simulationId.includes('crypto')) return { primary: '#d97706', secondary: '#f59e0b', accent: '#10b981', soft: '#fef3c7' };
  if (simulationId.includes('iot')) return { primary: '#0891b2', secondary: '#06b6d4', accent: '#10b981', soft: '#ecfeff' };
  if (simulationId.includes('privacy')) return { primary: '#4f46e5', secondary: '#6366f1', accent: '#10b981', soft: '#eef2ff' };
  if (simulationId.includes('finance') || simulationId.includes('stock') || simulationId.includes('fintech') || simulationId.includes('economy')) {
    return { primary: '#059669', secondary: '#10b981', accent: '#0284c7', soft: '#ecfdf5' };
  }
  return { primary: '#7c3aed', secondary: '#8b5cf6', accent: '#059669', soft: '#f5f3ff' };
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
  visualVariant,
}) => {
  const scaleFactor = Math.max(0.35, Math.min(1.15, intensity / 75));
  const s0 = short(stepLabels[0] || 'Input', 13);
  const s1 = short(stepLabels[1] || 'Process', 13);
  const s2 = short(stepLabels[2] || 'Verify', 13);
  const s3 = short(stepLabels[3] || 'Output', 13);
  const pal = getDomainPalette(simulationId);

  const renderVariantSvg = (variant: string) => {
    const v = variant.toLowerCase();
    if (v.includes('shield') || v.includes('guard') || v.includes('defense')) {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Shield Animation: ${moduleTitle}`}>
          <line x1="120" y1="88" x2="310" y2="88" stroke={stepIndex >= 1 ? pal.primary : '#cbd5e1'} strokeWidth="4" strokeDasharray="6 4" />
          <line x1="370" y1="88" x2="560" y2="88" stroke={stepIndex >= 3 ? pal.accent : '#cbd5e1'} strokeWidth="4" />
          <motion.rect x="60" y="54" width="120" height="68" rx="14" fill={stepIndex === 0 ? pal.soft : '#fff'} stroke={pal.primary} strokeWidth="2.5" animate={{ x: stepIndex === 0 ? 64 : 60 }} />
          <text x="120" y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f172a">{s0}</text>
          <motion.path
            d="M340 30 L392 48 V92 C392 124 366 142 340 152 C314 142 288 124 288 92 V48 Z"
            fill={stepIndex >= 2 ? pal.accent : pal.soft}
            stroke={pal.primary}
            strokeWidth="3"
            animate={{ scale: stepIndex === 1 || stepIndex === 2 ? 1.07 : 1 }}
          />
          <text x="340" y="88" textAnchor="middle" fontSize="10" fontWeight="900" fill={stepIndex >= 2 ? '#fff' : pal.primary}>{short(s1, 10)}</text>
          <text x="340" y="104" textAnchor="middle" fontSize="9" fontWeight="700" fill={stepIndex >= 2 ? '#ecfdf5' : '#64748b'}>{short(s2, 10)}</text>
          <motion.rect x="500" y="54" width="120" height="68" rx="14" fill={stepIndex >= 3 ? pal.accent : '#f8fafc'} stroke={pal.accent} strokeWidth="2.5" animate={{ scale: stepIndex === 3 ? 1.04 : 1 }} />
          <text x="560" y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex >= 3 ? '#fff' : '#0f172a'}>{s3}</text>
        </svg>
      );
    }

    if (v.includes('radar') || v.includes('scan') || v.includes('audit')) {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Radar Scan Animation: ${moduleTitle}`}>
          {[62, 42, 22].map((r) => (
            <circle key={r} cx="170" cy="88" r={r} fill="none" stroke={pal.soft === '#fef3c7' ? '#fcd34d' : '#cbd5e1'} strokeWidth="2" />
          ))}
          <motion.line x1="170" y1="88" x2="225" y2="56" stroke={pal.primary} strokeWidth="3" animate={{ rotate: stepIndex * 90 }} style={{ originX: '170px', originY: '88px' }} />
          <circle cx="170" cy="88" r="7" fill={pal.primary} />
          {[0, 1, 2, 3].map((i) => {
            const labels = [s0, s1, s2, s3];
            const active = i === stepIndex;
            const y = 30 + i * 34;
            return (
              <motion.g key={i} animate={{ x: active ? 6 : 0 }}>
                <rect x="290" y={y} width="320" height="26" rx="10" fill={active ? pal.primary : i < stepIndex ? '#ecfdf5' : '#fff'} stroke={active ? pal.primary : '#cbd5e1'} strokeWidth="2" />
                <text x="308" y={y + 17} fontSize="10" fontWeight="800" fill={active ? '#fff' : '#0f172a'}>
                  {i + 1}. {labels[i]}
                </text>
              </motion.g>
            );
          })}
        </svg>
      );
    }

    if (v.includes('gauge') || v.includes('meter') || v.includes('score')) {
      const pct = (stepIndex + 1) / 4;
      const dash = 220;
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Gauge Animation: ${moduleTitle}`}>
          <path d="M120 130 A 70 70 0 0 1 260 130" fill="none" stroke="#e2e8f0" strokeWidth="16" strokeLinecap="round" />
          <motion.path d="M120 130 A 70 70 0 0 1 260 130" fill="none" stroke={pal.primary} strokeWidth="16" strokeLinecap="round" strokeDasharray={dash} animate={{ strokeDashoffset: dash * (1 - pct) }} />
          <text x="190" y="116" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0f172a">{Math.round(pct * 100)}%</text>
          <text x="190" y="136" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">{short(stepLabel, 14)}</text>
          {[s0, s1, s2, s3].map((lbl, i) => (
            <g key={i}>
              <rect x={320 + (i % 2) * 155} y={36 + Math.floor(i / 2) * 58} width="142" height="44" rx="12" fill={i === stepIndex ? pal.primary : '#fff'} stroke={i <= stepIndex ? pal.primary : '#cbd5e1'} strokeWidth="2" />
              <text x={391 + (i % 2) * 155} y={62 + Math.floor(i / 2) * 58} textAnchor="middle" fontSize="10" fontWeight="800" fill={i === stepIndex ? '#fff' : '#0f172a'}>{lbl}</text>
            </g>
          ))}
        </svg>
      );
    }

    if (v.includes('matrix') || v.includes('grid')) {
      const cells = [
        { x: 185, y: 26, lbl: s0 },
        { x: 350, y: 26, lbl: s1 },
        { x: 185, y: 94, lbl: s2 },
        { x: 350, y: 94, lbl: s3 },
      ];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Matrix Grid Animation: ${moduleTitle}`}>
          {cells.map((c, i) => (
            <motion.g key={i} animate={{ scale: stepIndex === i ? 1.04 : 1 }}>
              <rect x={c.x} y={c.y} width="148" height="54" rx="14" fill={stepIndex === i ? pal.primary : i < stepIndex ? '#ecfdf5' : '#fff'} stroke={stepIndex === i ? pal.primary : '#cbd5e1'} strokeWidth="2.5" />
              <text x={c.x + 74} y={c.y + 31} textAnchor="middle" fontSize="11" fontWeight="800" fill={stepIndex === i ? '#fff' : '#0f172a'}>{c.lbl}</text>
            </motion.g>
          ))}
        </svg>
      );
    }

    if (v.includes('wave') || v.includes('signal') || v.includes('stream')) {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Signal Wave Animation: ${moduleTitle}`}>
          <motion.path
            d="M60 88 Q 130 34, 200 88 T 340 88 T 480 88 T 620 88"
            fill="none"
            stroke={pal.primary}
            strokeWidth="4"
            animate={{ pathLength: (stepIndex + 1) / 4 }}
          />
          {[0, 1, 2, 3].map((i) => {
            const x = 110 + i * 150;
            const labels = [s0, s1, s2, s3];
            return (
              <g key={i}>
                <motion.circle cx={x} cy="88" r={stepIndex === i ? 20 : 15} fill={stepIndex >= i ? pal.primary : '#fff'} stroke={pal.primary} strokeWidth="3" />
                <text x={x} y="92" textAnchor="middle" fontSize="10" fontWeight="900" fill={stepIndex >= i ? '#fff' : pal.primary}>{i + 1}</text>
                <text x={x} y="132" textAnchor="middle" fontSize="10" fontWeight="800" fill="#334155">{labels[i]}</text>
              </g>
            );
          })}
        </svg>
      );
    }

    if (v.includes('vault') || v.includes('lock') || v.includes('key')) {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Vault Animation: ${moduleTitle}`}>
          <rect x="260" y="34" width="160" height="108" rx="22" fill={stepIndex >= 2 ? '#ecfdf5' : '#fff'} stroke={pal.primary} strokeWidth="3.5" />
          <motion.circle cx="340" cy="88" r="28" fill="none" stroke={pal.accent} strokeWidth="5" strokeDasharray="12 6" animate={{ rotate: stepIndex * 45 }} style={{ originX: '340px', originY: '88px' }} />
          <text x="340" y="92" textAnchor="middle" fontSize="10" fontWeight="900" fill="#0f172a">{stepIndex >= 2 ? 'LOCKED' : 'VERIFY'}</text>
          <rect x="60" y="64" width="140" height="48" rx="12" fill={stepIndex === 0 ? pal.soft : '#fff'} stroke={pal.primary} strokeWidth="2" />
          <text x="130" y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f172a">{s0}</text>
          <rect x="480" y="64" width="140" height="48" rx="12" fill={stepIndex === 3 ? '#ecfdf5' : '#fff'} stroke={pal.accent} strokeWidth="2" />
          <text x="550" y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f172a">{s3}</text>
        </svg>
      );
    }

    if (v.includes('split') || v.includes('compare') || v.includes('balance')) {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Comparison Animation: ${moduleTitle}`}>
          <rect x="70" y="38" width="210" height="98" rx="16" fill={stepIndex <= 1 ? pal.soft : '#fff'} stroke={pal.primary} strokeWidth="2.5" />
          <text x="175" y="76" textAnchor="middle" fontSize="11" fontWeight="900" fill={pal.primary}>{s0}</text>
          <text x="175" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">{s1}</text>
          <motion.circle cx="340" cy="87" r="22" fill={pal.primary} animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
          <text x="340" y="91" textAnchor="middle" fontSize="11" fontWeight="900" fill="#fff">VS</text>
          <rect x="400" y="38" width="210" height="98" rx="16" fill={stepIndex >= 2 ? '#ecfdf5' : '#fff'} stroke={pal.accent} strokeWidth="2.5" />
          <text x="505" y="76" textAnchor="middle" fontSize="11" fontWeight="900" fill={pal.accent}>{s2}</text>
          <text x="505" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">{s3}</text>
        </svg>
      );
    }

    if (v.includes('curve') || v.includes('growth') || v.includes('chart')) {
      const pts = ['90,132', '240,108', '390,72', '560,34'];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Growth Curve Animation: ${moduleTitle}`}>
          <line x1="70" y1="142" x2="600" y2="142" stroke="#94a3b8" strokeWidth="2" />
          <polyline fill="none" stroke={pal.accent} strokeWidth="4" points={pts.slice(0, stepIndex + 1).join(' ')} />
          {pts.map((pt, i) => {
            const [cx, cy] = pt.split(',').map(Number);
            const labels = [s0, s1, s2, s3];
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r={stepIndex === i ? 10 : 7} fill={stepIndex >= i ? pal.primary : '#cbd5e1'} />
                <text x={cx} y="160" textAnchor="middle" fontSize="10" fontWeight="800" fill="#334155">{labels[i]}</text>
              </g>
            );
          })}
        </svg>
      );
    }

    if (v.includes('mesh') || v.includes('network') || v.includes('graph')) {
      const nodes = [
        { x: 120, y: 88, t: s0 },
        { x: 280, y: 44, t: s1 },
        { x: 280, y: 132, t: s2 },
        { x: 460, y: 88, t: s3 },
      ];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Network Mesh Animation: ${moduleTitle}`}>
          <line x1="120" y1="88" x2="280" y2="44" stroke={stepIndex >= 1 ? pal.primary : '#cbd5e1'} strokeWidth="2.5" />
          <line x1="120" y1="88" x2="280" y2="132" stroke={stepIndex >= 2 ? pal.primary : '#cbd5e1'} strokeWidth="2.5" />
          <line x1="280" y1="44" x2="460" y2="88" stroke={stepIndex >= 3 ? pal.accent : '#cbd5e1'} strokeWidth="2.5" />
          <line x1="280" y1="132" x2="460" y2="88" stroke={stepIndex >= 3 ? pal.accent : '#cbd5e1'} strokeWidth="2.5" />
          {nodes.map((n, i) => (
            <g key={i}>
              <rect x={n.x - 56} y={n.y - 20} width="112" height="40" rx="12" fill={stepIndex === i ? pal.primary : '#fff'} stroke={stepIndex >= i ? pal.primary : '#cbd5e1'} strokeWidth="2.5" />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex === i ? '#fff' : '#0f172a'}>{n.t}</text>
            </g>
          ))}
        </svg>
      );
    }

    // Default pipeline variant
    return (
      <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Pipeline Animation: ${moduleTitle}`}>
        {[s0, s1, s2, s3].map((lbl, i) => {
          const x = 45 + i * 155;
          return (
            <g key={i}>
              {i < 3 && <line x1={x + 125} y1="88" x2={x + 155} y2="88" stroke={stepIndex > i ? pal.accent : '#cbd5e1'} strokeWidth="4" />}
              <motion.rect x={x} y="52" width="125" height="72" rx="16" fill={stepIndex === i ? pal.primary : i < stepIndex ? '#ecfdf5' : '#fff'} stroke={stepIndex >= i ? pal.primary : '#cbd5e1'} strokeWidth="2.5" animate={{ y: stepIndex === i ? 46 : 52 }} />
              <text x={x + 62} y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex === i ? '#fff' : '#0f172a'}>{lbl}</text>
            </g>
          );
        })}
      </svg>
    );
  };

  const renderDomainSvg = () => {
    // === TECH: AI & NEURAL NETWORKS ===
    if (simulationId === 'sim_ai_neural') {
      const hiddenCount = 2 + (moduleIndex % 3); // varies 2..4 hidden nodes per AI lab
      const hiddenYs = Array.from({ length: hiddenCount }, (_, i) => 42 + (i * 92) / Math.max(1, hiddenCount - 1));
      const inputs = [48, 88, 128];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`AI Diagram: ${moduleTitle}`}>
          {inputs.map((iy) =>
            hiddenYs.map((hy) => (
              <line key={`${iy}-${hy}`} x1="110" y1={iy} x2="275" y2={hy} stroke={stepIndex >= 1 ? '#2563eb' : '#cbd5e1'} strokeWidth="2.2" strokeDasharray={stepIndex === 1 ? '5 4' : undefined} />
            ))
          )}
          {hiddenYs.map((hy) => (
            <line key={`h-${hy}`} x1="275" y1={hy} x2="430" y2="88" stroke={stepIndex >= 2 ? '#10b981' : '#cbd5e1'} strokeWidth="2.5" />
          ))}
          <line x1="430" y1="88" x2="565" y2="88" stroke={stepIndex >= 3 ? '#10b981' : '#cbd5e1'} strokeWidth="4" />

          {inputs.map((iy, i) => (
            <g key={iy}>
              <circle cx="110" cy={iy} r="14" fill={stepIndex === 0 ? '#2563eb' : '#e0f2fe'} stroke="#0284c7" strokeWidth="2.5" />
              <text x="110" y={iy + 4} textAnchor="middle" fontSize="9" fontWeight="800" fill={stepIndex === 0 ? '#fff' : '#0369a1'}>T{i + 1}</text>
            </g>
          ))}
          <text x="110" y="160" textAnchor="middle" fontSize="10" fontWeight="800" fill="#334155">{s0}</text>

          {hiddenYs.map((hy, i) => (
            <circle key={hy} cx="275" cy={hy} r="15" fill={stepIndex === 1 ? '#2563eb' : '#eff6ff'} stroke="#2563eb" strokeWidth="2.5" data-node={i} />
          ))}
          <text x="275" y="160" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1d4ed8">{s1}</text>

          <motion.path d="M430 46 L464 58 V90 C464 114 446 126 430 134 C414 126 396 114 396 90 V58 Z" fill={stepIndex >= 2 ? '#10b981' : '#ffffff'} stroke="#059669" strokeWidth="3" animate={{ scale: stepIndex === 2 ? 1.07 : 1 }} />
          <text x="430" y="94" textAnchor="middle" fontSize="10" fontWeight="900" fill={stepIndex >= 2 ? '#fff' : '#047857'}>{short(s2, 9)}</text>

          <rect x="520" y="56" width="110" height="64" rx="14" fill={stepIndex >= 3 ? '#059669' : '#f8fafc'} stroke="#059669" strokeWidth="2.5" />
          <text x="575" y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex >= 3 ? '#fff' : '#047857'}>{s3}</text>
        </svg>
      );
    }

    // === TECH: BLOCKCHAIN & CRYPTO ===
    if (simulationId === 'sim_blockchain_hash' || simulationId === 'sim_crypto') {
      const startNum = 100 + moduleIndex * 4;
      const blocks = [0, 1, 2].map((i) => ({
        x: 60 + i * 195,
        id: `#${startNum + i}`,
        hash: `0x${((moduleIndex + 5) * (i + 3) * 293).toString(16).toUpperCase().padStart(4, '0')}`,
        label: i === 0 ? s0 : i === 1 ? s1 : s3,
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
                <rect x={b.x} y="38" width="135" height="98" rx="16" fill={active ? '#fef3c7' : verified ? '#ecfdf5' : '#ffffff'} stroke={active ? '#d97706' : verified ? '#10b981' : '#94a3b8'} strokeWidth="3" />
                <text x={b.x + 67} y="62" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0f172a">Block {b.id}</text>
                <text x={b.x + 67} y="78" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">{b.label}</text>
                <rect x={b.x + 18} y="88" width="99" height="22" rx="6" fill="#0f172a" />
                <text x={b.x + 67} y="103" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#34d399">{b.hash}</text>
                <text x={b.x + 67} y="127" textAnchor="middle" fontSize="10" fontWeight="800" fill={verified ? '#059669' : '#64748b'}>{verified ? 'SEALED ✓' : 'HASHING'}</text>
              </motion.g>
            );
          })}
        </svg>
      );
    }

    // === TECH: IOT SMART SENSORS ===
    if (simulationId === 'sim_iot_smart') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`IoT SVG: ${moduleTitle}`}>
          <rect x="60" y="50" width="120" height="76" rx="18" fill={stepIndex === 0 ? '#0284c7' : '#e0f2fe'} stroke="#0284c7" strokeWidth="3" />
          <text x="120" y="84" textAnchor="middle" fontSize="11" fontWeight="900" fill={stepIndex === 0 ? '#fff' : '#0369a1'}>{s0}</text>
          <text x="120" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill={stepIndex === 0 ? '#bae6fd' : '#0284c7'}>Node #{moduleIndex + 1}</text>
          {[0, 1, 2].map((arc) => (
            <motion.path key={arc} d={`M ${210 + arc * 18} 68 Q ${225 + arc * 18} 90 ${210 + arc * 18} 112`} fill="none" stroke={stepIndex >= 1 ? '#0ea5e9' : '#cbd5e1'} strokeWidth="4" strokeLinecap="round" animate={{ opacity: stepIndex === 1 ? [0.3, 1, 0.3] : 1 }} transition={{ duration: 1, repeat: Infinity, delay: arc * 0.2 }} />
          ))}
          <path d="M300 114 H425 C438 114 446 104 446 92 C446 80 436 72 424 73 C418 56 398 46 376 50 C360 52 348 62 342 74 C324 74 300 84 300 98 Z" fill={stepIndex === 2 ? '#2563eb' : '#eff6ff'} stroke="#2563eb" strokeWidth="3" />
          <text x="372" y="96" textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex === 2 ? '#fff' : '#1d4ed8'}>{s2}</text>
          <line x1="448" y1="90" x2="500" y2="90" stroke={stepIndex >= 3 ? '#10b981' : '#cbd5e1'} strokeWidth="4" strokeDasharray="6 4" />
          <rect x="505" y="50" width="120" height="76" rx="18" fill={stepIndex >= 3 ? '#10b981' : '#f8fafc'} stroke="#059669" strokeWidth="3" />
          <text x="565" y="84" textAnchor="middle" fontSize="11" fontWeight="900" fill={stepIndex >= 3 ? '#fff' : '#047857'}>{s3}</text>
          <text x="565" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill={stepIndex >= 3 ? '#d1fae5' : '#059669'}>{stepIndex >= 3 ? 'ACTIVE ✓' : 'STANDBY'}</text>
        </svg>
      );
    }

    // === TECH: DIGITAL PRIVACY SHIELD ===
    if (simulationId === 'sim_digital_privacy') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Privacy SVG: ${moduleTitle}`}>
          <rect x="65" y="42" width="150" height="92" rx="14" fill="#ffffff" stroke="#64748b" strokeWidth="2.5" />
          <text x="140" y="82" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0f172a">{s0}</text>
          <text x="140" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ef4444">{s1}</text>
          <line x1="215" y1="88" x2="295" y2="88" stroke="#ef4444" strokeWidth="3.5" strokeDasharray="5 5" />
          <motion.path d="M340 36 L385 52 V92 C385 120 365 136 340 146 C315 136 295 120 295 92 V52 Z" fill={stepIndex >= 2 ? '#10b981' : '#e0e7ff'} stroke="#4f46e5" strokeWidth="3" />
          <text x="340" y="96" textAnchor="middle" fontSize="10" fontWeight="900" fill={stepIndex >= 2 ? '#ffffff' : '#312e81'}>{short(s2, 10)}</text>
          <line x1="390" y1="88" x2="465" y2="88" stroke={stepIndex >= 3 ? '#10b981' : '#cbd5e1'} strokeWidth="3.5" />
          <rect x="470" y="48" width="145" height="80" rx="16" fill={stepIndex >= 3 ? '#ecfdf5' : '#f8fafc'} stroke="#10b981" strokeWidth="2.5" />
          <text x="542" y="86" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">{s3}</text>
          <text x="542" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">Protected ✓</text>
        </svg>
      );
    }

    // === FINANCE: PERSONAL FINANCE COMPOUND CURVE ===
    if (simulationId === 'sim_intro_finance') {
      const pts = [{ x: 95, y: 130, t: s0 }, { x: 255, y: 108, t: s1 }, { x: 415, y: 74, t: s2 }, { x: 575, y: 34, t: s3 }];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Personal Finance SVG: ${moduleTitle}`}>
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

    // === FINANCE: BANKING & BUDGETING 50/30/20 BARS ===
    if (simulationId === 'sim_finance_budget') {
      const bars = [
        { t: s1, w: 250, c: '#2563eb', y: 34 },
        { t: s2, w: 175, c: '#f59e0b', y: 76 },
        { t: s3, w: 125, c: '#10b981', y: 118 },
      ];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Budget SVG: ${moduleTitle}`}>
          <rect x="55" y="46" width="115" height="82" rx="18" fill="#0f172a" />
          <text x="112" y="88" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">{s0}</text>
          <text x="112" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fill="#93c5fd">100% Budget</text>
          {bars.map((b, i) => (
            <g key={i}>
              <line x1="170" y1="88" x2="225" y2={b.y + 14} stroke={stepIndex >= i + 1 ? b.c : '#cbd5e1'} strokeWidth="3" />
              <rect x="230" y={b.y} width="365" height="28" rx="10" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="1.5" />
              <motion.rect x="230" y={b.y} height="28" rx="10" fill={b.c} animate={{ width: stepIndex >= i + 1 || stepIndex === 0 ? b.w : 34 }} transition={{ duration: 0.4 }} />
              <text x="242" y={b.y + 18} fontSize="11" fontWeight="800" fill="#ffffff">{b.t}</text>
            </g>
          ))}
        </svg>
      );
    }

    // === FINANCE: STOCK MARKET CANDLESTICKS ===
    if (simulationId === 'sim_stock_market') {
      const candles = [
        { x: 110, y: 92, h: 36, up: true },
        { x: 205, y: 74, h: 42, up: true },
        { x: 300, y: 82, h: 30, up: false },
        { x: 395, y: 56, h: 44, up: true },
        { x: 490, y: 40, h: 48, up: true },
        { x: 575, y: 28, h: 38, up: true },
      ];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Stock Market SVG: ${moduleTitle}`}>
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

    // === FINANCE: FINTECH DIGITAL PAYMENTS ===
    if (simulationId === 'sim_fintech') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`FinTech SVG: ${moduleTitle}`}>
          <rect x="65" y="34" width="90" height="108" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <rect x="88" y="50" width="44" height="44" rx="6" fill="#ffffff" />
          <text x="110" y="76" textAnchor="middle" fontSize="10" fontWeight="900" fill="#0284c7">QR</text>
          <text x="110" y="122" textAnchor="middle" fontSize="9" fontWeight="800" fill="#bae6fd">{short(s0, 10)}</text>
          <line x1="155" y1="88" x2="275" y2="88" stroke="#0284c7" strokeWidth="4" strokeDasharray="6 4" />
          <rect x="280" y="56" width="125" height="64" rx="32" fill={stepIndex >= 1 ? '#0284c7' : '#e0f2fe'} stroke="#0284c7" strokeWidth="3" />
          <text x="342" y="92" textAnchor="middle" fontSize="10" fontWeight="900" fill={stepIndex >= 1 ? '#fff' : '#0369a1'}>{s1}</text>
          <line x1="405" y1="88" x2="495" y2="88" stroke={stepIndex >= 2 ? '#10b981' : '#cbd5e1'} strokeWidth="4" />
          <polygon points="555,40 618,70 492,70" fill="#059669" />
          <rect x="502" y="70" width="106" height="62" rx="8" fill={stepIndex >= 3 ? '#ecfdf5' : '#ffffff'} stroke="#059669" strokeWidth="2.5" />
          <text x="555" y="106" textAnchor="middle" fontSize="10" fontWeight="900" fill="#065f46">{s3}</text>
        </svg>
      );
    }

    // === FINANCE: GLOBAL ECONOMICS SUPPLY & DEMAND ===
    if (simulationId === 'sim_global_economy') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Global Economy SVG: ${moduleTitle}`}>
          <circle cx="135" cy="88" r="46" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
          <ellipse cx="135" cy="88" rx="22" ry="46" fill="none" stroke="#0284c7" strokeWidth="2" />
          <line x1="89" y1="88" x2="181" y2="88" stroke="#0284c7" strokeWidth="2" />
          <motion.path d="M181 72 Q 325 22, 465 72" fill="none" stroke="#2563eb" strokeWidth="3.5" strokeDasharray="6 4" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }} />
          <rect x="280" y="34" width="105" height="32" rx="10" fill="#2563eb" />
          <text x="332" y="54" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">{s2}</text>
          <rect x="468" y="42" width="150" height="92" rx="16" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
          <line x1="490" y1="62" x2="595" y2="118" stroke="#ef4444" strokeWidth="3" />
          <line x1="490" y1="118" x2="595" y2="62" stroke="#10b981" strokeWidth="3" />
          <circle cx="542" cy="90" r="7" fill="#0f172a" />
          <text x="542" y="130" textAnchor="middle" fontSize="9" fontWeight="800" fill="#92400e">Equilibrium</text>
        </svg>
      );
    }

    // === PRODUCTIVITY: OFFICE SPREADSHEET -> CHART ===
    if (simulationId === 'sim_office') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Office SVG: ${moduleTitle}`}>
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

    // === PRODUCTIVITY: TIME MATRIX 2x2 ===
    if (simulationId === 'sim_time_matrix') {
      const quads = [
        { x: 185, y: 26, title: s0, bg: '#fee2e2', fg: '#991b1b' },
        { x: 350, y: 26, title: s1, bg: '#dbeafe', fg: '#1e40af' },
        { x: 185, y: 92, title: s2, bg: '#fef3c7', fg: '#92400e' },
        { x: 350, y: 92, title: s3, bg: '#d1fae5', fg: '#065f46' },
      ];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Time Matrix SVG: ${moduleTitle}`}>
          {quads.map((q, idx) => (
            <g key={idx}>
              <rect x={q.x} y={q.y} width="155" height="58" rx="12" fill={q.bg} stroke={idx === stepIndex ? '#2563eb' : '#cbd5e1'} strokeWidth={idx === stepIndex ? '3.5' : '1.5'} />
              <text x={q.x + 77} y={q.y + 33} textAnchor="middle" fontSize="11" fontWeight="900" fill={q.fg}>{q.title}</text>
            </g>
          ))}
        </svg>
      );
    }

    // === CAREER: COMMUNICATION WAVES ===
    if (simulationId === 'sim_soft_comm') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Communication SVG: ${moduleTitle}`}>
          <rect x="75" y="42" width="160" height="74" rx="18" fill={stepIndex === 0 ? '#2563eb' : '#eff6ff'} stroke="#2563eb" strokeWidth="3" />
          <text x="155" y="84" textAnchor="middle" fontSize="11" fontWeight="900" fill={stepIndex === 0 ? '#fff' : '#1d4ed8'}>{s0}</text>
          {[0, 1, 2, 3].map((b) => (
            <rect key={b} x={275 + b * 24} y={66 - (b % 2) * 14} width="12" height={44 + (b % 2) * 28} rx="6" fill={stepIndex === 1 || stepIndex === 2 ? '#10b981' : '#cbd5e1'} />
          ))}
          <rect x="445" y="42" width="160" height="74" rx="18" fill={stepIndex >= 2 ? '#10b981' : '#ecfdf5'} stroke="#059669" strokeWidth="3" />
          <text x="525" y="84" textAnchor="middle" fontSize="11" fontWeight="900" fill={stepIndex >= 2 ? '#fff' : '#065f46'}>{s3}</text>
        </svg>
      );
    }

    // === CAREER: TEAM SPRINT CYCLE ===
    if (simulationId === 'sim_prof_skills') {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Career Sprint SVG: ${moduleTitle}`}>
          <circle cx="340" cy="88" r="52" fill="none" stroke="#e2e8f0" strokeWidth="8" />
          <motion.circle cx="340" cy="88" r="52" fill="none" stroke="#7c3aed" strokeWidth="8" strokeDasharray="327" animate={{ strokeDashoffset: 327 - ((stepIndex + 1) / 4) * 327 }} />
          <text x="340" y="92" textAnchor="middle" fontSize="11" fontWeight="900" fill="#4c1d95">SPRINT</text>
          {[
            { x: 145, y: 50, t: s0 },
            { x: 535, y: 50, t: s1 },
            { x: 535, y: 126, t: s2 },
            { x: 145, y: 126, t: s3 },
          ].map((n, i) => (
            <g key={i}>
              <rect x={n.x - 56} y={n.y - 18} width="112" height="36" rx="12" fill={i === stepIndex ? '#7c3aed' : '#ffffff'} stroke="#7c3aed" strokeWidth="2.5" />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill={i === stepIndex ? '#fff' : '#5b21b6'}>{n.t}</text>
            </g>
          ))}
        </svg>
      );
    }

    // === CAREER: PORTFOLIO SHOWCASE ===
    return (
      <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Portfolio SVG: ${moduleTitle}`}>
        <rect x="130" y="26" width="420" height="122" rx="16" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
        <rect x="130" y="26" width="420" height="28" rx="16" fill="#e0f2fe" />
        <circle cx="152" cy="40" r="5" fill="#f43f5e" />
        <circle cx="168" cy="40" r="5" fill="#f59e0b" />
        <circle cx="184" cy="40" r="5" fill="#10b981" />
        <rect x="155" y="70" width="110" height="60" rx="12" fill={stepIndex >= 0 ? '#dbeafe' : '#f1f5f9'} stroke="#2563eb" strokeWidth="2" />
        <text x="210" y="104" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e40af">{s0}</text>
        <rect x="285" y="70" width="110" height="60" rx="12" fill={stepIndex >= 1 ? '#fef3c7' : '#f1f5f9'} stroke="#d97706" strokeWidth="2" />
        <text x="340" y="104" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400e">{s1}</text>
        <rect x="415" y="70" width="110" height="60" rx="12" fill={stepIndex >= 2 ? '#d1fae5' : '#f1f5f9'} stroke="#059669" strokeWidth="2" />
        <text x="470" y="104" textAnchor="middle" fontSize="10" fontWeight="800" fill="#065f46">{s3}</text>
      </svg>
    );
  };

  return (
    <div className="w-full rounded-2xl bg-gradient-to-br from-sky-50/90 via-white to-indigo-50/90 border border-slate-200/80 p-3 md:p-5 space-y-3 shadow-inner">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-extrabold text-slate-700 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>LAB {String(moduleIndex + 1).padStart(2, '0')} · {moduleTitle.toUpperCase()}</span>
        </div>
      </div>
      {visualVariant ? renderVariantSvg(visualVariant) : renderDomainSvg()}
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
