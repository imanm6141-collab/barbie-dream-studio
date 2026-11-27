import React, { useState } from 'react';
import { Award, Check, CheckCircle2, Lock, Sparkles, Star, Trash2, User } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/catalog';
import type { DollLookState, PlayerProfile, SavedOutfit } from '../types/game';
import { FashionDoll } from './FashionDoll';

interface CollectionViewProps {
  profile: PlayerProfile;
  currentLook: DollLookState;
  onWearOutfit: (outfit: SavedOutfit) => void;
  onDeleteOutfit: (id: string) => void;
  onUpdatePlayerName: (name: string) => void;
  onGoToStudio: () => void;
}

export const CollectionView: React.FC<CollectionViewProps> = ({
  profile,
  onWearOutfit,
  onDeleteOutfit,
  onUpdatePlayerName,
  onGoToStudio,
}) => {
  const [nameInput, setNameInput] = useState(profile.name);
  const [nameSaved, setNameSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'wardrobe' | 'achievements'>('wardrobe');

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim() || 'Princess Stylist';
    onUpdatePlayerName(cleaned);
    setNameSaved(true);
    setTimeout(() => setNameSaved(false), 2200);
  };

  return (
    <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col gap-6 px-4 py-5 md:px-6">
      {/* Player Profile Header Card */}
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-pink-200/80 bg-white/92 p-5 shadow-[0_12px_36px_rgba(236,72,153,0.1)] backdrop-blur-md md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-rose-400 text-white shadow-md">
            <User className="h-7 w-7" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-pink-950">{profile.name}</h2>
            <p className="text-sm text-pink-900/70 tabular-nums">
              {profile.stars} Stars · {profile.savedOutfits.length} Saved Looks · {profile.unlockedAchievements.length}/{ACHIEVEMENTS.length} Achievements
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveName} className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            maxLength={26}
            aria-label="Stylist Name"
            placeholder="Your Stylist Name"
            className="min-h-[44px] rounded-xl border border-pink-200 bg-pink-50/40 px-3.5 py-2 text-sm text-pink-950 focus:border-pink-500 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-pink-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-pink-700"
          >
            {nameSaved ? <Check className="h-4 w-4" /> : null}
            <span>{nameSaved ? 'Updated' : 'Save Name'}</span>
          </button>
        </form>
      </section>

      {/* Section Switcher */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setActiveTab('wardrobe')}
          className={`min-h-[44px] rounded-xl px-5 py-2 text-sm font-semibold transition-all ${
            activeTab === 'wardrobe'
              ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-sm'
              : 'border border-pink-200 bg-white text-pink-900 hover:bg-pink-50'
          }`}
        >
          My Wardrobe ({profile.savedOutfits.length})
        </button>
        <button
          onClick={() => setActiveTab('achievements')}
          className={`min-h-[44px] rounded-xl px-5 py-2 text-sm font-semibold transition-all ${
            activeTab === 'achievements'
              ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-sm'
              : 'border border-pink-200 bg-white text-pink-900 hover:bg-pink-50'
          }`}
        >
          Rewards &amp; Achievements ({profile.unlockedAchievements.length}/{ACHIEVEMENTS.length})
        </button>
      </div>

      {/* SAVED OUTFITS GRID */}
      {activeTab === 'wardrobe' && (
        <section>
          {profile.savedOutfits.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-pink-200 bg-white/85 p-12 text-center">
              <Sparkles className="h-10 w-10 text-pink-400" />
              <h3 className="mt-3 font-display text-2xl font-semibold text-pink-950">
                Your Wardrobe Is Ready
              </h3>
              <p className="mt-1 max-w-md text-sm text-pink-900/70">
                Style your doll in the Fashion Studio and save your favorite outfits here anytime.
              </p>
              <button
                onClick={onGoToStudio}
                className="mt-5 min-h-[46px] rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-2.5 text-sm font-semibold text-white shadow-md"
              >
                Open Fashion Studio
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {profile.savedOutfits.map((outfit) => (
                <article
                  key={outfit.id}
                  className="flex flex-col justify-between rounded-3xl border border-pink-200/80 bg-white/95 p-4 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-pink-950">
                          {outfit.name}
                        </h3>
                        <p className="text-xs text-pink-900/60 tabular-nums">
                          Score {outfit.styleScore}/100 · {outfit.starRating} Stars
                        </p>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`h-3.5 w-3.5 ${
                              n <= outfit.starRating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-pink-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="mt-3 flex h-56 items-center justify-center rounded-2xl bg-gradient-to-b from-pink-50 to-rose-100/70 p-2">
                      <FashionDoll look={outfit.look} className="h-full w-auto" />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <button
                      onClick={() => onWearOutfit(outfit)}
                      className="min-h-[42px] flex-1 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 px-3 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:brightness-105"
                    >
                      Wear Look
                    </button>
                    <button
                      onClick={() => onDeleteOutfit(outfit.id)}
                      aria-label={`Delete ${outfit.name}`}
                      className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl border border-pink-200 text-pink-700 transition-colors hover:bg-pink-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ACHIEVEMENTS GRID */}
      {activeTab === 'achievements' && (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = profile.unlockedAchievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`flex items-start gap-4 rounded-3xl border p-5 transition-all ${
                  unlocked
                    ? 'border-pink-300 bg-gradient-to-br from-white to-pink-50/90 shadow-sm'
                    : 'border-pink-100 bg-white/75 opacity-80'
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                    unlocked
                      ? 'bg-gradient-to-br from-amber-400 to-pink-500 text-white shadow-sm'
                      : 'bg-pink-100 text-pink-400'
                  }`}
                >
                  {unlocked ? <CheckCircle2 className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold text-pink-950">{ach.title}</h4>
                    <span className="flex items-center gap-1 text-xs font-semibold text-amber-600 tabular-nums">
                      <Award className="h-3.5 w-3.5" />+{ach.starsReward}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-pink-900/70">{ach.description}</p>
                </div>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
};
