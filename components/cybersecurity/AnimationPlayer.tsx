import React from 'react';
import { motion } from 'framer-motion';
import type { AttackModuleData } from '../../cybersecurity_types';
import {
  ComputerIcon, ServerIcon, FileIcon, ShieldIcon, EnvelopeIcon,
  PadlockIcon, UserIcon, DatabaseIcon, InterceptorIcon, CodeIcon,
  CookieIcon, PhoneIcon, UsbIcon, PatchIcon, CommentIcon,
  EyeIcon, HorseIcon, PopupIcon, KeyboardIcon, DataBreachIcon,
  BrowserIcon, CursorIcon, RootkitIcon
} from './icons';

interface AnimationPlayerProps {
  module: AttackModuleData;
  currentStep: number;
  showDefense: boolean;
  reducedMotion: boolean;
  isFocusPaused: boolean;
  focusPoint?: { x: number; y: number };
}

interface ModuleVisualSpec {
  sourceTitle: string;
  payloadTitle: string;
  payloadDetail: string;
  targetTitle: string;
  defenseLabel: string;
  renderSourceIcon: (cls: string) => React.ReactNode;
  renderTargetIcon: (cls: string) => React.ReactNode;
}

function getModuleVisualSpec(id: string): ModuleVisualSpec {
  switch (id) {
    case 'phishing':
      return {
        sourceTitle: 'Fake Sender',
        payloadTitle: 'From: YourBnak@hax0r.net',
        payloadDetail: 'Urgent link: "Click to unlock!"',
        targetTitle: 'Student Device',
        defenseLabel: 'URL & 2FA Filter',
        renderSourceIcon: (c) => <EnvelopeIcon x={18} y={14} className={c} />,
        renderTargetIcon: (c) => <ComputerIcon x={8} y={4} className={c} />,
      };
    case 'malware':
      return {
        sourceTitle: 'Untrusted Download',
        payloadTitle: 'free_game_installer.exe',
        payloadDetail: 'Hidden malicious payload',
        targetTitle: 'Local System',
        defenseLabel: 'Antivirus Sandbox',
        renderSourceIcon: (c) => <FileIcon x={28} y={16} className={c} />,
        renderTargetIcon: (c) => <ComputerIcon x={8} y={4} className={c} />,
      };
    case 'ransomware':
      return {
        sourceTitle: 'Encryptor Payload',
        payloadTitle: 'LOCKING_FILES.exe',
        payloadDetail: 'Encrypts docs + demands ransom',
        targetTitle: 'User Files',
        defenseLabel: 'Offline Backup Restore',
        renderSourceIcon: (c) => <PadlockIcon x={22} y={10} className={c} />,
        renderTargetIcon: (c) => <FileIcon x={28} y={16} className={c} />,
      };
    case 'ddos':
      return {
        sourceTitle: 'Botnet Swarm',
        payloadTitle: '100,000+ req/sec',
        payloadDetail: 'Floods server bandwidth',
        targetTitle: 'Web Server',
        defenseLabel: 'Rate-Limit Firewall',
        renderSourceIcon: (c) => <ServerIcon x={8} y={10} className={c} />,
        renderTargetIcon: (c) => <ServerIcon x={8} y={10} className={c} />,
      };
    case 'mitm':
      return {
        sourceTitle: 'Public Wi-Fi User',
        payloadTitle: 'HTTP Plaintext Stream',
        payloadDetail: 'Interceptor sniffs unencrypted data',
        targetTitle: 'Bank Server',
        defenseLabel: 'HTTPS + VPN Tunnel',
        renderSourceIcon: (c) => <UserIcon x={14} y={4} className={c} />,
        renderTargetIcon: (c) => <ServerIcon x={8} y={10} className={c} />,
      };
    case 'sqlinjection':
      return {
        sourceTitle: 'Login Form Input',
        payloadTitle: "' OR 1=1 --",
        payloadDetail: 'Alters SQL database query',
        targetTitle: 'User Database',
        defenseLabel: 'Parameterized Queries',
        renderSourceIcon: (c) => <CodeIcon x={14} y={10} className={c} />,
        renderTargetIcon: (c) => <DatabaseIcon x={14} y={6} className={c} />,
      };
    case 'xss':
      return {
        sourceTitle: 'Comment Input',
        payloadTitle: '<script>steal()</script>',
        payloadDetail: 'Injects script into browser DOM',
        targetTitle: 'Session Cookies',
        defenseLabel: 'Output Escaping + CSP',
        renderSourceIcon: (c) => <CommentIcon x={14} y={10} className={c} />,
        renderTargetIcon: (c) => <CookieIcon x={14} y={6} className={c} />,
      };
    case 'password':
      return {
        sourceTitle: 'Brute-Force Bot',
        payloadTitle: 'Trying 123456, qwerty...',
        payloadDetail: 'Tests millions of weak guesses',
        targetTitle: 'Account Login',
        defenseLabel: 'Passphrase + Lockout + 2FA',
        renderSourceIcon: (c) => <KeyboardIcon x={8} y={12} className={c} />,
        renderTargetIcon: (c) => <PadlockIcon x={22} y={10} className={c} />,
      };
    case 'social':
      return {
        sourceTitle: 'Impersonator Call',
        payloadTitle: '"I am IT Support, read your OTP"',
        payloadDetail: 'Uses urgency to bypass rules',
        targetTitle: 'Employee Account',
        defenseLabel: 'Verify Identity Out-of-Band',
        renderSourceIcon: (c) => <PhoneIcon x={18} y={6} className={c} />,
        renderTargetIcon: (c) => <UserIcon x={14} y={4} className={c} />,
      };
    case 'insider':
      return {
        sourceTitle: 'Trusted User',
        payloadTitle: 'Unusual Bulk Export',
        payloadDetail: 'Copies files outside normal role',
        targetTitle: 'Private Vault',
        defenseLabel: 'Least Privilege + Audit',
        renderSourceIcon: (c) => <UserIcon x={14} y={4} className={c} />,
        renderTargetIcon: (c) => <DatabaseIcon x={14} y={6} className={c} />,
      };
    case 'supplychain':
      return {
        sourceTitle: 'Compromised Update',
        payloadTitle: 'library-v2.1-tampered',
        payloadDetail: 'Backdoor inside trusted package',
        targetTitle: 'App Build',
        defenseLabel: 'Signed Checksums & SBOM',
        renderSourceIcon: (c) => <UsbIcon x={18} y={10} className={c} />,
        renderTargetIcon: (c) => <ServerIcon x={8} y={10} className={c} />,
      };
    case 'zeroday':
      return {
        sourceTitle: 'Unknown Flaw',
        payloadTitle: 'CVE-UNKNOWN Exploit',
        payloadDetail: 'Targets unpatched software bug',
        targetTitle: 'Unpatched App',
        defenseLabel: 'Auto-Patch + Behavior Guard',
        renderSourceIcon: (c) => <CodeIcon x={14} y={10} className={c} />,
        renderTargetIcon: (c) => <PatchIcon x={14} y={8} className={c} />,
      };
    case 'spyware':
      return {
        sourceTitle: 'Hidden Tracker',
        payloadTitle: 'Silent Screen & Mic Capture',
        payloadDetail: 'Exfiltrates private activity',
        targetTitle: 'User Privacy',
        defenseLabel: 'Permission Audit + Anti-Spyware',
        renderSourceIcon: (c) => <EyeIcon x={14} y={10} className={c} />,
        renderTargetIcon: (c) => <ComputerIcon x={8} y={4} className={c} />,
      };
    case 'trojan':
      return {
        sourceTitle: 'Disguised App',
        payloadTitle: 'FreeWallpaperPack.app',
        payloadDetail: 'Looks helpful, hides backdoor',
        targetTitle: 'User Device',
        defenseLabel: 'Verified App Store Only',
        renderSourceIcon: (c) => <HorseIcon x={14} y={6} className={c} />,
        renderTargetIcon: (c) => <ComputerIcon x={8} y={4} className={c} />,
      };
    case 'adware':
      return {
        sourceTitle: 'Bundled Installer',
        payloadTitle: 'Aggressive Ad Popups',
        payloadDetail: 'Redirects browser searches',
        targetTitle: 'Web Browser',
        defenseLabel: 'Ad-Block + Clean Extensions',
        renderSourceIcon: (c) => <PopupIcon x={14} y={10} className={c} />,
        renderTargetIcon: (c) => <BrowserIcon x={10} y={8} className={c} />,
      };
    case 'keylogger':
      return {
        sourceTitle: 'Keystroke Listener',
        payloadTitle: 'Capturing keys: P-a-s-s...',
        payloadDetail: 'Records typed passwords',
        targetTitle: 'User Keyboard',
        defenseLabel: 'Password Manager + 2FA',
        renderSourceIcon: (c) => <KeyboardIcon x={8} y={12} className={c} />,
        renderTargetIcon: (c) => <UserIcon x={14} y={4} className={c} />,
      };
    case 'databreach':
      return {
        sourceTitle: 'Unsecured Endpoint',
        payloadTitle: 'Leaking 10,000+ Records',
        payloadDetail: 'Exposes emails & hashed keys',
        targetTitle: 'Customer DB',
        defenseLabel: 'Encryption + Access Controls',
        renderSourceIcon: (c) => <DataBreachIcon x={14} y={8} className={c} />,
        renderTargetIcon: (c) => <DatabaseIcon x={14} y={6} className={c} />,
      };
    case 'spoofing':
      return {
        sourceTitle: 'Forged Identity',
        payloadTitle: 'Caller ID: "Your Bank"',
        payloadDetail: 'Fakes trusted caller or domain',
        targetTitle: 'Recipient',
        defenseLabel: 'SPF / DKIM / Callback Check',
        renderSourceIcon: (c) => <InterceptorIcon x={14} y={8} className={c} />,
        renderTargetIcon: (c) => <UserIcon x={14} y={4} className={c} />,
      };
    case 'clickjacking':
      return {
        sourceTitle: 'Invisible Overlay',
        payloadTitle: 'Hidden Iframe Under "Play"',
        payloadDetail: 'Tricks click onto hidden button',
        targetTitle: 'User Click',
        defenseLabel: 'X-Frame-Options: DENY',
        renderSourceIcon: (c) => <CursorIcon x={18} y={10} className={c} />,
        renderTargetIcon: (c) => <BrowserIcon x={10} y={8} className={c} />,
      };
    case 'rootkit':
    default:
      return {
        sourceTitle: 'Kernel-Level Hider',
        payloadTitle: 'Stealth OS Hook',
        payloadDetail: 'Hides malicious processes',
        targetTitle: 'Operating System',
        defenseLabel: 'Secure Boot + Clean Reinstall',
        renderSourceIcon: (c) => <RootkitIcon x={14} y={8} className={c} />,
        renderTargetIcon: (c) => <ComputerIcon x={8} y={4} className={c} />,
      };
  }
}

