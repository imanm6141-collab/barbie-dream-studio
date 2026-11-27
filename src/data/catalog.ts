import type {
  AccessoryItem,
  AchievementDef,
  BeautyPreset,
  ColorSwatch,
  DollLookState,
  DreamHouseDecorMap,
  EyeColorOption,
  FabricPattern,
  FashionItem,
  HairColorOption,
  HairStyleOption,
  MakeupOption,
  PlayerProfile,
  RunwayTheme,
  SkinTone,
} from '../types/game';

export const BACKDROP_IMAGES = {
  castle: '/src/assets/images/castle_kingdom_bg_1795773460961.jpg',
  bedroom: '/src/assets/images/dreamhouse_bedroom_bg_1795773461906.jpg',
  wardrobe: '/src/assets/images/dreamhouse_wardrobe_bg_1795773462485.jpg',
  runway: '/src/assets/images/runway_stage_bg_1795773462710.jpg',
};

export const SKIN_TONES: SkinTone[] = [
  {
    id: 'porcelain',
    name: 'Porcelain Rose',
    base: '#FCE1D5',
    highlight: '#FFF2EC',
    shadow: '#E2B4A2',
    lipNatural: '#E78A9C',
  },
  {
    id: 'ivory',
    name: 'Warm Ivory',
    base: '#F5CEB8',
    highlight: '#FFE7D8',
    shadow: '#D5A085',
    lipNatural: '#DC7C8B',
  },
  {
    id: 'honey',
    name: 'Golden Honey',
    base: '#E2B18C',
    highlight: '#F6CCA9',
    shadow: '#BE845D',
    lipNatural: '#C86D7C',
  },
  {
    id: 'caramel',
    name: 'Caramel Glow',
    base: '#C68863',
    highlight: '#DDA481',
    shadow: '#9B5F3E',
    lipNatural: '#B35B6B',
  },
  {
    id: 'bronze',
    name: 'Rich Bronze',
    base: '#9D6242',
    highlight: '#B77B59',
    shadow: '#734025',
    lipNatural: '#964758',
  },
  {
    id: 'espresso',
    name: 'Deep Espresso',
    base: '#6E412C',
    highlight: '#89563E',
    shadow: '#4A2616',
    lipNatural: '#7C3847',
  },
];

export const EYE_COLORS: EyeColorOption[] = [
  { id: 'sapphire', name: 'Sapphire Sky', iris: '#4E8AE6', deep: '#1D428A' },
  { id: 'emerald', name: 'Emerald Meadow', iris: '#3DAE86', deep: '#166146' },
  { id: 'hazel', name: 'Honey Hazel', iris: '#B98744', deep: '#64421A' },
  { id: 'amethyst', name: 'Royal Amethyst', iris: '#9866D4', deep: '#4C2582' },
  { id: 'chestnut', name: 'Warm Chestnut', iris: '#7A4A32', deep: '#3C1E10' },
];

export const OUTFIT_COLORS: ColorSwatch[] = [
  { id: 'babypink', name: 'Baby Pink', primary: '#F9A8D4', secondary: '#FCE7F3', accent: '#EC4899' },
  { id: 'hotpink', name: 'Hot Pink', primary: '#EC4899', secondary: '#F472B6', accent: '#BE185D' },
  { id: 'rosegold', name: 'Rose Gold', primary: '#E5A9A9', secondary: '#F8D7CE', accent: '#C57B7B' },
  { id: 'lavender', name: 'Soft Lavender', primary: '#C084FC', secondary: '#EDE9FE', accent: '#9333EA' },
  { id: 'pearl', name: 'Pearl White', primary: '#FFF7FA', secondary: '#FBE7F0', accent: '#E2A4BF' },
  { id: 'plum', name: 'Royal Plum', primary: '#9D4EDD', secondary: '#D8B4FE', accent: '#6B21A8' },
];

