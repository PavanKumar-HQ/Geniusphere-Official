import React, { useState, useMemo } from 'react';
import { CheckCircle2, AlertTriangle, Sliders, Activity, ShieldCheck, Sparkles } from 'lucide-react';

export interface SandboxParam {
  label: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  unit?: string;
}

export interface SubtopicSandboxSpec {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  paramA: SandboxParam;
  paramB: SandboxParam;
  toggleLabel: string;
  toggleDefault?: boolean;
  metricLabel: string;
  compute: (a: number, b: number, toggle: boolean) => {
    value: string;
    status: 'good' | 'warn' | 'risk';
    insight: string;
  };
}

function makeSpec(
  id: string,
  title: string,
  subtitle: string,
  badge: string,
  paramA: SandboxParam,
  paramB: SandboxParam,
  toggleLabel: string,
  metricLabel: string,
  compute: SubtopicSandboxSpec['compute'],
  toggleDefault = true
): SubtopicSandboxSpec {
  return { id, title, subtitle, badge, paramA, paramB, toggleLabel, toggleDefault, metricLabel, compute };
}

export const SUBTOPIC_SANDBOX_CONFIGS: Record<string, SubtopicSandboxSpec> = {
  // === 1. sim_ai_neural ===
  'sim_ai_neural:prompt-injection': makeSpec(
    'sim_ai_neural:prompt-injection',
    'Prompt Injection Firewall Tester',
    'Adjust untrusted text length and guardrail strictness to test override resistance.',
    'AI Security',
    { label: 'Injection Complexity', min: 1, max: 10, step: 1, defaultValue: 6, unit: '/10' },
    { label: 'Guardrail Strictness', min: 1, max: 10, step: 1, defaultValue: 8, unit: '/10' },
    'System Prompt Isolation Enabled',
    'Block Rate',
    (a, b, t) => {
      const score = Math.min(100, Math.max(15, b * 10 - a * 3 + (t ? 25 : -20)));
      return {
        value: `${score}%`,
        status: score >= 80 ? 'good' : score >= 55 ? 'warn' : 'risk',
        insight: t
          ? 'System instructions are isolated from user input; override attempts are neutralized.'
          : 'Warning: Without prompt isolation, high-complexity overrides can leak system rules.',
      };
    }
  ),
  'sim_ai_neural:bias-parity': makeSpec(
    'sim_ai_neural:bias-parity',
    'Dataset Fairness & Parity Simulator',
    'Balance group representation and threshold parity to eliminate skewed predictions.',
    'Fairness Audit',
    { label: 'Group A Share', min: 10, max: 90, step: 5, defaultValue: 50, unit: '%' },
    { label: 'Audit Samples', min: 100, max: 2000, step: 100, defaultValue: 800 },
    'Apply Demographic Parity Re-weighting',
    'Parity Score',
    (a, b, t) => {
      const skew = Math.abs(50 - a);
      const parity = Math.min(100, Math.max(20, 100 - skew * 1.4 + (t ? 18 : 0) + (b >= 500 ? 5 : -5)));
      return {
        value: `${Math.round(parity)}%`,
        status: parity >= 85 ? 'good' : parity >= 65 ? 'warn' : 'risk',
        insight: parity >= 85 ? 'Balanced training data keeps false-positive rates equal across groups.' : 'Imbalanced representation skews model confidence toward the majority group.',
      };
    }
  ),
  'sim_ai_neural:pii-redaction': makeSpec(
    'sim_ai_neural:pii-redaction',
    'PII Scrubber Latency & Accuracy Lab',
    'Test regex + NER entity masking before prompts leave the device.',
    'Privacy Filter',
    { label: 'PII Entities in Prompt', min: 1, max: 12, step: 1, defaultValue: 4 },
    { label: 'NER Sensitivity', min: 1, max: 10, step: 1, defaultValue: 9, unit: '/10' },
    'Mask Names, Emails & Phone Tokens',
    'Redaction Coverage',
    (a, b, t) => {
      const cov = t ? Math.min(100, 65 + b * 3.5 - a * 0.5) : Math.max(10, 40 - a * 2);
      return {
        value: `${Math.round(cov)}%`,
        status: cov >= 90 ? 'good' : cov >= 65 ? 'warn' : 'risk',
        insight: t ? `Masked ${a} sensitive items into safe [REDACTED] placeholders in <5ms.` : 'Unmasked personal data would be sent directly to external model logs.',
      };
    }
  ),
  'sim_ai_neural:neural-layers': makeSpec(
    'sim_ai_neural:neural-layers',
    'Deep Neural Layer Depth Explorer',
    'Tune hidden layer count and training epochs to observe pattern recognition accuracy.',
    'Neural Architecture',
    { label: 'Hidden Layers', min: 1, max: 12, step: 1, defaultValue: 4 },
    { label: 'Training Epochs', min: 5, max: 100, step: 5, defaultValue: 40 },
    'Enable Residual Skip Connections',
    'Validation Accuracy',
    (a, b, t) => {
      const acc = Math.min(99, Math.round(52 + a * 3.2 + Math.min(30, b * 0.35) + (t ? 6 : 0)));
      return {
        value: `${acc}%`,
        status: acc >= 85 ? 'good' : acc >= 70 ? 'warn' : 'risk',
        insight: `Each layer combines simple edges into higher-level shapes across ${b} training passes.`,
      };
    }
  ),
  'sim_ai_neural:vision-detection': makeSpec(
    'sim_ai_neural:vision-detection',
    'Bounding Box IoU & FPS Tuner',
    'Balance camera frame rate and confidence threshold for autonomous object detection.',
    'Computer Vision',
    { label: 'Confidence Threshold', min: 20, max: 95, step: 5, defaultValue: 70, unit: '%' },
    { label: 'Camera FPS', min: 15, max: 120, step: 15, defaultValue: 60, unit: 'fps' },
    'Night & Fog Augmentation Active',
    'Detection Reliability',
    (a, b, t) => {
      const rel = Math.min(99, Math.round(a * 0.65 + (b >= 60 ? 18 : 8) + (t ? 14 : -10)));
      return {
        value: `${rel}%`,
        status: rel >= 82 ? 'good' : rel >= 65 ? 'warn' : 'risk',
        insight: `Tracking pedestrians and road signs at ${b} fps with ${a}% box confidence.`,
      };
    }
  ),
  'sim_ai_neural:deepfake-signals': makeSpec(
    'sim_ai_neural:deepfake-signals',
    'Deepfake Forensic Signal Analyzer',
    'Inspect frame-level lighting, lip-sync, and audio breath spectrum anomalies.',
    'Media Forensics',
    { label: 'Frames Analyzed', min: 10, max: 120, step: 10, defaultValue: 60 },
    { label: 'Audio Harmonics Check', min: 1, max: 10, step: 1, defaultValue: 8, unit: '/10' },
    'Verify C2PA Camera Signature',
    'Tamper Detection Rate',
    (a, b, t) => {
      const rate = Math.min(99, Math.round(45 + a * 0.25 + b * 2.8 + (t ? 12 : 0)));
      return {
        value: `${rate}%`,
        status: rate >= 85 ? 'good' : rate >= 65 ? 'warn' : 'risk',
        insight: t ? 'C2PA cryptographic provenance + pulse-color frame checks active.' : 'Without provenance metadata, rely on multi-frame audio-visual sync checks.',
      };
    }
  ),
  'sim_ai_neural:confidence-calibration': makeSpec(
    'sim_ai_neural:confidence-calibration',
    'AI Confidence & Abstain Gate',
    'Set the minimum probability threshold before an AI must say "I am not sure."',
    'Calibration',
    { label: 'Abstain Threshold', min: 40, max: 95, step: 5, defaultValue: 75, unit: '%' },
    { label: 'Query Ambiguity', min: 1, max: 10, step: 1, defaultValue: 5, unit: '/10' },
    'Route Low-Confidence to Human Review',
    'Safe Answer Precision',
    (a, b, t) => {
      const prec = Math.min(99, Math.round(a * 0.85 - b * 1.5 + (t ? 18 : 0)));
      return {
        value: `${prec}%`,
        status: prec >= 80 ? 'good' : prec >= 60 ? 'warn' : 'risk',
        insight: prec >= 80 ? 'Model cleanly abstains on uncertain edge cases instead of guessing.' : 'Low threshold risks confident-sounding wrong answers on ambiguous prompts.',
      };
    }
  ),
  'sim_ai_neural:safe-kids-chat': makeSpec(
    'sim_ai_neural:safe-kids-chat',
    'Age-Safe Tutor Guardrail Tuner',
    'Adjust reading-level grade and topic allowlist for student-safe AI tutoring.',
    'EdTech Safety',
    { label: 'Target Grade Level', min: 3, max: 12, step: 1, defaultValue: 6, unit: 'Gr' },
    { label: 'Safety Filter Strength', min: 1, max: 10, step: 1, defaultValue: 9, unit: '/10' },
    'Enforce Kid-Friendly Analogies',
    'Age-Fit Score',
    (a, b, t) => {
      const fit = Math.min(100, Math.round(55 + b * 3.5 + (t ? 12 : -10) - (a > 10 ? 4 : 0)));
      return {
        value: `${fit}%`,
        status: fit >= 85 ? 'good' : fit >= 65 ? 'warn' : 'risk',
        insight: `Responses tuned for Grade ${a} vocabulary with strict topic filtering.`,
      };
    }
  ),
  'sim_ai_neural:ethical-ai-review': makeSpec(
    'sim_ai_neural:ethical-ai-review',
    'Pre-Launch Responsible AI Checklist',
    'Test red-teaming hours and model card completeness before production release.',
    'AI Governance',
    { label: 'Red-Team Test Hours', min: 5, max: 100, step: 5, defaultValue: 40, unit: 'hrs' },
    { label: 'Monitoring Coverage', min: 20, max: 100, step: 10, defaultValue: 90, unit: '%' },
    'Emergency Human Kill-Switch Tested',
    'Launch Readiness',
    (a, b, t) => {
      const ready = Math.min(100, Math.round(a * 0.35 + b * 0.45 + (t ? 22 : -15)));
      return {
        value: `${ready}%`,
        status: ready >= 85 ? 'good' : ready >= 65 ? 'warn' : 'risk',
        insight: t ? 'Model card, red-team logs, and instant human override are verified.' : 'Never ship automated AI without a tested human kill-switch.',
      };
    }
  ),
};

