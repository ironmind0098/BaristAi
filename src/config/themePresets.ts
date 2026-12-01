import type React from 'react';
import {
  BorderRadiusStyle,
  CafeThemeConfig,
  FontPresetId,
  ThemePresetId
} from '../types';

export interface ThemePresetDefinition {
  id: ThemePresetId;
  nameFa: string;
  subtitleFa: string;
  vibeFa: string;
  mode: 'dark' | 'light';
  colors: {
    bgMain: string;
    bgSurface: string;
    bgElevated: string;
    bgHeader: string;
    bgFooter: string;
    border: string;
    borderStrong: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    accent: string;
    accentLight: string;
  };
}

export interface FontPresetDefinition {
  id: FontPresetId;
  nameFa: string;
  descriptionFa: string;
  sampleFa: string;
  bodyFamily: string;
  headingFamily: string;
}

export interface RadiusStyleDefinition {
  id: BorderRadiusStyle;
  nameFa: string;
  cardRadius: string;
  btnRadius: string;
}

export const THEME_PRESETS: ThemePresetDefinition[] = [
  {
    id: 'espresso',
    nameFa: 'اسپرسو و کهربا',
    subtitleFa: 'تیره، لوکس و شبانه (تم پیش‌فرض)',
    vibeFa: 'مناسب کافه‌های مدرن، لوکس و شبانه',
    mode: 'dark',
    colors: {
      bgMain: '#12100E',
      bgSurface: '#1A1613',
      bgElevated: '#241C16',
      bgHeader: '#161311',
      bgFooter: '#0E0C0A',
      border: '#2D2622',
      borderStrong: '#423429',
      textPrimary: '#FAF5EB',
      textSecondary: '#D8CFBF',
      textMuted: '#A89F91',
      accent: '#F59E0B',
      accentLight: '#FBBF24'
    }
  },
  {
    id: 'latte',
    nameFa: 'لاته و کرم',
    subtitleFa: 'روشن، گرم و اینستاگرامی',
    vibeFa: 'مناسب کافه‌بیکری‌ها و کافه‌های روشن و دلباز',
    mode: 'light',
    colors: {
      bgMain: '#FAF6F0',
      bgSurface: '#FFFFFF',
      bgElevated: '#F3ECE2',
      bgHeader: '#FFFFFF',
      bgFooter: '#F1E9DD',
      border: '#E6DAC9',
      borderStrong: '#D4C2AB',
      textPrimary: '#2C1E16',
      textSecondary: '#543E30',
      textMuted: '#826A5A',
      accent: '#8B5E3C',
      accentLight: '#A47148'
    }
  },
  {
    id: 'matcha',
    nameFa: 'ماچا و طلایی',
    subtitleFa: 'سبز یشمی تیره و شامپاینی',
    vibeFa: 'مناسب کافه‌رستوران‌ها و کافه‌های پرگیاه و بوتانیکال',
    mode: 'dark',
    colors: {
      bgMain: '#0E1B16',
      bgSurface: '#152720',
      bgElevated: '#1D352B',
      bgHeader: '#11211B',
      bgFooter: '#0A1410',
      border: '#244035',
      borderStrong: '#345B4B',
      textPrimary: '#F2EFE9',
      textSecondary: '#D1DDD6',
      textMuted: '#92A89C',
      accent: '#D4AF37',
      accentLight: '#E5C55B'
    }
  },
  {
    id: 'terracotta',
    nameFa: 'تراکوتا و کاهگلی',
    subtitleFa: 'کرم شنی و آجری صمیمی',
    vibeFa: 'مناسب کافه‌کتاب‌ها، حیاط‌دار و کافه‌های سنتی-مدرن',
    mode: 'light',
    colors: {
      bgMain: '#F5EFE6',
      bgSurface: '#FFFDF9',
      bgElevated: '#ECE2D3',
      bgHeader: '#FFFDF9',
      bgFooter: '#EAE0D0',
      border: '#DFD2BF',
      borderStrong: '#CBB89E',
      textPrimary: '#3B2820',
      textSecondary: '#61463A',
      textMuted: '#8A6F62',
      accent: '#C85A32',
      accentLight: '#DC6E45'
    }
  },
  {
    id: 'scandi',
    nameFa: 'مینیمال اسکاندیناوی',
    subtitleFa: 'سفید مرمری و ذغالی خالص',
    vibeFa: 'مناسب کافه‌های موج سوم (Specialty Coffee) و مینیمال',
    mode: 'light',
    colors: {
      bgMain: '#F8F9FA',
      bgSurface: '#FFFFFF',
      bgElevated: '#F1F3F5',
      bgHeader: '#FFFFFF',
      bgFooter: '#EFEFF1',
      border: '#E4E4E7',
      borderStrong: '#D4D4D8',
      textPrimary: '#111111',
      textSecondary: '#3F3F46',
      textMuted: '#71717A',
      accent: '#18181B',
      accentLight: '#3F3F46'
    }
  }
];

