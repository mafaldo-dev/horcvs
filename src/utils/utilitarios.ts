export const PLAN_CONFIG = {
  free: {
    formats: ['9:16', '16:9', '1:1'],
    quality: [720],
  },
  starter: {
    formats: ['9:16', '16:9', '1:1'],
    quality: [1440, 1080, 720],
  },
  enterprise: {
    formats: ['9:16', '16:9', '1:1'],
    quality: [1440, 1080, 720],
  },
} as const;

export type PlanId = keyof typeof PLAN_CONFIG;

export const ALL_QUALITIES = [1440, 1080, 720] as const;

export const HOW_LONG_CLIP_IS = {
  formatC: [
    { VIDEOST: 20, VIDEOEN: 40 },
    { VIDEOST: 40, VIDEOEN: 60 },
    { VIDEOST: 60, VIDEOEN: 80 },
  ],
  formatQ: [
    { VIDEOST: 40, VIDEOEN: 60 },
    { VIDEOST: 60, VIDEOEN: 80 },
    { VIDEOST: 80, VIDEOEN: 100 },
  ],
  formatV: [
    { VIDEOST: 30, VIDEOEN: 50 },
    { VIDEOST: 50, VIDEOEN: 110 },
    { VIDEOST: 110, VIDEOEN: 180 },
  ],
} as const;

export type ClipSizeKey = keyof typeof HOW_LONG_CLIP_IS;
export type ClipSize = (typeof HOW_LONG_CLIP_IS)[ClipSizeKey][number];

// Liga o formato do vídeo (9:16 / 1:1 / 16:9) ao grupo de durações do clip
export const FORMAT_SIZE_KEY: Record<string, ClipSizeKey> = {
  '9:16': 'formatC',
  '1:1': 'formatQ',
  '16:9': 'formatV',
};


export const TOP_SCORE_THRESHOLD = 85;

export function getScorePercent(score?: number): number {
  return Math.round((score ?? 0) * 100);
}

export function scoreColor(percent: number): string {
  if (percent >= 70) return 'text-success';
  if (percent >= 50) return 'text-gold';
  return 'text-danger';
}

// ============================================================
// FORMATO → aspect ratio do card + label do header
// ============================================================
export function formatMeta(format?: string | null) {
  switch (format) {
    case '1:1':
      return { aspect: 'aspect-square', label: 'QUADRADO' };
    case '16:9':
      return { aspect: 'aspect-[16/9]', label: 'PADRÃO' };
    case '9:16':
    default:
      return { aspect: 'aspect-[9/16]', label: 'SHORT' };
  }
}

export const SUPPORTED = ['youtube.com', 'youtu.be', 'twitch.tv', 'kick.com', 'zoom.us'];