export function getSubtopicSandboxSpec(simulationId: string, moduleId: string, moduleTitle: string, moduleIndex: number): SubtopicSandboxSpec {
  const key = `${simulationId}:${moduleId}`;
  if (SUBTOPIC_SANDBOX_CONFIGS[key]) return SUBTOPIC_SANDBOX_CONFIGS[key];

  // Deterministic domain-authentic fallback generator for any subtopic not explicitly listed
  const seed = (moduleIndex + 1) * 7 + simulationId.length;
  const isFinance = simulationId.includes('finance') || simulationId.includes('stock') || simulationId.includes('fintech') || simulationId.includes('economy');
  const isTech = simulationId.includes('blockchain') || simulationId.includes('crypto') || simulationId.includes('iot') || simulationId.includes('privacy') || simulationId.includes('office');

  return {
    id: key,
    title: `${moduleTitle} — Interactive Simulator`,
    subtitle: `Experiment with live parameters for ${moduleTitle} and observe real-time outcomes.`,
    badge: isFinance ? 'Finance Sim' : isTech ? 'Tech Sim' : 'Skill Sim',
    paramA: {
      label: isFinance ? 'Monthly Allocation ($)' : isTech ? 'System Strength' : 'Practice Intensity',
      min: isFinance ? 50 : 1,
      max: isFinance ? 1000 : 10,
      step: isFinance ? 50 : 1,
      defaultValue: isFinance ? 250 + (moduleIndex % 4) * 50 : 6 + (moduleIndex % 3),
      unit: isFinance ? '$' : '/10',
    },
    paramB: {
      label: isFinance ? 'Time Horizon (Months)' : isTech ? 'Verification Depth' : 'Consistency (Weeks)',
      min: 2,
      max: 24,
      step: 2,
      defaultValue: 10 + (moduleIndex % 4) * 2,
      unit: isFinance ? 'mo' : isTech ? 'x' : 'wk',
    },
    toggleLabel: isFinance ? 'Auto-Optimize & Reinvest' : isTech ? 'Enable Automated Safeguards' : 'Apply Structured Feedback Loop',
    toggleDefault: true,
    metricLabel: isFinance ? 'Projected Impact' : isTech ? 'Resilience Score' : 'Mastery Index',
    compute: (a, b, toggle) => {
      if (isFinance) {
        const total = Math.round(a * b * (toggle ? 1.14 : 1.0) + seed * 3);
        return {
          value: `$${total.toLocaleString()}`,
          status: total >= 2500 ? 'good' : total >= 1200 ? 'warn' : 'risk',
          insight: toggle
            ? `Compounding/optimization adds +14% efficiency over ${b} months on ${moduleTitle}.`
            : `Baseline projection without optimization across ${b} months.`,
        };
      }
      const score = Math.min(100, Math.round(a * 5.5 + b * 1.4 + (toggle ? 18 : -8)));
      return {
        value: `${score}%`,
        status: score >= 80 ? 'good' : score >= 55 ? 'warn' : 'risk',
        insight: toggle
          ? `Safeguards and ${b}-cycle verification keep ${moduleTitle} performing reliably.`
          : `Turning off safeguards lowers reliability on ${moduleTitle}.`,
      };
    },
  };
}

