import React, { useState } from 'react';
import {
  BookmarkPlus,
  Check,
  Crown,
  Palette,
  RotateCcw,
  Scissors,
  Shirt,
  Shuffle,
  Sparkles,
  User,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  ACCESSORY_ITEMS,
  BEAUTY_PRESETS,
  BLUSH_OPTIONS,
  EYE_COLORS,
  EYESHADOW_OPTIONS,
  FABRIC_PATTERNS,
  FASHION_ITEMS,
  HAIR_COLORS,
  HAIR_STYLES,
  LIPSTICK_OPTIONS,
  OUTFIT_COLORS,
  SKIN_TONES,
} from '../data/catalog';
import type {
  AccessoryCategory,
  DollLookState,
  FacePreset,
  FashionCategory,
  SalonCategory,
  StudioSection,
} from '../types/game';
import { FashionDoll } from './FashionDoll';

interface StudioViewProps {
  look: DollLookState;
  onUpdateLook: (patch: Partial<DollLookState>, feedbackType?: 'tap' | 'sparkle') => void;
  onRandomize: () => void;
  onResetLook: () => void;
  onSaveOutfit: (name: string) => void;
  onGoToRunway: () => void;
}

const FASHION_CATS: { id: FashionCategory; label: string }[] = [
  { id: 'gowns', label: 'Gowns' },
  { id: 'party', label: 'Party' },
  { id: 'casual', label: 'Casual' },
  { id: 'tops', label: 'Tops' },
  { id: 'skirts', label: 'Skirts' },
  { id: 'shoes', label: 'Shoes' },
  { id: 'bags', label: 'Handbags' },
];

const SALON_CATS: { id: SalonCategory; label: string }[] = [
  { id: 'hairstyles', label: 'Hairstyles' },
  { id: 'hairColor', label: 'Hair Color' },
  { id: 'lipstick', label: 'Lipstick' },
  { id: 'eyeshadow', label: 'Eye Makeup' },
  { id: 'blush', label: 'Blush' },
  { id: 'beautyLook', label: 'Beauty Looks' },
];

const ACCESSORY_CATS: { id: AccessoryCategory; label: string }[] = [
  { id: 'tiaras', label: 'Tiaras' },
  { id: 'earrings', label: 'Earrings' },
  { id: 'necklaces', label: 'Necklaces' },
  { id: 'sunglasses', label: 'Sunglasses' },
  { id: 'hairClips', label: 'Hair Clips' },
  { id: 'bracelets', label: 'Bracelets' },
];

const FACE_PRESETS: { id: FacePreset; label: string }[] = [
  { id: 'royal', label: 'Royal Smile' },
  { id: 'glam', label: 'Runway Glam' },
  { id: 'wink', label: 'Sweet Wink' },
  { id: 'starlight', label: 'Starlight Gaze' },
];