export const FABRIC_PATTERNS: { id: FabricPattern; name: string }[] = [
  { id: 'solid', name: 'Silk Satin' },
  { id: 'shimmer', name: 'Glitter Mist' },
  { id: 'starlight', name: 'Starlight' },
  { id: 'floral', name: 'Rose Brocade' },
  { id: 'polka', name: 'Pearl Dots' },
  { id: 'tweed', name: 'Chic Tweed' },
];

export const FASHION_ITEMS: FashionItem[] = [
  // Princess Gowns
  {
    id: 'gown_royal_ball',
    name: 'Rose Quartz Ballgown',
    category: 'gowns',
    silhouette: 'ballgown',
    defaultColorId: 'babypink',
    defaultPattern: 'shimmer',
    styleTags: ['royal', 'princess', 'romantic'],
    glamPoints: 26,
  },
  {
    id: 'gown_lavender_mist',
    name: 'Fairytale Tulle Gown',
    category: 'gowns',
    silhouette: 'tulle_gown',
    defaultColorId: 'lavender',
    defaultPattern: 'starlight',
    styleTags: ['royal', 'fantasy', 'garden'],
    glamPoints: 28,
  },
  {
    id: 'gown_mermaid_gala',
    name: 'Rose Gold Mermaid Gown',
    category: 'gowns',
    silhouette: 'mermaid',
    defaultColorId: 'rosegold',
    defaultPattern: 'shimmer',
    styleTags: ['gala', 'glam', 'runway'],
    glamPoints: 29,
  },
  {
    id: 'gown_petal_tiered',
    name: 'Blossom Tiered Gown',
    category: 'gowns',
    silhouette: 'tiered_gown',
    defaultColorId: 'pearl',
    defaultPattern: 'floral',
    styleTags: ['garden', 'romantic', 'princess'],
    glamPoints: 27,
  },
  {
    id: 'gown_starlight_cape',
    name: 'Starlight Cape Gown',
    category: 'gowns',
    silhouette: 'cape_gown',
    defaultColorId: 'plum',
    defaultPattern: 'starlight',
    styleTags: ['royal', 'gala', 'starlight'],
    glamPoints: 30,
  },

  // Party Dresses
  {
    id: 'party_sequin_mini',
    name: 'Sparkle Party Mini',
    category: 'party',
    silhouette: 'mini_flare',
    defaultColorId: 'hotpink',
    defaultPattern: 'shimmer',
    styleTags: ['party', 'glam', 'runway'],
    glamPoints: 24,
  },
  {
    id: 'party_bow_satin',
    name: 'Satin Bow Cocktail',
    category: 'party',
    silhouette: 'bow_midi',
    defaultColorId: 'babypink',
    defaultPattern: 'solid',
    styleTags: ['party', 'romantic', 'gala'],
    glamPoints: 24,
  },
  {
    id: 'party_babydoll',
    name: 'Lavender Puff Babydoll',
    category: 'party',
    silhouette: 'babydoll',
    defaultColorId: 'lavender',
    defaultPattern: 'polka',
    styleTags: ['party', 'garden', 'cute'],
    glamPoints: 22,
  },
  {
    id: 'party_fringe_rosegold',
    name: 'Rose Gold Fringe Dress',
    category: 'party',
    silhouette: 'sheath_fringe',
    defaultColorId: 'rosegold',
    defaultPattern: 'starlight',
    styleTags: ['gala', 'runway', 'starlight'],
    glamPoints: 25,
  },

  // Casual Outfits
  {
    id: 'casual_tweed_set',
    name: 'Pastel Tweed Co-ord',
    category: 'casual',
    silhouette: 'tweed_set',
    defaultColorId: 'babypink',
    defaultPattern: 'tweed',
    styleTags: ['chic', 'casual', 'garden'],
    glamPoints: 21,
  },
  {
    id: 'casual_sundress',
    name: 'Garden Picnic Sundress',
    category: 'casual',
    silhouette: 'sundress',
    defaultColorId: 'pearl',
    defaultPattern: 'floral',
    styleTags: ['garden', 'casual', 'romantic'],
    glamPoints: 20,
  },
  {
    id: 'casual_denim_chic',
    name: 'Studio Denim & Knit',
    category: 'casual',
    silhouette: 'denim_chic',
    defaultColorId: 'hotpink',
    defaultPattern: 'solid',
    styleTags: ['casual', 'chic', 'street'],
    glamPoints: 20,
  },
  {
    id: 'casual_jumpsuit',
    name: 'Silk Bow Jumpsuit',
    category: 'casual',
    silhouette: 'jumpsuit',
    defaultColorId: 'lavender',
    defaultPattern: 'solid',
    styleTags: ['chic', 'runway', 'gala'],
    glamPoints: 23,
  },

  // Tops
  {
    id: 'top_ruffle_blouse',
    name: 'Silk Ruffle Blouse',
    category: 'tops',
    silhouette: 'ruffle_top',
    defaultColorId: 'pearl',
    defaultPattern: 'solid',
    styleTags: ['romantic', 'chic'],
    glamPoints: 12,
  },
  {
    id: 'top_corset_sparkle',
    name: 'Crystal Corset Bodice',
    category: 'tops',
    silhouette: 'corset_top',
    defaultColorId: 'hotpink',
    defaultPattern: 'shimmer',
    styleTags: ['glam', 'party', 'runway'],
    glamPoints: 14,
  },
  {
    id: 'top_offshoulder_bow',
    name: 'Off-Shoulder Bow Top',
    category: 'tops',
    silhouette: 'offshoulder_top',
    defaultColorId: 'babypink',
    defaultPattern: 'solid',
    styleTags: ['romantic', 'princess'],
    glamPoints: 13,
  },
  {
    id: 'top_pearl_cardi',
    name: 'Pearl Cropped Cardigan',
    category: 'tops',
    silhouette: 'cardi_top',
    defaultColorId: 'lavender',
    defaultPattern: 'tweed',
    styleTags: ['chic', 'casual'],
    glamPoints: 12,
  },

  // Skirts
  {
    id: 'skirt_tulle_midi',
    name: 'Pleated Tulle Midi',
    category: 'skirts',
    silhouette: 'tulle_skirt',
    defaultColorId: 'babypink',
    defaultPattern: 'shimmer',
    styleTags: ['princess', 'romantic'],
    glamPoints: 13,
  },
  {
    id: 'skirt_mini_pleat',
    name: 'Chic Pleated Mini',
    category: 'skirts',
    silhouette: 'mini_pleat',
    defaultColorId: 'hotpink',
    defaultPattern: 'tweed',
    styleTags: ['chic', 'casual'],
    glamPoints: 12,
  },
  {
    id: 'skirt_floral_aline',
    name: 'Rose Garden A-Line',
    category: 'skirts',
    silhouette: 'aline_skirt',
    defaultColorId: 'pearl',
    defaultPattern: 'floral',
    styleTags: ['garden', 'romantic'],
    glamPoints: 12,
  },
  {
    id: 'skirt_pencil_velvet',
    name: 'Runway Velvet Pencil',
    category: 'skirts',
    silhouette: 'pencil_skirt',
    defaultColorId: 'plum',
    defaultPattern: 'solid',
    styleTags: ['gala', 'runway'],
    glamPoints: 13,
  },

  // Shoes
  {
    id: 'shoes_crystal_slipper',
    name: 'Crystal Glass Heels',
    category: 'shoes',
    silhouette: 'crystal_heel',
    defaultColorId: 'pearl',
    defaultPattern: 'shimmer',
    styleTags: ['royal', 'princess'],
    glamPoints: 10,
  },
  {
    id: 'shoes_rosegold_stiletto',
    name: 'Rose Gold Stilettos',
    category: 'shoes',
    silhouette: 'stiletto',
    defaultColorId: 'rosegold',
    defaultPattern: 'shimmer',
    styleTags: ['gala', 'runway'],
    glamPoints: 10,
  },
  {
    id: 'shoes_ribbon_flats',
    name: 'Satin Ribbon Flats',
    category: 'shoes',
    silhouette: 'ballet',
    defaultColorId: 'babypink',
    defaultPattern: 'solid',
    styleTags: ['garden', 'casual', 'romantic'],
    glamPoints: 9,
  },
  {
    id: 'shoes_pink_platforms',
    name: 'Hot Pink Platforms',
    category: 'shoes',
    silhouette: 'platform',
    defaultColorId: 'hotpink',
    defaultPattern: 'solid',
    styleTags: ['party', 'runway'],
    glamPoints: 10,
  },
  {
    id: 'shoes_lavender_sandals',
    name: 'Lavender Strappy Heels',
    category: 'shoes',
    silhouette: 'strappy',
    defaultColorId: 'lavender',
    defaultPattern: 'starlight',
    styleTags: ['starlight', 'party'],
    glamPoints: 10,
  },
  {
    id: 'shoes_pearl_boots',
    name: 'Pearl Couture Boots',
    category: 'shoes',
    silhouette: 'boots',
    defaultColorId: 'pearl',
    defaultPattern: 'solid',
    styleTags: ['chic', 'casual'],
    glamPoints: 10,
  },

  // Handbags
  {
    id: 'bag_heart_clutch',
    name: 'Quilted Heart Clutch',
    category: 'bags',
    silhouette: 'heart_bag',
    defaultColorId: 'hotpink',
    defaultPattern: 'solid',
    styleTags: ['party', 'romantic'],
    glamPoints: 8,
  },
  {
    id: 'bag_rosegold_vanity',
    name: 'Rose Gold Vanity Case',
    category: 'bags',
    silhouette: 'vanity_box',
    defaultColorId: 'rosegold',
    defaultPattern: 'shimmer',
    styleTags: ['gala', 'runway'],
    glamPoints: 9,
  },
  {
    id: 'bag_pearl_mini',
    name: 'Pearl Handle Mini Bag',
    category: 'bags',
    silhouette: 'pearl_tote',
    defaultColorId: 'pearl',
    defaultPattern: 'solid',
    styleTags: ['royal', 'princess', 'garden'],
    glamPoints: 9,
  },
  {
    id: 'bag_starlight_chain',
    name: 'Starlight Crossbody',
    category: 'bags',
    silhouette: 'star_clutch',
    defaultColorId: 'lavender',
    defaultPattern: 'starlight',
    styleTags: ['starlight', 'party'],
    glamPoints: 8,
  },
];

