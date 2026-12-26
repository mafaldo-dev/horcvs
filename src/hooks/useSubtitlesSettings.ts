import { useState, useCallback } from 'react';
import type { SubtitleConfig } from '../types';

const STORAGE_KEY = 'gs_subtitle_settings';

const DEFAULTS: SubtitleConfig = {
  enabled: true,
  style: 'word',
  fontFamily: 'Arial-Bold',
  fontSize: 48,
  fontColor: '#FFFFFF',
  strokeColor: '#000000',
  strokeWidth: 3,
  position: 'bottom',
  marginBottom: 220,
  background: true,
  backgroundColor:'#000000',
  backgroundOpacity: 0.5
};

function load(): SubtitleConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

export function useSubtitleSettings() {
  const [settings, setSettings] = useState<SubtitleConfig>(load);

  const update = useCallback((patch: Partial<SubtitleConfig>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { settings, update };
}