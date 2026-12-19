import React, { useEffect, useState } from 'react';
import { AmbientParticles } from './components/AmbientParticles';
import { BoardBattleScreen } from './components/BoardBattleScreen';
import { CodexModal } from './components/CodexModal';
import { CompanionScreen } from './components/CompanionScreen';
import { FinaleScreen } from './components/FinaleScreen';
import { HomeScreen } from './components/HomeScreen';
import { PedagogyDashboard } from './components/PedagogyDashboard';
import { RegionChallengeWrapper } from './components/RegionChallengeWrapper';
import { SetupScreen } from './components/SetupScreen';
import { StoryMapScreen } from './components/StoryMapScreen';
import { StoryPrologue } from './components/StoryPrologue';
import { TopHud } from './components/TopHud';
import { VictoryScreen } from './components/VictoryScreen';
import { RELICS } from './data/worldData';
import type {
  BoardPlayer,
  CompetencyKey,
  GameMode,
  RegionCompletionResult,
  RegionId,
  ScreenView,
  StoryProgress,
} from './types/game';
import { sound } from './utils/sound';

const STORAGE_KEY = 'turquoise-compass-story-v1';

const VALID_REGION_IDS: RegionId[] = [
  'isfahan',
  'hamadan',
  'maragheh',
  'touran',
  'shiraz',
  'tehran',
];

const createInitialStory = (
  playerName = 'Navigator',
  avatarId = 'sina'
): StoryProgress => ({
  playerName,
  avatarId,
  currentRegion: 'gate',
  energy: avatarId === 'parsa' ? 7 : 6,
  maxEnergy: avatarId === 'parsa' ? 7 : 6,
  wisdom: avatarId === 'sina' ? 30 : 20,
  completedRegions: [],
  regionStars: {},
  unlockedRelics: [],
  usedRelics: [],
  unlockedFacts: [],
  resolvedEventIds: [],
  restedSinceRegion: false,
  competencies: {
    fluency: 35,
    culturalWisdom: 35,
    criticalThinking: 35,
    scienceLogic: 35,
    civicEmpathy: 35,
  },
  finaleCompleted: false,
  gradeTier: 'Grades 7-9 (A2+-B1)',
});

const sanitizeStoryProgress = (raw: unknown): StoryProgress | null => {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Partial<StoryProgress>;
  const avatarId = typeof obj.avatarId === 'string' ? obj.avatarId : 'sina';
  const playerName =
    typeof obj.playerName === 'string' && obj.playerName.trim()
      ? obj.playerName.trim()
      : 'Navigator';
  const base = createInitialStory(playerName, avatarId);

  const maxEnergy =
    typeof obj.maxEnergy === 'number' && Number.isFinite(obj.maxEnergy) && obj.maxEnergy >= 1
      ? Math.round(obj.maxEnergy)
      : base.maxEnergy;
  const energy =
    typeof obj.energy === 'number' && Number.isFinite(obj.energy)
      ? Math.max(0, Math.min(maxEnergy, Math.round(obj.energy)))
      : base.energy;
  const wisdom =
    typeof obj.wisdom === 'number' && Number.isFinite(obj.wisdom)
      ? Math.max(0, Math.round(obj.wisdom))
      : base.wisdom;

  const completedRegions = Array.isArray(obj.completedRegions)
    ? Array.from(
        new Set(
          obj.completedRegions.filter((id): id is RegionId =>
            VALID_REGION_IDS.includes(id as RegionId)
          )
        )
      )
    : [];

  const unlockedRelics = Array.isArray(obj.unlockedRelics)
    ? Array.from(
        new Set(obj.unlockedRelics.filter((r): r is string => typeof r === 'string'))
      )
    : [];

  const usedRelics = Array.isArray(obj.usedRelics)
    ? Array.from(
        new Set(obj.usedRelics.filter((r): r is string => typeof r === 'string'))
      )
    : [];

  const unlockedFacts = Array.isArray(obj.unlockedFacts)
    ? obj.unlockedFacts.filter((f): f is string => typeof f === 'string')
    : [];

  const resolvedEventIds = Array.isArray(obj.resolvedEventIds)
    ? Array.from(
        new Set(obj.resolvedEventIds.filter((e): e is string => typeof e === 'string'))
      )
    : [];

  const rawComp = (obj.competencies || {}) as Partial<Record<CompetencyKey, unknown>>;
  const clampScore = (v: unknown, fallback: number) =>
    typeof v === 'number' && Number.isFinite(v)
      ? Math.max(0, Math.min(100, Math.round(v)))
      : fallback;

  return {
    ...base,
    currentRegion:
      obj.currentRegion === 'gate' ||
      VALID_REGION_IDS.includes(obj.currentRegion as RegionId)
        ? (obj.currentRegion as RegionId | 'gate')
        : 'gate',
    energy,
    maxEnergy,
    wisdom,
    completedRegions,
    regionStars:
      obj.regionStars && typeof obj.regionStars === 'object' ? obj.regionStars : {},
    unlockedRelics,
    usedRelics,
    unlockedFacts,
    resolvedEventIds,
    restedSinceRegion: Boolean(obj.restedSinceRegion),
    competencies: {
      fluency: clampScore(rawComp.fluency, base.competencies.fluency),
      culturalWisdom: clampScore(rawComp.culturalWisdom, base.competencies.culturalWisdom),
      criticalThinking: clampScore(rawComp.criticalThinking, base.competencies.criticalThinking),
      scienceLogic: clampScore(rawComp.scienceLogic, base.competencies.scienceLogic),
      civicEmpathy: clampScore(rawComp.civicEmpathy, base.competencies.civicEmpathy),
    },
    finaleCompleted: Boolean(obj.finaleCompleted),
    gradeTier: typeof obj.gradeTier === 'string' ? obj.gradeTier : base.gradeTier,
  };
};

