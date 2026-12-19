export type RegionId =
  | 'isfahan'
  | 'hamadan'
  | 'maragheh'
  | 'touran'
  | 'shiraz'
  | 'tehran';

export type GameMode = 'story' | 'board' | 'companion';

export type ScreenView =
  | 'home'
  | 'setup'
  | 'prologue'
  | 'map'
  | 'region'
  | 'finale'
  | 'victory'
  | 'codex'
  | 'pedagogy'
  | 'companion';

export type CompetencyKey =
  | 'fluency'
  | 'culturalWisdom'
  | 'criticalThinking'
  | 'scienceLogic'
  | 'civicEmpathy';

export interface GlossaryTerm {
  word: string;
  definition: string;
  persian: string;
  example: string;
}

export interface Relic {
  id: string;
  name: string;
  regionId: RegionId;
  powerTitle: string;
  powerDescription: string;
  iconName: string;
  persianTitle: string;
}

export interface EventCard {
  id: string;
  code: string;
  title: string;
  category: 'Cultural Dilemma' | 'Silk Road Blessing' | 'Modern Challenge';
  scenario: string;
  choices: {
    label: string;
    outcomeText: string;
    wisdomDelta: number;
    energyDelta: number;
    competency: CompetencyKey;
  }[];
}

export interface RegionInfo {
  id: RegionId;
  cardCodePrefix: string;
  name: string;
  subtitle: string;
  persianTheme: string;
  modernHook: string;
  textbookLink: string;
  scholarOrSymbol: string;
  image: string;
  accentColor: string;
  mapPos: { x: number; y: number }; // percentage on map board
  neighbors: RegionId[];
  introNarration: string;
  culturalTakeaway: string;
  keyVocab: GlossaryTerm[];
  sealName: string;
}

export interface PlayerAvatar {
  id: string;
  name: string;
  role: string;
  trait: string;
  color: string;
  image: string;
  startingPerk: string;
}

export interface BoardPlayer {
  id: string;
  name: string;
  isAI: boolean;
  avatar: PlayerAvatar;
  nodeIndex: number;
  seals: RegionId[];
  wisdom: number;
  actionCards: BoardActionCard[];
  skipNextTurn: boolean;
  shieldActive: boolean;
  caravanBoost?: number;
  momentumActive?: boolean;
}

export interface BoardActionCard {
  id: string;
  title: string;
  description: string;
  type: 'boost' | 'shield' | 'debate' | 'shortcut';
}

export interface CompetencyScores {
  fluency: number;
  culturalWisdom: number;
  criticalThinking: number;
  scienceLogic: number;
  civicEmpathy: number;
}

export interface StoryProgress {
  playerName: string;
  avatarId: string;
  currentRegion: RegionId | 'gate';
  energy: number;
  maxEnergy: number;
  wisdom: number;
  completedRegions: RegionId[];
  regionStars?: Partial<Record<RegionId, number>>;
  unlockedRelics: string[];
  usedRelics: string[];
  unlockedFacts: string[];
  resolvedEventIds?: string[];
  restedSinceRegion?: boolean;
  competencies: CompetencyScores;
  finaleCompleted: boolean;
  gradeTier: string;
}

export interface RegionCompletionResult {
  regionId: RegionId;
  wisdomEarned: number;
  competencyBonuses: Partial<CompetencyScores>;
  summaryHighlight: string;
  perfectRun: boolean;
  starsEarned?: number;
}
