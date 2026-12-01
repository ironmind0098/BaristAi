import React from 'react';
import {
  Palette,
  Type,
  Sparkles,
  Check,
  RotateCcw,
  Sun,
  Moon,
  Coffee,
  ShoppingBag,
  Sliders
} from 'lucide-react';
import { CafeThemeConfig } from '../types';
import {
  THEME_PRESETS,
  FONT_PRESETS,
  RADIUS_STYLES,
  QUICK_ACCENT_SWATCHES,
  getPresetById,
  getFontPresetById,
  getThemeCssVariables,
  isDefaultEspressoTheme
} from '../config/themePresets';

interface ThemeCustomizerTabProps {
  themeConfig: CafeThemeConfig;
  onUpdateThemeConfig: (next: CafeThemeConfig) => void;
  onResetThemeConfig: () => void;
  onNotify: (msg: string) => void;
}

export const ThemeCustomizerTab: React.FC<ThemeCustomizerTabProps> = ({
  themeConfig,
  onUpdateThemeConfig,
  onResetThemeConfig,
  onNotify
}) => {
  const activePreset = getPresetById(themeConfig.presetId);
  const activeFont = getFontPresetById(themeConfig.fontPresetId);
  const previewCssVars = getThemeCssVariables(themeConfig);
  const isCustom = !isDefaultEspressoTheme(themeConfig);

  const handleSelectPreset = (presetId: CafeThemeConfig['presetId']) => {
    const preset = getPresetById(presetId);
    onUpdateThemeConfig({
      ...themeConfig,
      presetId,
      accentColor: preset.colors.accent
    });
    onNotify(`تم «${preset.nameFa}» روی منوی مشتریان اعمال شد.`);
  };

  const handleSelectAccent = (hex: string) => {
    onUpdateThemeConfig({
      ...themeConfig,
      accentColor: hex
    });
  };

  const handleSelectFont = (fontPresetId: CafeThemeConfig['fontPresetId']) => {
    const font = getFontPresetById(fontPresetId);
    onUpdateThemeConfig({
      ...themeConfig,
      fontPresetId
    });
    onNotify(`فونت «${font.nameFa}» فعال شد.`);
  };

  const handleSelectRadius = (borderRadius: CafeThemeConfig['borderRadius']) => {
    onUpdateThemeConfig({
      ...themeConfig,
      borderRadius
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#191411] border border-[#32271F] rounded-2xl p-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-[#F59E0B]">
            <Palette className="w-4 h-4" />
            <span>شخصی‌سازی هویت بصری منوی دیجیتال</span>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-white">
            تنظیمات رنگ‌بندی، تم و فونت اختصاصی کافه
          </h3>
          <p className="text-xs text-[#A89F91]">
            هر تغییری که اینجا انتخاب کنید به صورت آنی روی منوی دیجیتال مشتریان اعمال و ذخیره می‌شود.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onResetThemeConfig();
            onNotify('ظاهر سایت به تم پیش‌فرض «اسپرسو و کهربا» بازگردانده شد.');
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-[#FAF5EB] bg-[#251D17] hover:bg-[#32271E] border border-[#3E3126] rounded-xl transition-colors shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#F59E0B]" />
          <span>بازگشت به تم پیش‌فرض</span>
        </button>
      </div>

      {/* Main Grid: Controls (Left/Right 7 cols) + Live Preview (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Theme Presets */}
          <section className="bg-[#181411] border border-[#2D241E] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-[#F59E0B]" />
                <h4 className="text-sm sm:text-base font-extrabold text-white">
                  ۱. انتخاب تم آماده کافه‌ای
                </h4>
              </div>
              <span className="text-[11px] text-[#A89F91]">
                ۵ ترکیب استاندارد با کنتراست خوانا
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {THEME_PRESETS.map(preset => {
                const isSelected = themeConfig.presetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.id)}
                    className={`relative text-right p-4 rounded-2xl border-2 transition-all group ${
                      isSelected
                        ? 'border-[#F59E0B] bg-[#231C16] shadow-lg shadow-[#F59E0B]/10'
                        : 'border-[#2D241E] bg-[#14100E] hover:border-[#4A3B2E]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2.5">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-extrabold text-white">
                            {preset.nameFa}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              preset.mode === 'light'
                                ? 'bg-amber-100/15 text-amber-300 border border-amber-400/30'
                                : 'bg-stone-800 text-stone-300 border border-stone-700'
                            }`}
                          >
                            {preset.mode === 'light' ? (
                              <>
                                <Sun className="w-2.5 h-2.5" />
                                روشن
                              </>
                            ) : (
                              <>
                                <Moon className="w-2.5 h-2.5" />
                                تیره
                              </>
                            )}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#A89F91] mt-0.5">
                          {preset.subtitleFa}
                        </p>
                      </div>

                      {isSelected && (
                        <div className="w-6 h-6 rounded-full bg-[#F59E0B] text-[#161311] flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      )}
                    </div>

                    {/* Color Palette Preview Dots */}
                    <div className="flex items-center justify-between pt-2 border-t border-[#282019]">
                      <div className="flex items-center gap-1.5">
                        {[
                          { c: preset.colors.bgMain, label: 'پس‌زمینه' },
                          { c: preset.colors.bgSurface, label: 'کارت' },
                          { c: preset.colors.accent, label: 'دکمه' },
                          { c: preset.colors.textPrimary, label: 'متن' }
                        ].map((sw, idx) => (
                          <span
                            key={idx}
                            title={sw.label}
                            className="w-5 h-5 rounded-full border border-white/20 shadow-xs"
                            style={{ backgroundColor: sw.c }}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-[#8E8477] truncate max-w-[155px]">
                        {preset.vibeFa}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Brand Accent Color */}
          <section className="bg-[#181411] border border-[#2D241E] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#F59E0B]" />
                <h4 className="text-sm sm:text-base font-extrabold text-white">
                  ۲. رنگ اصلی برند (دکمه‌ها، تب فعال و قیمت‌ها)
                </h4>
              </div>
              <span className="text-xs font-mono text-[#F59E0B] bg-[#241C16] px-2.5 py-1 rounded-lg border border-[#3B2E24]" dir="ltr">
                {themeConfig.accentColor.toUpperCase()}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {QUICK_ACCENT_SWATCHES.map(swatch => {
                const isSelected =
                  themeConfig.accentColor.toLowerCase() === swatch.hex.toLowerCase();
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => handleSelectAccent(swatch.hex)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition-all ${
                      isSelected
                        ? 'border-[#F59E0B] bg-[#261E18] text-white'
                        : 'border-[#2D241E] bg-[#14100E] text-[#C4BCB0] hover:border-[#4A3B2E]'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-white/25 shrink-0"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span>{swatch.nameFa}</span>
                  </button>
                );
              })}

              {/* Custom Color Picker */}
              <label className="flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-[#4B3D31] bg-[#14100E] hover:border-[#F59E0B] text-xs font-bold text-[#FAF5EB] cursor-pointer transition-colors">
                <input
                  type="color"
                  value={themeConfig.accentColor}
                  onChange={e => handleSelectAccent(e.target.value)}
                  className="w-5 h-5 rounded cursor-pointer bg-transparent border-0 p-0"
                />
                <span>رنگ دلخواه</span>
              </label>
            </div>
          </section>

          {/* 3. Font Pairing */}
          <section className="bg-[#181411] border border-[#2D241E] rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Type className="w-4 h-4 text-[#F59E0B]" />
              <h4 className="text-sm sm:text-base font-extrabold text-white">
                ۳. انتخاب فونت فارسی سایت
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FONT_PRESETS.map(font => {
                const isSelected = themeConfig.fontPresetId === font.id;
                return (
                  <button
                    key={font.id}
                    type="button"
                    onClick={() => handleSelectFont(font.id)}
                    className={`text-right p-4 rounded-2xl border-2 transition-all space-y-2 ${
                      isSelected
                        ? 'border-[#F59E0B] bg-[#231C16]'
                        : 'border-[#2D241E] bg-[#14100E] hover:border-[#4A3B2E]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-extrabold text-white">
                        {font.nameFa}
                      </span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#F59E0B] shrink-0" />
                      )}
                    </div>
                    <p
                      className="text-base font-bold text-[#FBBF24] bg-[#1B1612] border border-[#2C231C] rounded-xl px-3 py-2"
                      style={{ fontFamily: font.headingFamily }}
                    >
                      {font.sampleFa}
                    </p>
                    <p className="text-[11px] text-[#A89F91] leading-relaxed">
                      {font.descriptionFa}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 4. Corner Radius Style */}
          <section className="bg-[#181411] border border-[#2D241E] rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#F59E0B]" />
              <h4 className="text-sm sm:text-base font-extrabold text-white">
                ۴. سبک گوشه‌های کارت‌ها و دکمه‌ها
              </h4>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {RADIUS_STYLES.map(style => {
                const isSelected = themeConfig.borderRadius === style.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => handleSelectRadius(style.id)}
                    className={`py-3 px-3 text-xs font-bold border-2 transition-all flex flex-col items-center gap-2 ${
                      isSelected
                        ? 'border-[#F59E0B] bg-[#231C16] text-white'
                        : 'border-[#2D241E] bg-[#14100E] text-[#C4BCB0] hover:border-[#4A3B2E]'
                    }`}
                    style={{ borderRadius: style.cardRadius }}
                  >
                    <span
                      className="w-10 h-5 border-2 border-[#F59E0B]/80 bg-[#F59E0B]/15"
                      style={{ borderRadius: style.btnRadius }}
                    />
                    <span>{style.nameFa}</span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Live Preview Column (Sticky) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-extrabold text-[#F59E0B] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              پیش‌نمایش زنده منوی مشتریان
            </span>
            <span className="text-[11px] text-[#A89F91]">
              {activePreset.nameFa} · {activeFont.nameFa.split('(')[0].trim()}
            </span>
          </div>

          {/* Mini Phone/Browser Mockup using the exact same customer-theme-root engine */}
          <div className="rounded-3xl border-2 border-[#3B2E24] p-2 bg-[#0E0B09] shadow-2xl">
            <div
              className="customer-theme-root rounded-2xl overflow-hidden border border-[#2D2622] transition-all"
              data-theme-preset={themeConfig.presetId}
              data-theme-mode={activePreset.mode}
              data-theme-radius={themeConfig.borderRadius}
              data-theme-custom={isCustom ? 'true' : 'false'}
              style={previewCssVars}
            >
              {/* Mock Header */}
              <header className="px-4 py-3 border-b border-[#2D2622] bg-[#161311] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#F59E0B] bg-white shrink-0">
                    <img
                      src="/images/passin_logo.png"
                      alt="لوگو"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-[#FAF5EB] leading-tight">
                      کافه پسین
                    </h3>
                    <span className="text-[10px] font-mono text-[#F59E0B]">
                      Passin Cafe
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  className="px-3 py-1.5 text-[11px] font-bold bg-[#F59E0B] text-[#161311] rounded-xl flex items-center gap-1.5 shadow-sm"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>سبد (۲)</span>
                </button>
              </header>

              {/* Mock Body */}
              <div className="p-4 space-y-4 bg-[#12100E]">
                {/* Mini Hero Card */}
                <div className="p-4 rounded-2xl bg-[#1A1613] border border-[#2D2622] space-y-2.5">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#FBBF24] bg-[#282019] border border-[#45362A] px-2.5 py-0.5 rounded-full">
                    <Coffee className="w-3 h-3" />
                    منوی هوشمند و باریستای دیجیتال
                  </span>
                  <h2 className="text-lg font-black text-white leading-snug">
                    تجربه طعم اصیل قهوه تخصصی
                  </h2>
                  <p className="text-[11px] text-[#A89F91] leading-relaxed">
                    انتخاب هوشمند نوشیدنی بر اساس سلیقه، بودجه و حال‌وهوای امروز شما.
                  </p>
                  <button
                    type="button"
                    className="w-full py-2 px-3 text-xs font-extrabold bg-gradient-to-r from-[#FBBF24] to-[#D97706] text-[#161311] rounded-xl flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>شروع مشاوره باریستا هوشمند</span>
                  </button>
                </div>

                {/* Mini Menu Section */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between border-b border-[#2D2622] pb-1.5">
                    <h3 className="text-sm font-black text-[#FBBF24]">
                      بر پایه قهوه
                    </h3>
                    <span className="text-[10px] text-[#A89F91]">قیمت به هزار تومان</span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#1A1613] border border-[#2D2622] flex items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-extrabold text-white">
                          لاته کارامل نمکی
                        </span>
                        <span className="bg-[#EF4444] text-white text-[9px] font-black px-1.5 py-0.5 rounded">
                          ۱۵٪ تخفیف
                        </span>
                      </div>
                      <span className="text-[10px] text-[#A89F91] block mt-0.5">
                        لاین ۱۰۰٪ عربیکا · شیر فوم‌دار مخملی
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-[#241C16] border border-[#423429] text-xs font-black text-[#F59E0B] shrink-0">
                      ۲۱۰
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#1A1613] border border-[#2D2622] flex items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-extrabold text-white block">
                        آیس آمریکانو سیگنچر
                      </span>
                      <span className="text-[10px] text-[#A89F91] block mt-0.5">
                        دبل اسپرسو خنک · طراوت بالا
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-[#241C16] border border-[#423429] text-xs font-black text-[#F59E0B] shrink-0">
                      ۱۷۵
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-[#9E9486] text-center px-2">
            برای دیدن نتیجه در مقیاس واقعی، روی دکمه «مشاهده منوی مشتریان» در بالای صفحه کلیک کنید.
          </p>
        </div>
      </div>
    </div>
  );
};