export const HAIR_STYLES: HairStyleOption[] = [
  { id: 'hair_waves', name: 'Royal Flowing Waves', silhouette: 'waves', glamPoints: 12 },
  { id: 'hair_ponytail', name: 'High Glam Ponytail', silhouette: 'ponytail', glamPoints: 12 },
  { id: 'hair_curls', name: 'Hollywood Curls', silhouette: 'curls', glamPoints: 13 },
  { id: 'hair_bob', name: 'Sleek Glass Bob', silhouette: 'bob', glamPoints: 11 },
  { id: 'hair_updo', name: 'Braided Crown Updo', silhouette: 'updo', glamPoints: 14 },
  { id: 'hair_halfup', name: 'Half-Up Princess Curls', silhouette: 'halfup', glamPoints: 13 },
  { id: 'hair_bangs', name: 'Curtain Bangs Cascade', silhouette: 'bangs', glamPoints: 12 },
];

export const HAIR_COLORS: HairColorOption[] = [
  { id: 'champagne', name: 'Champagne Blonde', base: '#F5D89A', highlight: '#FFF3CC', shadow: '#C99E57' },
  { id: 'honey', name: 'Honey Caramel', base: '#D49A5A', highlight: '#F2C385', shadow: '#96612C' },
  { id: 'strawberry', name: 'Strawberry Rose', base: '#E99CA9', highlight: '#FFD1DA', shadow: '#B56372' },
  { id: 'chestnut', name: 'Chestnut Silk', base: '#7A4A35', highlight: '#A46D53', shadow: '#4B2819' },
  { id: 'raven', name: 'Midnight Raven', base: '#2B2233', highlight: '#524263', shadow: '#140E1A' },
  { id: 'lavender_hair', name: 'Pastel Lavender', base: '#C7A4F5', highlight: '#E7D5FF', shadow: '#8C63C7' },
  { id: 'bubblegum', name: 'Bubblegum Pink', base: '#F472B6', highlight: '#FBCFE8', shadow: '#BE3880' },
  { id: 'copper', name: 'Copper Auburn', base: '#C55D3B', highlight: '#EB8863', shadow: '#873318' },
];

