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
  isPlaying?: boolean;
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
  isPlaying = false,
}) => {
  const scaleFactor = Math.max(0.35, Math.min(1.15, intensity / 75));
  const s0 = short(stepLabels[0] || 'Input', 13);
  const s1 = short(stepLabels[1] || 'Process', 13);
  const s2 = short(stepLabels[2] || 'Verify', 13);
  const s3 = short(stepLabels[3] || 'Output', 13);
  const pal = getDomainPalette(simulationId);
  const uid = `${simulationId}-${moduleIndex}`;
  const pulseDur = isPlaying ? 1.1 : 2.2;

  const renderStageDefs = () => (
    <defs>
      <linearGradient id={`grad-pri-${uid}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={pal.primary} />
        <stop offset="100%" stopColor={pal.secondary} />
      </linearGradient>
      <linearGradient id={`grad-acc-${uid}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={pal.accent} />
        <stop offset="100%" stopColor={pal.secondary} />
      </linearGradient>
      <linearGradient id={`grad-area-${uid}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={pal.primary} stopOpacity="0.32" />
        <stop offset="100%" stopColor={pal.primary} stopOpacity="0.02" />
      </linearGradient>
      <pattern id={`grid-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#e2e8f0" strokeWidth="0.7" strokeOpacity="0.6" />
      </pattern>
      <filter id={`glow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
  );

  const renderDomainStoryObject = () => {
    // Domain-specific illustrated SVG object (Cybersecurity-lab style story cue)
    if (simulationId === 'sim_ai_neural') {
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 shrink-0" aria-hidden="true">
          <rect x="16" y="20" width="48" height="42" rx="12" fill="#EFF6FF" stroke={pal.primary} strokeWidth="2.5" />
          <line x1="40" y1="10" x2="40" y2="20" stroke={pal.primary} strokeWidth="2.5" />
          <motion.circle cx="40" cy="8" r="4" fill={pal.accent} animate={{ scale: [1, 1.35, 1] }} transition={{ duration: 1.4, repeat: Infinity }} />
          <circle cx="30" cy="38" r="4.5" fill={pal.primary} />
          <circle cx="50" cy="38" r="4.5" fill={pal.primary} />
          <path d="M29 50 Q40 56 51 50" fill="none" stroke={pal.accent} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    }
    if (simulationId === 'sim_blockchain_hash' || simulationId === 'sim_crypto') {
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 shrink-0" aria-hidden="true">
          <rect x="10" y="24" width="24" height="24" rx="6" fill="#FEF3C7" stroke={pal.primary} strokeWidth="2.5" />
          <motion.rect x="46" y="24" width="24" height="24" rx="6" fill="#ECFDF5" stroke={pal.accent} strokeWidth="2.5" animate={{ y: [24, 21, 24] }} transition={{ duration: 1.6, repeat: Infinity }} />
          <line x1="34" y1="36" x2="46" y2="36" stroke={pal.primary} strokeWidth="3" strokeDasharray="3 2" />
          <text x="22" y="40" textAnchor="middle" fontSize="9" fontWeight="900" fill="#92400E">#1</text>
          <text x="58" y="40" textAnchor="middle" fontSize="9" fontWeight="900" fill="#065F46">#2</text>
        </svg>
      );
    }
    if (simulationId === 'sim_iot_smart') {
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 shrink-0" aria-hidden="true">
          <circle cx="40" cy="48" r="10" fill={pal.primary} />
          <motion.path d="M24 36 Q40 20 56 36" fill="none" stroke={pal.secondary} strokeWidth="3" strokeLinecap="round" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.3, repeat: Infinity }} />
          <motion.path d="M16 26 Q40 6 64 26" fill="none" stroke={pal.accent} strokeWidth="2.5" strokeLinecap="round" animate={{ opacity: [0.2, 0.9, 0.2] }} transition={{ duration: 1.3, delay: 0.3, repeat: Infinity }} />
        </svg>
      );
    }
    if (simulationId === 'sim_digital_privacy') {
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 shrink-0" aria-hidden="true">
          <path d="M40 12 L62 20 V40 C62 55 51 64 40 69 C29 64 18 55 18 40 V20 Z" fill="#EEF2FF" stroke={pal.primary} strokeWidth="2.5" />
          <rect x="31" y="36" width="18" height="15" rx="4" fill={pal.primary} />
          <path d="M35 36 V31 A5 5 0 0 1 45 31 V36" fill="none" stroke={pal.primary} strokeWidth="2.5" />
        </svg>
      );
    }
    if (simulationId === 'sim_office') {
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 shrink-0" aria-hidden="true">
          <rect x="14" y="16" width="52" height="48" rx="8" fill="#FFFFFF" stroke={pal.primary} strokeWidth="2.5" />
          <line x1="14" y1="30" x2="66" y2="30" stroke={pal.primary} strokeWidth="2" />
          <line x1="36" y1="16" x2="36" y2="64" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="39" y="34" width="23" height="12" rx="3" fill="#DCFCE7" />
          <text x="50" y="43" textAnchor="middle" fontSize="8" fontWeight="900" fill="#166534">=SUM</text>
        </svg>
      );
    }
    if (simulationId.includes('finance') || simulationId.includes('stock') || simulationId.includes('fintech')) {
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 shrink-0" aria-hidden="true">
          <motion.circle cx="40" cy="40" r="24" fill="#ECFDF5" stroke={pal.primary} strokeWidth="2.5" animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
          <text x="40" y="47" textAnchor="middle" fontSize="22" fontWeight="900" fill={pal.primary}>$</text>
        </svg>
      );
    }
    if (simulationId === 'sim_global_economy') {
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 shrink-0" aria-hidden="true">
          <circle cx="40" cy="40" r="23" fill="#ECFEFF" stroke={pal.primary} strokeWidth="2.5" />
          <ellipse cx="40" cy="40" rx="11" ry="23" fill="none" stroke={pal.secondary} strokeWidth="2" />
          <line x1="17" y1="40" x2="63" y2="40" stroke={pal.secondary} strokeWidth="2" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 80 80" className="w-12 h-12 shrink-0" aria-hidden="true">
        <rect x="14" y="18" width="52" height="36" rx="12" fill="#F5F3FF" stroke={pal.primary} strokeWidth="2.5" />
        <polygon points="28,54 36,54 26,64" fill="#F5F3FF" stroke={pal.primary} strokeWidth="2" />
        <circle cx="30" cy="36" r="3" fill={pal.primary} />
        <circle cx="40" cy="36" r="3" fill={pal.secondary} />
        <circle cx="50" cy="36" r="3" fill={pal.accent} />
      </svg>
    );
  };

  const renderVariantSvg = (variant: string) => {
    const v = variant.toLowerCase();

    if (v.includes('shield') || v.includes('guard') || v.includes('defense')) {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Shield Animation: ${moduleTitle}`}>
          {renderStageDefs()}
          <rect width="680" height="175" rx="14" fill={`url(#grid-${uid})`} />
          <line x1="120" y1="88" x2="305" y2="88" stroke={stepIndex >= 1 ? pal.primary : '#cbd5e1'} strokeWidth="4" strokeDasharray="7 5" />
          <line x1="375" y1="88" x2="560" y2="88" stroke={stepIndex >= 3 ? pal.accent : '#cbd5e1'} strokeWidth="4" />

          {/* Traveling data packet */}
          <motion.circle
            cy="88"
            r="6"
            fill={stepIndex >= 2 ? pal.accent : pal.secondary}
            filter={`url(#glow-${uid})`}
            animate={{ cx: [130, 340, 540], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: pulseDur * 1.4, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.g initial={{ y: 0 }} animate={{ y: stepIndex === 0 ? [0, -4, 0] : 0 }} transition={{ duration: 1.8, repeat: Infinity }}>
            <rect x="55" y="54" width="128" height="68" rx="16" fill={stepIndex === 0 ? pal.primary : '#fff'} stroke={pal.primary} strokeWidth="2.5" />
            <text x="119" y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex === 0 ? '#FFFFFF' : '#0f172a'}>{s0}</text>
          </motion.g>

          {/* Pulsing shield aura */}
          <motion.circle
            cx="340"
            cy="88"
            r="58"
            fill="none"
            stroke={pal.accent}
            strokeWidth="2"
            animate={{ r: [52, 66, 52], opacity: [0.6, 0.1, 0.6] }}
            transition={{ duration: pulseDur, repeat: Infinity }}
          />
          <motion.path
            d="M340 28 L394 46 V92 C394 126 368 144 340 154 C312 144 286 126 286 92 V46 Z"
            fill={stepIndex >= 2 ? `url(#grad-acc-${uid})` : pal.soft}
            stroke={pal.primary}
            strokeWidth="3"
            animate={{ scale: stepIndex === 1 || stepIndex === 2 ? [1, 1.06, 1] : 1 }}
            transition={{ duration: pulseDur, repeat: Infinity }}
          />
          <text x="340" y="86" textAnchor="middle" fontSize="10" fontWeight="900" fill={stepIndex >= 2 ? '#fff' : pal.primary}>{short(s1, 14)}</text>
          <text x="340" y="103" textAnchor="middle" fontSize="9" fontWeight="700" fill={stepIndex >= 2 ? '#ecfdf5' : '#64748b'}>{short(s2, 14)}</text>

          <motion.rect x="496" y="54" width="128" height="68" rx="16" fill={stepIndex >= 3 ? `url(#grad-acc-${uid})` : '#fff'} stroke={pal.accent} strokeWidth="2.5" animate={{ scale: stepIndex === 3 ? [1, 1.04, 1] : 1 }} transition={{ duration: 1.5, repeat: Infinity }} />
          <text x="560" y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex >= 3 ? '#fff' : '#0f172a'}>{s3}</text>
        </svg>
      );
    }

    if (v.includes('radar') || v.includes('scan') || v.includes('audit')) {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Radar Scan Animation: ${moduleTitle}`}>
          {renderStageDefs()}
          <rect width="680" height="175" rx="14" fill={`url(#grid-${uid})`} />
          {[64, 44, 24].map((r) => (
            <circle key={r} cx="165" cy="88" r={r} fill="none" stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray={r === 44 ? '4 4' : undefined} />
          ))}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: isPlaying ? 2.2 : 4.5, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '165px', originY: '88px' }}
          >
            <path d="M165 88 L165 24 A64 64 0 0 1 220 56 Z" fill={pal.primary} fillOpacity="0.18" />
            <line x1="165" y1="88" x2="165" y2="24" stroke={pal.primary} strokeWidth="3" />
          </motion.g>
          {/* Pinging blips */}
          {[
            { cx: 192, cy: 62, delay: 0 },
            { cx: 138, cy: 112, delay: 0.7 },
            { cx: 198, cy: 108, delay: 1.4 },
          ].map((b, idx) => (
            <motion.circle
              key={idx}
              cx={b.cx}
              cy={b.cy}
              r="5"
              fill={pal.accent}
              animate={{ r: [4, 9, 4], opacity: [1, 0.25, 1] }}
              transition={{ duration: 1.8, delay: b.delay, repeat: Infinity }}
            />
          ))}
          <circle cx="165" cy="88" r="6" fill={pal.primary} />
          {[0, 1, 2, 3].map((i) => {
            const labels = [s0, s1, s2, s3];
            const active = i === stepIndex;
            const y = 26 + i * 35;
            return (
              <motion.g key={i} animate={{ x: active ? [0, 7, 0] : 0 }} transition={{ duration: 1.5, repeat: Infinity }}>
                <rect x="285" y={y} width="335" height="27" rx="10" fill={active ? `url(#grad-pri-${uid})` : i < stepIndex ? '#ecfdf5' : '#fff'} stroke={active ? pal.primary : '#cbd5e1'} strokeWidth="2" />
                <text x="304" y={y + 17} fontSize="10" fontWeight="800" fill={active ? '#fff' : '#0f172a'}>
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
      const needleDeg = -90 + pct * 180;
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Gauge Animation: ${moduleTitle}`}>
          {renderStageDefs()}
          <rect width="680" height="175" rx="14" fill={`url(#grid-${uid})`} />
          <path d="M110 132 A 72 72 0 0 1 254 132" fill="none" stroke="#e2e8f0" strokeWidth="16" strokeLinecap="round" />
          <motion.path
            d="M110 132 A 72 72 0 0 1 254 132"
            fill="none"
            stroke={`url(#grad-pri-${uid})`}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={dash}
            animate={{ strokeDashoffset: dash * (1 - pct) }}
            transition={{ duration: 0.7 }}
          />
          <motion.line
            x1="182"
            y1="132"
            x2="182"
            y2="74"
            stroke={pal.accent}
            strokeWidth="4"
            strokeLinecap="round"
            animate={{ rotate: needleDeg }}
            transition={{ type: 'spring', stiffness: 120 }}
            style={{ originX: '182px', originY: '132px' }}
          />
          <circle cx="182" cy="132" r="8" fill="#0f172a" />
          <text x="182" y="156" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">{Math.round(pct * 100)}% · {short(stepLabel, 12)}</text>
          {[s0, s1, s2, s3].map((lbl, i) => (
            <motion.g key={i} animate={{ scale: i === stepIndex ? [1, 1.03, 1] : 1 }} transition={{ duration: 1.4, repeat: Infinity }}>
              <rect x={315 + (i % 2) * 160} y={32 + Math.floor(i / 2) * 60} width="146" height="46" rx="13" fill={i === stepIndex ? `url(#grad-pri-${uid})` : '#fff'} stroke={i <= stepIndex ? pal.primary : '#cbd5e1'} strokeWidth="2" />
              <text x={388 + (i % 2) * 160} y={59 + Math.floor(i / 2) * 60} textAnchor="middle" fontSize="10" fontWeight="800" fill={i === stepIndex ? '#fff' : '#0f172a'}>{lbl}</text>
            </motion.g>
          ))}
        </svg>
      );
    }

    if (v.includes('matrix') || v.includes('grid')) {
      const cells = [
        { x: 175, y: 24, lbl: s0 },
        { x: 355, y: 24, lbl: s1 },
        { x: 175, y: 98, lbl: s2 },
        { x: 355, y: 98, lbl: s3 },
      ];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Matrix Grid Animation: ${moduleTitle}`}>
          {renderStageDefs()}
          <rect width="680" height="175" rx="14" fill={`url(#grid-${uid})`} />
          <line x1="328" y1="52" x2="355" y2="52" stroke={pal.primary} strokeWidth="3" />
          <line x1="430" y1="80" x2="430" y2="98" stroke={pal.primary} strokeWidth="3" />
          <line x1="328" y1="126" x2="355" y2="126" stroke={pal.accent} strokeWidth="3" />
          <motion.circle
            r="6"
            fill={pal.accent}
            animate={{ cx: [250, 430, 430, 250], cy: [52, 52, 126, 126] }}
            transition={{ duration: pulseDur * 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          {cells.map((c, i) => (
            <motion.g key={i} animate={{ scale: stepIndex === i ? [1, 1.05, 1] : 1 }} transition={{ duration: 1.4, repeat: Infinity }}>
              <rect x={c.x} y={c.y} width="154" height="56" rx="14" fill={stepIndex === i ? `url(#grad-pri-${uid})` : i < stepIndex ? '#ecfdf5' : '#fff'} stroke={stepIndex === i ? pal.primary : '#cbd5e1'} strokeWidth="2.5" />
              <text x={c.x + 77} y={c.y + 32} textAnchor="middle" fontSize="11" fontWeight="800" fill={stepIndex === i ? '#fff' : '#0f172a'}>{c.lbl}</text>
            </motion.g>
          ))}
        </svg>
      );
    }

    if (v.includes('wave') || v.includes('signal') || v.includes('stream')) {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Signal Wave Animation: ${moduleTitle}`}>
          {renderStageDefs()}
          <rect width="680" height="175" rx="14" fill={`url(#grid-${uid})`} />
          <path d="M55 88 Q 125 28, 195 88 T 335 88 T 475 88 T 615 88" fill="none" stroke="#cbd5e1" strokeWidth="3" />
          <motion.path
            d="M55 88 Q 125 28, 195 88 T 335 88 T 475 88 T 615 88"
            fill="none"
            stroke={`url(#grad-pri-${uid})`}
            strokeWidth="5"
            strokeDasharray="16 10"
            animate={{ strokeDashoffset: [0, -52] }}
            transition={{ duration: pulseDur, repeat: Infinity, ease: 'linear' }}
          />
          {[0, 1, 2, 3].map((i) => {
            const x = 110 + i * 150;
            const labels = [s0, s1, s2, s3];
            const active = stepIndex === i;
            return (
              <g key={i}>
                {active && (
                  <motion.circle
                    cx={x}
                    cy="88"
                    r="20"
                    fill="none"
                    stroke={pal.accent}
                    strokeWidth="2.5"
                    animate={{ r: [18, 34, 18], opacity: [0.9, 0, 0.9] }}
                    transition={{ duration: pulseDur, repeat: Infinity }}
                  />
                )}
                <circle cx={x} cy="88" r={active ? 20 : 15} fill={stepIndex >= i ? `url(#grad-pri-${uid})` : '#fff'} stroke={pal.primary} strokeWidth="3" />
                <text x={x} y="92" textAnchor="middle" fontSize="10" fontWeight="900" fill={stepIndex >= i ? '#fff' : pal.primary}>{i + 1}</text>
                <text x={x} y="136" textAnchor="middle" fontSize="10" fontWeight="800" fill="#334155">{labels[i]}</text>
              </g>
            );
          })}
        </svg>
      );
    }

    if (v.includes('vault') || v.includes('lock') || v.includes('key')) {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Vault Animation: ${moduleTitle}`}>
          {renderStageDefs()}
          <rect width="680" height="175" rx="14" fill={`url(#grid-${uid})`} />
          <line x1="200" y1="88" x2="260" y2="88" stroke={pal.primary} strokeWidth="3" strokeDasharray="5 4" />
          <line x1="420" y1="88" x2="480" y2="88" stroke={pal.accent} strokeWidth="3" strokeDasharray="5 4" />
          <rect x="260" y="30" width="160" height="114" rx="22" fill={stepIndex >= 2 ? '#ecfdf5' : '#fff'} stroke={pal.primary} strokeWidth="3.5" />
          <motion.circle
            cx="340"
            cy="87"
            r="36"
            fill="none"
            stroke={pal.primary}
            strokeWidth="4"
            strokeDasharray="14 8"
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '340px', originY: '87px' }}
          />
          <motion.circle
            cx="340"
            cy="87"
            r="24"
            fill="none"
            stroke={pal.accent}
            strokeWidth="4"
            strokeDasharray="10 6"
            animate={{ rotate: -360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '340px', originY: '87px' }}
          />
          <text x="340" y="91" textAnchor="middle" fontSize="10" fontWeight="900" fill="#0f172a">{stepIndex >= 2 ? 'SEALED' : 'VERIFY'}</text>
          <rect x="55" y="63" width="145" height="50" rx="14" fill={stepIndex === 0 ? `url(#grad-pri-${uid})` : '#fff'} stroke={pal.primary} strokeWidth="2.5" />
          <text x="127" y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex === 0 ? '#fff' : '#0f172a'}>{s0}</text>
          <rect x="480" y="63" width="145" height="50" rx="14" fill={stepIndex === 3 ? `url(#grad-acc-${uid})` : '#fff'} stroke={pal.accent} strokeWidth="2.5" />
          <text x="552" y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex === 3 ? '#fff' : '#0f172a'}>{s3}</text>
        </svg>
      );
    }

    if (v.includes('split') || v.includes('compare') || v.includes('balance')) {
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Comparison Animation: ${moduleTitle}`}>
          {renderStageDefs()}
          <rect width="680" height="175" rx="14" fill={`url(#grid-${uid})`} />
          <motion.g animate={{ y: stepIndex <= 1 ? [0, -4, 0] : 0 }} transition={{ duration: 1.8, repeat: Infinity }}>
            <rect x="65" y="38" width="215" height="98" rx="16" fill={stepIndex <= 1 ? pal.soft : '#fff'} stroke={pal.primary} strokeWidth="2.5" />
            <text x="172" y="76" textAnchor="middle" fontSize="11" fontWeight="900" fill={pal.primary}>{s0}</text>
            <text x="172" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">{s1}</text>
          </motion.g>
          <motion.circle cx="340" cy="87" r="24" fill={`url(#grad-pri-${uid})`} animate={{ scale: [1, 1.12, 1] }} transition={{ duration: pulseDur, repeat: Infinity }} />
          <text x="340" y="91" textAnchor="middle" fontSize="11" fontWeight="900" fill="#fff">VS</text>
          <motion.g animate={{ y: stepIndex >= 2 ? [0, -4, 0] : 0 }} transition={{ duration: 1.8, repeat: Infinity }}>
            <rect x="400" y="38" width="215" height="98" rx="16" fill={stepIndex >= 2 ? '#ecfdf5' : '#fff'} stroke={pal.accent} strokeWidth="2.5" />
            <text x="507" y="76" textAnchor="middle" fontSize="11" fontWeight="900" fill={pal.accent}>{s2}</text>
            <text x="507" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">{s3}</text>
          </motion.g>
        </svg>
      );
    }

    if (v.includes('curve') || v.includes('growth') || v.includes('chart')) {
      const pts = ['90,132', '240,104', '390,70', '560,32'];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Growth Curve Animation: ${moduleTitle}`}>
          {renderStageDefs()}
          <rect width="680" height="175" rx="14" fill={`url(#grid-${uid})`} />
          <line x1="70" y1="142" x2="600" y2="142" stroke="#94a3b8" strokeWidth="2" />
          <polygon points={`90,142 ${pts.slice(0, stepIndex + 1).join(' ')} ${pts[stepIndex].split(',')[0]},142`} fill={`url(#grad-area-${uid})`} />
          <polyline fill="none" stroke={`url(#grad-acc-${uid})`} strokeWidth="4.5" points={pts.slice(0, stepIndex + 1).join(' ')} />
          <motion.circle
            r="6"
            fill={pal.accent}
            filter={`url(#glow-${uid})`}
            animate={{ cx: [90, 240, 390, 560], cy: [132, 104, 70, 32] }}
            transition={{ duration: pulseDur * 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          {pts.map((pt, i) => {
            const [cx, cy] = pt.split(',').map(Number);
            const labels = [s0, s1, s2, s3];
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r={stepIndex === i ? 10 : 7} fill={stepIndex >= i ? pal.primary : '#cbd5e1'} stroke="#fff" strokeWidth="2" />
                <text x={cx} y="160" textAnchor="middle" fontSize="10" fontWeight="800" fill="#334155">{labels[i]}</text>
              </g>
            );
          })}
        </svg>
      );
    }

    if (v.includes('mesh') || v.includes('network') || v.includes('graph')) {
      const nodes = [
        { x: 125, y: 88, t: s0 },
        { x: 310, y: 44, t: s1 },
        { x: 310, y: 132, t: s2 },
        { x: 515, y: 88, t: s3 },
      ];
      return (
        <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Network Mesh Animation: ${moduleTitle}`}>
          {renderStageDefs()}
          <rect width="680" height="175" rx="14" fill={`url(#grid-${uid})`} />
          <line x1="125" y1="88" x2="310" y2="44" stroke={stepIndex >= 1 ? pal.primary : '#cbd5e1'} strokeWidth="2.5" />
          <line x1="125" y1="88" x2="310" y2="132" stroke={stepIndex >= 2 ? pal.primary : '#cbd5e1'} strokeWidth="2.5" />
          <line x1="310" y1="44" x2="515" y2="88" stroke={stepIndex >= 3 ? pal.accent : '#cbd5e1'} strokeWidth="2.5" />
          <line x1="310" y1="132" x2="515" y2="88" stroke={stepIndex >= 3 ? pal.accent : '#cbd5e1'} strokeWidth="2.5" />
          <motion.circle r="5.5" fill={pal.primary} animate={{ cx: [125, 310, 515], cy: [88, 44, 88] }} transition={{ duration: pulseDur * 1.4, repeat: Infinity }} />
          <motion.circle r="5.5" fill={pal.accent} animate={{ cx: [125, 310, 515], cy: [88, 132, 88] }} transition={{ duration: pulseDur * 1.4, delay: 0.4, repeat: Infinity }} />
          {nodes.map((n, i) => (
            <motion.g key={i} animate={{ scale: stepIndex === i ? [1, 1.05, 1] : 1 }} transition={{ duration: 1.4, repeat: Infinity }}>
              <rect x={n.x - 58} y={n.y - 21} width="116" height="42" rx="13" fill={stepIndex === i ? `url(#grad-pri-${uid})` : '#fff'} stroke={stepIndex >= i ? pal.primary : '#cbd5e1'} strokeWidth="2.5" />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex === i ? '#fff' : '#0f172a'}>{n.t}</text>
            </motion.g>
          ))}
        </svg>
      );
    }

    // Default pipeline variant with animated conveyor dashes + sliding packet
    return (
      <svg viewBox="0 0 680 175" className="w-full h-auto" role="img" aria-label={`Pipeline Animation: ${moduleTitle}`}>
        {renderStageDefs()}
        <rect width="680" height="175" rx="14" fill={`url(#grid-${uid})`} />
        <motion.line
          x1="80"
          y1="88"
          x2="600"
          y2="88"
          stroke={pal.primary}
          strokeWidth="4"
          strokeDasharray="10 8"
          animate={{ strokeDashoffset: [0, -36] }}
          transition={{ duration: pulseDur, repeat: Infinity, ease: 'linear' }}
        />
        <motion.circle
          cy="88"
          r="6"
          fill={pal.accent}
          animate={{ cx: [90, 590] }}
          transition={{ duration: pulseDur * 1.8, repeat: Infinity, ease: 'linear' }}
        />
        {[s0, s1, s2, s3].map((lbl, i) => {
          const x = 45 + i * 155;
          return (
            <motion.g key={i} animate={{ y: stepIndex === i ? [0, -5, 0] : 0 }} transition={{ duration: 1.5, repeat: Infinity }}>
              <rect x={x} y="52" width="125" height="72" rx="16" fill={stepIndex === i ? `url(#grad-pri-${uid})` : i < stepIndex ? '#ecfdf5' : '#fff'} stroke={stepIndex >= i ? pal.primary : '#cbd5e1'} strokeWidth="2.5" />
              <text x={x + 62} y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill={stepIndex === i ? '#fff' : '#0f172a'}>{lbl}</text>
            </motion.g>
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

  const stepNames = [s0, s1, s2, s3];

  return (
    <div className="w-full rounded-3xl bg-gradient-to-br from-white via-sky-50/70 to-emerald-50/40 border border-slate-200/90 p-3 md:p-5 space-y-3.5 shadow-sm">
      {/* Top Floating Step-Progress Pill Bar (inspired by lab stage reference) */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-2xl bg-white border border-slate-200 text-[11px] font-extrabold text-slate-700 shadow-sm">
          {renderDomainStoryObject()}
          <div className="flex flex-col">
            <span className="inline-flex items-center gap-1.5 text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              LAB {String(moduleIndex + 1).padStart(2, '0')}
            </span>
            <span className="text-slate-900 text-xs">{moduleTitle}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {stepNames.map((lbl, idx) => {
            const active = idx === stepIndex;
            const done = idx < stepIndex;
            return (
              <div key={idx} className="flex items-center gap-1.5">
                <div
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold border transition-all shadow-sm ${
                    active
                      ? 'bg-white border-blue-500 text-blue-700 ring-2 ring-blue-100'
                      : done
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-white/80 border-slate-200 text-slate-500'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full text-[10px] font-black flex items-center justify-center ${
                      active
                        ? 'bg-blue-600 text-white'
                        : done
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span>{lbl}</span>
                </div>
                {idx < 3 && (
                  <div className={`hidden sm:block w-3 h-0.5 rounded-full ${idx < stepIndex ? 'bg-blue-500' : 'bg-slate-200'}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Animated SVG Canvas */}
      <div className="rounded-2xl bg-white/80 border border-slate-200/70 p-1.5 shadow-inner">
        {visualVariant ? renderVariantSvg(visualVariant) : renderDomainSvg()}
      </div>

      {/* Clean Bottom Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 text-xs bg-white border border-slate-200/90 rounded-2xl shadow-sm">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${isPlaying ? 'bg-emerald-500 animate-ping' : 'bg-emerald-500'}`} />
          <span className="font-extrabold text-slate-800">
            {isPlaying ? 'Simulation Running' : 'Interactive Stage'} · Step {stepIndex + 1} of 4: <span className="text-blue-700">{stepLabel}</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-2 w-7 rounded-full transition-all ${
                  i <= stepIndex
                    ? 'bg-gradient-to-r from-emerald-500 to-blue-600'
                    : 'bg-slate-200'
                }`}
              />
            ))}
          </div>
          {microcopy && (
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold">
              {microcopy}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