export const SubtopicInteractiveSandbox: React.FC<{
  simulationId: string;
  moduleId: string;
  moduleTitle: string;
  moduleIndex: number;
}> = ({ simulationId, moduleId, moduleTitle, moduleIndex }) => {
  const spec = useMemo(
    () => getSubtopicSandboxSpec(simulationId, moduleId, moduleTitle, moduleIndex),
    [simulationId, moduleId, moduleTitle, moduleIndex]
  );

  const [valA, setValA] = useState(spec.paramA.defaultValue);
  const [valB, setValB] = useState(spec.paramB.defaultValue);
  const [toggled, setToggled] = useState(spec.toggleDefault ?? true);

  // Reset local sliders when switching subtopic
  React.useEffect(() => {
    setValA(spec.paramA.defaultValue);
    setValB(spec.paramB.defaultValue);
    setToggled(spec.toggleDefault ?? true);
  }, [spec]);

  const result = spec.compute(valA, valB, toggled);
  const badgeStyle =
    result.status === 'good'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
      : result.status === 'warn'
        ? 'bg-amber-50 border-amber-200 text-amber-800'
        : 'bg-rose-50 border-rose-200 text-rose-800';

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
            <Sliders size={14} className="text-blue-600" />
            <span>{spec.title}</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">{spec.subtitle}</p>
        </div>
        <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
          {spec.badge}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <label className="bg-white border border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-700 flex flex-col gap-1.5">
          <span className="flex justify-between">
            <span>{spec.paramA.label}</span>
            <strong className="text-blue-600 tabular-nums">
              {spec.paramA.unit === '$' ? `$${valA}` : `${valA}${spec.paramA.unit || ''}`}
            </strong>
          </span>
          <input
            type="range"
            min={spec.paramA.min}
            max={spec.paramA.max}
            step={spec.paramA.step}
            value={valA}
            onChange={(e) => setValA(Number(e.target.value))}
            className="accent-blue-600 cursor-pointer"
          />
        </label>

        <label className="bg-white border border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-700 flex flex-col gap-1.5">
          <span className="flex justify-between">
            <span>{spec.paramB.label}</span>
            <strong className="text-indigo-600 tabular-nums">
              {valB}{spec.paramB.unit ? ` ${spec.paramB.unit}` : ''}
            </strong>
          </span>
          <input
            type="range"
            min={spec.paramB.min}
            max={spec.paramB.max}
            step={spec.paramB.step}
            value={valB}
            onChange={(e) => setValB(Number(e.target.value))}
            className="accent-indigo-600 cursor-pointer"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setToggled(!toggled)}
          className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border flex items-center gap-2 transition-all ${
            toggled
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
          }`}
        >
          <ShieldCheck size={14} />
          <span>{spec.toggleLabel}: {toggled ? 'ON' : 'OFF'}</span>
        </button>

        <div className={`px-4 py-2 rounded-xl border flex items-center gap-2 ${badgeStyle}`}>
          <Activity size={14} />
          <span className="text-xs font-extrabold">{spec.metricLabel}:</span>
          <span className="text-sm font-black tabular-nums">{result.value}</span>
        </div>
      </div>

      <div className={`p-3 rounded-xl border text-xs font-semibold flex items-start gap-2 ${badgeStyle}`}>
        {result.status === 'good' ? (
          <CheckCircle2 size={15} className="shrink-0 mt-0.5" />
        ) : (
          <AlertTriangle size={15} className="shrink-0 mt-0.5" />
        )}
        <span>{result.insight}</span>
      </div>
    </div>
  );
};