export const LIPSTICK_OPTIONS: MakeupOption[] = [
  { id: 'lip_petal', name: 'Petal Pink', color: '#F0719B', shimmer: '#FFB8D2', opacity: 0.92 },
  { id: 'lip_berry', name: 'Berry Kiss', color: '#B8326A', shimmer: '#F472B6', opacity: 0.94 },
  { id: 'lip_rosegold', name: 'Rose Gold Gloss', color: '#D88284', shimmer: '#FFE0D8', opacity: 0.88 },
  { id: 'lip_crimson', name: 'Runway Crimson', color: '#C81E4A', shimmer: '#FF8DA6', opacity: 0.95 },
  { id: 'lip_mauve', name: 'Velvet Mauve', color: '#A55A7C', shimmer: '#E0A3BF', opacity: 0.9 },
  { id: 'lip_peach', name: 'Coral Peach', color: '#EC7C6E', shimmer: '#FFD2C6', opacity: 0.88 },
];

export const EYESHADOW_OPTIONS: MakeupOption[] = [
  { id: 'eye_rose', name: 'Soft Rose Shimmer', color: '#F48FB1', shimmer: '#FCE4EC', opacity: 0.65 },
  { id: 'eye_lavender', name: 'Lavender Dream', color: '#B388EB', shimmer: '#EDE7F6', opacity: 0.68 },
  { id: 'eye_gold', name: 'Champagne Gold', color: '#E2B478', shimmer: '#FFF3CD', opacity: 0.66 },
  { id: 'eye_plum', name: 'Smokey Plum', color: '#7B3E78', shimmer: '#D1A3D4', opacity: 0.72 },
  { id: 'eye_pearl', name: 'Pearl Frost', color: '#F8D7E8', shimmer: '#FFFFFF', opacity: 0.6 },
  { id: 'eye_starlight', name: 'Starlight Violet', color: '#8B5CF6', shimmer: '#E9D5FF', opacity: 0.7 },
];