export const AnimationPlayer: React.FC<AnimationPlayerProps> = ({
  module,
  currentStep,
  showDefense,
  reducedMotion,
}) => {
  const spec = getModuleVisualSpec(module.id);
  const totalSteps = module.animationSteps.length;
  const microcopy = showDefense
    ? module.animationSteps[totalSteps - 1]?.microcopy || spec.defenseLabel
    : module.animationSteps[currentStep]?.microcopy || module.animationSteps[currentStep]?.label;

  const attackActive = currentStep >= 1 && !showDefense;
  const targetCompromised = currentStep >= 3 && !showDefense;
  const defenseActive = showDefense;

  return (
    <div className="aspect-video w-full bg-gradient-to-br from-slate-50 via-white to-sky-50/70 rounded-xl flex items-center justify-center p-3 md:p-4 relative overflow-hidden">
      <svg viewBox="0 0 680 240" className="w-full h-full" role="img" aria-label={`Simulation: ${module.title}`}>
        <defs>
          <pattern id="cyber-grid-clean" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#CBD5E1" strokeWidth="0.6" strokeOpacity="0.45" />
          </pattern>
        </defs>

        <rect width="680" height="240" rx="14" fill="url(#cyber-grid-clean)" />

        {/* Non-overlapping Connector Lines */}
        <line
          x1="184"
          y1="108"
          x2="240"
          y2="108"
          stroke={defenseActive ? '#10B981' : attackActive ? '#F43F5E' : '#CBD5E1'}
          strokeWidth="3.5"
          strokeDasharray="6 4"
        />
        <line
          x1="440"
          y1="108"
          x2="496"
          y2="108"
          stroke={defenseActive ? '#10B981' : targetCompromised ? '#F43F5E' : '#CBD5E1'}
          strokeWidth="3.5"
          strokeDasharray="6 4"
        />

        {/* Animated Data Packets */}
        {!reducedMotion && attackActive && (
          <motion.circle
            cx={188}
            cy={108}
            r={5}
            fill="#E11D48"
            initial={{ cx: 188 }}
            animate={{ cx: targetCompromised ? [188, 492] : [188, 236] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          />
        )}
        {!reducedMotion && defenseActive && (
          <motion.circle
            cx={188}
            cy={108}
            r={5}
            fill="#F59E0B"
            initial={{ cx: 188 }}
            animate={{ cx: [188, 236] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
          />
        )}

        {/* ZONE 1 (LEFT): THREAT SOURCE */}
        <rect
          x="24"
          y="36"
          width="160"
          height="144"
          rx="18"
          fill="#FFFFFF"
          stroke={attackActive ? '#F43F5E' : '#CBD5E1'}
          strokeWidth="2.5"
        />
        <text x="104" y="58" textAnchor="middle" fontSize="10" fontWeight="900" fill="#64748B">
          1. SOURCE
        </text>
        <g transform="translate(66, 70)">
          {spec.renderSourceIcon(attackActive ? 'text-rose-600' : 'text-amber-600')}
        </g>
        <text x="104" y="160" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0F172A">
          {spec.sourceTitle}
        </text>

        {/* ZONE 2 (CENTER): PAYLOAD / DEFENSE GATE */}
        <rect
          x="240"
          y="36"
          width="200"
          height="144"
          rx="18"
          fill={defenseActive ? '#ECFDF5' : attackActive ? '#FFF1F2' : '#FFFFFF'}
          stroke={defenseActive ? '#10B981' : attackActive ? '#F43F5E' : '#0284C7'}
          strokeWidth="2.5"
        />
        <text
          x="340"
          y="58"
          textAnchor="middle"
          fontSize="10"
          fontWeight="900"
          fill={defenseActive ? '#047857' : '#0284C7'}
        >
          {defenseActive ? 'DEFENSE ACTIVE' : '2. INSPECTION'}
        </text>

        {defenseActive ? (
          <>
            <g transform="translate(316, 68) scale(0.78)">
              <ShieldIcon className="text-emerald-600" />
            </g>
            <text x="340" y="156" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#065F46">
              {spec.defenseLabel}
            </text>
            <text x="340" y="170" textAnchor="middle" fontSize="9" fontWeight="700" fill="#047857">
              Threat Blocked ✓
            </text>
          </>
        ) : (
          <>
            <rect x="256" y="72" width="168" height="44" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
            <text x="340" y="92" textAnchor="middle" fontSize="10" fontWeight="900" fill="#B91C1C">
              {spec.payloadTitle}
            </text>
            <text x="340" y="107" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#64748B">
              {spec.payloadDetail}
            </text>
            <text x="340" y="142" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F172A">
              Step {currentStep + 1} of {totalSteps}: {module.animationSteps[currentStep]?.label}
            </text>
            <text x="340" y="160" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#64748B">
              {targetCompromised ? 'Alert: Reached Target!' : 'Analyzing traffic...'}
            </text>
          </>
        )}

        {/* ZONE 3 (RIGHT): TARGET SYSTEM */}
        <rect
          x="496"
          y="36"
          width="160"
          height="144"
          rx="18"
          fill={defenseActive ? '#F0FDFA' : targetCompromised ? '#FFF1F2' : '#FFFFFF'}
          stroke={defenseActive ? '#10B981' : targetCompromised ? '#E11D48' : '#CBD5E1'}
          strokeWidth="2.5"
        />
        <text x="576" y="58" textAnchor="middle" fontSize="10" fontWeight="900" fill="#64748B">
          3. TARGET
        </text>
        <g transform="translate(538, 70)">
          {spec.renderTargetIcon(
            defenseActive ? 'text-emerald-600' : targetCompromised ? 'text-rose-600' : 'text-sky-600'
          )}
        </g>
        <text x="576" y="154" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0F172A">
          {spec.targetTitle}
        </text>
        <text
          x="576"
          y="169"
          textAnchor="middle"
          fontSize="9"
          fontWeight="800"
          fill={defenseActive ? '#059669' : targetCompromised ? '#E11D48' : '#64748B'}
        >
          {defenseActive ? 'Protected ✓' : targetCompromised ? 'Compromised!' : 'Monitoring'}
        </text>

        {/* DEDICATED BOTTOM CAPTION BAR (Never overlaps icons) */}
        {microcopy && (
          <g>
            <rect
              x="90"
              y="196"
              width="500"
              height="30"
              rx="15"
              fill="#FFFFFF"
              stroke={defenseActive ? '#10B981' : '#0284C7'}
              strokeWidth="1.5"
            />
            <text x="340" y="215" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0F172A">
              {microcopy}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
