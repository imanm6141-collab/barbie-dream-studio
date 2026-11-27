import React, { useEffect, useState } from 'react';
import { Award, Camera, Play, RotateCcw, Shirt, Sparkles, Star } from 'lucide-react';
import { BACKDROP_IMAGES, RUNWAY_THEMES, calculateStyleScore } from '../data/catalog';
import type { DollLookState, RunwayTheme } from '../types/game';
import { soundEngine } from '../utils/sound';
import { FashionDoll } from './FashionDoll';
import { SceneBackdrop } from './SceneBackdrop';
import { SparkleLayer } from './SparkleLayer';

interface RunwayViewProps {
  look: DollLookState;
  onCompleteRunway: (score: number, stars: number, theme: RunwayTheme) => void;
  onEditInStudio: () => void;
}

type RunwayPhase = 'SELECT' | 'WALKING' | 'RESULT';

export const RunwayView: React.FC<RunwayViewProps> = ({
  look,
  onCompleteRunway,
  onEditInStudio,
}) => {
  const [selectedTheme, setSelectedTheme] = useState<RunwayTheme>(RUNWAY_THEMES[0]);
  const [phase, setPhase] = useState<RunwayPhase>('SELECT');
  const [flashCount, setFlashCount] = useState(0);
  const [result, setResult] = useState<{ score: number; stars: number; feedback: string } | null>(null);

  useEffect(() => {
    if (phase !== 'WALKING') return;

    const shutterTimer1 = setTimeout(() => {
      setFlashCount((c) => c + 1);
      soundEngine.playShutter();
    }, 650);

    const shutterTimer2 = setTimeout(() => {
      setFlashCount((c) => c + 1);
      soundEngine.playShutter();
    }, 1500);

    const finishTimer = setTimeout(() => {
      const evalResult = calculateStyleScore(look, selectedTheme);
      setResult(evalResult);
      setPhase('RESULT');
      soundEngine.playRunwayFanfare();
      onCompleteRunway(evalResult.score, evalResult.stars, selectedTheme);
    }, 2700);

    return () => {
      clearTimeout(shutterTimer1);
      clearTimeout(shutterTimer2);
      clearTimeout(finishTimer);
    };
  }, [phase, look, selectedTheme, onCompleteRunway]);

  const startWalk = () => {
    soundEngine.playSparkle();
    setResult(null);
    setFlashCount(0);
    setPhase('WALKING');
  };

  return (
    <div className="mx-auto grid w-full max-w-[1380px] flex-1 grid-cols-1 gap-5 px-4 py-4 md:px-6 lg:grid-cols-12 lg:py-5">
      {/* LEFT / CENTER: RUNWAY STAGE (8 cols) */}
      <section className="relative flex min-h-[480px] flex-col justify-between overflow-hidden rounded-3xl border border-pink-200/80 bg-pink-950 text-white shadow-[0_16px_42px_rgba(236,72,153,0.22)] lg:col-span-8 lg:min-h-[620px]">
        <SceneBackdrop
          src={BACKDROP_IMAGES.runway}
          alt="Glamorous pink and rose gold fashion runway"
          overlayClassName={`bg-gradient-to-b ${selectedTheme.curtainTint}`}
          fallbackGradient="from-pink-900 via-rose-900 to-purple-950"
        />
        <SparkleLayer showPetals={phase !== 'SELECT'} density={phase === 'SELECT' ? 'subtle' : 'festive'} />

        {/* Spotlight beams during walk */}
        {phase !== 'SELECT' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,245,250,0.28)_0%,rgba(236,72,153,0.08)_45%,transparent_72%)]"
          />
        )}

        {/* Camera flash pulse */}
        {phase === 'WALKING' && flashCount > 0 && (
          <div
            key={flashCount}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-white/25 transition-opacity duration-300"
          />
        )}

        {/* Stage Header */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 bg-gradient-to-b from-pink-950/70 to-transparent px-6 pt-5 pb-6">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">{selectedTheme.name}</h2>
            <p className="text-xs text-pink-100/85">{selectedTheme.subtitle}</p>
          </div>
          {phase === 'WALKING' && (
            <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-200">
              <Camera className="h-4 w-4" />
              <span>Runway Spotlight Live</span>
            </div>
          )}
        </div>

        {/* Runway Doll Showcase */}
        <div className="relative z-10 flex flex-1 items-end justify-center pb-6">
          <div
            className={`h-[340px] sm:h-[420px] ${
              phase === 'WALKING' ? 'animate-runway-walk' : ''
            }`}
          >
            <FashionDoll
              look={look}
              pose={phase === 'WALKING' ? 'runway' : 'idle'}
              className="h-full w-auto drop-shadow-[0_18px_32px_rgba(45,10,36,0.65)]"
            />
          </div>
        </div>

        {/* Result Card Overlay (Non-blocking bottom banner so doll stays visible) */}
        {phase === 'RESULT' && result && (
          <div className="relative z-20 mx-4 mb-4 rounded-2xl border border-white/30 bg-[#3B1033]/88 p-5 backdrop-blur-md shadow-2xl sm:mx-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-amber-300" />
                  <span className="font-display text-xl font-semibold text-white">
                    Style Score: <span className="tabular-nums text-pink-300">{result.score}/100</span>
                  </span>
                </div>
                <p className="mt-1 text-sm text-pink-100/90">{result.feedback}</p>
              </div>

              <div className="flex flex-col items-start sm:items-end">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`h-6 w-6 ${
                        n <= result.stars ? 'fill-amber-300 text-amber-300' : 'text-white/25'
                      }`}
                    />
                  ))}
                </div>
                <span className="mt-1 text-xs font-medium text-amber-200 tabular-nums">
                  +{result.stars * 5} Bonus Stars Earned
                </span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* RIGHT: RUNWAY THEME & CONTROLS (4 cols) */}
      <aside className="flex flex-col justify-between gap-5 rounded-3xl border border-pink-200/80 bg-white/92 p-5 shadow-[0_14px_40px_rgba(236,72,153,0.1)] backdrop-blur-md lg:col-span-4">
        <div>
          <h3 className="font-display text-2xl font-semibold text-pink-950">Fashion Runway</h3>
          <p className="mt-1 text-sm text-pink-900/70">
            Choose a themed fashion show and showcase your look under the spotlights.
          </p>

          <div className="mt-4 flex flex-col gap-2.5">
            {RUNWAY_THEMES.map((theme) => {
              const active = selectedTheme.id === theme.id;
              return (
                <button
                  key={theme.id}
                  disabled={phase === 'WALKING'}
                  onClick={() => {
                    soundEngine.playTap();
                    setSelectedTheme(theme);
                    if (phase === 'RESULT') setPhase('SELECT');
                  }}
                  className={`flex min-h-[76px] flex-col justify-center rounded-2xl border p-3.5 text-left transition-all ${
                    active
                      ? 'border-pink-500 bg-pink-50/90 ring-2 ring-pink-200'
                      : 'border-pink-100 bg-white hover:border-pink-300'
                  } disabled:opacity-60`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-pink-950">{theme.name}</span>
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: theme.accentColor }}
                    />
                  </div>
                  <span className="mt-1 text-xs text-pink-900/65">{theme.subtitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            disabled={phase === 'WALKING'}
            onClick={startWalk}
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 px-6 py-3 text-base font-bold text-white shadow-lg transition-all hover:brightness-105 disabled:opacity-60"
          >
            {phase === 'WALKING' ? (
              <>
                <Sparkles className="h-5 w-5 animate-spin" />
                <span>Walking the Runway...</span>
              </>
            ) : phase === 'RESULT' ? (
              <>
                <RotateCcw className="h-5 w-5" />
                <span>Walk Again</span>
              </>
            ) : (
              <>
                <Play className="h-5 w-5 fill-current" />
                <span>Walk the Runway</span>
              </>
            )}
          </button>

          <button
            disabled={phase === 'WALKING'}
            onClick={onEditInStudio}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl border border-pink-200 bg-white px-5 py-2.5 text-sm font-semibold text-pink-900 transition-colors hover:bg-pink-50 disabled:opacity-60"
          >
            <Shirt className="h-4 w-4 text-pink-600" />
            <span>Edit Look in Studio</span>
          </button>
        </div>
      </aside>
    </div>
  );
};