export const BLUSH_OPTIONS: MakeupOption[] = [
  { id: 'blush_peony', name: 'Soft Peony', color: '#F48FB1', opacity: 0.42 },
  { id: 'blush_rosy', name: 'Rosy Glow', color: '#EC407A', opacity: 0.45 },
  { id: 'blush_peach', name: 'Sunlit Peach', color: '#F59E8B', opacity: 0.44 },
  { id: 'blush_lavender', name: 'Lavender Frost', color: '#C084FC', opacity: 0.35 },
  { id: 'blush_sculpt', name: 'Rosewood Sculpt', color: '#C96F7E', opacity: 0.42 },
];

export const BEAUTY_PRESETS: BeautyPreset[] = [
  {
    id: 'beauty_princess',
    name: 'Princess Glow',
    subtitle: 'Soft peony cheeks & petal pink gloss',
    lipstickId: 'lip_petal',
    eyeshadowId: 'eye_rose',
    blushId: 'blush_peony',
    facePreset: 'royal',
  },
  {
    id: 'beauty_redcarpet',
    name: 'Red Carpet Glam',
    subtitle: 'Runway crimson & champagne shimmer',
    lipstickId: 'lip_crimson',
    eyeshadowId: 'eye_gold',
    blushId: 'blush_sculpt',
    facePreset: 'glam',
  },
  {
    id: 'beauty_fairy',
    name: 'Pastel Fairy',
    subtitle: 'Lavender cut-crease & luminous pearl',
    lipstickId: 'lip_mauve',
    eyeshadowId: 'eye_lavender',
    blushId: 'blush_lavender',
    facePreset: 'starlight',
  },
  {
    id: 'beauty_rosegold',
    name: 'Rose Gold Goddess',
    subtitle: 'Warm rose gold & sunlit peach',
    lipstickId: 'lip_rosegold',
    eyeshadowId: 'eye_gold',
    blushId: 'blush_peach',
    facePreset: 'wink',
  },
];

