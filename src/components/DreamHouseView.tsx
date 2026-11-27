import React, { useState } from 'react';
import { BedDouble, Check, Flower2, LampCeiling, Palette, Sofa, Sparkles } from 'lucide-react';
import { BACKDROP_IMAGES } from '../data/catalog';
import type {
  DollLookState,
  DreamHouseDecorMap,
  DreamHouseRoomId,
  RoomDecorState,
} from '../types/game';
import { FashionDoll } from './FashionDoll';
import { SceneBackdrop } from './SceneBackdrop';
import { SparkleLayer } from './SparkleLayer';

interface DreamHouseViewProps {
  look: DollLookState;
  decor: DreamHouseDecorMap;
  onUpdateRoomDecor: (room: DreamHouseRoomId, patch: Partial<RoomDecorState>) => void;
}

const ROOMS: { id: DreamHouseRoomId; label: string; subtitle: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'bedroom', label: 'Princess Bedroom', subtitle: 'Canopy suite & rose balcony', icon: BedDouble },
  { id: 'wardrobe', label: 'Walk-In Wardrobe', subtitle: 'Illuminated couture boutique', icon: Sparkles },
  { id: 'vanity', label: 'Vanity & Makeup', subtitle: 'Hollywood mirror & beauty bar', icon: LampCeiling },
  { id: 'living', label: 'Dream Living Room', subtitle: 'Velvet lounge & floral tea salon', icon: Sofa },
];

const PALETTES: { id: RoomDecorState['palette']; label: string; tint: string; swatch: string }[] = [
  { id: 'rose', label: 'Baby Pink', tint: 'from-pink-300/35 via-rose-200/15 to-pink-500/30', swatch: '#F9A8D4' },
  { id: 'lavender', label: 'Lavender Dream', tint: 'from-purple-400/35 via-fuchsia-200/15 to-violet-500/35', swatch: '#C084FC' },
  { id: 'rosegold', label: 'Rose Gold', tint: 'from-rose-300/35 via-amber-100/20 to-rose-400/35', swatch: '#E5A9A9' },
  { id: 'ivory', label: 'Pearl Cream', tint: 'from-rose-50/35 via-white/15 to-pink-200/30', swatch: '#FFF1F6' },
];

const LIGHTINGS: { id: RoomDecorState['lighting']; label: string }[] = [
  { id: 'chandelier', label: 'Crystal Chandelier' },
  { id: 'fairy', label: 'Twinkle Fairy Lights' },
  { id: 'lanterns', label: 'Rose Lantern Glow' },
];

const FLORALS: { id: RoomDecorState['florals']; label: string; color: string }[] = [
  { id: 'roses', label: 'Pink Garden Roses', color: '#F472B6' },
  { id: 'peonies', label: 'Blush Peonies', color: '#FBCFE8' },
  { id: 'cherry', label: 'Cherry Blossoms', color: '#FDA4AF' },
];

const ACCENTS: { id: RoomDecorState['accent']; label: string }[] = [
  { id: 'velvet', label: 'Plush Velvet Rug' },
  { id: 'crystal', label: 'Crystal Arch Trim' },
  { id: 'ribbon', label: 'Silk Ribbon Drapes' },
];

