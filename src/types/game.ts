export type GameScreen = 'HOME' | 'STUDIO' | 'DREAM_HOUSE' | 'RUNWAY' | 'COLLECTION';

export type StudioSection = 'DOLL' | 'FASHION' | 'SALON' | 'ACCESSORIES';

export type FashionCategory =
  | 'gowns'
  | 'party'
  | 'casual'
  | 'tops'
  | 'skirts'
  | 'shoes'
  | 'bags';

export type SalonCategory =
  | 'hairstyles'
  | 'hairColor'
  | 'lipstick'
  | 'eyeshadow'
  | 'blush'
  | 'beautyLook';

export type AccessoryCategory =
  | 'tiaras'
  | 'earrings'
  | 'necklaces'
  | 'sunglasses'
  | 'hairClips'
  | 'bracelets';

export type FabricPattern =
  | 'solid'
  | 'shimmer'
  | 'starlight'
  | 'floral'
  | 'polka'
  | 'tweed';

export type FacePreset = 'royal' | 'glam' | 'wink' | 'starlight';

export interface SkinTone {
  id: string;
  name: string;
  base: string;
  highlight: string;
  shadow: string;
  lipNatural: string;
}

export interface EyeColorOption {
  id: string;
  name: string;
  iris: string;
  deep: string;
}

export interface ColorSwatch {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
}

export interface FashionItem {
  id: string;
  name: string;
  category: FashionCategory;
  silhouette: string;
  defaultColorId: string;
  defaultPattern: FabricPattern;
  styleTags: string[];
  glamPoints: number;
}

export interface HairStyleOption {
  id: string;
  name: string;
  silhouette: 'waves' | 'ponytail' | 'curls' | 'bob' | 'updo' | 'halfup' | 'bangs';
  glamPoints: number;
}

export interface HairColorOption {
  id: string;
  name: string;
  base: string;
  highlight: string;
  shadow: string;
}

export interface MakeupOption {
  id: string;
  name: string;
  color: string;
  shimmer?: string;
  opacity: number;
}

export interface BeautyPreset {
  id: string;
  name: string;
  subtitle: string;
  lipstickId: string;
  eyeshadowId: string;
  blushId: string;
  facePreset: FacePreset;
}

export interface AccessoryItem {
  id: string;
  name: string;
  category: AccessoryCategory;
  style: string;
  metal: 'gold' | 'rosegold' | 'silver' | 'pearl' | 'pink' | 'lavender';
  glamPoints: number;
}

export interface DollLookState {
  skinToneId: string;
  facePreset: FacePreset;
  eyeColorId: string;
  hairStyleId: string;
  hairColorId: string;
  lipstickId: string;
  eyeshadowId: string;
  blushId: string;
  outfitMode: 'dress' | 'separates';
  dressId: string;
  topId: string;
  skirtId: string;
  outfitColorId: string;
  outfitPattern: FabricPattern;
  shoesId: string;
  bagId: string | null;
  tiaraId: string | null;
  earringsId: string | null;
  necklaceId: string | null;
  sunglassesId: string | null;
  hairClipId: string | null;
  braceletId: string | null;
}

export type DreamHouseRoomId = 'bedroom' | 'wardrobe' | 'vanity' | 'living';

export interface RoomDecorState {
  palette: 'rose' | 'lavender' | 'rosegold' | 'ivory';
  lighting: 'chandelier' | 'fairy' | 'lanterns';
  florals: 'peonies' | 'cherry' | 'roses';
  accent: 'velvet' | 'crystal' | 'ribbon';
}

export type DreamHouseDecorMap = Record<DreamHouseRoomId, RoomDecorState>;

export interface RunwayTheme {
  id: string;
  name: string;
  subtitle: string;
  preferredTags: string[];
  accentColor: string;
  curtainTint: string;
}

export interface SavedOutfit {
  id: string;
  name: string;
  createdAt: string;
  look: DollLookState;
  styleScore: number;
  starRating: number;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  starsReward: number;
}

export interface PlayerProfile {
  name: string;
  stars: number;
  unlockedAchievements: string[];
  savedOutfits: SavedOutfit[];
  dreamHouseDecor: DreamHouseDecorMap;
  runwayCount: number;
  runwayHighScore: number;
  decorChanges: number;
}