export const ACCESSORY_ITEMS: AccessoryItem[] = [
  // Tiaras
  { id: 'tiara_diamond', name: 'Royal Diamond Tiara', category: 'tiaras', style: 'diamond', metal: 'silver', glamPoints: 10 },
  { id: 'tiara_rosegold', name: 'Rose Gold Crown', category: 'tiaras', style: 'floral_crown', metal: 'rosegold', glamPoints: 10 },
  { id: 'tiara_pearl', name: 'Pearl Coronet', category: 'tiaras', style: 'pearl_crown', metal: 'pearl', glamPoints: 9 },
  { id: 'tiara_starlight', name: 'Starlight Diadem', category: 'tiaras', style: 'star_tiara', metal: 'gold', glamPoints: 10 },

  // Earrings
  { id: 'ear_pearl', name: 'Pearl Drop Studs', category: 'earrings', style: 'pearl_drop', metal: 'pearl', glamPoints: 6 },
  { id: 'ear_chandelier', name: 'Crystal Chandeliers', category: 'earrings', style: 'chandelier', metal: 'silver', glamPoints: 7 },
  { id: 'ear_hoops', name: 'Rose Gold Hoops', category: 'earrings', style: 'hoops', metal: 'rosegold', glamPoints: 6 },
  { id: 'ear_hearts', name: 'Pink Heart Dangles', category: 'earrings', style: 'hearts', metal: 'pink', glamPoints: 7 },

  // Necklaces
  { id: 'neck_choker', name: 'Diamond Choker', category: 'necklaces', style: 'choker', metal: 'silver', glamPoints: 7 },
  { id: 'neck_pearl', name: 'Royal Pearl Strand', category: 'necklaces', style: 'pearl_strand', metal: 'pearl', glamPoints: 7 },
  { id: 'neck_heart', name: 'Rose Gold Locket', category: 'necklaces', style: 'heart_pendant', metal: 'rosegold', glamPoints: 7 },
  { id: 'neck_collar', name: 'Crystal Princess Collar', category: 'necklaces', style: 'collar', metal: 'lavender', glamPoints: 8 },

  // Sunglasses
  { id: 'sun_heart', name: 'Heart Rose Shades', category: 'sunglasses', style: 'heart_shades', metal: 'pink', glamPoints: 6 },
  { id: 'sun_cateye', name: 'Pearl Cat-Eye Frames', category: 'sunglasses', style: 'cateye', metal: 'pearl', glamPoints: 7 },
  { id: 'sun_shield', name: 'Rose Gold Shields', category: 'sunglasses', style: 'shield', metal: 'rosegold', glamPoints: 7 },
  { id: 'sun_lavender', name: 'Lavender Glam Shades', category: 'sunglasses', style: 'round_glam', metal: 'lavender', glamPoints: 6 },

  // Hair Clips
  { id: 'clip_bow', name: 'Satin Ribbon Bow', category: 'hairClips', style: 'ribbon_bow', metal: 'pink', glamPoints: 6 },
  { id: 'clip_pearls', name: 'Pearl Hairpins', category: 'hairClips', style: 'pearl_pins', metal: 'pearl', glamPoints: 6 },
  { id: 'clip_butterfly', name: 'Crystal Butterflies', category: 'hairClips', style: 'butterflies', metal: 'lavender', glamPoints: 7 },

  // Bracelets
  { id: 'brac_bangles', name: 'Rose Gold Bangles', category: 'bracelets', style: 'bangles', metal: 'rosegold', glamPoints: 5 },
  { id: 'brac_pearl', name: 'Pearl Cuff', category: 'bracelets', style: 'pearl_cuff', metal: 'pearl', glamPoints: 5 },
  { id: 'brac_tennis', name: 'Crystal Tennis Bracelet', category: 'bracelets', style: 'tennis', metal: 'silver', glamPoints: 6 },
];