export const DreamHouseView: React.FC<DreamHouseViewProps> = ({
  look,
  decor,
  onUpdateRoomDecor,
}) => {
  const [activeRoom, setActiveRoom] = useState<DreamHouseRoomId>('bedroom');
  const currentDecor = decor[activeRoom];
  const paletteObj = PALETTES.find((p) => p.id === currentDecor.palette) ?? PALETTES[0];
  const floralObj = FLORALS.find((f) => f.id === currentDecor.florals) ?? FLORALS[0];

  const getRoomBackdrop = (room: DreamHouseRoomId) => {
    if (room === 'bedroom') return BACKDROP_IMAGES.bedroom;
    if (room === 'wardrobe') return BACKDROP_IMAGES.wardrobe;
    if (room === 'vanity') return BACKDROP_IMAGES.wardrobe;
    return BACKDROP_IMAGES.bedroom;
  };

  return (
    <div className="mx-auto grid w-full max-w-[1380px] flex-1 grid-cols-1 gap-5 px-4 py-4 md:px-6 lg:grid-cols-12 lg:py-5">
      {/* LEFT: INTERACTIVE DREAM HOUSE ROOM VIEW (8 cols) */}
      <section className="relative flex min-h-[460px] flex-col justify-between overflow-hidden rounded-3xl border border-pink-200/80 bg-pink-950 text-white shadow-[0_16px_42px_rgba(236,72,153,0.18)] lg:col-span-8 lg:min-h-[620px]">
        <SceneBackdrop
          src={getRoomBackdrop(activeRoom)}
          alt={`${activeRoom} in the Dream House`}
          overlayClassName={`bg-gradient-to-b ${paletteObj.tint}`}
          fallbackGradient="from-pink-200 via-rose-100 to-purple-200"
        />

        {/* Room-specific SVG Architectural & Furniture Overlay */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {/* Lighting Overlay */}
          {currentDecor.lighting === 'chandelier' && (
            <div className="absolute inset-x-0 top-0 flex justify-center">
              <div className="h-28 w-72 rounded-b-full bg-amber-100/25 blur-2xl" />
            </div>
          )}
          {currentDecor.lighting === 'fairy' && (
            <SparkleLayer density="festive" />
          )}
          {currentDecor.lighting === 'lanterns' && (
            <div className="absolute inset-x-6 top-8 flex justify-between opacity-75">
              <div className="h-14 w-10 rounded-full bg-amber-200/45 blur-md" />
              <div className="h-14 w-10 rounded-full bg-pink-200/45 blur-md" />
            </div>
          )}

          {/* Vanity Mirror Feature Overlay when in Vanity Room */}
          {activeRoom === 'vanity' && (
            <svg viewBox="0 0 800 480" className="h-full w-full opacity-90">
              <defs>
                <radialGradient id="vanity-glow" cx="50%" cy="45%" r="50%">
                  <stop offset="0%" stopColor="#FFF5FA" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#F472B6" stopOpacity="0.05" />
                </radialGradient>
              </defs>
              {/* Ornate Vanity Mirror Frame on left */}
              <rect x="64" y="95" width="175" height="225" rx="88" fill="url(#vanity-glow)" stroke="#F8D7CE" strokeWidth="7" />
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <circle
                  key={i}
                  cx={84 + i * 22}
                  cy={112 + (i % 2 === 0 ? 4 : 0)}
                  r="4.5"
                  fill="#FFFBEB"
                />
              ))}
              {/* Vanity Table */}
              <rect x="44" y="330" width="215" height="22" rx="8" fill="#FFF1F6" stroke="#E5A9A9" strokeWidth="2.5" />
              <rect x="75" y="352" width="14" height="80" rx="4" fill="#FBCFE8" />
              <rect x="210" y="352" width="14" height="80" rx="4" fill="#FBCFE8" />
              {/* Perfume bottles */}
              <rect x="82" y="302" width="18" height="26" rx="5" fill="#F472B6" opacity="0.85" />
              <circle cx="91" cy="297" r="4.5" fill="#FDE68A" />
              <rect x="112" y="308" width="14" height="20" rx="4" fill="#C084FC" opacity="0.85" />
            </svg>
          )}

          {/* Living Room Velvet Sofa Overlay when in Living Room */}
          {activeRoom === 'living' && (
            <svg viewBox="0 0 800 480" className="h-full w-full opacity-90">
              {/* Tufted Velvet Sofa on Left */}
              <rect x="48" y="295" width="250" height="72" rx="22" fill="#F472B6" stroke="#FCE7F3" strokeWidth="3" />
              <rect x="38" y="335" width="270" height="58" rx="16" fill="#EC4899" stroke="#FCE7F3" strokeWidth="2.5" />
              <rect x="68" y="310" width="42" height="36" rx="10" fill="#FDF2F8" opacity="0.9" />
              <rect x="220" y="310" width="42" height="36" rx="10" fill="#E9D5FF" opacity="0.9" />
              {/* Tea Table */}
              <ellipse cx="174" cy="422" rx="76" ry="18" fill="#FFF7FA" stroke="#E5A9A9" strokeWidth="3" />
            </svg>
          )}

          {/* Floral Garland Decoration */}
          <div className="absolute inset-x-0 bottom-0 flex justify-between px-6 pb-4">
            <div className="flex items-center gap-1.5 opacity-90">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-4 w-4 rounded-full border border-white/60 shadow-sm"
                  style={{ backgroundColor: floralObj.color }}
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5 opacity-90">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-4 w-4 rounded-full border border-white/60 shadow-sm"
                  style={{ backgroundColor: floralObj.color }}
                />
              ))}
            </div>
          </div>

          {/* Plush Accent Rug beneath Doll */}
          {currentDecor.accent === 'velvet' && (
            <div className="absolute bottom-4 left-1/2 h-12 w-72 -translate-x-1/2 rounded-[100%] border border-pink-200/70 bg-pink-300/45 shadow-lg backdrop-blur-xs" />
          )}
          {currentDecor.accent === 'crystal' && (
            <div className="absolute inset-x-12 top-6 bottom-10 rounded-t-full border-2 border-white/35" />
          )}
          {currentDecor.accent === 'ribbon' && (
            <div className="absolute inset-x-0 top-0 h-5 bg-gradient-to-r from-pink-400/50 via-rose-200/60 to-pink-400/50 backdrop-blur-xs" />
          )}
        </div>

        {/* Room Title Header */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 bg-gradient-to-b from-pink-950/65 to-transparent px-5 pt-4 pb-6">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white drop-shadow-sm">
              {ROOMS.find((r) => r.id === activeRoom)?.label}
            </h2>
            <p className="text-xs text-pink-100/90">
              {ROOMS.find((r) => r.id === activeRoom)?.subtitle} · {paletteObj.label} · {floralObj.label}
            </p>
          </div>
        </div>

        {/* Styled Doll inside Dream House Room */}
        <div className="relative z-10 flex flex-1 items-end justify-center pb-5">
          <div className="h-[320px] sm:h-[390px]">
            <FashionDoll
              look={look}
              className="h-full w-auto drop-shadow-[0_14px_24px_rgba(45,10,36,0.55)]"
            />
          </div>
        </div>
      </section>

      {/* RIGHT: ROOM NAVIGATION & DECOR CUSTOMIZER (4 cols) */}
      <aside className="flex flex-col gap-5 rounded-3xl border border-pink-200/80 bg-white/92 p-4 shadow-[0_14px_40px_rgba(236,72,153,0.1)] backdrop-blur-md md:p-5 lg:col-span-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-pink-950">Dream House Rooms</h3>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {ROOMS.map((room) => {
              const Icon = room.icon;
              const active = activeRoom === room.id;
              return (
                <button
                  key={room.id}
                  onClick={() => setActiveRoom(room.id)}
                  className={`flex min-h-[54px] items-center gap-2.5 rounded-2xl border p-2.5 text-left transition-all ${
                    active
                      ? 'border-pink-500 bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-sm'
                      : 'border-pink-100 bg-pink-50/50 text-pink-950 hover:border-pink-300'
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-pink-600'}`} />
                  <span className="text-xs font-semibold leading-tight">{room.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Room Decorations */}
        <div className="flex flex-1 flex-col gap-4 overflow-y-auto studio-scroll pr-1">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-pink-900">
              <Palette className="h-3.5 w-3.5 text-pink-600" />
              <span>Wall &amp; Ambience Palette</span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {PALETTES.map((p) => {
                const selected = currentDecor.palette === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => onUpdateRoomDecor(activeRoom, { palette: p.id })}
                    className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                      selected
                        ? 'border-pink-500 bg-pink-50 text-pink-950 ring-2 ring-pink-200'
                        : 'border-pink-100 bg-white text-pink-900/80 hover:border-pink-300'
                    }`}
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full border border-black/10"
                      style={{ backgroundColor: p.swatch }}
                    />
                    <span>{p.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-pink-900">
              <LampCeiling className="h-3.5 w-3.5 text-pink-600" />
              <span>Lighting</span>
            </div>
            <div className="mt-2 flex flex-col gap-1.5">
              {LIGHTINGS.map((l) => {
                const selected = currentDecor.lighting === l.id;
                return (
                  <button
                    key={l.id}
                    onClick={() => onUpdateRoomDecor(activeRoom, { lighting: l.id })}
                    className={`flex min-h-[42px] items-center justify-between rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                      selected
                        ? 'border-pink-500 bg-pink-50 text-pink-950'
                        : 'border-pink-100 bg-white text-pink-900/80 hover:border-pink-300'
                    }`}
                  >
                    <span>{l.label}</span>
                    {selected && <Check className="h-3.5 w-3.5 text-pink-600" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-pink-900">
              <Flower2 className="h-3.5 w-3.5 text-pink-600" />
              <span>Floral Arrangement</span>
            </div>
            <div className="mt-2 flex flex-col gap-1.5">
              {FLORALS.map((f) => {
                const selected = currentDecor.florals === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => onUpdateRoomDecor(activeRoom, { florals: f.id })}
                    className={`flex min-h-[42px] items-center justify-between rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                      selected
                        ? 'border-pink-500 bg-pink-50 text-pink-950'
                        : 'border-pink-100 bg-white text-pink-900/80 hover:border-pink-300'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="h-3.5 w-3.5 rounded-full"
                        style={{ backgroundColor: f.color }}
                      />
                      <span>{f.label}</span>
                    </span>
                    {selected && <Check className="h-3.5 w-3.5 text-pink-600" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-pink-900">
              <Sparkles className="h-3.5 w-3.5 text-pink-600" />
              <span>Furniture &amp; Trim</span>
            </div>
            <div className="mt-2 flex flex-col gap-1.5">
              {ACCENTS.map((a) => {
                const selected = currentDecor.accent === a.id;
                return (
                  <button
                    key={a.id}
                    onClick={() => onUpdateRoomDecor(activeRoom, { accent: a.id })}
                    className={`flex min-h-[42px] items-center justify-between rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                      selected
                        ? 'border-pink-500 bg-pink-50 text-pink-950'
                        : 'border-pink-100 bg-white text-pink-900/80 hover:border-pink-300'
                    }`}
                  >
                    <span>{a.label}</span>
                    {selected && <Check className="h-3.5 w-3.5 text-pink-600" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
