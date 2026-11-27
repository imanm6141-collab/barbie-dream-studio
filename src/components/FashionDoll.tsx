import React, { useId } from 'react';
import {
  ACCESSORY_ITEMS,
  BLUSH_OPTIONS,
  EYE_COLORS,
  EYESHADOW_OPTIONS,
  FASHION_ITEMS,
  HAIR_COLORS,
  HAIR_STYLES,
  LIPSTICK_OPTIONS,
  OUTFIT_COLORS,
  SKIN_TONES,
} from '../data/catalog';
import type { DollLookState } from '../types/game';

interface FashionDollProps {
  look: DollLookState;
  zoomMode?: 'full' | 'beauty';
  pose?: 'idle' | 'runway';
  className?: string;
}

export const FashionDoll: React.FC<FashionDollProps> = ({
  look,
  zoomMode = 'full',
  pose = 'idle',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');

  const skin = SKIN_TONES.find((s) => s.id === look.skinToneId) ?? SKIN_TONES[1];
  const eyeColor = EYE_COLORS.find((e) => e.id === look.eyeColorId) ?? EYE_COLORS[0];
  const hairStyle = HAIR_STYLES.find((h) => h.id === look.hairStyleId) ?? HAIR_STYLES[0];
  const hairColor = HAIR_COLORS.find((c) => c.id === look.hairColorId) ?? HAIR_COLORS[0];
  const lipstick = LIPSTICK_OPTIONS.find((l) => l.id === look.lipstickId) ?? LIPSTICK_OPTIONS[0];
  const eyeshadow = EYESHADOW_OPTIONS.find((e) => e.id === look.eyeshadowId) ?? EYESHADOW_OPTIONS[0];
  const blush = BLUSH_OPTIONS.find((b) => b.id === look.blushId) ?? BLUSH_OPTIONS[0];
  const swatch = OUTFIT_COLORS.find((c) => c.id === look.outfitColorId) ?? OUTFIT_COLORS[0];

  const activeDress = FASHION_ITEMS.find((f) => f.id === look.dressId);
  const activeTop = FASHION_ITEMS.find((f) => f.id === look.topId);
  const activeSkirt = FASHION_ITEMS.find((f) => f.id === look.skirtId);
  const activeShoes = FASHION_ITEMS.find((f) => f.id === look.shoesId);
  const activeBag = look.bagId ? FASHION_ITEMS.find((f) => f.id === look.bagId) : null;

  const tiara = look.tiaraId ? ACCESSORY_ITEMS.find((a) => a.id === look.tiaraId) : null;
  const earrings = look.earringsId ? ACCESSORY_ITEMS.find((a) => a.id === look.earringsId) : null;
  const necklace = look.necklaceId ? ACCESSORY_ITEMS.find((a) => a.id === look.necklaceId) : null;
  const sunglasses = look.sunglassesId ? ACCESSORY_ITEMS.find((a) => a.id === look.sunglassesId) : null;
  const hairClip = look.hairClipId ? ACCESSORY_ITEMS.find((a) => a.id === look.hairClipId) : null;
  const bracelet = look.braceletId ? ACCESSORY_ITEMS.find((a) => a.id === look.braceletId) : null;

  const getMetalPalette = (metal?: string) => {
    switch (metal) {
      case 'rosegold':
        return { main: '#E4A096', light: '#FFE0D8', dark: '#B46862' };
      case 'gold':
        return { main: '#F5CA5C', light: '#FFF3B8', dark: '#B88320' };
      case 'pearl':
        return { main: '#FAF0F5', light: '#FFFFFF', dark: '#D4BAC7' };
      case 'pink':
        return { main: '#F472B6', light: '#FBCFE8', dark: '#BE185D' };
      case 'lavender':
        return { main: '#C084FC', light: '#F3E8FF', dark: '#7E22CE' };
      default:
        return { main: '#E2E8F0', light: '#FFFFFF', dark: '#94A3B8' };
    }
  };

  // Fabric pattern overlay fill URL
  const fabricFill =
    look.outfitPattern === 'solid'
      ? `url(#${uid}-fabric-grad)`
      : `url(#${uid}-pat-${look.outfitPattern})`;

  const viewBox = zoomMode === 'beauty' ? '72 22 216 250' : '0 0 360 660';

  return (
    <svg
      viewBox={viewBox}
      className={`select-none transition-all duration-500 ease-out ${
        pose === 'idle' ? 'animate-doll-breathe' : ''
      } ${className}`}
      role="img"
      aria-label="Styled Fashion Doll"
    >
      <defs>
        {/* 3D Sculpted Skin Gradients */}
        <radialGradient id={`${uid}-face-grad`} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor={skin.highlight} />
          <stop offset="62%" stopColor={skin.base} />
          <stop offset="100%" stopColor={skin.shadow} />
        </radialGradient>

        <linearGradient id={`${uid}-body-grad`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={skin.shadow} />
          <stop offset="28%" stopColor={skin.base} />
          <stop offset="52%" stopColor={skin.highlight} />
          <stop offset="80%" stopColor={skin.base} />
          <stop offset="100%" stopColor={skin.shadow} />
        </linearGradient>

        <linearGradient id={`${uid}-limb-grad`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={skin.shadow} />
          <stop offset="35%" stopColor={skin.highlight} />
          <stop offset="70%" stopColor={skin.base} />
          <stop offset="100%" stopColor={skin.shadow} />
        </linearGradient>

        {/* Hair Gradient */}
        <linearGradient id={`${uid}-hair-grad`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor={hairColor.highlight} />
          <stop offset="45%" stopColor={hairColor.base} />
          <stop offset="100%" stopColor={hairColor.shadow} />
        </linearGradient>

        <linearGradient id={`${uid}-hair-back`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={hairColor.base} />
          <stop offset="100%" stopColor={hairColor.shadow} />
        </linearGradient>

        {/* Eye Iris Gradient */}
        <radialGradient id={`${uid}-iris`} cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor={eyeColor.iris} />
          <stop offset="75%" stopColor={eyeColor.deep} />
          <stop offset="100%" stopColor="#140D1C" />
        </radialGradient>

        {/* Blush Radial */}
        <radialGradient id={`${uid}-blush`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={blush.color} stopOpacity={blush.opacity} />
          <stop offset="100%" stopColor={blush.color} stopOpacity="0" />
        </radialGradient>

        {/* Outfit Fabric Base Gradient */}
        <linearGradient id={`${uid}-fabric-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={swatch.secondary} />
          <stop offset="45%" stopColor={swatch.primary} />
          <stop offset="100%" stopColor={swatch.accent} />
        </linearGradient>

        <linearGradient id={`${uid}-fabric-sheen`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.16" />
        </linearGradient>

        {/* Fabric Patterns */}
        <pattern id={`${uid}-pat-shimmer`} width="28" height="28" patternUnits="userSpaceOnUse">
          <rect width="28" height="28" fill={`url(#${uid}-fabric-grad)`} />
          <circle cx="6" cy="7" r="1.4" fill="#FFFFFF" opacity="0.7" />
          <circle cx="19" cy="12" r="1.1" fill="#FFF7D6" opacity="0.85" />
          <circle cx="12" cy="22" r="1.5" fill="#FFFFFF" opacity="0.6" />
          <circle cx="24" cy="24" r="0.9" fill="#FFFFFF" opacity="0.8" />
        </pattern>

        <pattern id={`${uid}-pat-starlight`} width="36" height="36" patternUnits="userSpaceOnUse">
          <rect width="36" height="36" fill={`url(#${uid}-fabric-grad)`} />
          <path d="M10 4 L11.5 8.5 L16 10 L11.5 11.5 L10 16 L8.5 11.5 L4 10 L8.5 8.5 Z" fill="#FFF9E6" opacity="0.85" />
          <path d="M27 20 L28 23 L31 24 L28 25 L27 28 L26 25 L23 24 L26 23 Z" fill="#FFFFFF" opacity="0.7" />
          <circle cx="25" cy="8" r="1" fill="#FFFFFF" opacity="0.6" />
        </pattern>

        <pattern id={`${uid}-pat-floral`} width="34" height="34" patternUnits="userSpaceOnUse">
          <rect width="34" height="34" fill={`url(#${uid}-fabric-grad)`} />
          <g opacity="0.45">
            <circle cx="11" cy="11" r="3.4" fill="#FFFFFF" />
            <circle cx="14" cy="14" r="3" fill={swatch.secondary} />
            <circle cx="8" cy="14" r="2.8" fill="#FFFFFF" />
            <circle cx="11" cy="12" r="1.7" fill={swatch.accent} />
            <path d="M14 16 Q18 18 17 21" stroke="#A7F3D0" strokeWidth="1.4" fill="none" />
          </g>
          <g opacity="0.35" transform="translate(16, 15)">
            <circle cx="10" cy="10" r="2.6" fill="#FFFFFF" />
            <circle cx="10" cy="10" r="1.1" fill={swatch.accent} />
          </g>
        </pattern>

        <pattern id={`${uid}-pat-polka`} width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill={`url(#${uid}-fabric-grad)`} />
          <circle cx="6" cy="6" r="2.2" fill="#FFFFFF" opacity="0.62" />
          <circle cx="17" cy="17" r="2.2" fill="#FFFFFF" opacity="0.62" />
        </pattern>

        <pattern id={`${uid}-pat-tweed`} width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill={`url(#${uid}-fabric-grad)`} />
          <line x1="0" y1="6" x2="18" y2="6" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.42" />
          <line x1="0" y1="14" x2="18" y2="14" stroke={swatch.accent} strokeWidth="0.9" opacity="0.45" />
          <line x1="6" y1="0" x2="6" y2="18" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.42" />
          <line x1="14" y1="0" x2="14" y2="18" stroke={swatch.accent} strokeWidth="0.9" opacity="0.45" />
        </pattern>

        <filter id={`${uid}-soft-shadow`} x="-15%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#6B1D4A" floodOpacity="0.18" />
        </filter>
      </defs>

      {/* Floor Shadow under Doll */}
      <ellipse cx="180" cy="624" rx="68" ry="12" fill="#831843" opacity="0.18" />

      {/* ========================================== */}
      {/* LAYER 1: BACK HAIR                         */}
      {/* ========================================== */}
      <g id="hair-back">
        {hairStyle.silhouette === 'waves' && (
          <path
            d="M132 105 C106 138, 102 195, 112 252 C117 278, 106 310, 124 330 C142 308, 150 282, 152 250 L208 250 C210 282, 218 308, 236 330 C254 310, 243 278, 248 252 C258 195, 254 138, 228 105 Z"
            fill={`url(#${uid}-hair-back)`}
          />
        )}
        {hairStyle.silhouette === 'ponytail' && (
          <path
            d="M198 78 C242 74, 266 122, 256 196 C250 238, 232 282, 218 302 C214 265, 224 222, 214 176 C206 138, 194 106, 180 96 Z"
            fill={`url(#${uid}-hair-back)`}
          />
        )}
        {hairStyle.silhouette === 'curls' && (
          <path
            d="M126 102 C95 128, 92 178, 108 202 C94 226, 98 265, 122 276 C140 264, 150 235, 152 210 L208 210 C210 235, 220 264, 238 276 C262 265, 266 226, 252 202 C268 178, 265 128, 234 102 Z"
            fill={`url(#${uid}-hair-back)`}
          />
        )}
        {hairStyle.silhouette === 'bob' && (
          <path
            d="M132 106 C116 140, 114 178, 128 196 L232 196 C246 178, 244 140, 228 106 Z"
            fill={`url(#${uid}-hair-back)`}
          />
        )}
        {hairStyle.silhouette === 'updo' && (
          <g>
            <ellipse cx="180" cy="60" rx="34" ry="26" fill={`url(#${uid}-hair-back)`} />
            <path d="M148 56 Q180 40 212 56" stroke={hairColor.highlight} strokeWidth="4" fill="none" opacity="0.65" />
          </g>
        )}
        {hairStyle.silhouette === 'halfup' && (
          <path
            d="M134 102 C108 148, 104 225, 116 292 C134 302, 146 286, 152 252 L208 252 C214 286, 226 302, 244 292 C256 225, 252 148, 226 102 Z"
            fill={`url(#${uid}-hair-back)`}
          />
        )}
        {hairStyle.silhouette === 'bangs' && (
          <path
            d="M130 100 C110 155, 108 232, 122 308 L238 308 C252 232, 250 155, 230 100 Z"
            fill={`url(#${uid}-hair-back)`}
          />
        )}
      </g>

      {/* ========================================== */}
      {/* LAYER 2: BODY ANATOMY (ARMS, TORSO, LEGS)  */}
      {/* ========================================== */}
      <g id="doll-body" filter={`url(#${uid}-soft-shadow)`}>
        {/* Left Arm (gracefully posed out) */}
        <path
          d="M139 194 C122 204, 112 246, 114 288 C115 314, 106 340, 108 358 C110 368, 121 368, 123 356 C125 338, 130 315, 133 290 C135 262, 141 232, 148 212 Z"
          fill={`url(#${uid}-limb-grad)`}
        />
        {/* Right Arm (slightly bent on hip/bag) */}
        <path
          d="M221 194 C238 206, 254 242, 250 278 C247 298, 234 322, 224 334 C216 342, 208 334, 214 324 C222 312, 230 292, 231 275 C232 252, 224 226, 212 212 Z"
          fill={`url(#${uid}-limb-grad)`}
        />

        {/* Neck & Shoulders & Torso */}
        <path
          d="M167 166 L193 166 L195 186 C210 190, 223 196, 224 206 C224 225, 210 264, 206 286 C204 298, 218 320, 220 342 C220 360, 208 372, 180 372 C152 372, 140 360, 140 342 C142 320, 156 298, 154 286 C150 264, 136 225, 136 206 C137 196, 150 190, 165 186 Z"
          fill={`url(#${uid}-body-grad)`}
        />
        {/* Subtle collarbone highlight */}
        <path
          d="M153 197 Q166 202 175 198 M207 197 Q194 202 185 198"
          stroke={skin.shadow}
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
          opacity="0.45"
        />

        {/* Left Leg */}
        <path
          d="M144 358 C142 405, 147 458, 152 486 C155 504, 153 546, 157 596 C158 608, 169 608, 171 595 C175 548, 175 504, 176 482 C178 446, 179 405, 179 366 Z"
          fill={`url(#${uid}-limb-grad)`}
        />
        {/* Right Leg (gentle fashion stance) */}
        <path
          d="M181 366 C181 405, 184 448, 188 484 C190 506, 192 548, 195 595 C197 608, 208 608, 209 596 C212 546, 209 504, 212 486 C216 458, 218 405, 216 358 Z"
          fill={`url(#${uid}-limb-grad)`}
        />

        {/* Subtle knee highlights */}
        <ellipse cx="163" cy="482" rx="4" ry="5" fill={skin.highlight} opacity="0.45" />
        <ellipse cx="199" cy="482" rx="4" ry="5" fill={skin.highlight} opacity="0.45" />

        {/* Base undergarments so doll always looks tasteful */}
        <path d="M141 334 Q180 344 219 334 L217 356 Q180 374 143 356 Z" fill="#FCE7F3" />
      </g>

      {/* ========================================== */}
      {/* LAYER 3: SHOES                             */}
      {/* ========================================== */}
      <g id="doll-shoes">
        {(() => {
          const shoeSwatch = OUTFIT_COLORS.find((c) => c.id === activeShoes?.defaultColorId) ?? swatch;
          const sil = activeShoes?.silhouette ?? 'crystal_heel';

          if (sil === 'boots') {
            return (
              <g>
                <path d="M154 532 L173 532 L174 608 L153 612 C148 612, 148 602, 153 595 Z" fill={shoeSwatch.primary} stroke={shoeSwatch.accent} strokeWidth="1.2" />
                <path d="M192 532 L211 532 L213 595 C218 602, 218 612, 213 612 L192 608 Z" fill={shoeSwatch.primary} stroke={shoeSwatch.accent} strokeWidth="1.2" />
                <circle cx="163" cy="542" r="2.2" fill="#FFFFFF" />
                <circle cx="201" cy="542" r="2.2" fill="#FFFFFF" />
              </g>
            );
          }

          if (sil === 'ballet') {
            return (
              <g>
                <path d="M155 592 Q164 598 172 592 L172 612 Q161 616 151 609 Z" fill={shoeSwatch.primary} stroke={shoeSwatch.accent} strokeWidth="1.2" />
                <path d="M194 592 Q203 598 211 592 L215 609 Q205 616 194 612 Z" fill={shoeSwatch.primary} stroke={shoeSwatch.accent} strokeWidth="1.2" />
                <path d="M156 575 L170 588 M170 575 L156 588" stroke={shoeSwatch.accent} strokeWidth="1.3" opacity="0.7" />
                <path d="M195 575 L209 588 M209 575 L195 588" stroke={shoeSwatch.accent} strokeWidth="1.3" opacity="0.7" />
              </g>
            );
          }

          if (sil === 'platform') {
            return (
              <g>
                <path d="M155 588 Q164 594 172 588 L173 616 L150 616 L153 600 Z" fill={shoeSwatch.primary} stroke={shoeSwatch.accent} strokeWidth="1.2" />
                <path d="M194 588 Q203 594 211 588 L213 600 L216 616 L193 616 Z" fill={shoeSwatch.primary} stroke={shoeSwatch.accent} strokeWidth="1.2" />
                <rect x="150" y="611" width="23" height="5" rx="2" fill={shoeSwatch.accent} />
                <rect x="193" y="611" width="23" height="5" rx="2" fill={shoeSwatch.accent} />
              </g>
            );
          }

          // Crystal / Stiletto / Strappy Heels
          return (
            <g>
              <path d="M156 588 Q164 596 172 588 L173 608 Q162 616 151 612 Z" fill={shoeSwatch.primary} stroke={shoeSwatch.accent} strokeWidth="1.1" />
              <path d="M170 604 L173 618" stroke={shoeSwatch.accent} strokeWidth="2.4" strokeLinecap="round" />
              <path d="M194 588 Q202 596 210 588 L215 612 Q204 616 193 608 Z" fill={shoeSwatch.primary} stroke={shoeSwatch.accent} strokeWidth="1.1" />
              <path d="M196 604 L193 618" stroke={shoeSwatch.accent} strokeWidth="2.4" strokeLinecap="round" />
              {sil === 'crystal_heel' && (
                <>
                  <circle cx="162" cy="599" r="2.2" fill="#FFFFFF" />
                  <circle cx="204" cy="599" r="2.2" fill="#FFFFFF" />
                </>
              )}
              {sil === 'strappy' && (
                <>
                  <path d="M157 578 Q164 582 171 578 M157 584 Q164 588 171 584" stroke={shoeSwatch.accent} strokeWidth="1.5" fill="none" />
                  <path d="M195 578 Q202 582 209 578 M195 584 Q202 588 209 584" stroke={shoeSwatch.accent} strokeWidth="1.5" fill="none" />
                </>
              )}
            </g>
          );
        })()}
      </g>

      {/* ========================================== */}
      {/* LAYER 4: OUTFITS (DRESS OR SEPARATES)      */}
      {/* ========================================== */}
      <g id="doll-outfit" filter={`url(#${uid}-soft-shadow)`}>
        {look.outfitMode === 'dress' ? (
          <>
            {(() => {
              const sil = activeDress?.silhouette ?? 'ballgown';

              if (sil === 'ballgown' || sil === 'tulle_gown' || sil === 'tiered_gown') {
                return (
                  <g>
                    {/* Bodice */}
                    <path
                      d="M148 214 Q164 222 180 218 Q196 222 212 214 L205 288 Q180 296 155 288 Z"
                      fill={fabricFill}
                    />
                    {/* Flowing Gown Skirt */}
                    <path
                      d="M155 288 C118 345, 76 468, 66 598 Q180 626 294 598 C284 468, 242 345, 205 288 Z"
                      fill={fabricFill}
                    />
                    <path
                      d="M155 288 C118 345, 76 468, 66 598 Q180 626 294 598 C284 468, 242 345, 205 288 Z"
                      fill={`url(#${uid}-fabric-sheen)`}
                    />
                    {/* Skirt Pleat Lines */}
                    <path
                      d="M167 294 C150 385, 132 490, 120 604 M180 295 L180 609 M193 294 C210 385, 228 490, 240 604"
                      stroke={swatch.accent}
                      strokeWidth="1.2"
                      opacity="0.28"
                      fill="none"
                    />
                    {/* Tiered or Tulle accents */}
                    {sil === 'tiered_gown' && (
                      <>
                        <path d="M112 396 Q180 422 248 396" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.65" />
                        <path d="M88 496 Q180 526 272 496" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.65" />
                      </>
                    )}
                    {sil === 'tulle_gown' && (
                      <path
                        d="M142 292 C108 352, 82 430, 80 500 Q130 518 180 492 Q230 518 280 500 C278 430, 252 352, 218 292 Z"
                        fill="#FFFFFF"
                        opacity="0.22"
                      />
                    )}
                    {/* Waist Sash & Bow */}
                    <path d="M154 284 Q180 293 206 284 L207 294 Q180 303 153 294 Z" fill={swatch.accent} />
                    <circle cx="180" cy="291" r="4.5" fill="#FFF7ED" />
                  </g>
                );
              }

              if (sil === 'mermaid' || sil === 'cape_gown') {
                return (
                  <g>
                    {sil === 'cape_gown' && (
                      <path
                        d="M142 204 C104 265, 86 420, 96 588 L156 570 L204 570 L264 588 C274 420, 256 265, 218 204 Z"
                        fill={swatch.accent}
                        opacity="0.34"
                      />
                    )}
                    <path
                      d="M148 212 Q180 226 212 212 L205 288 C216 334, 222 395, 212 455 C224 508, 250 562, 266 602 Q180 622 94 602 C110 562, 136 508, 148 455 C138 395, 144 334, 155 288 Z"
                      fill={fabricFill}
                    />
                    <path
                      d="M148 212 Q180 226 212 212 L205 288 C216 334, 222 395, 212 455 C224 508, 250 562, 266 602 Q180 622 94 602 C110 562, 136 508, 148 455 C138 395, 144 334, 155 288 Z"
                      fill={`url(#${uid}-fabric-sheen)`}
                    />
                    <path d="M150 214 Q180 228 210 214" stroke="#FFFFFF" strokeWidth="2.5" fill="none" opacity="0.7" />
                  </g>
                );
              }

              if (sil === 'mini_flare' || sil === 'babydoll' || sil === 'sundress') {
                return (
                  <g>
                    {sil === 'sundress' && (
                      <>
                        <path d="M152 195 L154 222 M208 195 L206 222" stroke={swatch.accent} strokeWidth="3.5" strokeLinecap="round" />
                      </>
                    )}
                    {sil === 'babydoll' && (
                      <>
                        <ellipse cx="142" cy="212" rx="13" ry="11" fill={fabricFill} />
                        <ellipse cx="218" cy="212" rx="13" ry="11" fill={fabricFill} />
                      </>
                    )}
                    <path
                      d="M149 216 Q180 226 211 216 L204 286 C228 328, 246 376, 252 414 Q180 434 108 414 C114 376, 132 328, 156 286 Z"
                      fill={fabricFill}
                    />
                    <path
                      d="M149 216 Q180 226 211 216 L204 286 C228 328, 246 376, 252 414 Q180 434 108 414 C114 376, 132 328, 156 286 Z"
                      fill={`url(#${uid}-fabric-sheen)`}
                    />
                    <path d="M155 284 Q180 293 205 284" stroke={swatch.accent} strokeWidth="3.5" fill="none" />
                  </g>
                );
              }

              if (sil === 'bow_midi' || sil === 'sheath_fringe') {
                return (
                  <g>
                    <path
                      d="M148 214 Q180 225 212 214 L205 288 C218 334, 224 415, 218 478 Q180 490 142 478 C136 415, 142 334, 155 288 Z"
                      fill={fabricFill}
                    />
                    <path
                      d="M148 214 Q180 225 212 214 L205 288 C218 334, 224 415, 218 478 Q180 490 142 478 C136 415, 142 334, 155 288 Z"
                      fill={`url(#${uid}-fabric-sheen)`}
                    />
                    {sil === 'bow_midi' && (
                      <g transform="translate(180, 287)">
                        <path d="M0 0 L-16 -9 L-14 8 Z M0 0 L16 -9 L14 8 Z" fill={swatch.accent} />
                        <circle cx="0" cy="0" r="4" fill="#FFF7ED" />
                      </g>
                    )}
                    {sil === 'sheath_fringe' && (
                      <path
                        d="M144 478 L144 494 M154 480 L154 498 M166 482 L166 500 M180 483 L180 502 M194 482 L194 500 M206 480 L206 498 M216 478 L216 494"
                        stroke={swatch.secondary}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    )}
                  </g>
                );
              }

              if (sil === 'tweed_set' || sil === 'denim_chic') {
                return (
                  <g>
                    {/* Cropped Jacket/Sweater */}
                    <path
                      d="M141 200 Q180 212 219 200 L226 246 L210 250 L206 278 L154 278 L150 250 L134 246 Z"
                      fill={sil === 'denim_chic' ? '#F472B6' : fabricFill}
                    />
                    {/* Lower Skirt or Chic Trousers */}
                    {sil === 'tweed_set' ? (
                      <path
                        d="M153 288 L207 288 C222 335, 226 376, 226 404 Q180 416 134 404 C134 376, 138 335, 153 288 Z"
                        fill={fabricFill}
                      />
                    ) : (
                      <path
                        d="M152 288 L208 288 C218 338, 218 430, 214 548 L186 548 L180 390 L174 548 L146 548 C142 430, 142 338, 152 288 Z"
                        fill="#7C98CE"
                      />
                    )}
                    <line x1="180" y1="210" x2="180" y2="278" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
                    <circle cx="180" cy="228" r="2.2" fill="#FFF7ED" />
                    <circle cx="180" cy="248" r="2.2" fill="#FFF7ED" />
                    <circle cx="180" cy="268" r="2.2" fill="#FFF7ED" />
                  </g>
                );
              }

              // Jumpsuit
              return (
                <g>
                  <path
                    d="M148 212 Q180 226 212 212 L205 288 C222 340, 226 450, 222 574 L188 574 L180 388 L172 574 L138 574 C134 450, 138 340, 155 288 Z"
                    fill={fabricFill}
                  />
                  <path d="M154 285 Q180 294 206 285" stroke={swatch.accent} strokeWidth="4" fill="none" />
                </g>
              );
            })()}
          </>
        ) : (
          /* SEPARATES MODE: TOP + SKIRT */
          <>
            {/* SKIRT */}
            {(() => {
              const skirtSil = activeSkirt?.silhouette ?? 'tulle_skirt';
              if (skirtSil === 'tulle_skirt') {
                return (
                  <g>
                    <path
                      d="M153 286 L207 286 C234 345, 250 424, 254 484 Q180 508 106 484 C110 424, 126 345, 153 286 Z"
                      fill={fabricFill}
                    />
                    <path
                      d="M153 286 L207 286 C234 345, 250 424, 254 484 Q180 508 106 484 C110 424, 126 345, 153 286 Z"
                      fill={`url(#${uid}-fabric-sheen)`}
                    />
                  </g>
                );
              }
              if (skirtSil === 'pencil_skirt') {
                return (
                  <path
                    d="M153 286 L207 286 C220 330, 218 418, 210 472 Q180 482 150 472 C142 418, 140 330, 153 286 Z"
                    fill={fabricFill}
                  />
                );
              }
              // mini_pleat or aline_skirt
              return (
                <g>
                  <path
                    d="M153 286 L207 286 C226 330, 240 374, 246 408 Q180 424 114 408 C120 374, 134 330, 153 286 Z"
                    fill={fabricFill}
                  />
                  <path
                    d="M166 290 L146 410 M180 290 L180 415 M194 290 L214 410"
                    stroke={swatch.accent}
                    strokeWidth="1.3"
                    opacity="0.35"
                  />
                </g>
              );
            })()}

            {/* TOP */}
            {(() => {
              const topSil = activeTop?.silhouette ?? 'ruffle_top';
              if (topSil === 'offshoulder_top') {
                return (
                  <g>
                    <path
                      d="M135 212 Q180 226 225 212 L222 232 L207 232 L206 288 Q180 295 154 288 L153 232 L138 232 Z"
                      fill={swatch.secondary}
                      stroke={swatch.accent}
                      strokeWidth="1"
                    />
                    <path d="M180 218 L167 212 L169 224 Z M180 218 L193 212 L191 224 Z" fill={swatch.accent} />
                  </g>
                );
              }
              if (topSil === 'cardi_top') {
                return (
                  <g>
                    <path
                      d="M141 200 Q180 214 219 200 L226 244 L210 248 L206 284 L154 284 L150 248 L134 244 Z"
                      fill={swatch.secondary}
                      stroke={swatch.accent}
                      strokeWidth="1.2"
                    />
                    <line x1="180" y1="214" x2="180" y2="284" stroke={swatch.accent} strokeWidth="1.4" />
                    <circle cx="180" cy="232" r="2.2" fill="#FFFFFF" />
                    <circle cx="180" cy="252" r="2.2" fill="#FFFFFF" />
                    <circle cx="180" cy="272" r="2.2" fill="#FFFFFF" />
                  </g>
                );
              }
              // ruffle_top or corset_top
              return (
                <g>
                  <path
                    d="M148 212 Q180 224 212 212 L206 288 Q180 296 154 288 Z"
                    fill={swatch.secondary}
                    stroke={swatch.accent}
                    strokeWidth="1.2"
                  />
                  {topSil === 'ruffle_top' && (
                    <path
                      d="M146 214 Q158 228 170 218 Q180 228 190 218 Q202 228 214 214"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="3.2"
                    />
                  )}
                  {topSil === 'corset_top' && (
                    <path
                      d="M167 222 L169 284 M193 222 L191 284"
                      stroke={swatch.accent}
                      strokeWidth="1.3"
                      opacity="0.55"
                    />
                  )}
                </g>
              );
            })()}
          </>
        )}
      </g>

      {/* ========================================== */}
      {/* LAYER 5: HANDBAG & BRACELET                */}
      {/* ========================================== */}
      {bracelet && (
        <g id="doll-bracelet">
          {(() => {
            const mp = getMetalPalette(bracelet.metal);
            return (
              <g>
                <ellipse cx="116" cy="336" rx="7" ry="3.2" fill="none" stroke={mp.main} strokeWidth="3.2" />
                <ellipse cx="116" cy="341" rx="7" ry="3.2" fill="none" stroke={mp.light} strokeWidth="2.2" />
              </g>
            );
          })()}
        </g>
      )}

      {activeBag && (
        <g id="doll-handbag" filter={`url(#${uid}-soft-shadow)`}>
          {(() => {
            const bagSwatch = OUTFIT_COLORS.find((c) => c.id === activeBag.defaultColorId) ?? swatch;
            if (activeBag.silhouette === 'heart_bag') {
              return (
                <g transform="translate(96, 355)">
                  <path d="M8 -2 C8 -15, 26 -15, 26 -2" fill="none" stroke="#F8D7CE" strokeWidth="2.4" />
                  <path
                    d="M17 28 C4 18, 0 8, 6 2 C11 -3, 17 2, 17 6 C17 2, 23 -3, 28 2 C34 8, 30 18, 17 28 Z"
                    fill={bagSwatch.primary}
                    stroke={bagSwatch.accent}
                    strokeWidth="1.5"
                  />
                  <circle cx="17" cy="12" r="2.2" fill="#FFF7ED" />
                </g>
              );
            }
            if (activeBag.silhouette === 'star_clutch') {
              return (
                <g transform="translate(95, 354)">
                  <path d="M9 -2 C9 -15, 25 -15, 25 -2" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="2 2" />
                  <rect x="2" y="2" width="30" height="22" rx="5" fill={bagSwatch.primary} stroke={bagSwatch.accent} strokeWidth="1.4" />
                  <path d="M17 7 L19 12 L24 13 L19 15 L17 20 L15 15 L10 13 L15 12 Z" fill="#FFFFFF" />
                </g>
              );
            }
            // vanity_box or pearl_tote
            return (
              <g transform="translate(95, 355)">
                <path d="M8 2 C8 -12, 26 -12, 26 2" fill="none" stroke="#FFF7FA" strokeWidth="3" strokeDasharray={activeBag.silhouette === 'pearl_tote' ? '3 2' : 'none'} />
                <rect x="2" y="2" width="30" height="24" rx="6" fill={bagSwatch.primary} stroke={bagSwatch.accent} strokeWidth="1.5" />
                <path d="M2 10 Q17 17 32 10" fill="none" stroke={bagSwatch.accent} strokeWidth="1.3" />
                <circle cx="17" cy="14" r="2.5" fill="#FFF7ED" />
              </g>
            );
          })()}
        </g>
      )}

      {/* ========================================== */}
      {/* LAYER 6: NECKLACE                          */}
      {/* ========================================== */}
      {necklace && (
        <g id="doll-necklace">
          {(() => {
            const mp = getMetalPalette(necklace.metal);
            if (necklace.style === 'choker') {
              return (
                <g>
                  <path d="M166 177 Q180 183 194 177" stroke={mp.main} strokeWidth="3.5" fill="none" strokeLinecap="round" />
                  <circle cx="180" cy="182" r="2.8" fill={mp.light} stroke={mp.dark} strokeWidth="0.6" />
                </g>
              );
            }
            if (necklace.style === 'pearl_strand') {
              return (
                <g fill={mp.light} stroke={mp.dark} strokeWidth="0.4">
                  <circle cx="164" cy="184" r="2.1" />
                  <circle cx="169" cy="189" r="2.2" />
                  <circle cx="174" cy="192" r="2.4" />
                  <circle cx="180" cy="193" r="2.6" />
                  <circle cx="186" cy="192" r="2.4" />
                  <circle cx="191" cy="189" r="2.2" />
                  <circle cx="196" cy="184" r="2.1" />
                </g>
              );
            }
            if (necklace.style === 'collar') {
              return (
                <g>
                  <path d="M162 184 Q180 198 198 184" stroke={mp.main} strokeWidth="2.5" fill="none" />
                  <path d="M167 190 Q180 203 193 190" stroke={mp.light} strokeWidth="1.8" fill="none" />
                  <polygon points="180,193 183,198 180,203 177,198" fill={mp.light} stroke={mp.dark} strokeWidth="0.6" />
                </g>
              );
            }
            // heart_pendant
            return (
              <g>
                <path d="M164 183 Q180 196 196 183" stroke={mp.main} strokeWidth="1.6" fill="none" />
                <path d="M180 197 C176 193, 174 190, 176 188 C178 186, 180 188, 180 189 C180 188, 182 186, 184 188 C186 190, 184 193, 180 197 Z" fill={mp.main} stroke={mp.light} strokeWidth="0.7" />
              </g>
            );
          })()}
        </g>
      )}

      {/* ========================================== */}
      {/* LAYER 7: HEAD, EARS, MAKEUP, FACE          */}
      {/* ========================================== */}
      <g id="doll-head">
        {/* Ears */}
        <ellipse cx="143" cy="126" rx="5.5" ry="9" fill={skin.base} stroke={skin.shadow} strokeWidth="0.8" />
        <ellipse cx="217" cy="126" rx="5.5" ry="9" fill={skin.base} stroke={skin.shadow} strokeWidth="0.8" />

        {/* Earrings */}
        {earrings && (
          <g id="doll-earrings">
            {(() => {
              const mp = getMetalPalette(earrings.metal);
              if (earrings.style === 'hoops') {
                return (
                  <g fill="none" stroke={mp.main} strokeWidth="2.2">
                    <circle cx="141" cy="138" r="6" />
                    <circle cx="219" cy="138" r="6" />
                  </g>
                );
              }
              if (earrings.style === 'chandelier') {
                return (
                  <g fill={mp.light} stroke={mp.dark} strokeWidth="0.6">
                    <circle cx="142" cy="133" r="2" />
                    <polygon points="142,136 146,144 142,150 138,144" />
                    <circle cx="218" cy="133" r="2" />
                    <polygon points="218,136 222,144 218,150 214,144" />
                  </g>
                );
              }
              if (earrings.style === 'hearts') {
                return (
                  <g fill={mp.main} stroke={mp.light} strokeWidth="0.6">
                    <path d="M142 142 C138 139, 137 136, 139 134 C140 133, 142 134, 142 135 C142 134, 144 133, 145 134 C147 136, 146 139, 142 142 Z" />
                    <path d="M218 142 C214 139, 213 136, 215 134 C216 133, 218 134, 218 135 C218 134, 220 133, 221 134 C223 136, 222 139, 218 142 Z" />
                  </g>
                );
              }
              // pearl_drop
              return (
                <g fill={mp.light} stroke={mp.dark} strokeWidth="0.6">
                  <circle cx="142" cy="134" r="2.2" />
                  <circle cx="142" cy="140" r="3.4" />
                  <circle cx="218" cy="134" r="2.2" />
                  <circle cx="218" cy="140" r="3.4" />
                </g>
              );
            })()}
          </g>
        )}

        {/* Face Oval */}
        <path
          d="M144 114 C144 82, 160 66, 180 66 C200 66, 216 82, 216 114 C216 144, 198 168, 180 170 C162 168, 144 144, 144 114 Z"
          fill={`url(#${uid}-face-grad)`}
        />

        {/* Blush */}
        <ellipse cx="157" cy="133" rx="11" ry="6.5" fill={`url(#${uid}-blush)`} />
        <ellipse cx="203" cy="133" rx="11" ry="6.5" fill={`url(#${uid}-blush)`} />

        {/* Eyebrows */}
        <path
          d="M153 107 Q162 101 171 106"
          stroke={hairColor.shadow}
          strokeWidth="2.1"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={look.facePreset === 'wink' ? 'M189 104 Q198 99 207 104' : 'M189 106 Q198 101 207 107'}
          stroke={hairColor.shadow}
          strokeWidth="2.1"
          strokeLinecap="round"
          fill="none"
        />

        {/* Eyeshadow */}
        <path
          d="M153 117 Q162 107 172 116 Q162 114 153 117 Z"
          fill={eyeshadow.color}
          opacity={eyeshadow.opacity}
        />
        <path
          d="M188 116 Q198 107 207 117 Q198 114 188 116 Z"
          fill={eyeshadow.color}
          opacity={eyeshadow.opacity}
        />
        {eyeshadow.shimmer && (
          <>
            <ellipse cx="162" cy="113" rx="4" ry="1.6" fill={eyeshadow.shimmer} opacity="0.55" />
            <ellipse cx="198" cy="113" rx="4" ry="1.6" fill={eyeshadow.shimmer} opacity="0.55" />
          </>
        )}

        {/* Left Eye */}
        <g>
          <ellipse cx="162" cy="119" rx="8.5" ry="6.5" fill="#FFFFFF" />
          <circle cx="162.5" cy="119" r="4.8" fill={`url(#${uid}-iris)`} />
          <circle cx="162.5" cy="119" r="2.3" fill="#180D1F" />
          <circle cx="164" cy="117" r="1.6" fill="#FFFFFF" />
          <circle cx="160.5" cy="121" r="0.8" fill="#FFFFFF" opacity="0.85" />
          {/* Eyeliner & Lashes */}
          <path
            d="M152 118 Q162 110 172 118"
            stroke="#24132B"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M153 116 L149 112 M156 114 L154 110" stroke="#24132B" strokeWidth="1.3" strokeLinecap="round" />
        </g>

        {/* Right Eye (supports Wink preset!) */}
        {look.facePreset === 'wink' ? (
          <path
            d="M189 119 Q198 113 207 120"
            stroke="#24132B"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
        ) : (
          <g>
            <ellipse cx="198" cy="119" rx="8.5" ry="6.5" fill="#FFFFFF" />
            <circle cx="197.5" cy="119" r="4.8" fill={`url(#${uid}-iris)`} />
            <circle cx="197.5" cy="119" r="2.3" fill="#180D1F" />
            <circle cx="199" cy="117" r="1.6" fill="#FFFFFF" />
            <circle cx="195.5" cy="121" r="0.8" fill="#FFFFFF" opacity="0.85" />
            <path
              d="M188 118 Q198 110 208 118"
              stroke="#24132B"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
            <path d="M207 116 L211 112 M204 114 L206 110" stroke="#24132B" strokeWidth="1.3" strokeLinecap="round" />
          </g>
        )}

        {/* Delicate Nose */}
        <path
          d="M179 124 Q182 132 178 135 Q180 137 183 135"
          stroke={skin.shadow}
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />

        {/* Glamorous Lips */}
        <g>
          {/* Upper Cupid's Bow */}
          <path
            d="M170 147 Q175 143 180 146 Q185 143 190 147 Q180 150 170 147 Z"
            fill={lipstick.color}
            opacity={lipstick.opacity}
          />
          {/* Lower Lip */}
          <path
            d={
              look.facePreset === 'glam'
                ? 'M170 147 Q180 156 190 147 Q180 152 170 147 Z'
                : 'M170 147 Q180 158 190 147 Q180 151 170 147 Z'
            }
            fill={lipstick.color}
            opacity={lipstick.opacity}
          />
          {/* Smile Line & Teeth sparkle on Royal Smile */}
          {look.facePreset === 'royal' && (
            <path d="M173 148 Q180 151 187 148" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.9" />
          )}
          {/* Gloss Highlight */}
          <ellipse cx="180" cy="151.5" rx="3.5" ry="1.1" fill={lipstick.shimmer ?? '#FFFFFF'} opacity="0.7" />
        </g>

        {/* Starlight beauty mark / glitter highlight */}
        {look.facePreset === 'starlight' && (
          <path d="M205 130 L206 133 L209 134 L206 135 L205 138 L204 135 L201 134 L204 133 Z" fill="#FFFBEB" opacity="0.9" />
        )}
      </g>

      {/* ========================================== */}
      {/* LAYER 8: FRONT HAIR                        */}
      {/* ========================================== */}
      <g id="hair-front">
        {hairStyle.silhouette === 'bangs' ? (
          <path
            d="M138 118 C138 74, 158 60, 180 60 C202 60, 222 74, 222 118 C216 95, 200 84, 186 96 C182 90, 178 90, 174 96 C160 84, 144 95, 138 118 Z"
            fill={`url(#${uid}-hair-grad)`}
          />
        ) : hairStyle.silhouette === 'ponytail' || hairStyle.silhouette === 'updo' ? (
          <path
            d="M142 114 C142 74, 158 58, 180 58 C202 58, 218 74, 218 114 C213 86, 198 76, 180 76 C162 76, 147 86, 142 114 Z"
            fill={`url(#${uid}-hair-grad)`}
          />
        ) : (
          <path
            d="M136 124 C135 76, 156 58, 180 58 C204 58, 225 76, 224 124 C218 98, 204 82, 182 78 C166 86, 146 98, 136 124 Z"
            fill={`url(#${uid}-hair-grad)`}
          />
        )}
        {/* Hair specular sheen */}
        <path
          d="M154 74 Q180 66 206 74"
          stroke={hairColor.highlight}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.58"
        />
      </g>

      {/* ========================================== */}
      {/* LAYER 9: HAIR CLIPS & TIARA                */}
      {/* ========================================== */}
      {hairClip && (
        <g id="doll-hair-clip">
          {(() => {
            const mp = getMetalPalette(hairClip.metal);
            if (hairClip.style === 'ribbon_bow') {
              return (
                <g transform="translate(206, 77) rotate(18)">
                  <path d="M0 0 L-12 -7 L-10 7 Z M0 0 L12 -7 L10 7 Z" fill={mp.main} stroke={mp.dark} strokeWidth="0.8" />
                  <circle cx="0" cy="0" r="3" fill={mp.light} />
                </g>
              );
            }
            if (hairClip.style === 'butterflies') {
              return (
                <g transform="translate(205, 82) rotate(15)" fill={mp.main} stroke={mp.light} strokeWidth="0.7">
                  <ellipse cx="-4" cy="-3" rx="4" ry="3" />
                  <ellipse cx="4" cy="-3" rx="4" ry="3" />
                  <ellipse cx="-3" cy="3" rx="3" ry="2.2" />
                  <ellipse cx="3" cy="3" rx="3" ry="2.2" />
                </g>
              );
            }
            return (
              <g fill={mp.light} stroke={mp.dark} strokeWidth="0.6">
                <circle cx="204" cy="84" r="2.6" />
                <circle cx="210" cy="88" r="2.3" />
                <circle cx="214" cy="94" r="2" />
              </g>
            );
          })()}
        </g>
      )}

      {tiara && (
        <g id="doll-tiara">
          {(() => {
            const mp = getMetalPalette(tiara.metal);
            return (
              <g transform="translate(180, 62)">
                <path
                  d="M-26 4 Q0 -2 26 4 L22 -6 L11 -1 L0 -16 L-11 -1 L-22 -6 Z"
                  fill={mp.main}
                  stroke={mp.light}
                  strokeWidth="1.2"
                />
                <circle cx="0" cy="-16" r="2.8" fill="#FFFFFF" />
                <circle cx="-13" cy="-4" r="2" fill="#FFF1F2" />
                <circle cx="13" cy="-4" r="2" fill="#FFF1F2" />
                <circle cx="0" cy="-5" r="2.4" fill="#FBCFE8" />
              </g>
            );
          })()}
        </g>
      )}

      {/* ========================================== */}
      {/* LAYER 10: SUNGLASSES                       */}
      {/* ========================================== */}
      {sunglasses && (
        <g id="doll-sunglasses">
          {(() => {
            const mp = getMetalPalette(sunglasses.metal);
            if (sunglasses.style === 'heart_shades') {
              return (
                <g>
                  <path
                    d="M161 128 C151 122, 148 114, 154 111 C158 109, 161 112, 161 114 C161 112, 164 109, 168 111 C174 114, 171 122, 161 128 Z"
                    fill="#EC4899"
                    fillOpacity="0.68"
                    stroke={mp.light}
                    strokeWidth="1.8"
                  />
                  <path
                    d="M199 128 C189 122, 186 114, 192 111 C196 109, 199 112, 199 114 C199 112, 202 109, 206 111 C212 114, 209 122, 199 128 Z"
                    fill="#EC4899"
                    fillOpacity="0.68"
                    stroke={mp.light}
                    strokeWidth="1.8"
                  />
                  <line x1="172" y1="115" x2="188" y2="115" stroke={mp.light} strokeWidth="1.8" />
                </g>
              );
            }
            if (sunglasses.style === 'shield') {
              return (
                <g>
                  <path
                    d="M146 112 L214 112 L211 126 Q197 130 185 123 L175 123 Q163 130 149 126 Z"
                    fill={mp.main}
                    fillOpacity="0.62"
                    stroke={mp.light}
                    strokeWidth="1.8"
                  />
                </g>
              );
            }
            // cateye or round_glam
            return (
              <g>
                <ellipse
                  cx="161"
                  cy="119"
                  rx="12"
                  ry="8"
                  fill={mp.dark}
                  fillOpacity="0.62"
                  stroke={mp.light}
                  strokeWidth="2"
                />
                <ellipse
                  cx="199"
                  cy="119"
                  rx="12"
                  ry="8"
                  fill={mp.dark}
                  fillOpacity="0.62"
                  stroke={mp.light}
                  strokeWidth="2"
                />
                <line x1="173" y1="117" x2="187" y2="117" stroke={mp.light} strokeWidth="2" />
              </g>
            );
          })()}
        </g>
      )}
    </svg>
  );
};