export function App() {
  const [screen, setScreen] = useState<ScreenView>('home');
  const [returnTarget, setReturnTarget] = useState<ScreenView>('home');
  const [setupMode, setSetupMode] = useState<GameMode>('story');
  const [activeRegion, setActiveRegion] = useState<RegionId>('isfahan');

  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [showPersian, setShowPersian] = useState(true);
  const [confirmReset, setConfirmReset] = useState(false);

  const [storyProgress, setStoryProgress] = useState<StoryProgress | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? sanitizeStoryProgress(JSON.parse(saved)) : null;
    } catch {
      return null;
    }
  });

  // Board Battle state
  const [boardActive, setBoardActive] = useState<{
    players: BoardPlayer[];
    targetSeals: number;
  } | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [screen, activeRegion, boardActive]);

  useEffect(() => {
    if (storyProgress) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(storyProgress));
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [storyProgress]);

  useEffect(() => {
    if (!confirmReset) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setConfirmReset(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [confirmReset]);

  const handleNavigate = (target: ScreenView) => {
    sound.click();
    sound.stopSpeech();
    if (target === 'codex' || target === 'pedagogy') {
      if (screen !== 'codex' && screen !== 'pedagogy') {
        setReturnTarget(screen);
      }
    }
    if (target === 'home') {
      setBoardActive(null);
    }
    setScreen(target);
  };

  const handleToggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    sound.sfxEnabled = next;
  };

  const handleToggleTts = () => {
    const next = !ttsEnabled;
    setTtsEnabled(next);
    sound.ttsEnabled = next;
    if (!next) sound.stopSpeech();
  };

  const handleToggleMusic = () => {
    const next = !musicEnabled;
    setMusicEnabled(next);
    sound.setMusicEnabled(next);
  };

  const handleStartMode = (mode: GameMode) => {
    sound.click();
    sound.stopSpeech();
    setSetupMode(mode);
    setScreen('setup');
  };

  const handleLaunchStory = (playerName: string, avatarId: string) => {
    sound.stopSpeech();
    const fresh = createInitialStory(playerName, avatarId);
    setStoryProgress(fresh);
    setBoardActive(null);
    setScreen('prologue');
  };

  const handleLaunchBoard = (players: BoardPlayer[], targetSeals: number) => {
    sound.stopSpeech();
    setBoardActive({ players, targetSeals });
  };

  const handleEnterRegion = (regionId: RegionId) => {
    if (!storyProgress) return;
    sound.stopSpeech();
    const isReplay = storyProgress.completedRegions.includes(regionId);
    if (!isReplay) {
      // Spend 1 energy unless Emerald Qanat Seal reduces travel fatigue; never blocks play at 0
      setStoryProgress((prev) => {
        if (!prev) return prev;
        const hasQanatRelic = prev.unlockedRelics.includes('relic-qanat');
        const nextEnergy = hasQanatRelic ? prev.energy : Math.max(0, prev.energy - 1);
        return {
          ...prev,
          currentRegion: regionId,
          energy: nextEnergy,
        };
      });
    } else {
      setStoryProgress((prev) => (prev ? { ...prev, currentRegion: regionId } : prev));
    }
    setActiveRegion(regionId);
    setScreen('region');
  };

  const handleFinishRegion = (result: RegionCompletionResult) => {
    sound.stopSpeech();
    setStoryProgress((prev) => {
      if (!prev) return prev;
      const alreadyDone = prev.completedRegions.includes(result.regionId);
      const relic = RELICS.find((r) => r.regionId === result.regionId);
      const nextRelics =
        relic && !prev.unlockedRelics.includes(relic.id)
          ? [...prev.unlockedRelics, relic.id]
          : prev.unlockedRelics;

      const updatedComp = { ...prev.competencies };
      (Object.keys(result.competencyBonuses) as CompetencyKey[]).forEach((k) => {
        const delta = result.competencyBonuses[k] || 0;
        updatedComp[k] = Math.min(100, updatedComp[k] + (alreadyDone ? 4 : delta));
      });

      // RegionChallengeWrapper already applies relic-tile (+15 Wisdom) and relic-scroll (+5 Empathy)
      const wisdomAdd = alreadyDone ? 15 : result.wisdomEarned;
      const earnedStars = result.starsEarned ?? (result.perfectRun ? 3 : 2);
      const prevStars = prev.regionStars?.[result.regionId] || 0;
      return {
        ...prev,
        wisdom: prev.wisdom + wisdomAdd,
        completedRegions: alreadyDone
          ? prev.completedRegions
          : [...prev.completedRegions, result.regionId],
        regionStars: {
          ...(prev.regionStars || {}),
          [result.regionId]: Math.max(prevStars, earnedStars),
        },
        unlockedRelics: nextRelics,
        restedSinceRegion: false,
        competencies: updatedComp,
      };
    });
    setScreen('map');
  };

  const handleRestAtCaravansarai = () => {
    setStoryProgress((prev) =>
      prev &&
      prev.energy < prev.maxEnergy &&
      (!prev.restedSinceRegion || prev.energy === 0)
        ? {
            ...prev,
            energy: Math.min(prev.maxEnergy, prev.energy + 2),
            restedSinceRegion: true,
          }
        : prev
    );
  };

  const handleUseScaleRelic = () => {
    setStoryProgress((prev) =>
      prev &&
      prev.energy < prev.maxEnergy &&
      prev.unlockedRelics.includes('relic-scale') &&
      !prev.usedRelics.includes('relic-scale')
        ? {
            ...prev,
            energy: Math.min(prev.maxEnergy, prev.energy + 2),
            usedRelics: [...prev.usedRelics, 'relic-scale'],
          }
        : prev
    );
  };

  const handleApplyEventOutcome = (
    eventId: string,
    wisdomDelta: number,
    energyDelta: number,
    competency: CompetencyKey
  ) => {
    setStoryProgress((prev) => {
      if (!prev) return prev;
      const resolved = prev.resolvedEventIds || [];
      if (resolved.includes(eventId)) {
        return prev;
      }
      const hasShieldRelic = prev.unlockedRelics.includes('relic-scroll');
      const safeEnergyDelta = energyDelta < 0 && hasShieldRelic ? 0 : energyDelta;
      return {
        ...prev,
        wisdom: Math.max(0, prev.wisdom + wisdomDelta),
        energy: Math.max(0, Math.min(prev.maxEnergy, prev.energy + safeEnergyDelta)),
        resolvedEventIds: [...resolved, eventId],
        competencies: {
          ...prev.competencies,
          [competency]: Math.min(100, prev.competencies[competency] + 8),
        },
      };
    });
  };

  const handleCompleteFinale = (bonusWisdom: number) => {
    sound.stopSpeech();
    setStoryProgress((prev) =>
      prev
        ? {
            ...prev,
            wisdom: prev.wisdom + bonusWisdom,
            finaleCompleted: true,
            competencies: {
              fluency: Math.min(100, prev.competencies.fluency + 10),
              culturalWisdom: Math.min(100, prev.competencies.culturalWisdom + 12),
              criticalThinking: Math.min(100, prev.competencies.criticalThinking + 10),
              scienceLogic: Math.min(100, prev.competencies.scienceLogic + 10),
              civicEmpathy: Math.min(100, prev.competencies.civicEmpathy + 12),
            },
          }
        : prev
    );
    setScreen('victory');
  };

  const handleResetStory = () => {
    sound.click();
    setConfirmReset(true);
  };

  const confirmAndWipeStory = () => {
    sound.click();
    sound.stopSpeech();
    setConfirmReset(false);
    localStorage.removeItem(STORAGE_KEY);
    setStoryProgress(null);
    setScreen('setup');
    setSetupMode('story');
  };

  const activeProgress = storyProgress || createInitialStory();
  const showStoryHud =
    !boardActive &&
    (screen === 'map' ||
      screen === 'region' ||
      screen === 'finale' ||
      screen === 'victory');

  return (
    <div className="min-h-screen bg-[#051118] text-[#f7f1e3] relative overflow-x-clip">
      <AmbientParticles />
      <div className="relative z-10">
        <TopHud
          screen={screen}
          onNavigate={handleNavigate}
          energy={activeProgress.energy}
          maxEnergy={activeProgress.maxEnergy}
          wisdom={activeProgress.wisdom}
          sealsCount={activeProgress.completedRegions.length}
          sfxEnabled={sfxEnabled}
          ttsEnabled={ttsEnabled}
          musicEnabled={musicEnabled}
          showPersian={showPersian}
          onToggleSfx={handleToggleSfx}
          onToggleTts={handleToggleTts}
          onToggleMusic={handleToggleMusic}
          onTogglePersian={() => setShowPersian((p) => !p)}
          onResetGame={handleResetStory}
          showStats={showStoryHud}
        />

        {boardActive ? (
          <BoardBattleScreen
            initialPlayers={boardActive.players}
            targetSeals={boardActive.targetSeals}
            onExit={() => {
              sound.stopSpeech();
              setBoardActive(null);
              setScreen('home');
            }}
          />
        ) : (
          <>
            {screen === 'home' && (
              <HomeScreen
                hasSavedStory={!!storyProgress}
                onResumeStory={() => {
                  sound.click();
                  setScreen('map');
                }}
                onStartMode={handleStartMode}
                onNavigate={handleNavigate}
              />
            )}

            {screen === 'setup' && (
              <SetupScreen
                mode={setupMode}
                onBack={() => {
                  sound.click();
                  setScreen('home');
                }}
                onLaunchStory={handleLaunchStory}
                onLaunchBoard={handleLaunchBoard}
              />
            )}

            {screen === 'prologue' && storyProgress && (
              <StoryPrologue
                playerName={storyProgress.playerName}
                avatarId={storyProgress.avatarId}
                onFinish={() => {
                  sound.stopSpeech();
                  setScreen('map');
                }}
              />
            )}

            {screen === 'map' && storyProgress && (
              <StoryMapScreen
                progress={storyProgress}
                showPersian={showPersian}
                onEnterRegion={handleEnterRegion}
                onEnterFinale={() => {
                  sound.stopSpeech();
                  setScreen('finale');
                }}
                onRestAtCaravansarai={handleRestAtCaravansarai}
                onUseScaleRelic={handleUseScaleRelic}
                onApplyEventOutcome={handleApplyEventOutcome}
              />
            )}

            {screen === 'region' && storyProgress && (
              <RegionChallengeWrapper
                regionId={activeRegion}
                showPersian={showPersian}
                unlockedRelics={storyProgress.unlockedRelics}
                onBackToMap={() => {
                  sound.stopSpeech();
                  setScreen('map');
                }}
                onFinishRegion={handleFinishRegion}
              />
            )}

            {screen === 'finale' && storyProgress && (
              <FinaleScreen
                playerName={storyProgress.playerName}
                onCompleteFinale={handleCompleteFinale}
                onBackToMap={() => {
                  sound.stopSpeech();
                  setScreen('map');
                }}
              />
            )}

            {screen === 'victory' && storyProgress && (
              <VictoryScreen
                progress={storyProgress}
                onReturnHome={() => {
                  sound.stopSpeech();
                  setScreen('home');
                }}
                onPlayAgain={handleResetStory}
              />
            )}

            {screen === 'codex' && (
              <CodexModal
                unlockedRelics={activeProgress.unlockedRelics}
                completedRegions={activeProgress.completedRegions}
                showPersian={showPersian}
                onBack={() => {
                  sound.stopSpeech();
                  setScreen(returnTarget);
                }}
              />
            )}

            {screen === 'pedagogy' && (
              <PedagogyDashboard
                competencies={activeProgress.competencies}
                onBack={() => {
                  sound.stopSpeech();
                  setScreen(returnTarget);
                }}
              />
            )}

            {screen === 'companion' && (
              <CompanionScreen
                onBack={() => {
                  sound.stopSpeech();
                  setScreen('home');
                }}
              />
            )}
          </>
        )}

        {confirmReset && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
            onClick={() => setConfirmReset(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="reset-dialog-title"
              className="glass-panel gold-border-glow max-w-sm w-full rounded-2xl p-6 text-center space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <h3
                id="reset-dialog-title"
                className="font-display text-xl font-bold text-[#faf3e0]"
              >
                Start Fresh Expedition?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Your current Seals, Wisdom, and Relics from this expedition will be cleared so you can begin a new journey.
              </p>
              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-bold text-slate-200 cursor-pointer"
                >
                  Keep Progress
                </button>
                <button
                  type="button"
                  onClick={confirmAndWipeStory}
                  className="flex-1 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-sm font-bold text-white cursor-pointer"
                >
                  Reset &amp; Restart
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