export const StudioView: React.FC<StudioViewProps> = ({
  look,
  onUpdateLook,
  onRandomize,
  onResetLook,
  onSaveOutfit,
  onGoToRunway,
}) => {
  const [section, setSection] = useState<StudioSection>('FASHION');
  const [fashionCat, setFashionCat] = useState<FashionCategory>('gowns');
  const [salonCat, setSalonCat] = useState<SalonCategory>('hairstyles');
  const [accessoryCat, setAccessoryCat] = useState<AccessoryCategory>('tiaras');
  const [zoomMode, setZoomMode] = useState<'full' | 'beauty'>('full');
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [outfitName, setOutfitName] = useState('');
  const [justSavedMsg, setJustSavedMsg] = useState<string | null>(null);

  const handleSectionChange = (next: StudioSection) => {
    setSection(next);
    if (next === 'SALON' || next === 'DOLL') {
      setZoomMode('beauty');
    } else {
      setZoomMode('full');
    }
  };

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = outfitName.trim() || 'Dream Couture Look';
    onSaveOutfit(trimmed);
    setOutfitName('');
    setShowSaveModal(false);
    setJustSavedMsg(`Saved "${trimmed}" to My Wardrobe!`);
    setTimeout(() => setJustSavedMsg(null), 3200);
  };

  const activeSwatch = OUTFIT_COLORS.find((c) => c.id === look.outfitColorId) ?? OUTFIT_COLORS[0];

  const getAccessorySlotKey = (cat: AccessoryCategory): keyof DollLookState => {
    switch (cat) {
      case 'tiaras':
        return 'tiaraId';
      case 'earrings':
        return 'earringsId';
      case 'necklaces':
        return 'necklaceId';
      case 'sunglasses':
        return 'sunglassesId';
      case 'hairClips':
        return 'hairClipId';
      case 'bracelets':
        return 'braceletId';
    }
  };

  return (
    <div className="mx-auto grid w-full max-w-[1380px] flex-1 grid-cols-1 gap-5 px-4 py-4 md:px-6 lg:grid-cols-12 lg:py-5">
      {/* LEFT / TOP: CENTERPIECE DOLL STAGE (5 cols on lg) */}
      <section className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-pink-200/80 bg-gradient-to-b from-white via-pink-50/90 to-rose-100/75 p-4 shadow-[0_14px_40px_rgba(236,72,153,0.12)] lg:col-span-5 lg:min-h-[620px]">
        {/* Decorative Studio Arch & Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-6 bottom-16 rounded-t-full border border-rose-200/60 bg-gradient-to-b from-pink-100/50 via-white/30 to-transparent"
        />

        {/* Top Stage Utility Row */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <button
            onClick={() => setZoomMode(zoomMode === 'full' ? 'beauty' : 'full')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-pink-200 bg-white/85 px-3 py-1.5 text-xs font-semibold text-pink-900 shadow-xs transition-colors hover:bg-pink-50 whitespace-nowrap"
          >
            {zoomMode === 'full' ? (
              <>
                <ZoomIn className="h-3.5 w-3.5 text-pink-600" />
                <span>Beauty Close-Up</span>
              </>
            ) : (
              <>
                <ZoomOut className="h-3.5 w-3.5 text-pink-600" />
                <span>Full Doll View</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-1.5">
            <button
              onClick={onRandomize}
              title="Random Outfit & Glam"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-pink-200 bg-white/85 px-3 py-1.5 text-xs font-semibold text-pink-900 shadow-xs transition-colors hover:bg-pink-50 whitespace-nowrap"
            >
              <Shuffle className="h-3.5 w-3.5 text-pink-600" />
              <span>Random</span>
            </button>
            <button
              onClick={onResetLook}
              title="Reset Look"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-pink-200 bg-white/85 px-3 py-1.5 text-xs font-semibold text-pink-900 shadow-xs transition-colors hover:bg-pink-50 whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5 text-pink-600" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Doll Display */}
        <div className="relative z-10 flex flex-1 items-center justify-center py-2">
          <div className="relative flex h-[380px] w-full max-w-[300px] items-end justify-center sm:h-[460px]">
            <div
              aria-hidden="true"
              className="absolute bottom-2 h-8 w-52 rounded-[100%] border border-rose-300/60 bg-gradient-to-r from-rose-200/70 via-white/90 to-rose-200/70 shadow-md"
            />
            <FashionDoll
              look={look}
              zoomMode={zoomMode}
              className="relative z-10 h-full w-auto"
            />
          </div>
        </div>

        {/* Save & Walk Runway Footer */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 pt-2">
          <button
            onClick={() => setShowSaveModal(true)}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-pink-300 bg-white px-4 py-2.5 text-sm font-semibold text-pink-800 shadow-xs transition-colors hover:bg-pink-50 whitespace-nowrap"
          >
            <BookmarkPlus className="h-4 w-4 text-pink-600" />
            <span>Save Outfit</span>
          </button>

          <button
            onClick={onGoToRunway}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:brightness-105 whitespace-nowrap"
          >
            <Sparkles className="h-4 w-4" />
            <span>Walk Runway</span>
          </button>
        </div>

        {justSavedMsg && (
          <div className="mt-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
            <Check className="h-3.5 w-3.5" />
            <span>{justSavedMsg}</span>
          </div>
        )}
      </section>

      {/* RIGHT / BOTTOM: INTERACTIVE STYLING CONSOLE (7 cols on lg) */}
      <section className="flex flex-col rounded-3xl border border-pink-200/80 bg-white/92 p-4 shadow-[0_14px_40px_rgba(236,72,153,0.1)] backdrop-blur-md md:p-5 lg:col-span-7">
        {/* Main Studio Section Tabs */}
        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-pink-50/90 p-1.5 sm:grid-cols-4">
          {[
            { id: 'DOLL' as StudioSection, label: 'Dream Doll', icon: User },
            { id: 'FASHION' as StudioSection, label: 'Fashion Studio', icon: Shirt },
            { id: 'SALON' as StudioSection, label: 'Glamour Salon', icon: Scissors },
            { id: 'ACCESSORIES' as StudioSection, label: 'Accessories', icon: Crown },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = section === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleSectionChange(tab.id)}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-all whitespace-nowrap ${
                  active
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-sm'
                    : 'text-pink-900/75 hover:bg-white/80 hover:text-pink-900'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* SECTION A: DREAM DOLL */}
        {section === 'DOLL' && (
          <div className="mt-5 flex flex-1 flex-col gap-6 overflow-y-auto studio-scroll pr-1">
            <div>
              <h2 className="font-display text-xl font-semibold text-pink-950">Skin Tone</h2>
              <p className="mt-0.5 text-xs text-pink-900/65">Select your doll&apos;s luminous complexion</p>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {SKIN_TONES.map((tone) => {
                  const selected = look.skinToneId === tone.id;
                  return (
                    <button
                      key={tone.id}
                      onClick={() => onUpdateLook({ skinToneId: tone.id }, 'tap')}
                      className={`flex min-h-[54px] items-center gap-3 rounded-2xl border p-3 text-left transition-all ${
                        selected
                          ? 'border-pink-500 bg-pink-50/90 ring-2 ring-pink-300'
                          : 'border-pink-100 bg-white hover:border-pink-300'
                      }`}
                    >
                      <span
                        className="h-8 w-8 shrink-0 rounded-full border border-black/10 shadow-inner"
                        style={{
                          background: `radial-gradient(circle at 35% 30%, ${tone.highlight}, ${tone.base}, ${tone.shadow})`,
                        }}
                      />
                      <span className="text-sm font-medium text-pink-950">{tone.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-pink-950">Expression & Style</h2>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {FACE_PRESETS.map((preset) => {
                  const selected = look.facePreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => onUpdateLook({ facePreset: preset.id }, 'sparkle')}
                      className={`min-h-[48px] rounded-2xl border px-3 py-2.5 text-sm font-semibold transition-all ${
                        selected
                          ? 'border-pink-500 bg-pink-500 text-white shadow-sm'
                          : 'border-pink-100 bg-white text-pink-900 hover:border-pink-300'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-pink-950">Eye Color</h2>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {EYE_COLORS.map((eye) => {
                  const selected = look.eyeColorId === eye.id;
                  return (
                    <button
                      key={eye.id}
                      onClick={() => onUpdateLook({ eyeColorId: eye.id }, 'tap')}
                      className={`flex min-h-[50px] items-center gap-3 rounded-2xl border p-2.5 text-left transition-all ${
                        selected
                          ? 'border-pink-500 bg-pink-50/90 ring-2 ring-pink-300'
                          : 'border-pink-100 bg-white hover:border-pink-300'
                      }`}
                    >
                      <span
                        className="h-7 w-7 shrink-0 rounded-full border border-black/10"
                        style={{
                          background: `radial-gradient(circle at 40% 40%, ${eye.iris}, ${eye.deep})`,
                        }}
                      />
                      <span className="text-sm font-medium text-pink-950">{eye.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* SECTION B: FASHION STUDIO */}
        {section === 'FASHION' && (
          <div className="mt-4 flex flex-1 flex-col gap-4 overflow-hidden">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-1.5 border-b border-pink-100 pb-3">
              {FASHION_CATS.map((cat) => {
                const active = fashionCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setFashionCat(cat.id)}
                    className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-pink-100 text-pink-900'
                        : 'text-pink-900/65 hover:bg-pink-50 hover:text-pink-900'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Color & Pattern Customizer Bar (applies to Dresses, Tops, Skirts) */}
            {fashionCat !== 'shoes' && fashionCat !== 'bags' && (
              <div className="rounded-2xl border border-pink-100 bg-pink-50/60 p-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Palette className="h-4 w-4 text-pink-600" />
                    <span className="text-xs font-semibold text-pink-950">Color &amp; Fabric</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {OUTFIT_COLORS.map((swatch) => {
                      const active = look.outfitColorId === swatch.id;
                      return (
                        <button
                          key={swatch.id}
                          onClick={() => onUpdateLook({ outfitColorId: swatch.id }, 'tap')}
                          title={swatch.name}
                          aria-label={swatch.name}
                          className={`h-7 w-7 rounded-full border-2 transition-transform ${
                            active ? 'scale-110 border-pink-600 ring-2 ring-pink-300' : 'border-white hover:scale-105'
                          }`}
                          style={{
                            background: `linear-gradient(135deg, ${swatch.secondary}, ${swatch.primary})`,
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {FABRIC_PATTERNS.map((pat) => {
                    const active = look.outfitPattern === pat.id;
                    return (
                      <button
                        key={pat.id}
                        onClick={() => onUpdateLook({ outfitPattern: pat.id }, 'tap')}
                        className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-pink-600 text-white'
                            : 'bg-white text-pink-900/80 hover:bg-pink-100/70'
                        }`}
                      >
                        {pat.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Wardrobe Grid */}
            <div className="grid flex-1 grid-cols-2 gap-3 overflow-y-auto studio-scroll pr-1 sm:grid-cols-3">
              {fashionCat === 'bags' && (
                <button
                  onClick={() => onUpdateLook({ bagId: null }, 'tap')}
                  className={`flex min-h-[96px] flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 text-center transition-all ${
                    look.bagId === null
                      ? 'border-pink-500 bg-pink-50 ring-2 ring-pink-200'
                      : 'border-pink-100 bg-white hover:border-pink-300'
                  }`}
                >
                  <X className="h-5 w-5 text-pink-500" />
                  <span className="text-xs font-semibold text-pink-950">No Handbag</span>
                </button>
              )}

              {FASHION_ITEMS.filter((item) => item.category === fashionCat).map((item) => {
                const isSelected =
                  (fashionCat === 'gowns' || fashionCat === 'party' || fashionCat === 'casual')
                    ? look.outfitMode === 'dress' && look.dressId === item.id
                    : fashionCat === 'tops'
                      ? look.outfitMode === 'separates' && look.topId === item.id
                      : fashionCat === 'skirts'
                        ? look.outfitMode === 'separates' && look.skirtId === item.id
                        : fashionCat === 'shoes'
                          ? look.shoesId === item.id
                          : look.bagId === item.id;

                const itemSwatch =
                  OUTFIT_COLORS.find((c) => c.id === item.defaultColorId) ?? activeSwatch;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (fashionCat === 'gowns' || fashionCat === 'party' || fashionCat === 'casual') {
                        onUpdateLook(
                          {
                            outfitMode: 'dress',
                            dressId: item.id,
                            outfitColorId: item.defaultColorId,
                            outfitPattern: item.defaultPattern,
                          },
                          'sparkle'
                        );
                      } else if (fashionCat === 'tops') {
                        onUpdateLook({ outfitMode: 'separates', topId: item.id }, 'sparkle');
                      } else if (fashionCat === 'skirts') {
                        onUpdateLook(
                          {
                            outfitMode: 'separates',
                            skirtId: item.id,
                            outfitColorId: item.defaultColorId,
                            outfitPattern: item.defaultPattern,
                          },
                          'sparkle'
                        );
                      } else if (fashionCat === 'shoes') {
                        onUpdateLook({ shoesId: item.id }, 'tap');
                      } else {
                        onUpdateLook({ bagId: item.id }, 'tap');
                      }
                    }}
                    className={`group flex min-h-[106px] flex-col justify-between rounded-2xl border p-3.5 text-left transition-all ${
                      isSelected
                        ? 'border-pink-500 bg-pink-50/90 ring-2 ring-pink-300'
                        : 'border-pink-100 bg-white hover:border-pink-300 hover:bg-pink-50/40'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className="h-8 w-8 rounded-xl border border-black/10 shadow-xs"
                        style={{
                          background: `linear-gradient(135deg, ${itemSwatch.secondary}, ${itemSwatch.primary})`,
                        }}
                      />
                      {isSelected && <Check className="h-4 w-4 text-pink-600" />}
                    </div>
                    <div className="mt-2.5">
                      <div className="text-sm font-semibold text-pink-950 leading-snug">{item.name}</div>
                      <div className="mt-0.5 text-[11px] text-pink-900/60 capitalize">
                        {item.styleTags.slice(0, 2).join(' · ')}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* SECTION C: GLAMOUR SALON */}
        {section === 'SALON' && (
          <div className="mt-4 flex flex-1 flex-col gap-4 overflow-hidden">
            <div className="flex flex-wrap gap-1.5 border-b border-pink-100 pb-3">
              {SALON_CATS.map((cat) => {
                const active = salonCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSalonCat(cat.id)}
                    className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-pink-100 text-pink-900'
                        : 'text-pink-900/65 hover:bg-pink-50 hover:text-pink-900'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="grid flex-1 grid-cols-2 gap-3 overflow-y-auto studio-scroll pr-1 sm:grid-cols-3">
              {salonCat === 'hairstyles' &&
                HAIR_STYLES.map((style) => {
                  const selected = look.hairStyleId === style.id;
                  return (
                    <button
                      key={style.id}
                      onClick={() => onUpdateLook({ hairStyleId: style.id }, 'sparkle')}
                      className={`flex min-h-[86px] flex-col justify-between rounded-2xl border p-3.5 text-left transition-all ${
                        selected
                          ? 'border-pink-500 bg-pink-50/90 ring-2 ring-pink-300'
                          : 'border-pink-100 bg-white hover:border-pink-300'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <Scissors className="h-4 w-4 text-pink-500" />
                        {selected && <Check className="h-4 w-4 text-pink-600" />}
                      </div>
                      <span className="mt-2 text-sm font-semibold text-pink-950">{style.name}</span>
                    </button>
                  );
                })}

              {salonCat === 'hairColor' &&
                HAIR_COLORS.map((color) => {
                  const selected = look.hairColorId === color.id;
                  return (
                    <button
                      key={color.id}
                      onClick={() => onUpdateLook({ hairColorId: color.id }, 'tap')}
                      className={`flex min-h-[80px] items-center gap-3 rounded-2xl border p-3 text-left transition-all ${
                        selected
                          ? 'border-pink-500 bg-pink-50/90 ring-2 ring-pink-300'
                          : 'border-pink-100 bg-white hover:border-pink-300'
                      }`}
                    >
                      <span
                        className="h-9 w-9 shrink-0 rounded-full border border-black/10"
                        style={{
                          background: `linear-gradient(135deg, ${color.highlight}, ${color.base}, ${color.shadow})`,
                        }}
                      />
                      <span className="text-sm font-semibold text-pink-950">{color.name}</span>
                    </button>
                  );
                })}

              {salonCat === 'lipstick' &&
                LIPSTICK_OPTIONS.map((lip) => {
                  const selected = look.lipstickId === lip.id;
                  return (
                    <button
                      key={lip.id}
                      onClick={() => onUpdateLook({ lipstickId: lip.id }, 'tap')}
                      className={`flex min-h-[80px] items-center gap-3 rounded-2xl border p-3 text-left transition-all ${
                        selected
                          ? 'border-pink-500 bg-pink-50/90 ring-2 ring-pink-300'
                          : 'border-pink-100 bg-white hover:border-pink-300'
                      }`}
                    >
                      <span
                        className="h-9 w-9 shrink-0 rounded-full border border-black/10 shadow-inner"
                        style={{
                          background: `radial-gradient(circle at 35% 30%, ${lip.shimmer ?? '#fff'}, ${lip.color})`,
                        }}
                      />
                      <span className="text-sm font-semibold text-pink-950">{lip.name}</span>
                    </button>
                  );
                })}

              {salonCat === 'eyeshadow' &&
                EYESHADOW_OPTIONS.map((eye) => {
                  const selected = look.eyeshadowId === eye.id;
                  return (
                    <button
                      key={eye.id}
                      onClick={() => onUpdateLook({ eyeshadowId: eye.id }, 'tap')}
                      className={`flex min-h-[80px] items-center gap-3 rounded-2xl border p-3 text-left transition-all ${
                        selected
                          ? 'border-pink-500 bg-pink-50/90 ring-2 ring-pink-300'
                          : 'border-pink-100 bg-white hover:border-pink-300'
                      }`}
                    >
                      <span
                        className="h-9 w-9 shrink-0 rounded-full border border-black/10"
                        style={{
                          background: `linear-gradient(135deg, ${eye.shimmer ?? '#fff'}, ${eye.color})`,
                        }}
                      />
                      <span className="text-sm font-semibold text-pink-950">{eye.name}</span>
                    </button>
                  );
                })}

              {salonCat === 'blush' &&
                BLUSH_OPTIONS.map((b) => {
                  const selected = look.blushId === b.id;
                  return (
                    <button
                      key={b.id}
                      onClick={() => onUpdateLook({ blushId: b.id }, 'tap')}
                      className={`flex min-h-[80px] items-center gap-3 rounded-2xl border p-3 text-left transition-all ${
                        selected
                          ? 'border-pink-500 bg-pink-50/90 ring-2 ring-pink-300'
                          : 'border-pink-100 bg-white hover:border-pink-300'
                      }`}
                    >
                      <span
                        className="h-9 w-9 shrink-0 rounded-full border border-black/10"
                        style={{ backgroundColor: b.color, opacity: 0.85 }}
                      />
                      <span className="text-sm font-semibold text-pink-950">{b.name}</span>
                    </button>
                  );
                })}

              {salonCat === 'beautyLook' &&
                BEAUTY_PRESETS.map((preset) => {
                  const active =
                    look.lipstickId === preset.lipstickId &&
                    look.eyeshadowId === preset.eyeshadowId &&
                    look.blushId === preset.blushId;
                  return (
                    <button
                      key={preset.id}
                      onClick={() =>
                        onUpdateLook(
                          {
                            lipstickId: preset.lipstickId,
                            eyeshadowId: preset.eyeshadowId,
                            blushId: preset.blushId,
                            facePreset: preset.facePreset,
                          },
                          'sparkle'
                        )
                      }
                      className={`col-span-2 flex min-h-[86px] flex-col justify-between rounded-2xl border p-4 text-left transition-all sm:col-span-1 ${
                        active
                          ? 'border-pink-500 bg-pink-50/90 ring-2 ring-pink-300'
                          : 'border-pink-100 bg-white hover:border-pink-300'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <Sparkles className="h-4 w-4 text-pink-500" />
                        {active && <Check className="h-4 w-4 text-pink-600" />}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-pink-950">{preset.name}</div>
                        <div className="mt-0.5 text-xs text-pink-900/65">{preset.subtitle}</div>
                      </div>
                    </button>
                  );
                })}
            </div>
          </div>
        )}

        {/* SECTION D: ACCESSORY BOUTIQUE */}
        {section === 'ACCESSORIES' && (
          <div className="mt-4 flex flex-1 flex-col gap-4 overflow-hidden">
            <div className="flex flex-wrap gap-1.5 border-b border-pink-100 pb-3">
              {ACCESSORY_CATS.map((cat) => {
                const active = accessoryCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setAccessoryCat(cat.id)}
                    className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-pink-100 text-pink-900'
                        : 'text-pink-900/65 hover:bg-pink-50 hover:text-pink-900'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="grid flex-1 grid-cols-2 gap-3 overflow-y-auto studio-scroll pr-1 sm:grid-cols-3">
              {(() => {
                const slotKey = getAccessorySlotKey(accessoryCat);
                const currentVal = look[slotKey];
                return (
                  <>
                    <button
                      onClick={() => onUpdateLook({ [slotKey]: null }, 'tap')}
                      className={`flex min-h-[92px] flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 text-center transition-all ${
                        currentVal === null
                          ? 'border-pink-500 bg-pink-50 ring-2 ring-pink-200'
                          : 'border-pink-100 bg-white hover:border-pink-300'
                      }`}
                    >
                      <X className="h-5 w-5 text-pink-500" />
                      <span className="text-xs font-semibold text-pink-950">Remove Item</span>
                    </button>

                    {ACCESSORY_ITEMS.filter((a) => a.category === accessoryCat).map((item) => {
                      const selected = currentVal === item.id;
                      const metalColor =
                        item.metal === 'rosegold'
                          ? '#E4A096'
                          : item.metal === 'gold'
                            ? '#F5CA5C'
                            : item.metal === 'pearl'
                              ? '#F5E8EE'
                              : item.metal === 'pink'
                                ? '#F472B6'
                                : item.metal === 'lavender'
                                  ? '#C084FC'
                                  : '#CBD5E1';

                      return (
                        <button
                          key={item.id}
                          onClick={() =>
                            onUpdateLook({ [slotKey]: selected ? null : item.id }, 'sparkle')
                          }
                          className={`flex min-h-[92px] flex-col justify-between rounded-2xl border p-3.5 text-left transition-all ${
                            selected
                              ? 'border-pink-500 bg-pink-50/90 ring-2 ring-pink-300'
                              : 'border-pink-100 bg-white hover:border-pink-300'
                          }`}
                        >
                          <div className="flex w-full items-center justify-between">
                            <span
                              className="h-7 w-7 rounded-full border border-black/10 shadow-xs"
                              style={{ backgroundColor: metalColor }}
                            />
                            {selected && <Check className="h-4 w-4 text-pink-600" />}
                          </div>
                          <span className="mt-2 text-sm font-semibold text-pink-950">{item.name}</span>
                        </button>
                      );
                    })}
                  </>
                );
              })()}
            </div>
          </div>
        )}
      </section>

      {/* Save Outfit Modal */}
      {showSaveModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-pink-950/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSaveSubmit}
            className="w-full max-w-md rounded-3xl border border-pink-200 bg-white p-6 shadow-2xl"
          >
            <h3 className="font-display text-2xl font-semibold text-pink-950">Save Your Look</h3>
            <p className="mt-1 text-sm text-pink-900/70">
              Give this outfit a memorable name for your personal Wardrobe collection.
            </p>
            <input
              type="text"
              value={outfitName}
              onChange={(e) => setOutfitName(e.target.value)}
              placeholder="e.g., Rose Quartz Gala Gown"
              maxLength={40}
              autoFocus
              className="mt-4 w-full rounded-xl border border-pink-200 bg-pink-50/40 px-4 py-3 text-sm text-pink-950 placeholder-pink-400 focus:border-pink-500 focus:outline-none"
            />
            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowSaveModal(false)}
                className="min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold text-pink-900/70 hover:bg-pink-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 px-5 py-2 text-sm font-semibold text-white shadow-md hover:brightness-105"
              >
                Save to Wardrobe
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
