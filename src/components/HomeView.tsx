import React, { useEffect } from 'react';
import { Crown, Heart, Play, Sparkles } from 'lucide-react';
import { BACKDROP_IMAGES } from '../data/catalog';
import type { DollLookState, PlayerProfile } from '../types/game';
import { FashionDoll } from './FashionDoll';
import { SceneBackdrop } from './SceneBackdrop';
import { SparkleLayer } from './SparkleLayer';

interface HomeViewProps {
  look: DollLookState;
  profile: PlayerProfile;
  onPlayNow: () => void;
  onOpenWardrobe: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  look,
  profile,
  onPlayNow,
  onOpenWardrobe,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const activeTag = document.activeElement?.tagName;
        if (activeTag !== 'BUTTON' && activeTag !== 'INPUT') {
          e.preventDefault();
          onPlayNow();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onPlayNow]);

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-pink-950 text-white">
      <SceneBackdrop
        src={BACKDROP_IMAGES.castle}
        alt="Fairytale pink castle kingdom at twilight"
        overlayClassName="bg-gradient-to-r from-[#2D0E29]/85 via-[#3B1336]/55 to-[#2A0E2B]/45"
        fallbackGradient="from-pink-900 via-fuchsia-900 to-purple-950"
      />
      <SparkleLayer showPetals density="festive" />

      {/* Top minimal unboxed status bar */}
      <header className="relative z-10 flex items-center justify-between px-6 pt-5 md:px-12 md:pt-7">
        <div className="flex items-center gap-2.5 text-sm font-medium text-pink-100/90">
          <Crown className="h-4 w-4 text-amber-300" />
          <span>{profile.name}</span>
          <span aria-hidden="true" className="text-pink-300/60">·</span>
          <span className="tabular-nums">{profile.stars} Stars</span>
        </div>

        <button
          onClick={onOpenWardrobe}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-300 whitespace-nowrap"
        >
          <Heart className="h-4 w-4 text-pink-300" />
          <span>My Wardrobe</span>
        </button>
      </header>

      {/* Center Hero Split */}
      <main className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-8 px-6 py-8 md:px-12 lg:grid-cols-12">
        {/* Left Title Lockup & CTAs */}
        <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
          {/* Bespoke SVG Ornate Crest & Title Lockup */}
          <div className="mb-3 flex items-center gap-3 text-pink-200">
            <svg viewBox="0 0 120 22" className="h-5 w-28 text-rose-200" aria-hidden="true">
              <path d="M4 11 H44 M76 11 H116" stroke="currentColor" strokeWidth="1" opacity="0.65" />
              <path
                d="M60 2 L63 8.5 L70 11 L63 13.5 L60 20 L57 13.5 L50 11 L57 8.5 Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <h1
            className="font-display text-balance text-5xl font-bold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(236,72,153,0.45)] sm:text-6xl lg:text-7xl"
            style={{ lineHeight: 1.05 }}
          >
            <span className="block bg-gradient-to-r from-white via-pink-100 to-rose-200 bg-clip-text text-transparent">
              BARBIE
            </span>
            <span className="mt-1 block bg-gradient-to-r from-pink-300 via-rose-200 to-amber-100 bg-clip-text text-transparent">
              DREAM STUDIO
            </span>
          </h1>

          <p className="mt-4 max-w-lg font-display text-xl italic text-pink-100/95 sm:text-2xl">
            Your Style. Your Sparkle. Your Dream.
          </p>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-pink-100/80 sm:text-base">
            Create breathtaking couture outfits, customize glamorous beauty looks, decorate your royal Dream House, and walk the spotlight runway.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <button
              onClick={onPlayNow}
              className="group relative inline-flex min-h-[54px] items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 px-8 py-3.5 text-base font-bold tracking-wide text-white shadow-[0_12px_32px_rgba(236,72,153,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(236,72,153,0.7)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="animate-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
              />
              <Play className="h-5 w-5 fill-current" />
              <span>PLAY NOW</span>
            </button>

            <button
              onClick={onOpenWardrobe}
              className="inline-flex min-h-[54px] items-center gap-2.5 rounded-2xl border border-pink-200/40 bg-white/15 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-md transition-all duration-200 hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-200 whitespace-nowrap"
            >
              <Sparkles className="h-4 w-4 text-amber-200" />
              <span>My Wardrobe</span>
            </button>
          </div>

          {/* Single flat control hint */}
          <p className="mt-5 text-xs text-pink-200/75">
            Click PLAY NOW or press Enter · {profile.savedOutfits.length} Saved Looks · {profile.unlockedAchievements.length} Achievements
          </p>
        </div>

        {/* Right Hero Centerpiece: Live Styled Fashion Doll */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <div className="relative flex h-[400px] w-full max-w-[340px] items-end justify-center sm:h-[480px]">
            {/* Ambient Glow Halo behind Doll */}
            <div
              aria-hidden="true"
              className="absolute inset-x-8 top-8 bottom-12 rounded-full bg-gradient-to-b from-pink-300/35 via-rose-200/20 to-purple-400/25 blur-2xl"
            />
            {/* Rose Gold Pedestal */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 h-10 w-56 rounded-[100%] border border-rose-200/50 bg-gradient-to-r from-rose-300/40 via-pink-100/50 to-rose-300/40 shadow-[0_8px_32px_rgba(244,114,182,0.45)] backdrop-blur-sm"
            />
            <FashionDoll
              look={look}
              className="relative z-10 h-full w-auto drop-shadow-[0_14px_28px_rgba(45,10,36,0.5)]"
            />
          </div>
        </div>
      </main>

      <div className="h-4" />
    </div>
  );
};
