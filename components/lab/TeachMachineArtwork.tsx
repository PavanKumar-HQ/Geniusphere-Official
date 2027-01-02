import React from 'react';
import { motion } from 'framer-motion';
import {
  ALL_FEATURES,
  ANIMAL_FEATURE_LABELS,
  type AnimalExample,
  type AnimalLabel,
  type PredictionResult,
  type TrainedModel,
} from '../../utils/teachMachineClassifier';

export const AnimalIllustration: React.FC<{
  variant: AnimalExample['artVariant'];
  className?: string;
}> = ({ variant, className = 'w-20 h-20' }) => {
  // Cats
  if (variant.includes('cat')) {
    const body =
      variant === 'tuxedo-cat'
        ? '#334155'
        : variant === 'siamese-cat'
          ? '#F3E5D0'
          : variant === 'ginger-cat'
            ? '#EA8C55'
            : '#D99B66';
    const mask = variant === 'tuxedo-cat' ? '#FFFFFF' : variant === 'siamese-cat' ? '#5C4033' : '#FFF4E6';
    const stripe = variant === 'tuxedo-cat' ? '#1E293B' : variant === 'siamese-cat' ? '#4A3228' : '#B46535';

    return (
      <svg viewBox="0 0 100 100" className={className} role="img" aria-label={variant}>
        {/* Soft background halo */}
        <circle cx="50" cy="54" r="42" fill="#FFF7ED" />
        {/* Pointy ears */}
        <polygon points="22,42 26,14 45,30" fill={body} stroke="#334155" strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="78,42 74,14 55,30" fill={body} stroke="#334155" strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="27,36 29,21 40,31" fill="#FDA4AF" />
        <polygon points="73,36 71,21 60,31" fill="#FDA4AF" />
        {/* Head */}
        <ellipse cx="50" cy="56" rx="30" ry="26" fill={body} stroke="#334155" strokeWidth="2.2" />
        {/* Muzzle / mask */}
        <ellipse cx="50" cy="64" rx="15" ry="12" fill={mask} />
        {/* Soft cheek blush */}
        <ellipse cx="29" cy="60" rx="4.5" ry="2.5" fill="#FDA4AF" opacity="0.65" />
        <ellipse cx="71" cy="60" rx="4.5" ry="2.5" fill="#FDA4AF" opacity="0.65" />
        {/* Forehead stripes */}
        <path d="M44 33 L46 41 M50 32 L50 42 M56 33 L54 41" stroke={stripe} strokeWidth="2.5" strokeLinecap="round" />
        {/* Eyes */}
        <circle cx="38" cy="51" r="4.2" fill="#0F172A" />
        <circle cx="62" cy="51" r="4.2" fill="#0F172A" />
        <circle cx="39.5" cy="49.5" r="1.4" fill="#FFF" />
        <circle cx="63.5" cy="49.5" r="1.4" fill="#FFF" />
        {/* Nose & smile */}
        <polygon points="46,60 54,60 50,65" fill="#E05A47" />
        <path d="M44 68 Q50 73 56 68" fill="none" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
        {/* Long whiskers */}
        <path d="M12 58 L30 60 M11 65 L30 65 M70 60 L88 58 M70 65 L89 65" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // Dogs
  if (variant.includes('dog')) {
    const isPointyDog = variant === 'husky-dog' || variant === 'fenn-dog';
    const fur =
      variant === 'husky-dog'
        ? '#64748B'
        : variant === 'fenn-dog'
          ? '#D97736'
          : variant === 'beagle-dog'
            ? '#C67D3B'
            : variant === 'labrador-dog'
              ? '#F3D28B'
              : '#E9B462';
    const muzzle = variant === 'husky-dog' || variant === 'fenn-dog' ? '#FFFDF9' : '#FDF3DC';

    return (
      <svg viewBox="0 0 100 100" className={className} role="img" aria-label={variant}>
        {/* Soft background halo */}
        <circle cx="50" cy="54" r="42" fill="#F0F9FF" />
        {isPointyDog ? (
          <>
            <polygon points="23,44 26,13 44,30" fill={fur} stroke="#334155" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="77,44 74,13 56,30" fill={fur} stroke="#334155" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="28,38 30,21 40,31" fill="#FDE68A" />
            <polygon points="72,38 70,21 60,31" fill="#FDE68A" />
          </>
        ) : (
          <>
            {/* Floppy ears */}
            <ellipse cx="21" cy="54" rx="10" ry="20" transform="rotate(14 21 54)" fill="#8B5A2B" stroke="#334155" strokeWidth="2.2" />
            <ellipse cx="79" cy="54" rx="10" ry="20" transform="rotate(-14 79 54)" fill="#8B5A2B" stroke="#334155" strokeWidth="2.2" />
          </>
        )}
        {/* Head */}
        <ellipse cx="50" cy="56" rx="28" ry="26" fill={fur} stroke="#334155" strokeWidth="2.2" />
        {/* Muzzle */}
        <ellipse cx="50" cy="65" rx="17" ry="13" fill={muzzle} />
        {/* Soft cheek blush */}
        <ellipse cx="30" cy="59" rx="4" ry="2.2" fill="#FDA4AF" opacity="0.55" />
        <ellipse cx="70" cy="59" rx="4" ry="2.2" fill="#FDA4AF" opacity="0.55" />
        {/* Eyes */}
        <circle cx="38" cy="49" r="4.2" fill="#0F172A" />
        <circle cx="62" cy="49" r="4.2" fill="#0F172A" />
        <circle cx="39.5" cy="47.5" r="1.4" fill="#FFF" />
        <circle cx="63.5" cy="47.5" r="1.4" fill="#FFF" />
        {/* Dog nose & happy tongue */}
        <ellipse cx="50" cy="59" rx="6" ry="4.5" fill="#1E293B" />
        <path d="M44 68 Q50 74 56 68" fill="none" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M47 71 Q50 81 53 71" fill="#E05A47" stroke="#334155" strokeWidth="1.4" />
      </svg>
    );
  }

  // Birds
  const plumage =
    variant === 'bluejay-bird'
      ? '#0EA5E9'
      : variant === 'robin-bird'
        ? '#785846'
        : variant === 'owl-bird'
          ? '#B08968'
          : variant === 'penguin-bird'
            ? '#1E293B'
            : '#A67C52';
  const belly =
    variant === 'robin-bird'
      ? '#E05A47'
      : variant === 'penguin-bird'
        ? '#FFFFFF'
        : variant === 'owl-bird'
          ? '#FAF3E0'
          : '#E0F2FE';

  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={variant}>
      {/* Soft background halo */}
      <circle cx="50" cy="54" r="42" fill="#FFFBEB" />
      {/* Wings */}
      <ellipse cx="22" cy="60" rx="11" ry="18" transform="rotate(20 22 60)" fill={plumage} stroke="#334155" strokeWidth="2.2" />
      <ellipse cx="78" cy="60" rx="11" ry="18" transform="rotate(-20 78 60)" fill={plumage} stroke="#334155" strokeWidth="2.2" />
      {/* Owl ear tufts */}
      {variant === 'owl-bird' && (
        <>
          <polygon points="28,32 24,16 39,26" fill={plumage} stroke="#334155" strokeWidth="2" />
          <polygon points="72,32 76,16 61,26" fill={plumage} stroke="#334155" strokeWidth="2" />
        </>
      )}
      {/* Body */}
      <ellipse cx="50" cy="56" rx="25" ry="29" fill={plumage} stroke="#334155" strokeWidth="2.2" />
      {/* Feathered chest */}
      <ellipse cx="50" cy="64" rx="16" ry="18" fill={belly} />
      {/* Feather tuft on head */}
      {variant === 'bluejay-bird' && (
        <polygon points="45,27 50,14 58,28" fill="#0284C7" stroke="#334155" strokeWidth="2" />
      )}
      {/* Eyes */}
      <circle cx="39" cy="46" r="4" fill="#0F172A" />
      <circle cx="61" cy="46" r="4" fill="#0F172A" />
      <circle cx="40.2" cy="44.8" r="1.3" fill="#FFF" />
      <circle cx="62.2" cy="44.8" r="1.3" fill="#FFF" />
      {/* Hard beak */}
      <polygon points="44,51 56,51 50,60" fill="#F59E0B" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
      {/* Feet */}
      <path d="M41 85 L38 92 M41 85 L44 92 M59 85 L56 92 M59 85 L62 92" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
};

export const WorkshopMachineIllustration: React.FC<{
  trainedCount: number;
  isTraining: boolean;
  predictedLabel: AnimalLabel | null;
}> = ({ trainedCount, isTraining, predictedLabel }) => {
  const ready = trainedCount > 0;
  return (
    <svg viewBox="0 0 640 160" className="w-full h-auto" role="img" aria-label="AI Training Workshop Machine">
      <defs>
        <linearGradient id="tm-teal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0F766E" />
          <stop offset="100%" stopColor="#115E59" />
        </linearGradient>
        <linearGradient id="tm-coral" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E05A47" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
      </defs>

      {/* Left conveyor line: Training Examples -> Machine */}
      <line x1="70" y1="80" x2="230" y2="80" stroke={ready ? '#0F766E' : '#CBD5E1'} strokeWidth="4" strokeDasharray="7 5" />
      {ready && (
        <motion.circle
          cy="80"
          r="5"
          fill="#0F766E"
          animate={{ cx: [85, 225] }}
          transition={{ duration: isTraining ? 0.6 : 1.8, repeat: Infinity, ease: 'linear' }}
        />
      )}

      {/* Right conveyor line: Machine -> Prediction */}
      <line x1="410" y1="80" x2="570" y2="80" stroke={predictedLabel ? '#E05A47' : '#CBD5E1'} strokeWidth="4" strokeDasharray="7 5" />
      {predictedLabel && (
        <motion.circle
          cy="80"
          r="5"
          fill="#E05A47"
          animate={{ cx: [415, 555] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        />
      )}

      {/* Left input hopper */}
      <rect x="20" y="46" width="110" height="68" rx="16" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
      <text x="75" y="75" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F766E">TRAINING</text>
      <text x="75" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">{trainedCount} Examples</text>

      {/* Center Pattern Workshop Machine */}
      <motion.rect
        x="230"
        y="24"
        width="180"
        height="112"
        rx="24"
        fill={ready ? 'url(#tm-teal)' : '#E2E8F0'}
        stroke={ready ? '#115E59' : '#94A3B8'}
        strokeWidth="3"
        animate={{ scale: isTraining ? [1, 1.03, 1] : 1 }}
        transition={{ duration: 0.4, repeat: isTraining ? Infinity : 0 }}
      />
      <circle cx="262" cy="50" r="5" fill={ready ? '#5EEAD4' : '#94A3B8'} />
      <circle cx="278" cy="50" r="5" fill={predictedLabel ? '#FDA4AF' : '#94A3B8'} />
      <text x="320" y="78" textAnchor="middle" fontSize="13" fontWeight="900" fill={ready ? '#FFFFFF' : '#475569'}>
        {isTraining ? 'LEARNING...' : 'PATTERN ENGINE'}
      </text>
      <text x="320" y="99" textAnchor="middle" fontSize="10" fontWeight="700" fill={ready ? '#CCFBF1' : '#64748B'}>
        {ready ? 'Comparing animal features' : 'Waiting for labelled data'}
      </text>

      {/* Right prediction output */}
      <rect x="510" y="46" width="110" height="68" rx="16" fill={predictedLabel ? 'url(#tm-coral)' : '#FFFFFF'} stroke={predictedLabel ? '#C2410C' : '#CBD5E1'} strokeWidth="2.5" />
      <text x="565" y="75" textAnchor="middle" fontSize="11" fontWeight="800" fill={predictedLabel ? '#FFFFFF' : '#64748B'}>PREDICTION</text>
      <text x="565" y="95" textAnchor="middle" fontSize="13" fontWeight="900" fill={predictedLabel ? '#FFFFFF' : '#94A3B8'}>
        {predictedLabel ? predictedLabel.toUpperCase() : '—'}
      </text>
    </svg>
  );
};

export interface WorkshopProcessStageProps {
  simStep: number;
  isPlaying: boolean;
  isTraining: boolean;
  trainedModel: TrainedModel;
  testAnimal: AnimalExample;
  prediction: PredictionResult;
}

export const WorkshopProcessStage: React.FC<WorkshopProcessStageProps> = ({
  simStep,
  isPlaying,
  isTraining,
  trainedModel,
  testAnimal,
  prediction,
}) => {
  const activeFeatures = ALL_FEATURES.filter((f) => testAnimal.features[f]).slice(0, 4);
  const topInfluence = prediction.influences[0];
  const hasModel = trainedModel.totalExamples > 0;
  const isError = simStep >= 4 && prediction.predictedLabel !== null && prediction.isCorrect === false;
  const isMatch = simStep >= 4 && prediction.isCorrect === true;

  const scores = [
    { key: 'cat' as const, label: 'Cat', pct: prediction.scores.cat, color: '#0F766E' },
    { key: 'dog' as const, label: 'Dog', pct: prediction.scores.dog, color: '#0284C7' },
    { key: 'bird' as const, label: 'Bird', pct: prediction.scores.bird, color: '#D97706' },
  ];

  return (
    <div className="w-full rounded-2xl bg-gradient-to-br from-[#FFFDF9] via-[#F4F9F8] to-[#FAF7F2] border border-stone-200 p-3 md:p-4 shadow-inner space-y-2.5">
      {/* Live Status Pill */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-stone-200 text-[11px] font-extrabold text-slate-800 shadow-sm">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              isError
                ? 'bg-[#E05A47] animate-pulse'
                : isMatch
                  ? 'bg-teal-600'
                  : isPlaying
                    ? 'bg-teal-600 animate-ping'
                    : 'bg-amber-500'
            }`}
          />
          <span>
            {isError
              ? 'MISCLASSIFICATION_DETECTED'
              : isMatch
                ? 'PREDICTION_VERIFIED'
                : hasModel
                  ? `SIMULATION_STEP_${simStep + 1}_OF_5`
                  : 'AWAITING_TRAINING_DATA'}
          </span>
        </div>

        <span className="text-[11px] font-bold text-slate-600">
          Testing: <strong className="text-slate-900 capitalize">{testAnimal.name}</strong> ({trainedModel.totalExamples} trained examples)
        </span>
      </div>

      {/* 16:9 Interactive Process SVG Stage */}
      <svg viewBox="0 0 720 265" className="w-full h-auto" role="img" aria-label={`ML Pipeline Simulation for ${testAnimal.name}`}>
        <defs>
          <pattern id="tm-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" strokeWidth="0.7" strokeOpacity="0.65" />
          </pattern>
          <linearGradient id="tm-engine-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0F766E" />
            <stop offset="100%" stopColor="#115E59" />
          </linearGradient>
        </defs>

        <rect width="720" height="265" rx="16" fill="url(#tm-grid)" />

        {/* Connection Pipelines */}
        <motion.path
          d="M 162 120 C 205 120, 205 120, 248 120"
          fill="none"
          stroke={simStep >= 0 ? '#0F766E' : '#CBD5E1'}
          strokeWidth="3.5"
          strokeDasharray="7 5"
          animate={{ strokeDashoffset: [0, -24] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M 472 120 C 515 120, 515 120, 558 120"
          fill="none"
          stroke={simStep >= 2 && hasModel ? (isError ? '#E05A47' : '#0F766E') : '#CBD5E1'}
          strokeWidth="3.5"
          strokeDasharray="7 5"
          animate={{ strokeDashoffset: [0, -24] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
        />

        {/* Flowing Feature Particles (Step 0 -> 2) */}
        {simStep >= 1 && hasModel && (
          <motion.circle
            cx={170}
            cy={120}
            r={5}
            fill="#0F766E"
            initial={{ cx: 170 }}
            animate={{ cx: [170, 242] }}
            transition={{ duration: 1.0, repeat: Infinity, ease: 'linear' }}
          />
        )}
        {simStep >= 2 && hasModel && (
          <motion.circle
            cx={478}
            cy={120}
            r={5}
            fill={isError ? '#E05A47' : '#0F766E'}
            initial={{ cx: 478 }}
            animate={{ cx: [478, 550] }}
            transition={{ duration: 1.0, repeat: Infinity, ease: 'linear' }}
          />
        )}

        {/* LEFT CARD: Unseen Animal + Feature Scanner */}
        <rect
          x="20"
          y="30"
          width="142"
          height="190"
          rx="18"
          fill="#FFFFFF"
          stroke={simStep === 0 ? '#0F766E' : '#CBD5E1'}
          strokeWidth={simStep === 0 ? '3' : '2'}
        />
        <text x="91" y="52" textAnchor="middle" fontSize="10" fontWeight="900" fill="#0F766E">
          1. INPUT FEATURES
        </text>

        {/* Embedded SVG preview box */}
        <svg x={51} y={58} width={80} height={80} viewBox="0 0 100 100">
          <AnimalIllustration variant={testAnimal.artVariant} className="w-full h-full" />
        </svg>

        {/* Scanning laser line on Step 0 */}
        {simStep === 0 && (
          <motion.line
            x1={34}
            x2={148}
            y1={62}
            y2={62}
            stroke="#0F766E"
            strokeWidth="2.5"
            strokeOpacity="0.8"
            initial={{ y1: 62, y2: 62 }}
            animate={{ y1: [62, 134, 62], y2: [62, 134, 62] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        {/* Feature Chips */}
        {activeFeatures.map((f, idx) => {
          const y = 145 + idx * 17;
          const highlighted = simStep >= 0;
          return (
            <g key={f}>
              <rect
                x="32"
                y={y}
                width="118"
                height="14"
                rx="7"
                fill={highlighted ? '#F0FDFA' : '#F8FAFC'}
                stroke={highlighted ? '#99F6E4' : '#E2E8F0'}
                strokeWidth="1"
              />
              <text x="91" y={y + 10} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#134E4A">
                {ANIMAL_FEATURE_LABELS[f]}
              </text>
            </g>
          );
        })}

        {/* CENTER: Pattern Engine + Training Memory + Live Probability Bars */}
        <motion.rect
          x="248"
          y="18"
          width="224"
          height="226"
          rx="22"
          fill="#FFFFFF"
          stroke={simStep >= 1 && simStep <= 3 ? '#0F766E' : '#CBD5E1'}
          strokeWidth={simStep >= 1 && simStep <= 3 ? '3' : '2'}
          animate={{ scale: isTraining ? [1, 1.02, 1] : 1 }}
          transition={{ duration: 0.4, repeat: isTraining ? Infinity : 0 }}
        />
        <rect x="248" y="18" width="224" height="36" rx="22" fill={hasModel ? 'url(#tm-engine-grad)' : '#94A3B8'} />
        <rect x="248" y="38" width="224" height="16" fill={hasModel ? 'url(#tm-engine-grad)' : '#94A3B8'} />
        <text x="360" y="41" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFFFFF">
          2. NAIVE BAYES ENGINE
        </text>

        {/* Training Memory Pills */}
        {[
          { label: 'Cats', count: trainedModel.classCounts.cat, x: 262, c: '#0F766E' },
          { label: 'Dogs', count: trainedModel.classCounts.dog, x: 328, c: '#0284C7' },
          { label: 'Birds', count: trainedModel.classCounts.bird, x: 394, c: '#D97706' },
        ].map((b) => (
          <g key={b.label}>
            <rect
              x={b.x}
              y="64"
              width="62"
              height="32"
              rx="10"
              fill={simStep === 1 ? '#F0FDFA' : '#F8FAFC'}
              stroke={b.count > 0 ? b.c : '#CBD5E1'}
              strokeWidth="1.8"
            />
            <text x={b.x + 31} y="78" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#475569">
              {b.label}
            </text>
            <text x={b.x + 31} y="90" textAnchor="middle" fontSize="10" fontWeight="900" fill={b.count > 0 ? b.c : '#94A3B8'}>
              {b.count} ex
            </text>
          </g>
        ))}

        {/* Live Probability Bars (Step 2+) */}
        <text x="264" y="114" fontSize="9" fontWeight="900" fill="#334155">
          3. CLASS PROBABILITY SCORES
        </text>
        {scores.map((s, idx) => {
          const y = 122 + idx * 24;
          const barW = simStep >= 2 && hasModel ? Math.max(4, Math.round((s.pct / 100) * 130)) : 4;
          return (
            <g key={s.key}>
              <text x="264" y={y + 12} fontSize="9.5" fontWeight="800" fill="#0F172A">
                {s.label}
              </text>
              <rect x="298" y={y + 2} width="130" height="12" rx="6" fill="#F1F5F9" />
              <motion.rect
                x={298}
                y={y + 2}
                width={barW}
                height={12}
                rx={6}
                fill={s.color}
                initial={{ width: barW }}
                animate={{ width: barW }}
                transition={{ duration: 0.45 }}
              />
              <text x="434" y={y + 12} fontSize="9.5" fontWeight="900" fill="#0F172A">
                {simStep >= 2 && hasModel ? `${s.pct}%` : '—'}
              </text>
            </g>
          );
        })}

        {/* Step 3 Deciding Clue Callout */}
        <rect
          x="262"
          y="198"
          width="196"
          height="34"
          rx="10"
          fill={simStep >= 3 && topInfluence ? '#FFF7ED' : '#F8FAFC'}
          stroke={simStep >= 3 && topInfluence ? '#FDBA74' : '#E2E8F0'}
          strokeWidth="1.5"
        />
        <text x="360" y="213" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#9A3412">
          4. TOP FEATURE CLUE
        </text>
        <text x="360" y="226" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#0F172A">
          {simStep >= 3 && topInfluence
            ? `${topInfluence.label} (${topInfluence.contribution >= 0 ? '+' : ''}${topInfluence.contribution})`
            : hasModel
              ? 'Step forward to inspect clues'
              : 'Train model first'}
        </text>

        {/* RIGHT CARD: Final Prediction & Match Check */}
        <rect
          x="558"
          y="30"
          width="142"
          height="190"
          rx="18"
          fill={
            simStep >= 4 && hasModel
              ? isError
                ? '#FFF1F2'
                : '#F0FDFA'
              : '#FFFFFF'
          }
          stroke={
            simStep >= 4 && hasModel
              ? isError
                ? '#E05A47'
                : '#0F766E'
              : '#CBD5E1'
          }
          strokeWidth={simStep >= 4 ? '3' : '2'}
        />
        <text x="629" y="52" textAnchor="middle" fontSize="10" fontWeight="900" fill="#475569">
          5. VERDICT
        </text>
        <circle
          cx="629"
          cy="104"
          r="34"
          fill={
            !hasModel
              ? '#F1F5F9'
              : simStep >= 4
                ? isError
                  ? '#E05A47'
                  : '#0F766E'
                : '#E2E8F0'
          }
        />
        <text
          x="629"
          y="109"
          textAnchor="middle"
          fontSize="14"
          fontWeight="900"
          fill={!hasModel ? '#64748B' : simStep >= 4 ? '#FFFFFF' : '#334155'}
        >
          {hasModel && prediction.predictedLabel ? prediction.predictedLabel.toUpperCase() : '—'}
        </text>
        <text x="629" y="156" textAnchor="middle" fontSize="10" fontWeight="900" fill="#0F172A">
          {hasModel && simStep >= 4 ? `${prediction.confidence}% Confidence` : 'Pending Step 5'}
        </text>
        <text
          x="629"
          y="176"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="800"
          fill={isError ? '#C2410C' : isMatch ? '#0F766E' : '#64748B'}
        >
          {!hasModel
            ? 'No data trained'
            : simStep < 4
              ? 'Computing...'
              : isError
                ? `Actual: ${testAnimal.trueLabel.toUpperCase()}!`
                : 'Matches Actual ✓'}
        </text>
        {isError && (
          <text x="629" y="196" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#C2410C">
            Investigate &amp; fix data!
          </text>
        )}
      </svg>
    </div>
  );
};

export interface ModuleSpecificStageProps extends WorkshopProcessStageProps {
  activeModuleId: string;
}

export const ModuleSpecificStage: React.FC<ModuleSpecificStageProps> = (props) => {
  const { activeModuleId, simStep, trainedModel, testAnimal, prediction } = props;

  // 1. Explore: Feature Anatomy Comparison across Cat, Dog, Bird
  if (activeModuleId === 'm1-explore') {
    const groups = [
      { title: 'CATS', variant: 'tabby-cat' as const, clue: 'Whiskers + Pointy Ears', x: 40, c: '#0F766E' },
      { title: 'DOGS', variant: 'golden-dog' as const, clue: 'Floppy/Pointy Ears + Fur', x: 265, c: '#0284C7' },
      { title: 'BIRDS', variant: 'bluejay-bird' as const, clue: 'Beak + Wings + Feathers', x: 490, c: '#D97706' },
    ];
    return (
      <div className="w-full rounded-2xl bg-[#FFFDF9] border border-stone-200 p-4">
        <svg viewBox="0 0 720 245" className="w-full h-auto" role="img" aria-label="Feature Anatomy Explorer">
          <rect width="720" height="245" rx="14" fill="#FAF7F2" />
          {groups.map((g, i) => {
            const active = simStep >= i;
            return (
              <g key={g.title}>
                <rect x={g.x} y="24" width="190" height="196" rx="18" fill="#FFFFFF" stroke={active ? g.c : '#CBD5E1'} strokeWidth={active ? '3' : '2'} />
                <text x={g.x + 95} y="48" textAnchor="middle" fontSize="11" fontWeight="900" fill={g.c}>{g.title}</text>
                <svg x={g.x + 45} y="58" width={100} height={100} viewBox="0 0 100 100">
                  <AnimalIllustration variant={g.variant} className="w-full h-full" />
                </svg>
                <rect x={g.x + 16} y="168" width="158" height="34" rx="10" fill={active ? '#F0FDFA' : '#F8FAFC'} stroke={active ? g.c : '#E2E8F0'} strokeWidth="1.5" />
                <text x={g.x + 95} y="189" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F172A">{g.clue}</text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // 2. Label & Train Basics: Sorting Labelled Examples into Training Buckets
  if (activeModuleId === 'm2-label-train') {
    const buckets = [
      { label: 'Cat Bucket', count: trainedModel.classCounts.cat, x: 60, c: '#0F766E', v: 'tabby-cat' as const },
      { label: 'Dog Bucket', count: trainedModel.classCounts.dog, x: 270, c: '#0284C7', v: 'golden-dog' as const },
      { label: 'Bird Bucket', count: trainedModel.classCounts.bird, x: 480, c: '#D97706', v: 'bluejay-bird' as const },
    ];
    return (
      <div className="w-full rounded-2xl bg-[#FFFDF9] border border-stone-200 p-4">
        <svg viewBox="0 0 720 245" className="w-full h-auto" role="img" aria-label="Labelled Bucket Sorting">
          <rect width="720" height="245" rx="14" fill="#FAF7F2" />
          <text x="360" y="30" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0F766E">
            TRAINING BUCKETS · {trainedModel.totalExamples} LABELLED EXAMPLES LOADED
          </text>
          {buckets.map((b, i) => (
            <g key={b.label}>
              <motion.g
                initial={{ y: 0 }}
                animate={{ y: simStep >= i + 1 ? [0, 8, 0] : 0 }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <svg x={b.x + 48} y="42" width={84} height={84} viewBox="0 0 100 100">
                  <AnimalIllustration variant={b.v} className="w-full h-full" />
                </svg>
              </motion.g>
              <path d={`M ${b.x + 15} 135 L ${b.x + 165} 135 L ${b.x + 150} 215 L ${b.x + 30} 215 Z`} fill="#FFFFFF" stroke={b.c} strokeWidth="3" />
              <text x={b.x + 90} y="166" textAnchor="middle" fontSize="11" fontWeight="900" fill={b.c}>{b.label}</text>
              <text x={b.x + 90} y="192" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0F172A">{b.count} examples</text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // 3, 4, 5, 8: Unseen Test Animal Spotlight (Cluster / Decision Branch / Edge Case)
  if (
    activeModuleId === 'm3-test-ginger' ||
    activeModuleId === 'm4-test-buddy' ||
    activeModuleId === 'm5-test-chirpy' ||
    activeModuleId === 'm8-edge-penguin'
  ) {
    const targetColor =
      testAnimal.trueLabel === 'cat' ? '#0F766E' : testAnimal.trueLabel === 'dog' ? '#0284C7' : '#D97706';
    const topClues = prediction.influences.slice(0, 3);
    return (
      <div className="w-full rounded-2xl bg-[#FFFDF9] border border-stone-200 p-4">
        <svg viewBox="0 0 720 245" className="w-full h-auto" role="img" aria-label={`Feature Match Radar for ${testAnimal.name}`}>
          <rect width="720" height="245" rx="14" fill="#FAF7F2" />
          {/* Left: Unseen Animal */}
          <rect x="30" y="34" width="170" height="176" rx="20" fill="#FFFFFF" stroke={targetColor} strokeWidth="3" />
          <svg x="65" y="48" width={100} height={100} viewBox="0 0 100 100">
            <AnimalIllustration variant={testAnimal.artVariant} className="w-full h-full" />
          </svg>
          <text x="115" y="172" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0F172A">{testAnimal.name}</text>
          <text x="115" y="190" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748B">{testAnimal.subtitle}</text>

          {/* Middle: Feature Rays */}
          {[0, 1, 2].map((idx) => {
            const y = 66 + idx * 54;
            const clue = topClues[idx];
            return (
              <g key={idx}>
                <line x1="200" y1="122" x2="290" y2={y} stroke={simStep >= idx + 1 ? targetColor : '#CBD5E1'} strokeWidth="2.5" strokeDasharray="5 4" />
                <rect x="290" y={y - 18} width="180" height="36" rx="12" fill={simStep >= idx + 1 ? '#FFFFFF' : '#F8FAFC'} stroke={simStep >= idx + 1 ? targetColor : '#CBD5E1'} strokeWidth="2" />
                <text x="380" y={y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F172A">
                  {clue ? `${clue.label} (${clue.contribution >= 0 ? '+' : ''}${clue.contribution})` : 'Train model to inspect'}
                </text>
                <line x1="470" y1={y} x2="540" y2="122" stroke={simStep >= 3 ? targetColor : '#CBD5E1'} strokeWidth="2.5" />
              </g>
            );
          })}

          {/* Right: Prediction Target */}
          <circle cx="615" cy="122" r="58" fill={prediction.predictedLabel ? targetColor : '#CBD5E1'} />
          <text x="615" y="118" textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFFFFF">
            {prediction.predictedLabel ? prediction.predictedLabel.toUpperCase() : '—'}
          </text>
          <text x="615" y="138" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">
            {prediction.predictedLabel ? `${prediction.confidence}% match` : 'Not trained'}
          </text>
        </svg>
      </div>
    );
  }

  // 7. Fix Data: Adding Koda (Husky) Shifts Decision Boundary
  if (activeModuleId === 'm7-improve-husky') {
    const huskyAdded = trainedModel.trainingIds.includes('train-husky');
    return (
      <div className="w-full rounded-2xl bg-[#FFFDF9] border border-stone-200 p-4">
        <svg viewBox="0 0 720 245" className="w-full h-auto" role="img" aria-label="Decision Boundary Shift">
          <rect width="720" height="245" rx="14" fill="#FAF7F2" />
          <rect x="30" y="34" width="195" height="176" rx="18" fill="#FFFFFF" stroke={huskyAdded ? '#0F766E' : '#E05A47'} strokeWidth="3" />
          <svg x="77" y="48" width={100} height={100} viewBox="0 0 100 100">
            <AnimalIllustration variant="husky-dog" className="w-full h-full" />
          </svg>
          <text x="127" y="168" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0F172A">Koda (Pointy-Eared Dog)</text>
          <text x="127" y="188" textAnchor="middle" fontSize="10" fontWeight="800" fill={huskyAdded ? '#0F766E' : '#C2410C'}>
            {huskyAdded ? 'Included in Dog Training ✓' : 'Missing from Training!'}
          </text>

          <line x1="225" y1="122" x2="320" y2="122" stroke={huskyAdded ? '#0F766E' : '#CBD5E1'} strokeWidth="4" strokeDasharray="6 4" />

          {/* Boundary Box */}
          <rect x="320" y="44" width="170" height="156" rx="18" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <text x="405" y="72" textAnchor="middle" fontSize="10" fontWeight="900" fill="#0284C7">DECISION BOUNDARY</text>
          <motion.line
            x1="405"
            y1="88"
            y2="180"
            stroke={huskyAdded ? '#0F766E' : '#E05A47'}
            strokeWidth="4"
            initial={{ x2: 405 }}
            animate={{ x2: huskyAdded ? 445 : 365 }}
            transition={{ duration: 0.6 }}
          />
          <text x="360" y="140" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0F766E">CAT</text>
          <text x="455" y="140" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0284C7">DOG</text>

          <line x1="490" y1="122" x2="545" y2="122" stroke={huskyAdded ? '#0F766E' : '#E05A47'} strokeWidth="4" />

          <rect x="545" y="54" width="145" height="136" rx="18" fill={huskyAdded ? '#F0FDFA' : '#FFF1F2'} stroke={huskyAdded ? '#0F766E' : '#E05A47'} strokeWidth="3" />
          <text x="617" y="98" textAnchor="middle" fontSize="10" fontWeight="800" fill="#475569">FENN RESULT</text>
          <text x="617" y="128" textAnchor="middle" fontSize="18" fontWeight="900" fill={huskyAdded ? '#0F766E' : '#C2410C'}>
            {prediction.predictedLabel ? prediction.predictedLabel.toUpperCase() : '—'}
          </text>
          <text x="617" y="154" textAnchor="middle" fontSize="10" fontWeight="800" fill="#334155">
            {huskyAdded ? 'Fixed! Actual: Dog ✓' : 'Needs Husky + Retrain'}
          </text>
        </svg>
      </div>
    );
  }

  // 9. Label-Flip Experiment: Mislabelled Examples Corrupt Memory
  if (activeModuleId === 'm9-mislabel-test') {
    const mislabelledCount = trainedModel.totalExamples > 0 ? Math.max(0, trainedModel.trainingIds.length - trainedModel.classCounts.bird - trainedModel.classCounts.dog - trainedModel.classCounts.cat) : 0;
    return (
      <div className="w-full rounded-2xl bg-[#FFFDF9] border border-stone-200 p-4">
        <svg viewBox="0 0 720 245" className="w-full h-auto" role="img" aria-label="Label Poisoning Experiment">
          <rect width="720" height="245" rx="14" fill="#FAF7F2" />
          <rect x="50" y="42" width="180" height="160" rx="18" fill="#FFFFFF" stroke="#E05A47" strokeWidth="3" />
          <svg x="90" y="52" width={100} height={100} viewBox="0 0 100 100">
            <AnimalIllustration variant="bluejay-bird" className="w-full h-full" />
          </svg>
          <text x="140" y="168" textAnchor="middle" fontSize="10" fontWeight="900" fill="#C2410C">If Bird is labelled "CAT"...</text>
          <text x="140" y="186" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748B">Flip a label in Step 2 to test!</text>

          <line x1="230" y1="122" x2="325" y2="122" stroke="#E05A47" strokeWidth="4" strokeDasharray="6 4" />

          <rect x="325" y="42" width="345" height="160" rx="18" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <text x="497" y="72" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0F766E">
            WHAT HAPPENS TO LEARNED WEIGHTS?
          </text>
          <text x="497" y="106" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F172A">
            Beak &amp; Feathers get linked to "{prediction.predictedLabel?.toUpperCase() || 'CAT'}"
          </text>
          <text x="497" y="136" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">
            Classifiers trust your labels — wrong labels teach wrong patterns.
          </text>
          <text x="497" y="168" textAnchor="middle" fontSize="10" fontWeight="800" fill="#C2410C">
            Active training count: {trainedModel.totalExamples} ({mislabelledCount === 0 ? 'Try flipping a label!' : 'Labels updated'})
          </text>
        </svg>
      </div>
    );
  }

  // 10. Final Mastery Assessment: 5-Stage ML Lifecycle Map
  if (activeModuleId === 'm10-assessment') {
    const nodes = ['Data', 'Labels', 'Train', 'Test', 'Improve'];
    return (
      <div className="w-full rounded-2xl bg-[#FFFDF9] border border-stone-200 p-4">
        <svg viewBox="0 0 720 200" className="w-full h-auto" role="img" aria-label="ML Lifecycle Mastery Map">
          <rect width="720" height="200" rx="14" fill="#FAF7F2" />
          <line x1="80" y1="100" x2="640" y2="100" stroke="#0F766E" strokeWidth="4" strokeDasharray="6 4" />
          {nodes.map((n, i) => {
            const x = 90 + i * 135;
            const active = simStep >= i;
            return (
              <g key={n}>
                <circle cx={x} cy="100" r="36" fill={active ? '#0F766E' : '#FFFFFF'} stroke="#0F766E" strokeWidth="3" />
                <text x={x} y="105" textAnchor="middle" fontSize="12" fontWeight="900" fill={active ? '#FFFFFF' : '#0F766E'}>
                  {i + 1}. {n}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // 6. Investigate: Fenn Error (Full 5-Step Naive Bayes Conflict Simulator)
  return <WorkshopProcessStage {...props} />;
};