export const RUNWAY_THEMES: RunwayTheme[] = [
  {
    id: 'theme_royal_ball',
    name: 'Royal Castle Ball',
    subtitle: 'Floor-sweeping gowns, tiaras & timeless fairytale elegance',
    preferredTags: ['royal', 'princess', 'romantic'],
    accentColor: '#EC4899',
    curtainTint: 'from-pink-500/25 via-rose-400/10 to-purple-500/20',
  },
  {
    id: 'theme_rosegold_gala',
    name: 'Rose Gold Gala',
    subtitle: 'Red-carpet glamour, shimmering silhouettes & statement jewels',
    preferredTags: ['gala', 'glam', 'runway'],
    accentColor: '#D49A89',
    curtainTint: 'from-rose-400/30 via-amber-200/10 to-pink-500/20',
  },
  {
    id: 'theme_garden_party',
    name: 'Blossom Garden Party',
    subtitle: 'Botanical florals, pastel silks & airy sunlit charm',
    preferredTags: ['garden', 'romantic', 'casual'],
    accentColor: '#F472B6',
    curtainTint: 'from-pink-300/25 via-emerald-200/10 to-rose-300/20',
  },
  {
    id: 'theme_starlight_couture',
    name: 'Starlight Couture Show',
    subtitle: 'Midnight lavender sparkle, bold party looks & celestial shine',
    preferredTags: ['starlight', 'party', 'fantasy'],
    accentColor: '#A855F7',
    curtainTint: 'from-purple-500/30 via-fuchsia-400/15 to-indigo-500/25',
  },
];

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_look',
    title: 'Dream Stylist',
    description: 'Save your very first signature outfit to My Wardrobe.',
    starsReward: 15,
  },
  {
    id: 'salon_artist',
    title: 'Glamour Artist',
    description: 'Customize hair, lipstick, eyeshadow, and blush in the Salon.',
    starsReward: 15,
  },
  {
    id: 'crown_royalty',
    title: 'Crowned Royalty',
    description: 'Style a look wearing a tiara, necklace, earrings, and handbag.',
    starsReward: 20,
  },
  {
    id: 'interior_designer',
    title: 'Dream House Designer',
    description: 'Redecorate 4 different details inside your Dream House.',
    starsReward: 20,
  },
  {
    id: 'runway_debut',
    title: 'Runway Debut',
    description: 'Complete your first fashion walk on the Dream Runway.',
    starsReward: 25,
  },
  {
    id: 'five_star_icon',
    title: 'Five-Star Fashion Icon',
    description: 'Earn a 90+ Style Score and a 5-Star Rating on the Runway.',
    starsReward: 40,
  },
  {
    id: 'wardrobe_collector',
    title: 'Boutique Collector',
    description: 'Save 3 unique outfits in your personal Wardrobe collection.',
    starsReward: 30,
  },
];

export const DEFAULT_DOLL_LOOK: DollLookState = {
  skinToneId: 'ivory',
  facePreset: 'royal',
  eyeColorId: 'sapphire',
  hairStyleId: 'hair_waves',
  hairColorId: 'champagne',
  lipstickId: 'lip_petal',
  eyeshadowId: 'eye_rose',
  blushId: 'blush_peony',
  outfitMode: 'dress',
  dressId: 'gown_royal_ball',
  topId: 'top_ruffle_blouse',
  skirtId: 'skirt_tulle_midi',
  outfitColorId: 'babypink',
  outfitPattern: 'shimmer',
  shoesId: 'shoes_crystal_slipper',
  bagId: 'bag_pearl_mini',
  tiaraId: 'tiara_diamond',
  earringsId: 'ear_pearl',
  necklaceId: 'neck_pearl',
  sunglassesId: null,
  hairClipId: null,
  braceletId: 'brac_pearl',
};

