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

type SceneKind = 'message_inspector' | 'code_terminal' | 'network_traffic' | 'file_grid' | 'vault_layers';

interface ModuleVisualSpec {
  scene: SceneKind;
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
        scene: 'message_inspector',
        sourceTitle: 'Fake Sender',
        payloadTitle: 'From: YourBnak@hax0r.net',
        payloadDetail: 'Urgent link: "Click to unlock!"',
        targetTitle: 'Student Device',
        defenseLabel: 'URL & 2FA Filter',
        renderSourceIcon: (c) => <EnvelopeIcon x={18} y={14} className={c} />,
        renderTargetIcon: (c) => <ComputerIcon x={8} y={4} className={c} />,
      };
    case 'social':
      return {
        scene: 'message_inspector',
        sourceTitle: 'Impersonator Call',
        payloadTitle: '"I am IT Support, read your OTP"',
        payloadDetail: 'Uses urgency to bypass rules',
        targetTitle: 'Employee Account',
        defenseLabel: 'Verify Identity Out-of-Band',
        renderSourceIcon: (c) => <PhoneIcon x={18} y={6} className={c} />,
        renderTargetIcon: (c) => <UserIcon x={14} y={4} className={c} />,
      };
    case 'spoofing':
      return {
        scene: 'message_inspector',
        sourceTitle: 'Forged Identity',
        payloadTitle: 'Caller ID: "Your Bank"',
        payloadDetail: 'Fakes trusted caller or domain',
        targetTitle: 'Recipient',
        defenseLabel: 'SPF / DKIM / Callback Check',
        renderSourceIcon: (c) => <InterceptorIcon x={14} y={8} className={c} />,
        renderTargetIcon: (c) => <UserIcon x={14} y={4} className={c} />,
      };
    case 'sqlinjection':
      return {
        scene: 'code_terminal',
        sourceTitle: 'Login Form Input',
        payloadTitle: "SELECT * FROM users WHERE name='' OR 1=1 --'",
        payloadDetail: 'Alters SQL database query',
        targetTitle: 'User Database',
        defenseLabel: 'Parameterized Queries',
        renderSourceIcon: (c) => <CodeIcon x={14} y={10} className={c} />,
        renderTargetIcon: (c) => <DatabaseIcon x={14} y={6} className={c} />,
      };
    case 'xss':
      return {
        scene: 'code_terminal',
        sourceTitle: 'Comment Input',
        payloadTitle: '<script>fetch("/steal?c="+document.cookie)</script>',
        payloadDetail: 'Injects script into browser DOM',
        targetTitle: 'Session Cookies',
        defenseLabel: 'Output Escaping + CSP',
        renderSourceIcon: (c) => <CommentIcon x={14} y={10} className={c} />,
        renderTargetIcon: (c) => <CookieIcon x={14} y={6} className={c} />,
      };
    case 'zeroday':
      return {
        scene: 'code_terminal',
        sourceTitle: 'Unknown Flaw',
        payloadTitle: 'CVE-UNKNOWN: buffer_overflow(len > 256)',
        payloadDetail: 'Targets unpatched software bug',
        targetTitle: 'Unpatched App',
        defenseLabel: 'Auto-Patch + Behavior Guard',
        renderSourceIcon: (c) => <CodeIcon x={14} y={10} className={c} />,
        renderTargetIcon: (c) => <PatchIcon x={14} y={8} className={c} />,
      };
    case 'ddos':
      return {
        scene: 'network_traffic',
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
        scene: 'network_traffic',
        sourceTitle: 'Public Wi-Fi User',
        payloadTitle: 'HTTP Plaintext Stream',
        payloadDetail: 'Interceptor sniffs unencrypted data',
        targetTitle: 'Bank Server',
        defenseLabel: 'HTTPS + VPN Tunnel',
        renderSourceIcon: (c) => <UserIcon x={14} y={4} className={c} />,
        renderTargetIcon: (c) => <ServerIcon x={8} y={10} className={c} />,
      };
    case 'databreach':
      return {
        scene: 'network_traffic',
        sourceTitle: 'Unsecured Endpoint',
        payloadTitle: 'Leaking 10,000+ Records',
        payloadDetail: 'Exposes emails & hashed keys',
        targetTitle: 'Customer DB',
        defenseLabel: 'Encryption + Access Controls',
        renderSourceIcon: (c) => <DataBreachIcon x={14} y={8} className={c} />,
        renderTargetIcon: (c) => <DatabaseIcon x={14} y={6} className={c} />,
      };
    case 'ransomware':
      return {
        scene: 'file_grid',
        sourceTitle: 'Encryptor Payload',
        payloadTitle: 'LOCKING_FILES.exe',
        payloadDetail: 'Encrypts docs + demands ransom',
        targetTitle: 'User Files',
        defenseLabel: 'Offline Backup Restore',
        renderSourceIcon: (c) => <PadlockIcon x={22} y={10} className={c} />,
        renderTargetIcon: (c) => <FileIcon x={28} y={16} className={c} />,
      };
    case 'malware':
      return {
        scene: 'file_grid',
        sourceTitle: 'Untrusted Download',
        payloadTitle: 'free_game_installer.exe',
        payloadDetail: 'Hidden malicious payload',
        targetTitle: 'Local System',
        defenseLabel: 'Antivirus Sandbox',
        renderSourceIcon: (c) => <FileIcon x={28} y={16} className={c} />,
        renderTargetIcon: (c) => <ComputerIcon x={8} y={4} className={c} />,
      };
    case 'trojan':
      return {
        scene: 'file_grid',
        sourceTitle: 'Disguised App',
        payloadTitle: 'FreeWallpaperPack.app',
        payloadDetail: 'Looks helpful, hides backdoor',
        targetTitle: 'User Device',
        defenseLabel: 'Verified App Store Only',
        renderSourceIcon: (c) => <HorseIcon x={14} y={6} className={c} />,
        renderTargetIcon: (c) => <ComputerIcon x={8} y={4} className={c} />,
      };
    case 'spyware':
      return {
        scene: 'file_grid',
        sourceTitle: 'Hidden Tracker',
        payloadTitle: 'Silent Screen & Mic Capture',
        payloadDetail: 'Exfiltrates private activity',
        targetTitle: 'User Privacy',
        defenseLabel: 'Permission Audit + Anti-Spyware',
        renderSourceIcon: (c) => <EyeIcon x={14} y={10} className={c} />,
        renderTargetIcon: (c) => <ComputerIcon x={8} y={4} className={c} />,
      };
    case 'adware':
      return {
        scene: 'file_grid',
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
        scene: 'file_grid',
        sourceTitle: 'Keystroke Listener',
        payloadTitle: 'Capturing keys: P-a-s-s...',
        payloadDetail: 'Records typed passwords',
        targetTitle: 'User Keyboard',
        defenseLabel: 'Password Manager + 2FA',
        renderSourceIcon: (c) => <KeyboardIcon x={8} y={12} className={c} />,
        renderTargetIcon: (c) => <UserIcon x={14} y={4} className={c} />,
      };
    case 'rootkit':
      return {
        scene: 'file_grid',
        sourceTitle: 'Kernel-Level Hider',
        payloadTitle: 'Stealth OS Hook',
        payloadDetail: 'Hides malicious processes',
        targetTitle: 'Operating System',
        defenseLabel: 'Secure Boot + Clean Reinstall',
        renderSourceIcon: (c) => <RootkitIcon x={14} y={8} className={c} />,
        renderTargetIcon: (c) => <ComputerIcon x={8} y={4} className={c} />,
      };
    case 'password':
      return {
        scene: 'vault_layers',
        sourceTitle: 'Brute-Force Bot',
        payloadTitle: 'Trying 123456, qwerty...',
        payloadDetail: 'Tests millions of weak guesses',
        targetTitle: 'Account Login',
        defenseLabel: 'Passphrase + Lockout + 2FA',
        renderSourceIcon: (c) => <KeyboardIcon x={8} y={12} className={c} />,
        renderTargetIcon: (c) => <PadlockIcon x={22} y={10} className={c} />,
      };
    case 'insider':
      return {
        scene: 'vault_layers',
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
        scene: 'vault_layers',
        sourceTitle: 'Compromised Update',
        payloadTitle: 'library-v2.1-tampered',
        payloadDetail: 'Backdoor inside trusted package',
        targetTitle: 'App Build',
        defenseLabel: 'Signed Checksums & SBOM',
        renderSourceIcon: (c) => <UsbIcon x={18} y={10} className={c} />,
        renderTargetIcon: (c) => <ServerIcon x={8} y={10} className={c} />,
      };
    case 'clickjacking':
    default:
      return {
        scene: 'vault_layers',
        sourceTitle: 'Invisible Overlay',
        payloadTitle: 'Hidden Iframe Under "Play"',
        payloadDetail: 'Tricks click onto hidden button',
        targetTitle: 'User Click',
        defenseLabel: 'X-Frame-Options: DENY',
        renderSourceIcon: (c) => <CursorIcon x={18} y={10} className={c} />,
        renderTargetIcon: (c) => <BrowserIcon x={10} y={8} className={c} />,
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

  const renderSceneBody = () => {
    // SCENE 1: CODE TERMINAL & DATABASE/DOM (sqlinjection, xss, zeroday)
    if (spec.scene === 'code_terminal') {
      return (
        <>
          <rect x="30" y="28" width="380" height="152" rx="14" fill="#0F172A" stroke={defenseActive ? '#10B981' : '#334155'} strokeWidth="2.5" />
          <circle cx="52" cy="46" r="4.5" fill="#F43F5E" />
          <circle cx="67" cy="46" r="4.5" fill="#F59E0B" />
          <circle cx="82" cy="46" r="4.5" fill="#10B981" />
          <text x="104" y="50" fontSize="10" fontWeight="800" fill="#94A3B8" fontFamily="monospace">
            QUERY_PARSER.log
          </text>
          <rect x="46" y="64" width="348" height="44" rx="8" fill="#1E293B" />
          <text x="58" y="84" fontSize="9.5" fontWeight="700" fill={defenseActive ? '#34D399' : '#FDA4AF'} fontFamily="monospace">
            {defenseActive ? `SAFE_BIND(${JSON.stringify(spec.payloadTitle.slice(0, 22))})` : spec.payloadTitle.slice(0, 42)}
          </text>
          <text x="58" y="99" fontSize="8.5" fill="#94A3B8" fontFamily="monospace">
            {defenseActive ? `// Blocked by ${spec.defenseLabel}` : `// ${spec.payloadDetail}`}
          </text>
          <rect x="46" y="120" width="348" height="44" rx="8" fill={defenseActive ? '#064E3B' : targetCompromised ? '#4C0519' : '#1E293B'} />
          <text x="220" y="146" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#FFFFFF" fontFamily="monospace">
            {defenseActive ? `✓ ${spec.defenseLabel} ACTIVE` : targetCompromised ? '⚠ DATABASE / DOM EXPOSED' : `Step ${currentStep + 1}/${totalSteps}: ${module.animationSteps[currentStep]?.label}`}
          </text>

          <line x1="410" y1="104" x2="490" y2="104" stroke={defenseActive ? '#10B981' : targetCompromised ? '#F43F5E' : '#CBD5E1'} strokeWidth="3.5" strokeDasharray="6 4" />
          <rect x="490" y="34" width="160" height="142" rx="18" fill={defenseActive ? '#ECFDF5' : targetCompromised ? '#FFF1F2' : '#FFFFFF'} stroke={defenseActive ? '#10B981' : targetCompromised ? '#E11D48' : '#CBD5E1'} strokeWidth="2.5" />
          <g transform="translate(532, 54)">
            {spec.renderTargetIcon(defenseActive ? 'text-emerald-600' : targetCompromised ? 'text-rose-600' : 'text-sky-600')}
          </g>
          <text x="570" y="144" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0F172A">{spec.targetTitle}</text>
          <text x="570" y="160" textAnchor="middle" fontSize="9" fontWeight="800" fill={defenseActive ? '#059669' : targetCompromised ? '#E11D48' : '#64748B'}>
            {defenseActive ? 'Sanitized ✓' : targetCompromised ? 'Compromised!' : 'Waiting'}
          </text>
        </>
      );
    }

    // SCENE 2: MULTI-LANE NETWORK TRAFFIC (ddos, mitm, databreach)
    if (spec.scene === 'network_traffic') {
      const lanes = [56, 88, 120, 152];
      return (
        <>
          <rect x="24" y="34" width="144" height="144" rx="18" fill="#FFFFFF" stroke={attackActive ? '#F43F5E' : '#CBD5E1'} strokeWidth="2.5" />
          <g transform="translate(58, 54)">{spec.renderSourceIcon(attackActive ? 'text-rose-600' : 'text-sky-600')}</g>
          <text x="96" y="146" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F172A">{spec.sourceTitle}</text>
          <text x="96" y="162" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#64748B">{spec.payloadTitle}</text>

          {lanes.map((y, idx) => (
            <g key={y}>
              <line x1="168" y1={y} x2="508" y2={y} stroke={defenseActive ? '#10B981' : attackActive ? '#FDA4AF' : '#CBD5E1'} strokeWidth={defenseActive ? '3' : '2.5'} strokeDasharray={defenseActive ? undefined : '6 4'} />
              {!reducedMotion && attackActive && (
                <motion.circle
                  cx={176}
                  cy={y}
                  r={4.5}
                  fill="#E11D48"
                  initial={{ cx: 176 }}
                  animate={{ cx: [176, 500] }}
                  transition={{ duration: 0.9 + idx * 0.15, repeat: Infinity, ease: 'linear' }}
                />
              )}
            </g>
          ))}

          {defenseActive && (
            <g>
              <rect x="275" y="42" width="130" height="128" rx="16" fill="#ECFDF5" stroke="#10B981" strokeWidth="2.5" />
              <g transform="translate(317, 56) scale(0.75)">
                <ShieldIcon className="text-emerald-600" />
              </g>
              <text x="340" y="148" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#065F46">{spec.defenseLabel}</text>
            </g>
          )}

          <rect x="508" y="34" width="148" height="144" rx="18" fill={defenseActive ? '#F0FDFA' : targetCompromised ? '#FFF1F2' : '#FFFFFF'} stroke={defenseActive ? '#10B981' : targetCompromised ? '#E11D48' : '#CBD5E1'} strokeWidth="2.5" />
          <g transform="translate(544, 54)">{spec.renderTargetIcon(defenseActive ? 'text-emerald-600' : targetCompromised ? 'text-rose-600' : 'text-sky-600')}</g>
          <text x="582" y="146" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F172A">{spec.targetTitle}</text>
          <text x="582" y="162" textAnchor="middle" fontSize="9" fontWeight="800" fill={defenseActive ? '#059669' : targetCompromised ? '#E11D48' : '#64748B'}>
            {defenseActive ? 'Traffic Clean ✓' : targetCompromised ? 'Overloaded!' : 'Online'}
          </text>
        </>
      );
    }

    // SCENE 3: SYSTEM FILE GRID (ransomware, malware, trojan, spyware, adware, keylogger, rootkit)
    if (spec.scene === 'file_grid') {
      const files = [
        { name: 'notes.pdf', x: 300, y: 40 },
        { name: 'photos.jpg', x: 470, y: 40 },
        { name: 'grades.csv', x: 300, y: 114 },
        { name: 'project.zip', x: 470, y: 114 },
      ];
      return (
        <>
          <rect x="28" y="38" width="190" height="140" rx="18" fill="#FFFFFF" stroke={attackActive ? '#F43F5E' : '#CBD5E1'} strokeWidth="2.5" />
          <text x="123" y="60" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#64748B">{spec.sourceTitle.toUpperCase()}</text>
          <g transform="translate(86, 68)">{spec.renderSourceIcon(attackActive ? 'text-rose-600' : 'text-amber-600')}</g>
          <text x="123" y="156" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F172A">{spec.payloadTitle}</text>

          <line x1="218" y1="108" x2="292" y2="108" stroke={defenseActive ? '#10B981' : attackActive ? '#F43F5E' : '#CBD5E1'} strokeWidth="3.5" strokeDasharray="6 4" />

          {files.map((f, idx) => {
            const locked = targetCompromised && currentStep >= (idx % 2) + 2;
            return (
              <g key={f.name}>
                <rect
                  x={f.x}
                  y={f.y}
                  width="155"
                  height="60"
                  rx="14"
                  fill={defenseActive ? '#ECFDF5' : locked ? '#FFF1F2' : '#FFFFFF'}
                  stroke={defenseActive ? '#10B981' : locked ? '#E11D48' : '#CBD5E1'}
                  strokeWidth="2"
                />
                <text x={f.x + 77} y={f.y + 26} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0F172A">{f.name}</text>
                <text x={f.x + 77} y={f.y + 44} textAnchor="middle" fontSize="9" fontWeight="800" fill={defenseActive ? '#059669' : locked ? '#E11D48' : '#64748B'}>
                  {defenseActive ? `${spec.defenseLabel} ✓` : locked ? 'Infected / Locked!' : 'Healthy'}
                </text>
              </g>
            );
          })}
        </>
      );
    }

    // SCENE 4: LAYERED VAULT / STACK (password, insider, supplychain, clickjacking)
    if (spec.scene === 'vault_layers') {
      const layers = [
        { label: 'Layer 1: Input Check', y: 40 },
        { label: 'Layer 2: Verification', y: 92 },
        { label: `Layer 3: ${spec.defenseLabel}`, y: 144 },
      ];
      return (
        <>
          <rect x="28" y="42" width="160" height="136" rx="18" fill="#FFFFFF" stroke={attackActive ? '#F43F5E' : '#CBD5E1'} strokeWidth="2.5" />
          <g transform="translate(72, 58)">{spec.renderSourceIcon(attackActive ? 'text-rose-600' : 'text-amber-600')}</g>
          <text x="108" y="146" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F172A">{spec.sourceTitle}</text>
          <text x="108" y="162" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#B91C1C">{spec.payloadTitle}</text>

          <line x1="188" y1="110" x2="246" y2="110" stroke={defenseActive ? '#10B981' : attackActive ? '#F43F5E' : '#CBD5E1'} strokeWidth="3.5" strokeDasharray="6 4" />

          {layers.map((ly, i) => (
            <g key={ly.label}>
              <rect
                x="246"
                y={ly.y}
                width="206"
                height="40"
                rx="12"
                fill={defenseActive ? '#ECFDF5' : currentStep >= i + 1 ? '#FFF1F2' : '#FFFFFF'}
                stroke={defenseActive ? '#10B981' : currentStep >= i + 1 ? '#F43F5E' : '#CBD5E1'}
                strokeWidth="2"
              />
              <text x="349" y={ly.y + 24} textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F172A">
                {defenseActive ? `✓ ${ly.label}` : ly.label}
              </text>
            </g>
          ))}

          <line x1="452" y1="110" x2="500" y2="110" stroke={defenseActive ? '#10B981' : targetCompromised ? '#F43F5E' : '#CBD5E1'} strokeWidth="3.5" strokeDasharray="6 4" />

          <rect x="500" y="42" width="154" height="136" rx="18" fill={defenseActive ? '#F0FDFA' : targetCompromised ? '#FFF1F2' : '#FFFFFF'} stroke={defenseActive ? '#10B981' : targetCompromised ? '#E11D48' : '#CBD5E1'} strokeWidth="2.5" />
          <g transform="translate(539, 58)">{spec.renderTargetIcon(defenseActive ? 'text-emerald-600' : targetCompromised ? 'text-rose-600' : 'text-sky-600')}</g>
          <text x="577" y="146" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F172A">{spec.targetTitle}</text>
          <text x="577" y="162" textAnchor="middle" fontSize="9" fontWeight="800" fill={defenseActive ? '#059669' : targetCompromised ? '#E11D48' : '#64748B'}>
            {defenseActive ? 'Vault Secured ✓' : targetCompromised ? 'Breached!' : 'Locked'}
          </text>
        </>
      );
    }

    // SCENE 5 (DEFAULT): MESSAGE / CALLER INSPECTOR (phishing, social, spoofing)
    return (
      <>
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
        <rect x="24" y="36" width="160" height="144" rx="18" fill="#FFFFFF" stroke={attackActive ? '#F43F5E' : '#CBD5E1'} strokeWidth="2.5" />
        <text x="104" y="58" textAnchor="middle" fontSize="10" fontWeight="900" fill="#64748B">1. SOURCE</text>
        <g transform="translate(66, 70)">{spec.renderSourceIcon(attackActive ? 'text-rose-600' : 'text-amber-600')}</g>
        <text x="104" y="160" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0F172A">{spec.sourceTitle}</text>

        <rect x="240" y="36" width="200" height="144" rx="18" fill={defenseActive ? '#ECFDF5' : attackActive ? '#FFF1F2' : '#FFFFFF'} stroke={defenseActive ? '#10B981' : attackActive ? '#F43F5E' : '#0284C7'} strokeWidth="2.5" />
        <text x="340" y="58" textAnchor="middle" fontSize="10" fontWeight="900" fill={defenseActive ? '#047857' : '#0284C7'}>
          {defenseActive ? 'DEFENSE ACTIVE' : '2. MESSAGE CHECK'}
        </text>
        {defenseActive ? (
          <>
            <g transform="translate(316, 68) scale(0.78)">
              <ShieldIcon className="text-emerald-600" />
            </g>
            <text x="340" y="156" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#065F46">{spec.defenseLabel}</text>
            <text x="340" y="170" textAnchor="middle" fontSize="9" fontWeight="700" fill="#047857">Threat Blocked ✓</text>
          </>
        ) : (
          <>
            <rect x="256" y="72" width="168" height="44" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
            <text x="340" y="92" textAnchor="middle" fontSize="10" fontWeight="900" fill="#B91C1C">{spec.payloadTitle}</text>
            <text x="340" y="107" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#64748B">{spec.payloadDetail}</text>
            <text x="340" y="142" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F172A">
              Step {currentStep + 1} of {totalSteps}: {module.animationSteps[currentStep]?.label}
            </text>
            <text x="340" y="160" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#64748B">
              {targetCompromised ? 'Alert: Reached Target!' : 'Inspecting sender...'}
            </text>
          </>
        )}

        <rect x="496" y="36" width="160" height="144" rx="18" fill={defenseActive ? '#F0FDFA' : targetCompromised ? '#FFF1F2' : '#FFFFFF'} stroke={defenseActive ? '#10B981' : targetCompromised ? '#E11D48' : '#CBD5E1'} strokeWidth="2.5" />
        <text x="576" y="58" textAnchor="middle" fontSize="10" fontWeight="900" fill="#64748B">3. TARGET</text>
        <g transform="translate(538, 70)">{spec.renderTargetIcon(defenseActive ? 'text-emerald-600' : targetCompromised ? 'text-rose-600' : 'text-sky-600')}</g>
        <text x="576" y="154" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0F172A">{spec.targetTitle}</text>
        <text x="576" y="169" textAnchor="middle" fontSize="9" fontWeight="800" fill={defenseActive ? '#059669' : targetCompromised ? '#E11D48' : '#64748B'}>
          {defenseActive ? 'Protected ✓' : targetCompromised ? 'Compromised!' : 'Monitoring'}
        </text>
      </>
    );
  };

  return (
    <div className="aspect-video w-full bg-gradient-to-br from-slate-50 via-white to-sky-50/70 rounded-xl flex items-center justify-center p-3 md:p-4 relative overflow-hidden">
      <svg viewBox="0 0 680 240" className="w-full h-full" role="img" aria-label={`Simulation: ${module.title}`}>
        <defs>
          <pattern id="cyber-grid-clean" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#CBD5E1" strokeWidth="0.6" strokeOpacity="0.45" />
          </pattern>
        </defs>

        <rect width="680" height="240" rx="14" fill="url(#cyber-grid-clean)" />

        {renderSceneBody()}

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
