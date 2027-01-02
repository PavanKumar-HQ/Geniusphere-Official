import React from 'react';
import { motion } from 'framer-motion';
import type { AnimalExample, AnimalLabel } from '../../utils/teachMachineClassifier';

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
        {/* Pointy ears */}
        <polygon points="22,42 26,14 45,30" fill={body} stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="78,42 74,14 55,30" fill={body} stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="27,36 29,21 40,31" fill="#F4A29E" />
        <polygon points="73,36 71,21 60,31" fill="#F4A29E" />
        {/* Head */}
        <ellipse cx="50" cy="56" rx="30" ry="26" fill={body} stroke="#1E293B" strokeWidth="2.5" />
        {/* Muzzle / mask */}
        <ellipse cx="50" cy="64" rx="15" ry="12" fill={mask} />
        {/* Forehead stripes */}
        <path d="M44 33 L46 41 M50 32 L50 42 M56 33 L54 41" stroke={stripe} strokeWidth="2.5" strokeLinecap="round" />
        {/* Eyes */}
        <circle cx="38" cy="51" r="4" fill="#0F172A" />
        <circle cx="62" cy="51" r="4" fill="#0F172A" />
        <circle cx="39.5" cy="49.5" r="1.3" fill="#FFF" />
        <circle cx="63.5" cy="49.5" r="1.3" fill="#FFF" />
        {/* Nose & smile */}
        <polygon points="46,60 54,60 50,65" fill="#E05A47" />
        <path d="M44 68 Q50 73 56 68" fill="none" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
        {/* Long whiskers */}
        <path d="M12 58 L30 60 M11 65 L30 65 M70 60 L88 58 M70 65 L89 65" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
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
        {isPointyDog ? (
          <>
            <polygon points="23,44 26,13 44,30" fill={fur} stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="77,44 74,13 56,30" fill={fur} stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="28,38 30,21 40,31" fill="#FDE68A" />
            <polygon points="72,38 70,21 60,31" fill="#FDE68A" />
          </>
        ) : (
          <>
            {/* Floppy ears */}
            <ellipse cx="21" cy="54" rx="10" ry="20" transform="rotate(14 21 54)" fill="#8B5A2B" stroke="#1E293B" strokeWidth="2.5" />
            <ellipse cx="79" cy="54" rx="10" ry="20" transform="rotate(-14 79 54)" fill="#8B5A2B" stroke="#1E293B" strokeWidth="2.5" />
          </>
        )}
        {/* Head */}
        <ellipse cx="50" cy="56" rx="28" ry="26" fill={fur} stroke="#1E293B" strokeWidth="2.5" />
        {/* Muzzle */}
        <ellipse cx="50" cy="65" rx="17" ry="13" fill={muzzle} />
        {/* Eyes */}
        <circle cx="38" cy="49" r="4.2" fill="#0F172A" />
        <circle cx="62" cy="49" r="4.2" fill="#0F172A" />
        <circle cx="39.5" cy="47.5" r="1.4" fill="#FFF" />
        <circle cx="63.5" cy="47.5" r="1.4" fill="#FFF" />
        {/* Dog nose & happy tongue */}
        <ellipse cx="50" cy="59" rx="6" ry="4.5" fill="#1E293B" />
        <path d="M44 68 Q50 74 56 68" fill="none" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M47 71 Q50 81 53 71" fill="#E05A47" stroke="#1E293B" strokeWidth="1.5" />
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
      {/* Wings */}
      <ellipse cx="22" cy="60" rx="11" ry="18" transform="rotate(20 22 60)" fill={plumage} stroke="#1E293B" strokeWidth="2.5" />
      <ellipse cx="78" cy="60" rx="11" ry="18" transform="rotate(-20 78 60)" fill={plumage} stroke="#1E293B" strokeWidth="2.5" />
      {/* Owl ear tufts */}
      {variant === 'owl-bird' && (
        <>
          <polygon points="28,32 24,16 39,26" fill={plumage} stroke="#1E293B" strokeWidth="2" />
          <polygon points="72,32 76,16 61,26" fill={plumage} stroke="#1E293B" strokeWidth="2" />
        </>
      )}
      {/* Body */}
      <ellipse cx="50" cy="56" rx="25" ry="29" fill={plumage} stroke="#1E293B" strokeWidth="2.5" />
      {/* Feathered chest */}
      <ellipse cx="50" cy="64" rx="16" ry="18" fill={belly} />
      {/* Feather tuft on head */}
      {variant === 'bluejay-bird' && (
        <polygon points="45,27 50,14 58,28" fill="#0284C7" stroke="#1E293B" strokeWidth="2" />
      )}
      {/* Eyes */}
      <circle cx="39" cy="46" r="4" fill="#0F172A" />
      <circle cx="61" cy="46" r="4" fill="#0F172A" />
      <circle cx="40.2" cy="44.8" r="1.3" fill="#FFF" />
      <circle cx="62.2" cy="44.8" r="1.3" fill="#FFF" />
      {/* Hard beak */}
      <polygon points="44,51 56,51 50,60" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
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