export const DEFAULT_DREAM_HOUSE_DECOR: DreamHouseDecorMap = {
  bedroom: { palette: 'rose', lighting: 'chandelier', florals: 'roses', accent: 'velvet' },
  wardrobe: { palette: 'rosegold', lighting: 'chandelier', florals: 'peonies', accent: 'crystal' },
  vanity: { palette: 'lavender', lighting: 'fairy', florals: 'cherry', accent: 'ribbon' },
  living: { palette: 'ivory', lighting: 'lanterns', florals: 'peonies', accent: 'velvet' },
};

export const DEFAULT_PLAYER_PROFILE: PlayerProfile = {
  name: 'Princess Stylist',
  stars: 50,
  unlockedAchievements: [],
  savedOutfits: [
    {
      id: 'starter_royal',
      name: 'Royal Rose Premiere',
      createdAt: new Date().toISOString(),
      look: DEFAULT_DOLL_LOOK,
      styleScore: 92,
      starRating: 5,
    },
  ],
  dreamHouseDecor: DEFAULT_DREAM_HOUSE_DECOR,
  runwayCount: 0,
  runwayHighScore: 0,
  decorChanges: 0,
};

export function calculateStyleScore(look: DollLookState, theme?: RunwayTheme): {
  score: number;
  stars: number;
  feedback: string;
} {
  let score = 48;

  const activeOutfit =
    look.outfitMode === 'dress'
      ? FASHION_ITEMS.find((i) => i.id === look.dressId)
      : FASHION_ITEMS.find((i) => i.id === look.topId);

  const activeSkirt =
    look.outfitMode === 'separates'
      ? FASHION_ITEMS.find((i) => i.id === look.skirtId)
      : undefined;

  if (activeOutfit) score += Math.min(20, Math.round(activeOutfit.glamPoints * 0.7));
  if (activeSkirt) score += 8;

  const shoes = FASHION_ITEMS.find((i) => i.id === look.shoesId);
  if (shoes) score += 6;
  if (look.bagId) score += 5;

  // Accessories harmony
  let accessoryCount = 0;
  if (look.tiaraId) accessoryCount++;
  if (look.earringsId) accessoryCount++;
  if (look.necklaceId) accessoryCount++;
  if (look.braceletId) accessoryCount++;
  if (look.hairClipId) accessoryCount++;
  if (look.sunglassesId) accessoryCount++;
  score += Math.min(12, accessoryCount * 3);

  // Pattern & glam boost
  if (look.outfitPattern !== 'solid') score += 3;

  // Theme match bonus
  if (theme) {
    const tags = new Set<string>([
      ...(activeOutfit?.styleTags ?? []),
      ...(activeSkirt?.styleTags ?? []),
      ...(shoes?.styleTags ?? []),
    ]);
    let matches = 0;
    theme.preferredTags.forEach((t) => {
      if (tags.has(t)) matches++;
    });
    score += matches * 4;
  }

  const clamped = Math.max(62, Math.min(100, score));
  const stars = clamped >= 90 ? 5 : clamped >= 80 ? 4 : clamped >= 70 ? 3 : 2;

  let feedback = 'Effortlessly chic and charming!';
  if (clamped >= 94) {
    feedback = 'Showstopping Couture Perfection! Every detail sparkles in harmony.';
  } else if (clamped >= 88) {
    feedback = 'Radiant Princess Elegance! The runway spotlights adore this look.';
  } else if (clamped >= 78) {
    feedback = 'Glamorous & Polished! Adding a statement jewel will take it even higher.';
  }

  return { score: clamped, stars, feedback };
}