export const FONT_PRESETS: FontPresetDefinition[] = [
  {
    id: 'modern',
    nameFa: 'مدرن و خوانا (وزیرمتن)',
    descriptionFa: 'تمیز، رسمی و بسیار خوانا برای منوهای شلوغ و قیمت‌ها',
    sampleFa: 'اسپرسو سینگل اوریجین · ۲۲۰ تومان',
    bodyFamily: "'Vazirmatn', -apple-system, BlinkMacSystemFont, sans-serif",
    headingFamily: "'Vazirmatn', -apple-system, BlinkMacSystemFont, sans-serif"
  },
  {
    id: 'cafe_display',
    nameFa: 'کافه‌ای و فانتزی (لاله‌زار + وزیر)',
    descriptionFa: 'تیترهای بولد و جذاب کافه‌ای در کنار متن‌های کاملاً خوانا',
    sampleFa: 'عطر قهوه تازه برشته‌شده',
    bodyFamily: "'Vazirmatn', -apple-system, BlinkMacSystemFont, sans-serif",
    headingFamily: "'Lalezar', 'Vazirmatn', sans-serif"
  },
  {
    id: 'rounded',
    nameFa: 'نرم و جوان‌پسند (روبیک)',
    descriptionFa: 'حروف گرد و مدرن؛ فوق‌العاده برای کافه‌بیکری‌ها و تم‌های روشن',
    sampleFa: 'کروسان کره‌ای و آیس لاته وانیل',
    bodyFamily: "'Rubik', 'Vazirmatn', sans-serif",
    headingFamily: "'Rubik', 'Vazirmatn', sans-serif"
  },
  {
    id: 'classic',
    nameFa: 'کلاسیک و ادبی (امیری + وزیر)',
    descriptionFa: 'اصیل و شاعرانه؛ عالی برای کافه‌کتاب‌ها و دمنوش‌کده‌ها',
    sampleFa: 'دمنوش بهارنارنج و گل‌گاوزبان شیراز',
    bodyFamily: "'Vazirmatn', -apple-system, BlinkMacSystemFont, sans-serif",
    headingFamily: "'Amiri', 'Vazirmatn', serif"
  }
];

export const RADIUS_STYLES: RadiusStyleDefinition[] = [
  {
    id: 'sharp',
    nameFa: 'تیز و مینیمال',
    cardRadius: '0.625rem',
    btnRadius: '0.5rem'
  },
  {
    id: 'balanced',
    nameFa: 'متعادل (پیش‌فرض)',
    cardRadius: '1rem',
    btnRadius: '0.75rem'
  },
  {
    id: 'pill',
    nameFa: 'نرم و گرد',
    cardRadius: '1.5rem',
    btnRadius: '9999px'
  }
];

export const QUICK_ACCENT_SWATCHES: { nameFa: string; hex: string }[] = [
  { nameFa: 'کهربایی', hex: '#F59E0B' },
  { nameFa: 'کاراملی', hex: '#8B5E3C' },
  { nameFa: 'طلایی', hex: '#D4AF37' },
  { nameFa: 'آجری', hex: '#C85A32' },
  { nameFa: 'ذغالی', hex: '#18181B' },
  { nameFa: 'سبز ماچا', hex: '#2F6F4E' },
  { nameFa: 'زرشکی', hex: '#9F1239' },
  { nameFa: 'سرمه‌ای', hex: '#1D4ED8' }
];

