import React, { useCallback, useEffect, useState } from 'react';
import {
  Award,
  Crown,
  Heart,
  Home,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CollectionView } from './components/CollectionView';
import { DreamHouseView } from './components/DreamHouseView';
import { HomeView } from './components/HomeView';
import { RunwayView } from './components/RunwayView';
import { SparkleLayer } from './components/SparkleLayer';
import { StudioView } from './components/StudioView';
import {
  ACCESSORY_ITEMS,
  ACHIEVEMENTS,
  BLUSH_OPTIONS,
  DEFAULT_DOLL_LOOK,
  DEFAULT_DREAM_HOUSE_DECOR,
  DEFAULT_PLAYER_PROFILE,
  EYE_COLORS,
  EYESHADOW_OPTIONS,
  FABRIC_PATTERNS,
  FASHION_ITEMS,
  HAIR_COLORS,
  HAIR_STYLES,
  LIPSTICK_OPTIONS,
  OUTFIT_COLORS,
  SKIN_TONES,
  calculateStyleScore,
} from './data/catalog';
import type {
  DollLookState,
  DreamHouseRoomId,
  FacePreset,
  GameScreen,
  PlayerProfile,
  RoomDecorState,
  RunwayTheme,
  SavedOutfit,
} from './types/game';
import { soundEngine } from './utils/sound';

const STORAGE_LOOK_KEY = 'bds_current_look_v1';
const STORAGE_PROFILE_KEY = 'bds_player_profile_v1';

