export interface User {
  id: string;
  username: string;
  email: string;
  photo?: string | File | any
  plan: "free" | "starter" | "enterprise";
  credits_balance: number;
  monthly_credits: number;
  purchased_credits: number;
  credits_locked: boolean;
  credits_reset_at: number | null;
  created_at: number;
  watermark_removed: boolean;
  notifications_enabled: boolean;
  theme: "dark" | "light";
}

export interface ShortSegment {
  start: number;
  end: number;
  text: string;
}

export interface Short {
  index: number;
  start: number;
  end: number;
  duration: number;
  text: string;
  score: number | any;
  score_pct: number;
  preview_ready: boolean;
  preview_url: string | null;
  youtube_url: string | null;
  segments: ShortSegment[];
}

// types/index.ts

export interface Job {
  id: string;
  status: "queued" | "analyzing" | "ready" | "downloading" | "processing" | "done" | "completed" | "transcribing" | "error";
  progress: number;
  message: string;
  url?: string;
  preview_url?: string;
  video_title?: string;
  video_description?: string;
  video_duration?: number;
  thumbnail?: string;
  video_quality: number;
  video_format: string;
  video_downloaded: boolean;
  video_path?: string;
  processing_mode?: "ai" | "manual" | null;
  output_format?: "9:16" | "16:9" | "1:1" | null | string;
  shorts: Short[];
  created_at: number | string;
  expires_at: number | string;
  user_id?: string | null;
  credit_cost?: number | null;
  quality_locked?: string | any
}

export interface JobListItem {
  id: string | any;
  youtube_url: string | any;
  status: Job["status"];
  video_title: string;
  video_path?: string;
  thumbnail: string;
  created_at: number | string | any;
  expires_at: number | string | any;
  shorts_count: number;
  expires_in_hours: number | any;
  isPremium?: boolean;
}

// types/index.ts

export interface AnalyzeResponse {
  job_id: string;
  status: "analyzing";
  authenticated: boolean;
  video_title?: string;
  video_description?: string;
  video_duration?: number;
  thumbnail?: string;
  video_quality: number;
  quality_locked?: string | any
  credits_charged?: number;
  credits_balance?: number;
  message: string;
}

export interface JobMenuOpen {
  job_id: string | any
  isPremium?: boolean | any
  onDeleted?: () => void;
  onClose?: () => void
}

export interface Plan {
  id: string;
  name: string;
  icon: string;
  badge: string;
  popular: boolean;
  tagline: string;
  pitch: string;
  price: number | null;
  price_formatted: string;
  credits: number | null;
  features: string[];
  locked_features: string[];
  cta: string;
}

export interface CheckoutSummary {
  type: "plan" | "credits" | "watermark_addon";
  label: string;
  description: string;
  price: number;
  price_formatted: string;
  recurring: boolean;
  includes: string[];
  faq: { q: string; a: string }[];
}

export interface Slide {
  title: string;
  description: string;
  src: string;
  type: "image" | "video";
}

export interface SubtitleConfig {
  enabled: boolean;
  style: "word" | "linha" | "karaoke" | any;
  fontFamily: string;
  fontSize: number;
  fontColor: string;
  strokeColor: string;
  strokeWidth: number;
  position: "bottom" | "center" | "top";
  marginBottom: number;
  background: boolean;
  backgroundColor: string;
  backgroundOpacity: number,
}

export interface VideoJobCardProps {
  job: JobListItem;
  onClick: () => void;
  onDelete: (job_id: string) => void;
}

export interface ShortsGridModalProps {
  job: Job | null;
  onClose: () => void;
  onView: (short: Short) => void;
  onDelete?: (jobId: string) => void
}

export interface ShortPreviewModalProps {
  short: Short | null | any;
  job_id: string | null
  output_format?: string | null;
  onClose: () => void;
}

export interface ExportModalProps {
  job_id: string;
  short: Short | null;
  onClose: () => void;
}

export interface FontsResponse {
  builtin: string[];
  custom: string[];
}

export interface VideoOptionsMenuProps {
  job: JobListItem;
  onClose: () => void;
  onDelete: () => void;
}


export interface ProcessResponse {
  job_id: string;
  authenticated: boolean;
  credits_charged?: number;
  credits_balance?: number;
}

export interface ShortCardProps {
  job_id: string;
  short: Short;
  onPreview: () => void;
  onDownload: () => void;
}

export interface SubtitleFontOption {
  id: string;
  name: string;
  family: string;
  preview: string;
}

export interface SubtitleColorOption {
  id: string;
  name: string;
  value: string;
}

export interface Credentials {
  email: string;
  password: string;
  terms_accepted?: boolean | any
}

export interface RegisterData extends Credentials {
  name: string;
}


export type CheckoutType = 'subscription' | 'purchases' | 'watermark';

export type PaymentMethod = 'pix' | 'card';

export type ProductData = {
  type: CheckoutType;
  id: string;
  name: string;
  description: string;
  price: number;
  formattedPrice: string;
  period: string;
  icon: string;
  iconAlt: string;
  features: string[];
  recurring: boolean;
};

export type ThemeMode = "dark" | "light" | "ice";
export type ThemeAccent = "default" | "orange" | "blue" | "pink" | "green" | "red";

export interface ThemeContextValue {
  mode: ThemeMode;
  accent: ThemeAccent;
  setMode: (mode: ThemeMode) => void;
  setAccent: (accent: ThemeAccent) => void;
  modes: ThemeMode[];
  accents: ThemeAccent[];
  accentEnabled: boolean;
}

export interface ProfileSettingsProps {
  name: string;
  email: string;
  onChange: (
    key: 'name' | 'email',
    value: string
  ) => void;
  onSave: () => Promise<void>;
}


export interface SecuritySettingsProps {
  onDeleteAccount: () => void;
  onSave: (
    password: string,
    newPassword: string,
    confirmNewPassword: string
  ) => Promise<void>;
}