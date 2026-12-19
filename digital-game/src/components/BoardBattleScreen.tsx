import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Bot,
  CheckCircle2,
  Crown,
  Dice5,
  RotateCcw,
  ScrollText,
  Shield,
  Sparkles,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  BOARD_ACTION_CARDS,
  BOARD_TRACK_NODES,
  EVENT_CARDS,
  REGIONS,
} from '../data/worldData';
import type { BoardActionCard, BoardPlayer, RegionId } from '../types/game';
import { sound } from '../utils/sound';
import { PersianCorners } from './PersianFrame';
import { RegionSealSvg } from './GameArtSvgs';

const DieFace: React.FC<{ value: number; rolling: boolean }> = ({
  value,
  rolling,
}) => {
  const pipMap: Record<number, [number, number][]> = {
    1: [[50, 50]],
    2: [
      [28, 28],
      [72, 72],
    ],
    3: [
      [28, 28],
      [50, 50],
      [72, 72],
    ],
    4: [
      [28, 28],
      [72, 28],
      [28, 72],
      [72, 72],
    ],
    5: [
      [28, 28],
      [72, 28],
      [50, 50],
      [28, 72],
      [72, 72],
    ],
    6: [
      [28, 24],
      [72, 24],
      [28, 50],
      [72, 50],
      [28, 76],
      [72, 76],
    ],
  };
  const pips = pipMap[value] || pipMap[1];
  return (
    <svg
      viewBox="0 0 100 100"
      className={`w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_6px_12px_rgba(0,0,0,0.55)] transition-transform duration-300 ${
        rolling ? 'animate-spin scale-105' : ''
      }`}
    >
      <defs>
        <linearGradient id="bb-die-brass" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF2C2" />
          <stop offset="50%" stopColor="#E9B949" />
          <stop offset="100%" stopColor="#8A5A0C" />
        </linearGradient>
        <radialGradient id="bb-die-face" cx="35%" cy="28%" r="75%" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#164253" />
          <stop offset="68%" stopColor="#0A222D" />
          <stop offset="100%" stopColor="#041118" />
        </radialGradient>
      </defs>
      <rect
        x="5"
        y="5"
        width="90"
        height="90"
        rx="20"
        fill="url(#bb-die-face)"
        stroke="url(#bb-die-brass)"
        strokeWidth="5.5"
      />
      <rect
        x="12.5"
        y="12.5"
        width="75"
        height="75"
        rx="14"
        fill="none"
        stroke="#2EC4B6"
        strokeOpacity="0.5"
        strokeWidth="1.8"
      />
      {/* Delicate corner diamonds */}
      <circle cx="17" cy="17" r="1.8" fill="#E9B949" opacity="0.65" />
      <circle cx="83" cy="17" r="1.8" fill="#E9B949" opacity="0.65" />
      <circle cx="17" cy="83" r="1.8" fill="#E9B949" opacity="0.65" />
      <circle cx="83" cy="83" r="1.8" fill="#E9B949" opacity="0.65" />
      {pips.map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy + 1.2} r="8.2" fill="rgba(0,0,0,0.45)" />
          <circle
            cx={cx}
            cy={cy}
            r="7.8"
            fill={value === 6 ? '#3AE0D0' : '#FBE294'}
            stroke={value === 6 ? '#095C5B' : '#9A6814'}
            strokeWidth="1.2"
          />
          <circle
            cx={cx - 2.3}
            cy={cy - 2.3}
            r="2.2"
            fill="rgba(255,255,255,0.68)"
          />
        </g>
      ))}
    </svg>
  );
};

interface SanctuaryChallenge {
  regionId: RegionId;
  title: string;
  question: string;
  options: string[];
  correctIdx: number;
  feedback: string;
}