function loadLook(): DollLookState {
  try {
    const raw = localStorage.getItem(STORAGE_LOOK_KEY);
    if (raw) {
      return { ...DEFAULT_DOLL_LOOK, ...JSON.parse(raw) };
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_DOLL_LOOK;
}

function loadProfile(): PlayerProfile {
  try {
    const raw = localStorage.getItem(STORAGE_PROFILE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PlayerProfile>;
      return {
        ...DEFAULT_PLAYER_PROFILE,
        ...parsed,
        dreamHouseDecor: {
          ...DEFAULT_DREAM_HOUSE_DECOR,
          ...(parsed.dreamHouseDecor ?? {}),
        },
      };
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_PLAYER_PROFILE;
}

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('HOME');
  const [look, setLook] = useState<DollLookState>(loadLook);
  const [profile, setProfile] = useState<PlayerProfile>(loadProfile);
  const [muted, setMuted] = useState<boolean>(() => soundEngine.isMuted());
  const [salonTouchCount, setSalonTouchCount] = useState(0);
  const [toast, setToast] = useState<{ title: string; subtitle: string } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LOOK_KEY, JSON.stringify(look));
    } catch {
      // ignore storage errors
    }
  }, [look]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // ignore storage errors
    }
  }, [profile]);

  const showToast = useCallback((title: string, subtitle: string) => {
    setToast({ title, subtitle });
    setTimeout(() => {
      setToast((prev) => (prev?.title === title ? null : prev));
    }, 3600);
  }, []);

  const unlockAchievement = useCallback(
    (achievementId: string) => {
      const def = ACHIEVEMENTS.find((a) => a.id === achievementId);
      if (!def) return;
      setProfile((prev) => {
        if (prev.unlockedAchievements.includes(achievementId)) return prev;
        soundEngine.playSparkle();
        showToast(`Achievement: ${def.title}`, `+${def.starsReward} Stars Earned`);
        return {
          ...prev,
          stars: prev.stars + def.starsReward,
          unlockedAchievements: [...prev.unlockedAchievements, achievementId],
        };
      });
    },
    [showToast]
  );

  // Check Crown Royalty achievement whenever look updates
  useEffect(() => {
    if (look.tiaraId && look.necklaceId && look.earringsId && look.bagId) {
      unlockAchievement('crown_royalty');
    }
  }, [look.tiaraId, look.necklaceId, look.earringsId, look.bagId, unlockAchievement]);

  const handleUpdateLook = (
    patch: Partial<DollLookState>,
    feedbackType: 'tap' | 'sparkle' = 'tap'
  ) => {
    if (feedbackType === 'sparkle') {
      soundEngine.playSparkle();
    } else {
      soundEngine.playTap();
    }

    if (
      patch.hairStyleId !== undefined ||
      patch.hairColorId !== undefined ||
      patch.lipstickId !== undefined ||
      patch.eyeshadowId !== undefined ||
      patch.blushId !== undefined
    ) {
      setSalonTouchCount((c) => {
        const next = c + 1;
        if (next >= 4) unlockAchievement('salon_artist');
        return next;
      });
    }

    setLook((prev) => ({ ...prev, ...patch }));
  };

  const handleRandomize = () => {
    soundEngine.playSparkle();
    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    const dresses = FASHION_ITEMS.filter(
      (i) => i.category === 'gowns' || i.category === 'party' || i.category === 'casual'
    );
    const shoes = FASHION_ITEMS.filter((i) => i.category === 'shoes');
    const bags = FASHION_ITEMS.filter((i) => i.category === 'bags');
    const tiaras = ACCESSORY_ITEMS.filter((a) => a.category === 'tiaras');
    const earrings = ACCESSORY_ITEMS.filter((a) => a.category === 'earrings');
    const necklaces = ACCESSORY_ITEMS.filter((a) => a.category === 'necklaces');
    const bracelets = ACCESSORY_ITEMS.filter((a) => a.category === 'bracelets');
    const presets: FacePreset[] = ['royal', 'glam', 'wink', 'starlight'];

    const chosenDress = pick(dresses);

    setLook((prev) => ({
      ...prev,
      skinToneId: prev.skinToneId,
      facePreset: pick(presets),
      eyeColorId: pick(EYE_COLORS).id,
      hairStyleId: pick(HAIR_STYLES).id,
      hairColorId: pick(HAIR_COLORS).id,
      lipstickId: pick(LIPSTICK_OPTIONS).id,
      eyeshadowId: pick(EYESHADOW_OPTIONS).id,
      blushId: pick(BLUSH_OPTIONS).id,
      outfitMode: 'dress',
      dressId: chosenDress.id,
      outfitColorId: pick(OUTFIT_COLORS).id,
      outfitPattern: pick(FABRIC_PATTERNS).id,
      shoesId: pick(shoes).id,
      bagId: Math.random() > 0.25 ? pick(bags).id : null,
      tiaraId: Math.random() > 0.3 ? pick(tiaras).id : null,
      earringsId: Math.random() > 0.2 ? pick(earrings).id : null,
      necklaceId: Math.random() > 0.25 ? pick(necklaces).id : null,
      sunglassesId: null,
      hairClipId: null,
      braceletId: Math.random() > 0.35 ? pick(bracelets).id : null,
    }));
  };

  const handleResetLook = () => {
    soundEngine.playTap();
    setLook(DEFAULT_DOLL_LOOK);
  };

  const handleSaveOutfit = (name: string) => {
    soundEngine.playSparkle();
    const evalRes = calculateStyleScore(look);
    const newOutfit: SavedOutfit = {
      id: `look_${Date.now()}`,
      name,
      createdAt: new Date().toISOString(),
      look: { ...look },
      styleScore: evalRes.score,
      starRating: evalRes.stars,
    };

    setProfile((prev) => {
      const nextOutfits = [newOutfit, ...prev.savedOutfits];
      return {
        ...prev,
        stars: prev.stars + 10,
        savedOutfits: nextOutfits,
      };
    });

    unlockAchievement('first_look');
    if (profile.savedOutfits.length + 1 >= 3) {
      unlockAchievement('wardrobe_collector');
    }
  };

  const handleWearOutfit = (outfit: SavedOutfit) => {
    soundEngine.playSparkle();
    setLook(outfit.look);
    setScreen('STUDIO');
  };

  const handleDeleteOutfit = (id: string) => {
    soundEngine.playTap();
    setProfile((prev) => ({
      ...prev,
      savedOutfits: prev.savedOutfits.filter((o) => o.id !== id),
    }));
  };

  const handleUpdateRoomDecor = (room: DreamHouseRoomId, patch: Partial<RoomDecorState>) => {
    soundEngine.playTap();
    setProfile((prev) => {
      const nextChanges = prev.decorChanges + 1;
      if (nextChanges >= 4) {
        setTimeout(() => unlockAchievement('interior_designer'), 120);
      }
      return {
        ...prev,
        decorChanges: nextChanges,
        dreamHouseDecor: {
          ...prev.dreamHouseDecor,
          [room]: {
            ...prev.dreamHouseDecor[room],
            ...patch,
          },
        },
      };
    });
  };

  const handleCompleteRunway = useCallback(
    (score: number, stars: number, _theme: RunwayTheme) => {
      setProfile((prev) => ({
        ...prev,
        stars: prev.stars + stars * 5,
        runwayCount: prev.runwayCount + 1,
        runwayHighScore: Math.max(prev.runwayHighScore, score),
      }));
      unlockAchievement('runway_debut');
      if (score >= 90 && stars >= 5) {
        unlockAchievement('five_star_icon');
      }
    },
    [unlockAchievement]
  );

  const handleUpdatePlayerName = (name: string) => {
    soundEngine.playTap();
    setProfile((prev) => ({ ...prev, name }));
  };

  const handleToggleMute = () => {
    setMuted(soundEngine.toggleMute());
  };

  // Show Full-Viewport Title Screen when screen === 'HOME'
  if (screen === 'HOME') {
    return (
      <>
        <HomeView
          look={look}
          profile={profile}
          onPlayNow={() => {
            soundEngine.playSparkle();
            setScreen('STUDIO');
          }}
          onOpenWardrobe={() => {
            soundEngine.playTap();
            setScreen('COLLECTION');
          }}
        />
      </>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-gradient-to-br from-[#FFF4FA] via-[#FFEBF4] to-[#F5ECFF] text-[#3B1733]">
      {/* Subtle Ambient Background Sparkles */}
      <SparkleLayer density="subtle" />

      {/* Compact Single-Row Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-pink-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 py-2.5 md:px-6">
          {/* Zone 1: Brand Title */}
          <button
            onClick={() => {
              soundEngine.playTap();
              setScreen('HOME');
            }}
            className="font-display text-lg font-bold tracking-tight text-pink-900 transition-colors hover:text-pink-600 whitespace-nowrap shrink-0 sm:text-xl"
          >
            BARBIE DREAM STUDIO
          </button>

          {/* Zone 2: Primary Mode Navigation */}
          <nav className="hidden items-center gap-1.5 md:flex">
            {[
              { id: 'STUDIO' as GameScreen, label: 'Style Studio', icon: Sparkles },
              { id: 'DREAM_HOUSE' as GameScreen, label: 'Dream House', icon: Home },
              { id: 'RUNWAY' as GameScreen, label: 'Runway', icon: Crown },
              { id: 'COLLECTION' as GameScreen, label: 'Wardrobe', icon: Heart },
            ].map((item) => {
              const Icon = item.icon;
              const active = screen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    soundEngine.playTap();
                    setScreen(item.id);
                  }}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-pink-100 text-pink-900'
                      : 'text-pink-900/70 hover:bg-pink-50 hover:text-pink-900'
                  }`}
                >
                  <Icon className="h-4 w-4 text-pink-600" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Stars & Audio Mute */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => {
                soundEngine.playTap();
                setScreen('COLLECTION');
              }}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 transition-colors hover:bg-amber-100 tabular-nums whitespace-nowrap"
              title="View Stars & Achievements"
            >
              <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
              <span>{profile.stars}</span>
            </button>

            <button
              onClick={handleToggleMute}
              aria-label={muted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl border border-pink-200 bg-white text-pink-800 transition-colors hover:bg-pink-50"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Compact Sub-Nav */}
        <nav className="flex items-center justify-around border-t border-pink-100 bg-white/95 px-2 py-1 md:hidden">
          {[
            { id: 'STUDIO' as GameScreen, label: 'Studio', icon: Sparkles },
            { id: 'DREAM_HOUSE' as GameScreen, label: 'House', icon: Home },
            { id: 'RUNWAY' as GameScreen, label: 'Runway', icon: Crown },
            { id: 'COLLECTION' as GameScreen, label: 'Wardrobe', icon: Heart },
          ].map((item) => {
            const Icon = item.icon;
            const active = screen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  soundEngine.playTap();
                  setScreen(item.id);
                }}
                className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${
                  active ? 'bg-pink-100 text-pink-900' : 'text-pink-900/70'
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-pink-600" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Active Game View */}
      <main className="relative z-10 flex flex-1 flex-col">
        {screen === 'STUDIO' && (
          <StudioView
            look={look}
            onUpdateLook={handleUpdateLook}
            onRandomize={handleRandomize}
            onResetLook={handleResetLook}
            onSaveOutfit={handleSaveOutfit}
            onGoToRunway={() => {
              soundEngine.playSparkle();
              setScreen('RUNWAY');
            }}
          />
        )}

        {screen === 'DREAM_HOUSE' && (
          <DreamHouseView
            look={look}
            decor={profile.dreamHouseDecor}
            onUpdateRoomDecor={handleUpdateRoomDecor}
          />
        )}

        {screen === 'RUNWAY' && (
          <RunwayView
            look={look}
            onCompleteRunway={handleCompleteRunway}
            onEditInStudio={() => {
              soundEngine.playTap();
              setScreen('STUDIO');
            }}
          />
        )}

        {screen === 'COLLECTION' && (
          <CollectionView
            profile={profile}
            currentLook={look}
            onWearOutfit={handleWearOutfit}
            onDeleteOutfit={handleDeleteOutfit}
            onUpdatePlayerName={handleUpdatePlayerName}
            onGoToStudio={() => {
              soundEngine.playTap();
              setScreen('STUDIO');
            }}
          />
        )}
      </main>

      {/* Achievement Unlock Toast */}
      {toast && (
        <div className="fixed right-4 bottom-5 z-50 flex items-center gap-3 rounded-2xl border border-amber-200 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-pink-500 text-white">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-pink-950">{toast.title}</div>
            <div className="text-xs font-medium text-amber-700">{toast.subtitle}</div>
          </div>
        </div>
      )}
    </div>
  );
}
