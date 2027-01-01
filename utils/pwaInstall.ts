export type InstallPlatform = 'ios' | 'chromium' | 'installed' | 'other';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function detectInstallPlatform(userAgent: string, isStandalone: boolean): InstallPlatform {
  if (isStandalone) return 'installed';
  const ua = userAgent || '';
  if (/iPad|iPhone|iPod/i.test(ua)) return 'ios';
  if (/Chrome|Chromium|Edg|Android/i.test(ua)) return 'chromium';
  return 'other';
}