const SANCTUARY_QUICK_TASKS: Record<RegionId, SanctuaryChallenge> = {
  isfahan: {
    regionId: 'isfahan',
    title: 'Isfahan Girih Geometry Check',
    question:
      'A visitor asks why Persian mosaic tilework looks so balanced. Which English explanation is best?',
    options: [
      'It uses machine-printed plastic sheets for quick installation.',
      'It repeats freehand shapes without measuring any angles.',
      'It uses mathematical symmetry, turquoise colors, and patient handcraft.',
    ],
    correctIdx: 2,
    feedback: 'Spot on! You restored the Seal of Sacred Craft!',
  },
  hamadan: {
    regionId: 'hamadan',
    title: "Avicenna's Lifestyle Advice",
    question:
      'Your teammate stays up until 2:00 AM on screens before a test. Complete Avicenna’s advice: "You ___ rest early ___ sleep strengthens memory."',
    options: [
      'should not / because',
      'should / because',
      'should / unless',
    ],
    correctIdx: 1,
    feedback: 'Balanced wisdom! You claimed the Seal of Balanced Healing!',
  },
  maragheh: {
    regionId: 'maragheh',
    title: 'Observatory Algorithm Check',
    question:
      'Which Iranian scientist’s name gave computer science the English word "algorithm"?',
    options: [
      'Al-Biruni',
      'Al-Khwarizmi',
      'Nasir al-Din al-Tusi',
    ],
    correctIdx: 1,
    feedback: 'True! Al-Khwarizmi’s name shaped modern computing!',
  },
  touran: {
    regionId: 'touran',
    title: 'Touran Qanat Conservation',
    question:
      'Why does an underground Persian Qanat help protect the desert ecosystem near Touran Reserve?',
    options: [
      'It carries cool mountain water underground without desert evaporation.',
      'It pumps deep fossil groundwater using diesel generators.',
      'It blocks wildlife trails with open concrete canals.',
    ],
    correctIdx: 0,
    feedback: 'Green victory! You restored the Seal of Living Earth!',
  },
  shiraz: {
    regionId: 'shiraz',
    title: 'Saadi Cultural Envoy Check',
    question:
      'Complete Saadi’s famous English verse displayed at the UN: "Human beings are members of a whole, in creation of one essence and ___."',
    options: ['goal', 'soul', 'mind'],
    correctIdx: 1,
    feedback: 'Heartfelt hospitality! Seal of Radiant Soul unlocked!',
  },
  tehran: {
    regionId: 'tehran',
    title: 'Tehran Cyber-Hub Shield',
    question:
      'An urgent link says "Enter your school password to win a free tablet!" What should a Cyber Guardian do?',
    options: [
      'Forward the link to classmates to check if it is real.',
      'Enter your school ID quickly before the countdown ends.',
      'Reject the privacy trap and never share passwords.',
    ],
    correctIdx: 2,
    feedback: 'Sharp defense! Seal of Enlightened Future claimed!',
  },
};

interface BoardBattleScreenProps {
  initialPlayers: BoardPlayer[];
  targetSeals: number;
  onExit: () => void;
}