export const DEFAULT_THEME_CONFIG: CafeThemeConfig = {
  presetId: 'espresso',
  accentColor: '#F59E0B',
  fontPresetId: 'modern',
  borderRadius: 'balanced'
};

export function getPresetById(id: ThemePresetId): ThemePresetDefinition {
  return THEME_PRESETS.find(p => p.id === id) || THEME_PRESETS[0];
}

export function getFontPresetById(id: FontPresetId): FontPresetDefinition {
  return FONT_PRESETS.find(f => f.id === id) || FONT_PRESETS[0];
}

export function getRadiusStyleById(id: BorderRadiusStyle): RadiusStyleDefinition {
  return RADIUS_STYLES.find(r => r.id === id) || RADIUS_STYLES[1];
}

function parseHexRgb(hex: string): { r: number; g: number; b: number } | null {
  const cleaned = hex.replace('#', '').trim();
  if (cleaned.length === 3) {
    const r = parseInt(cleaned[0] + cleaned[0], 16);
    const g = parseInt(cleaned[1] + cleaned[1], 16);
    const b = parseInt(cleaned[2] + cleaned[2], 16);
    return Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b) ? null : { r, g, b };
  }
  if (cleaned.length === 6) {
    const r = parseInt(cleaned.slice(0, 2), 16);
    const g = parseInt(cleaned.slice(2, 4), 16);
    const b = parseInt(cleaned.slice(4, 6), 16);
    return Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b) ? null : { r, g, b };
  }
  return null;
}

/**
 * Computes accessible contrast text color (#161311 or #FFFFFF) for buttons using the accent color.
 */
export function getContrastTextColor(hex: string): string {
  const rgb = parseHexRgb(hex);
  if (!rgb) return '#161311';
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  return luminance > 0.56 ? '#161311' : '#FFFFFF';
}

export function shiftHexBrightness(hex: string, factor: number): string {
  const rgb = parseHexRgb(hex);
  if (!rgb) return hex;
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  const r = clamp(rgb.r * factor);
  const g = clamp(rgb.g * factor);
  const b = clamp(rgb.b * factor);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

export function isDefaultEspressoTheme(config: CafeThemeConfig): boolean {
  return (
    config.presetId === 'espresso' &&
    config.accentColor.toLowerCase() === '#f59e0b' &&
    config.fontPresetId === 'modern' &&
    config.borderRadius === 'balanced'
  );
}

export function getThemeCssVariables(config: CafeThemeConfig): React.CSSProperties {
  const preset = getPresetById(config.presetId);
  const font = getFontPresetById(config.fontPresetId);
  const radius = getRadiusStyleById(config.borderRadius);
  const accent = config.accentColor || preset.colors.accent;
  const accentHover = shiftHexBrightness(accent, preset.mode === 'dark' ? 0.86 : 0.85);
  const accentLight =
    accent.toLowerCase() === preset.colors.accent.toLowerCase()
      ? preset.colors.accentLight
      : shiftHexBrightness(accent, preset.mode === 'dark' ? 1.15 : 1.08);
  const accentText = getContrastTextColor(accent);

  return {
    '--theme-bg-main': preset.colors.bgMain,
    '--theme-bg-surface': preset.colors.bgSurface,
    '--theme-bg-elevated': preset.colors.bgElevated,
    '--theme-bg-header': preset.colors.bgHeader,
    '--theme-bg-footer': preset.colors.bgFooter,
    '--theme-border': preset.colors.border,
    '--theme-border-strong': preset.colors.borderStrong,
    '--theme-text-primary': preset.colors.textPrimary,
    '--theme-text-secondary': preset.colors.textSecondary,
    '--theme-text-muted': preset.colors.textMuted,
    '--theme-accent': accent,
    '--theme-accent-light': accentLight,
    '--theme-accent-hover': accentHover,
    '--theme-accent-text': accentText,
    '--theme-font-body': font.bodyFamily,
    '--theme-font-heading': font.headingFamily,
    '--theme-radius-card': radius.cardRadius,
    '--theme-radius-btn': radius.btnRadius
  } as React.CSSProperties;
}