export const BoardBattleScreen: React.FC<BoardBattleScreenProps> = ({
  initialPlayers,
  targetSeals,
  onExit,
}) => {
  const [players, setPlayers] = useState<BoardPlayer[]>(initialPlayers);
  const [turnIdx, setTurnIdx] = useState(0);
  const [lastRoll, setLastRoll] = useState<number | null>(null);
  const [logs, setLogs] = useState<string[]>([
    `Battle started! First Guardian to collect ${targetSeals} Seals wins!`,
  ]);
  const [pendingChallenge, setPendingChallenge] = useState<{
    playerIdx: number;
    challenge: SanctuaryChallenge;
  } | null>(null);
  const [sanctuaryResult, setSanctuaryResult] = useState<{
    chosenIdx: number;
    isCorrect: boolean;
  } | null>(null);
  const [winner, setWinner] = useState<BoardPlayer | null>(null);
  const [rolling, setRolling] = useState(false);

  // Refs prevent StrictMode double side-effects and stale closures in async timers
  const playersRef = useRef<BoardPlayer[]>(initialPlayers);
  const busyRef = useRef(false);
  const mountedRef = useRef(true);
  const timersRef = useRef<{ timeouts: number[]; intervals: number[] }>({
    timeouts: [],
    intervals: [],
  });

  const clearAllTimers = useCallback(() => {
    timersRef.current.timeouts.forEach((id) => window.clearTimeout(id));
    timersRef.current.intervals.forEach((id) => window.clearInterval(id));
    timersRef.current.timeouts = [];
    timersRef.current.intervals = [];
  }, []);

  const scheduleTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timersRef.current.timeouts = timersRef.current.timeouts.filter((t) => t !== id);
      if (mountedRef.current) fn();
    }, ms);
    timersRef.current.timeouts.push(id);
    return id;
  }, []);

  const scheduleInterval = useCallback((fn: () => void, ms: number) => {
    const id = window.setInterval(() => {
      if (mountedRef.current) fn();
    }, ms);
    timersRef.current.intervals.push(id);
    return id;
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      busyRef.current = false;
      clearAllTimers();
      sound.stopSpeech();
    };
  }, [clearAllTimers]);

  const syncPlayers = useCallback((next: BoardPlayer[]) => {
    playersRef.current = next;
    setPlayers(next);
  }, []);

  const pushLog = useCallback((msg: string) => {
    setLogs((prev) => [msg, ...prev].slice(0, 10));
  }, []);

  const advanceTurn = useCallback(
    (updatedPlayers: BoardPlayer[]) => {
      busyRef.current = false;
      const champ = updatedPlayers.find((p) => p.seals.length >= targetSeals);
      if (champ) {
        setWinner(champ);
        sound.sealUnlock();
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
        return;
      }
      setTurnIdx((prev) => (prev + 1) % updatedPlayers.length);
    },
    [targetSeals]
  );

  const currentPlayer = players[turnIdx];

  const handleUseActionCard = (card: BoardActionCard) => {
    const p = playersRef.current[turnIdx];
    if (
      !p ||
      p.isAI ||
      rolling ||
      busyRef.current ||
      pendingChallenge ||
      winner ||
      p.skipNextTurn
    ) {
      return;
    }

    if (card.type === 'shield' && p.shieldActive) {
      sound.error();
      pushLog(`${p.name}'s Astrolabe Shield is already active!`);
      return;
    }
    if (card.type === 'shortcut' && (p.caravanBoost || 0) > 0) {
      sound.error();
      pushLog(`${p.name} already readied Silk Road Caravan for this roll!`);
      return;
    }
    if (card.type === 'boost' && p.momentumActive) {
      sound.error();
      pushLog(`${p.name} already readied Scholar's Momentum for the next Sanctuary!`);
      return;
    }

    sound.snap();
    const updated = [...playersRef.current];
    const nextP = {
      ...p,
      actionCards: p.actionCards.filter((c) => c.id !== card.id),
    };

    if (card.type === 'shortcut') {
      nextP.caravanBoost = 2;
      pushLog(`${nextP.name} played Silk Road Caravan (+2 spaces on this roll)!`);
    } else if (card.type === 'boost') {
      nextP.momentumActive = true;
      pushLog(`${nextP.name} readied Scholar's Momentum (+20 Wisdom on next Sanctuary)!`);
    } else if (card.type === 'shield') {
      nextP.shieldActive = true;
      pushLog(`${nextP.name} activated Astrolabe Shield!`);
    } else if (card.type === 'debate') {
      nextP.wisdom += 15;
      pushLog(`${nextP.name} hosted a Friendly Debate (+15 Wisdom)!`);
    }

    updated[turnIdx] = nextP;
    syncPlayers(updated);
  };

  const executeRollForPlayer = useCallback(
    (playerIndex: number) => {
      if (busyRef.current || rolling || pendingChallenge || winner) return;
      const snapshot = playersRef.current;
      const p = snapshot[playerIndex];
      if (!p) return;

      if (p.skipNextTurn) {
        sound.click();
        const updated = [...snapshot];
        updated[playerIndex] = { ...p, skipNextTurn: false };
        syncPlayers(updated);
        pushLog(`${p.name} rested this turn to recover Compass Energy.`);
        advanceTurn(updated);
        return;
      }

      // Smart AI tactical card play before rolling
      let workingPlayer = { ...p };
      if (workingPlayer.isAI && workingPlayer.actionCards.length > 0) {
        const shieldCard =
          !workingPlayer.shieldActive &&
          workingPlayer.actionCards.find((c) => c.type === 'shield');
        const shortcutCard =
          !workingPlayer.caravanBoost &&
          workingPlayer.actionCards.find((c) => c.type === 'shortcut');
        const momentumCard =
          !workingPlayer.momentumActive &&
          workingPlayer.actionCards.find((c) => c.type === 'boost');

        const chosenCard = shieldCard || shortcutCard || momentumCard;
        if (chosenCard) {
          workingPlayer = {
            ...workingPlayer,
            actionCards: workingPlayer.actionCards.filter((c) => c.id !== chosenCard.id),
          };
          if (chosenCard.type === 'shield') {
            workingPlayer.shieldActive = true;
            pushLog(`🤖 ${workingPlayer.name} activated Astrolabe Shield!`);
          } else if (chosenCard.type === 'shortcut') {
            workingPlayer.caravanBoost = 2;
            pushLog(`🤖 ${workingPlayer.name} played Silk Road Caravan (+2 spaces)!`);
          } else if (chosenCard.type === 'boost') {
            workingPlayer.momentumActive = true;
            pushLog(`🤖 ${workingPlayer.name} readied Scholar's Momentum!`);
          }
          const preUpdated = [...snapshot];
          preUpdated[playerIndex] = workingPlayer;
          syncPlayers(preUpdated);
        }
      }

      busyRef.current = true;
      setRolling(true);
      sound.diceRoll();

      const roll = Math.floor(Math.random() * 6) + 1;
      const caravanExtra = workingPlayer.caravanBoost || 0;
      const totalSteps = roll + caravanExtra;
      const startNodeIdx = workingPlayer.nodeIndex;

      scheduleTimeout(() => {
        setRolling(false);
        setLastRoll(roll);
        let step = 0;

        const hopInterval = scheduleInterval(() => {
          step += 1;
          sound.click();

          const currList = [...playersRef.current];
          const currPlayer = currList[playerIndex];
          if (!currPlayer) {
            window.clearInterval(hopInterval);
            busyRef.current = false;
            return;
          }

          const stepNodeIdx = (startNodeIdx + step) % BOARD_TRACK_NODES.length;
          currList[playerIndex] = { ...currPlayer, nodeIndex: stepNodeIdx };
          syncPlayers(currList);

          if (step >= totalSteps) {
            window.clearInterval(hopInterval);
            timersRef.current.intervals = timersRef.current.intervals.filter(
              (id) => id !== hopInterval
            );

            const finalNodeIdx = (startNodeIdx + totalSteps) % BOARD_TRACK_NODES.length;
            const landed = BOARD_TRACK_NODES[finalNodeIdx];
            const updated = [...playersRef.current];
            const moved: BoardPlayer = {
              ...updated[playerIndex],
              nodeIndex: finalNodeIdx,
              caravanBoost: 0,
            };

            const caravanTag = caravanExtra > 0 ? ` (+${caravanExtra} Caravan = ${totalSteps})` : '';
            pushLog(`${moved.name} rolled a ${roll}${caravanTag} → landed on ${landed.label}!`);

            if (landed.kind === 'sanctuary' && landed.regionId) {
              const regId = landed.regionId;
              if (!moved.seals.includes(regId)) {
                if (moved.isAI) {
                  const aiSuccess = Math.random() < 0.75;
                  if (aiSuccess) {
                    moved.seals = [...moved.seals, regId];
                    moved.wisdom += 35;
                    if (moved.momentumActive) {
                      moved.wisdom += 20;
                      moved.momentumActive = false;
                      pushLog(`⚡ ${moved.name}'s Scholar's Momentum triggered (+20 Bonus Wisdom)!`);
                    }
                    pushLog(`🤖 ${moved.name} solved ${landed.label} and claimed its Seal!`);
                    if (moved.seals.length < targetSeals) sound.success();
                  } else {
                    moved.wisdom += 10;
                    pushLog(`🤖 ${moved.name} attempted ${landed.label} but missed the Seal.`);
                  }
                  updated[playerIndex] = moved;
                  syncPlayers(updated);
                  scheduleTimeout(() => advanceTurn(updated), 220);
                  return;
                } else {
                  updated[playerIndex] = moved;
                  syncPlayers(updated);
                  scheduleTimeout(() => {
                    setSanctuaryResult(null);
                    setPendingChallenge({
                      playerIdx: playerIndex,
                      challenge: SANCTUARY_QUICK_TASKS[regId],
                    });
                    busyRef.current = false;
                  }, 140);
                  return;
                }
              } else {
                moved.wisdom += 15;
                pushLog(`${moved.name} revisited ${landed.label} (+15 Wisdom).`);
              }
            } else if (landed.kind === 'caravansarai') {
              const bonusCard =
                BOARD_ACTION_CARDS[
                  Math.floor(Math.random() * BOARD_ACTION_CARDS.length)
                ];
              moved.actionCards = [
                ...moved.actionCards,
                { ...bonusCard, id: `c-${Date.now()}-${Math.random()}` },
              ].slice(0, 4);
              moved.wisdom += 10;
              pushLog(`${moved.name} received "${bonusCard.title}" at ${landed.label}!`);
            } else if (landed.kind === 'event') {
              const evt = EVENT_CARDS[Math.floor(Math.random() * EVENT_CARDS.length)];
              moved.wisdom += 15;
              pushLog(`${moved.name} encountered "${evt.title}" (+15 Wisdom)!`);
            } else if (landed.kind === 'hazard') {
              if (moved.shieldActive) {
                moved.shieldActive = false;
                sound.success();
                pushLog(`${moved.name}'s Astrolabe Shield blocked ${landed.label}!`);
              } else {
                moved.skipNextTurn = true;
                sound.error();
                pushLog(`${moved.name} hit ${landed.label} and must rest next turn.`);
              }
            }

            updated[playerIndex] = moved;
            syncPlayers(updated);
            scheduleTimeout(() => advanceTurn(updated), 180);
          }
        }, 170);
      }, 450);
    },
    [
      advanceTurn,
      pendingChallenge,
      pushLog,
      rolling,
      scheduleInterval,
      scheduleTimeout,
      syncPlayers,
      targetSeals,
      winner,
    ]
  );

  // Auto-play AI turns cleanly with explicit dependencies
  useEffect(() => {
    if (winner || pendingChallenge || rolling || busyRef.current) return;
    if (!currentPlayer?.isAI) return;

    const timerId = window.setTimeout(() => {
      if (mountedRef.current) {
        executeRollForPlayer(turnIdx);
      }
    }, 900);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [currentPlayer?.isAI, executeRollForPlayer, pendingChallenge, rolling, turnIdx, winner]);

  const handleAnswerSanctuary = (optIdx: number) => {
    if (!pendingChallenge || sanctuaryResult) return;
    const { playerIdx, challenge } = pendingChallenge;
    const isCorrect = optIdx === challenge.correctIdx;

    const updated = [...playersRef.current];
    const p = { ...updated[playerIdx] };

    if (isCorrect) {
      sound.sealUnlock();
      p.seals = [...p.seals, challenge.regionId];
      p.wisdom += 40;
      if (p.momentumActive) {
        p.wisdom += 20;
        p.momentumActive = false;
        pushLog(`⚡ ${p.name}'s Scholar's Momentum triggered (+20 Bonus Wisdom)!`);
      }
      pushLog(`✨ ${p.name}: ${challenge.feedback}`);
    } else {
      sound.error();
      p.wisdom += 10;
      pushLog(`${p.name} missed the Sanctuary answer (+10 Wisdom for trying).`);
    }

    updated[playerIdx] = p;
    syncPlayers(updated);
    setSanctuaryResult({ chosenIdx: optIdx, isCorrect });
  };

  const handleContinueAfterSanctuary = () => {
    sound.click();
    setPendingChallenge(null);
    setSanctuaryResult(null);
    advanceTurn(playersRef.current);
  };

  const handleRematch = () => {
    sound.success();
    clearAllTimers();
    busyRef.current = false;
    setRolling(false);
    setPendingChallenge(null);
    setSanctuaryResult(null);
    setWinner(null);
    setLastRoll(null);
    setTurnIdx(0);
    const resetPlayers = initialPlayers.map((pl) => ({
      ...pl,
      nodeIndex: 0,
      seals: [],
      wisdom: 20,
      skipNextTurn: false,
      shieldActive: false,
      caravanBoost: 0,
      momentumActive: false,
      actionCards: pl.actionCards.map((c) => ({ ...c })),
    }));
    syncPlayers(resetPlayers);
    setLogs([`Rematch started! First Guardian to collect ${targetSeals} Seals wins!`]);
  };

  const sortedStandings = [...players].sort(
    (a, b) => b.seals.length - a.seals.length || b.wisdom - a.wisdom
  );

  return (
    <div className="min-h-[calc(100vh-58px)] persian-bg-pattern py-5 px-3 sm:px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <button
            type="button"
            onClick={() => {
              clearAllTimers();
              busyRef.current = false;
              onExit();
            }}
            className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-[#8ce9df] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Exit Match
          </button>
          <div className="px-3.5 py-1.5 rounded-full bg-[#e9b949]/15 border border-[#e9b949]/40 text-xs font-bold text-[#fbe294]">
            Tabletop Battle • First to {targetSeals} Seals Wins
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Shared Tabletop Board */}
          <div className="lg:col-span-7 glass-panel gold-border-glow rounded-2xl p-2.5 sm:p-3.5 overflow-hidden">
            <PersianCorners color="#E9B949" size={20} />
            <div className="map-table-frame p-2 rounded-xl relative">
              <span aria-hidden="true" className="brass-rivet absolute top-1.5 left-1.5 z-20" />
              <span aria-hidden="true" className="brass-rivet absolute top-1.5 right-1.5 z-20" />
              <span aria-hidden="true" className="brass-rivet absolute bottom-1.5 right-1.5 z-20" />
              <span aria-hidden="true" className="brass-rivet absolute bottom-1.5 left-1.5 z-20" />
              <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-[#e9b949]/60 shadow-[inset_0_0_22px_rgba(0,0,0,0.45)]">
                <img
                  src="./assets/iran-map-board.jpg"
                  alt="Board Battle Track"
                  className="w-full h-full object-cover select-none"
                />

                {/* Track Connecting Ring */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  <polygon
                    points={BOARD_TRACK_NODES.map((n) => `${n.x},${n.y}`).join(' ')}
                    fill="none"
                    stroke="#E9B949"
                    strokeWidth="0.55"
                    strokeDasharray="1.3 1"
                    strokeOpacity="0.85"
                  />
                </svg>

                {/* 18 Nodes */}
                {BOARD_TRACK_NODES.map((node) => {
                  const isSanctuary = node.kind === 'sanctuary';
                  const isHazard = node.kind === 'hazard';
                  return (
                    <div
                      key={node.index}
                      style={{ left: `${node.x}%`, top: `${node.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      title={node.label}
                    >
                      <div
                        className={`rounded-full flex items-center justify-center font-bold border shadow-lg ${
                          isSanctuary
                            ? 'w-6 h-6 sm:w-9 sm:h-9 bg-[#071b24] border-[#e9b949] overflow-hidden'
                            : isHazard
                            ? 'w-4 h-4 sm:w-5 sm:h-5 bg-rose-900/95 border-rose-300 text-rose-100 text-[8px] sm:text-[9px]'
                            : 'w-4 h-4 sm:w-5 sm:h-5 bg-[#e9b949]/95 border-white text-[#141005] text-[8px] sm:text-[9px]'
                        }`}
                      >
                        {isSanctuary && node.regionId ? (
                          <RegionSealSvg regionId={node.regionId} unlocked size={24} />
                        ) : (
                          node.index
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Player Tokens */}
                {players.map((pl, idx) => {
                  const node = BOARD_TRACK_NODES[pl.nodeIndex];
                  const offsetX = (idx % 2 === 0 ? -1 : 1) * 1.8;
                  const offsetY = (idx < 2 ? -1 : 1) * 1.8;
                  return (
                    <div
                      key={pl.id}
                      style={{
                        left: `${node.x + offsetX}%`,
                        top: `${node.y + offsetY}%`,
                        borderColor: pl.avatar.color,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-9 sm:h-9 rounded-full border-2 overflow-hidden shadow-xl transition-all duration-300 ${
                        idx === turnIdx ? 'ring-2 sm:ring-4 ring-white scale-115 z-20' : 'z-10'
                      }`}
                      title={`${pl.name} (${pl.seals.length} Seals)`}
                    >
                      <img
                        src={pl.avatar.image}
                        alt={pl.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Ornate Chronicle Expedition Log */}
            <div className="mt-3 ivory-card rounded-xl p-3 max-h-36 overflow-y-auto space-y-1.5 border-[#c38c2b]">
              <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#8a5a0c] pb-1 border-b border-[#c8922e]/30">
                <ScrollText className="w-3.5 h-3.5" />
                Expedition Chronicle
              </div>
              {logs.map((entry, i) => (
                <div
                  key={i}
                  className={`text-xs flex items-start gap-2 ${
                    i === 0
                      ? 'text-[#0c2630] font-bold bg-[#e9b949]/20 rounded-md px-2 py-1 border-l-2 border-[#0d5c63]'
                      : 'text-[#3c4f57] font-medium px-2'
                  }`}
                >
                  <span className={i === 0 ? 'text-[#0d5c63]' : 'text-[#b8821d]'}>✦</span>
                  <span>{entry}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Illuminated Turn Console & Brass Standings */}
          <div className="lg:col-span-5 space-y-3.5">
            {/* Active Turn Card */}
            <div className="parchment-panel rounded-2xl p-5">
              <PersianCorners color="#B8821D" accent="#0D8A80" size={20} />
              <div className="flex items-center justify-between mb-3 gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="p-0.5 rounded-xl shrink-0 shadow-[0_6px_14px_rgba(0,0,0,0.3)]"
                    style={{
                      background: `linear-gradient(145deg, #fff2c2 0%, ${currentPlayer.avatar.color} 55%, #6b4509 100%)`,
                    }}
                  >
                    <img
                      src={currentPlayer.avatar.image}
                      alt={currentPlayer.name}
                      className="w-12 h-12 rounded-[10px] object-cover border-2 border-[#fffaf0]"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10.5px] uppercase font-extrabold tracking-[0.14em] text-[#9a6312]">
                      Active Turn
                    </div>
                    <div className="font-display text-base sm:text-lg font-bold text-[#0c2630] flex items-center gap-1.5 truncate">
                      <span className="truncate">{currentPlayer.name}</span>
                      {currentPlayer.isAI && <Bot className="w-4 h-4 text-[#0d5c63] shrink-0" />}
                    </div>
                  </div>
                </div>
                {lastRoll !== null && (
                  <div className="flex items-center gap-2 bg-gradient-to-b from-[#0b2733] to-[#041016] p-1.5 rounded-xl border-2 border-[#d4a342] shadow-[inset_0_2px_6px_rgba(0,0,0,0.65),0_4px_12px_rgba(0,0,0,0.28)] shrink-0">
                    <DieFace value={lastRoll} rolling={rolling} />
                  </div>
                )}
              </div>

              {/* Active Status Badges */}
              {(currentPlayer.shieldActive ||
                (currentPlayer.caravanBoost || 0) > 0 ||
                currentPlayer.momentumActive) && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {currentPlayer.shieldActive && (
                    <span className="px-2 py-0.5 rounded-full bg-teal-900 text-teal-100 text-[10px] font-bold flex items-center gap-1">
                      <Shield className="w-3 h-3" /> Shield Active
                    </span>
                  )}
                  {(currentPlayer.caravanBoost || 0) > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-800 text-emerald-100 text-[10px] font-bold">
                      +2 Caravan Ready
                    </span>
                  )}
                  {currentPlayer.momentumActive && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-800 text-amber-100 text-[10px] font-bold">
                      +20 Sanctuary Momentum
                    </span>
                  )}
                </div>
              )}

              {!currentPlayer.isAI && currentPlayer.skipNextTurn && (
                <div className="mb-3 p-2.5 rounded-xl bg-amber-100 border border-amber-600/50 text-xs font-bold text-amber-950">
                  Hazard Delay: Rest this turn to restore Compass Energy before rolling again.
                </div>
              )}

              <button
                type="button"
                disabled={currentPlayer.isAI || rolling || !!pendingChallenge || !!winner}
                onClick={() => executeRollForPlayer(turnIdx)}
                className="btn-brass w-full py-3.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 disabled:opacity-50 transition cursor-pointer"
              >
                <Dice5 className="w-5 h-5" />
                {currentPlayer.isAI
                  ? `${currentPlayer.name} is thinking...`
                  : currentPlayer.skipNextTurn
                  ? 'Rest & Continue Turn'
                  : rolling
                  ? 'Rolling Compass Die...'
                  : (currentPlayer.caravanBoost || 0) > 0
                  ? 'Roll Compass Die (+2 Caravan)'
                  : 'Roll Compass Die'}
              </button>

              {/* Player Action Cards */}
              {!currentPlayer.isAI && currentPlayer.actionCards.length > 0 && (
                <div className="mt-4">
                  <div className="text-[11px] font-extrabold uppercase text-[#0d5c63] mb-2">
                    Your Action Cards (Play before rolling)
                  </div>
                  <div className="space-y-1.5">
                    {currentPlayer.actionCards.map((c) => {
                      const accent =
                        c.type === 'shortcut'
                          ? 'border-emerald-600/50 bg-emerald-50'
                          : c.type === 'shield'
                          ? 'border-teal-600/50 bg-teal-50'
                          : c.type === 'boost'
                          ? 'border-amber-600/50 bg-amber-50'
                          : 'border-sky-600/50 bg-sky-50';
                      return (
                        <button
                          key={c.id}
                          type="button"
                          disabled={rolling || !!pendingChallenge || !!winner || currentPlayer.skipNextTurn}
                          onClick={() => handleUseActionCard(c)}
                          className={`w-full text-left p-2.5 rounded-xl border-2 transition cursor-pointer hover:brightness-95 disabled:opacity-45 disabled:cursor-not-allowed ${accent}`}
                        >
                          <div className="text-xs font-extrabold text-[#0c2630] flex items-center gap-1.5">
                            <Zap className="w-3.5 h-3.5 text-[#b45309]" />
                            {c.title}
                          </div>
                          <div className="text-[11px] text-[#32464f] font-medium">{c.description}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Sculpted Brass-Rimmed Guardian Standings Plaques */}
            <div className="glass-panel gold-border-glow rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between mb-1">
                <div className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#fbe294]">
                  Guardian Standings
                </div>
                <span className="text-[10px] font-semibold text-[#8ce9df]">
                  Goal: {targetSeals} Seals
                </span>
              </div>
              {players.map((pl, idx) => {
                const leader = sortedStandings[0];
                const isLeader =
                  leader &&
                  leader.id === pl.id &&
                  (pl.seals.length > 0 || pl.wisdom > 20);
                return (
                  <div
                    key={pl.id}
                    className={`p-2.5 sm:p-3 rounded-xl border flex items-center justify-between gap-2 transition ${
                      idx === turnIdx
                        ? 'bg-gradient-to-r from-[#133846] to-[#0a232e] border-[#e9b949]/80 shadow-[0_0_18px_rgba(233,185,73,0.18),inset_0_1px_0_rgba(255,241,194,0.2)]'
                        : 'bg-[#06161f]/90 border-[#e9b949]/20'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="relative shrink-0">
                        <img
                          src={pl.avatar.image}
                          alt={pl.name}
                          className="w-10 h-10 rounded-full object-cover border-2 shadow"
                          style={{ borderColor: pl.avatar.color }}
                        />
                        {isLeader && (
                          <span
                            title="Current Leader"
                            className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-gradient-to-b from-[#fff2c2] to-[#c8922e] border border-[#07161e] flex items-center justify-center shadow"
                          >
                            <Crown className="w-3 h-3 text-[#2a1903] fill-[#2a1903]/20" />
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="font-display text-xs font-bold text-[#faf3e0] flex items-center gap-1 truncate">
                          <span className="truncate">{pl.name}</span>
                          {pl.shieldActive && (
                            <Shield className="w-3.5 h-3.5 text-[#4fe6d7] shrink-0" />
                          )}
                        </div>
                        <div className="text-[11px] text-slate-300">
                          {pl.wisdom} Wisdom{pl.skipNextTurn ? ' • Resting next turn' : ''}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#041016] border border-[#e9b949]/45 text-xs font-extrabold text-[#fbe294] shrink-0 shadow-inner">
                      <Award className="w-3.5 h-3.5 text-[#4fe6d7]" />
                      {pl.seals.length}/{targetSeals}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Sanctuary Challenge Modal (Parchment Seal Trial) */}
      {pendingChallenge && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="parchment-panel max-w-lg w-full rounded-2xl p-6 space-y-4 overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <PersianCorners color="#C8922E" accent="#0D8A80" size={20} />
            <div className="flex items-center gap-3">
              <RegionSealSvg regionId={pendingChallenge.challenge.regionId} unlocked size={46} />
              <div>
                <div className="text-xs font-extrabold uppercase text-[#0d5c63] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#b45309]" />
                  Sanctuary Trial • {REGIONS.find((r) => r.id === pendingChallenge.challenge.regionId)?.name}
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0c2630]">
                  {pendingChallenge.challenge.title}
                </h3>
              </div>
            </div>
            <p className="text-sm text-[#1a2b33] leading-relaxed font-medium ivory-card p-3.5 rounded-xl">
              {pendingChallenge.challenge.question}
            </p>
            <div className="space-y-2">
              {pendingChallenge.challenge.options.map((opt, idx) => {
                const isCorrectOpt = idx === pendingChallenge.challenge.correctIdx;
                const isChosenOpt = sanctuaryResult?.chosenIdx === idx;
                let btnStyle =
                  'bg-white hover:bg-[#eef9f8] border-[#c8922e]/60 hover:border-[#0d5c63] text-[#0c2630]';

                if (sanctuaryResult) {
                  if (isCorrectOpt) {
                    btnStyle = 'bg-emerald-100 border-emerald-700 text-emerald-950';
                  } else if (isChosenOpt) {
                    btnStyle = 'bg-rose-100 border-rose-600 text-rose-950';
                  } else {
                    btnStyle = 'bg-white/60 border-slate-300 text-slate-500';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={!!sanctuaryResult}
                    onClick={() => handleAnswerSanctuary(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border-2 text-sm font-semibold transition shadow-sm flex items-center justify-between gap-2 ${
                      sanctuaryResult ? 'cursor-default' : 'cursor-pointer'
                    } ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {sanctuaryResult && isCorrectOpt && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    )}
                    {sanctuaryResult && isChosenOpt && !isCorrectOpt && (
                      <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {sanctuaryResult && (
              <div className="space-y-3 pt-1">
                <div
                  className={`p-3.5 rounded-xl text-xs sm:text-sm font-bold border ${
                    sanctuaryResult.isCorrect
                      ? 'bg-emerald-950 text-emerald-50 border-emerald-500'
                      : 'bg-rose-950 text-rose-50 border-rose-500'
                  }`}
                >
                  {sanctuaryResult.isCorrect
                    ? `${pendingChallenge.challenge.feedback} (+40 Wisdom)`
                    : 'Not quite! Review the highlighted correct answer above. (+10 Wisdom for trying)'}
                </div>
                <button
                  type="button"
                  onClick={handleContinueAfterSanctuary}
                  className="btn-turquoise w-full py-3 rounded-xl font-extrabold text-sm cursor-pointer"
                >
                  Continue Turn
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Match Winner Podium */}
      {winner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="glass-panel gold-border-glow max-w-md w-full rounded-2xl p-6 sm:p-8 text-center space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <Trophy className="w-14 h-14 text-[#e9b949] mx-auto" />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#faf3e0]">
              {winner.name} Wins!
            </h2>
            <p className="text-sm text-slate-300">
              Collected {winner.seals.length} Seals of Identity and {winner.wisdom} Wisdom across Iran!
            </p>
            <div className="bg-[#07161e]/85 rounded-xl p-3 border border-white/10 space-y-1.5 text-left">
              <div className="text-[10px] font-bold uppercase text-[#8ce9df]">
                Final Standings (Tie-Breaker: Highest Wisdom)
              </div>
              {sortedStandings.map((pl, rankIdx) => (
                <div
                  key={pl.id}
                  className="flex items-center justify-between text-xs text-slate-200 py-1 border-b border-white/5 last:border-0"
                >
                  <span className="font-bold">
                    #{rankIdx + 1} {pl.name}
                  </span>
                  <span className="text-[#fbe294] font-semibold">
                    {pl.seals.length} Seals • {pl.wisdom} Wisdom
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center gap-2 text-xs text-emerald-300">
              <CheckCircle2 className="w-4 h-4" />
              True teamwork &amp; heritage mastery!
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={handleRematch}
                className="flex-1 py-3 rounded-xl bg-[#e9b949] text-[#141005] font-bold text-sm flex items-center justify-center gap-1.5 hover:brightness-110 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Play Rematch
              </button>
              <button
                type="button"
                onClick={() => {
                  clearAllTimers();
                  busyRef.current = false;
                  onExit();
                }}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#2ec4b6] to-[#0fa3b1] text-[#05151c] font-bold text-sm cursor-pointer"
              >
                Main Menu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
