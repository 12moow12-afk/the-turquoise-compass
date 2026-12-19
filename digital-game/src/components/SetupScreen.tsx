import React, { useState } from 'react';
import { ArrowLeft, Bot, Check, Play, Sparkles, User, Users } from 'lucide-react';
import { AVATARS } from '../data/worldData';
import type { BoardPlayer, GameMode } from '../types/game';
import { sound } from '../utils/sound';
import { BrassDivider, PersianCorners } from './PersianFrame';

interface SetupScreenProps {
  mode: GameMode;
  onBack: () => void;
  onLaunchStory: (playerName: string, avatarId: string) => void;
  onLaunchBoard: (players: BoardPlayer[], targetSeals: number) => void;
}

export const SetupScreen: React.FC<SetupScreenProps> = ({
  mode,
  onBack,
  onLaunchStory,
  onLaunchBoard,
}) => {
  const [storyName, setStoryName] = useState('Navigator');
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0].id);

  // Board mode roster (2 to 4 players)
  const [playerCount, setPlayerCount] = useState(2);
  const [targetSeals, setTargetSeals] = useState(4);
  const [roster, setRoster] = useState([
    { name: 'Player 1 (Sina)', isAI: false, avatarIdx: 0 },
    { name: 'Darya Bot', isAI: true, avatarIdx: 1 },
    { name: 'Parsa Bot', isAI: true, avatarIdx: 2 },
    { name: 'Noor Bot', isAI: true, avatarIdx: 3 },
  ]);

  const handleLaunchBoard = () => {
    sound.success();
    const active: BoardPlayer[] = roster.slice(0, playerCount).map((r, i) => ({
      id: `p-${i}`,
      name: r.name.trim() || AVATARS[r.avatarIdx].name,
      isAI: r.isAI,
      avatar: AVATARS[r.avatarIdx],
      nodeIndex: 0,
      seals: [],
      wisdom: 20,
      actionCards: [
        {
          id: `init-${i}-1`,
          title: 'Silk Road Caravan',
          description: 'Jump +2 extra spaces along the Silk Road on your next move!',
          type: 'shortcut',
        },
        {
          id: `init-${i}-2`,
          title: 'Astrolabe Shield',
          description: 'Protects you from losing a turn or Wisdom on hazard spaces.',
          type: 'shield',
        },
      ],
      skipNextTurn: false,
      shieldActive: false,
    }));
    onLaunchBoard(active, targetSeals);
  };

  return (
    <div className="min-h-[calc(100vh-58px)] persian-bg-pattern py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          type="button"
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-[#8ce9df] transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Main Menu
        </button>

        {mode === 'story' ? (
          <div className="parchment-panel rounded-2xl p-6 sm:p-8 overflow-hidden">
            <PersianCorners color="#C8922E" accent="#0D8A80" size={24} />
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-6 h-6 text-[#b45309]" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0c2630]">
                Prepare Your Story Expedition
              </h2>
            </div>
            <p className="text-sm text-[#2e424b] mb-4 font-medium">
              Choose your Navigator name and Guardian character. Your name will appear on your official Guardian Certificate!
            </p>
            <BrassDivider className="mb-5 opacity-75" />

            <div className="mb-6">
              <label
                htmlFor="story-navigator-name"
                className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#0d5c63] mb-2"
              >
                Navigator / Team Name
              </label>
              <input
                id="story-navigator-name"
                type="text"
                maxLength={28}
                value={storyName}
                onChange={(e) => setStoryName(e.target.value)}
                placeholder="Enter your name or SAMPAD team name..."
                className="w-full sm:max-w-md px-4 py-3 rounded-xl bg-[#fffdf7] border-2 border-[#c8922e]/70 text-[#0c2630] font-semibold shadow-[inset_0_2px_4px_rgba(0,0,0,0.08)] focus:outline-none focus:border-[#0d5c63]"
              />
            </div>

            <div className="mb-7">
              <div className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0d5c63] mb-3">
                Select Guardian Avatar
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {AVATARS.map((av) => {
                  const active = selectedAvatar === av.id;
                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => {
                        sound.click();
                        setSelectedAvatar(av.id);
                      }}
                      style={{
                        boxShadow: active
                          ? `0 12px 28px ${av.color}45, inset 0 1px 0 rgba(255,241,194,0.35)`
                          : undefined,
                      }}
                      className={`heirloom-sheen rounded-2xl p-3.5 text-left transition border-2 cursor-pointer relative ${
                        active
                          ? 'bg-gradient-to-b from-[#103847] to-[#061820] border-[#fbe294] text-[#faf3e0] -translate-y-0.5'
                          : 'ivory-card border-[#c8922e]/65 hover:border-[#0d5c63] text-[#132229] hover:-translate-y-0.5'
                      }`}
                    >
                      {active && (
                        <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-gradient-to-b from-[#fff2c2] to-[#c8922e] text-[#1c1304] flex items-center justify-center shadow-md z-10 border border-white">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                      )}
                      <div
                        className="p-0.5 rounded-xl mb-3 shadow-md"
                        style={{
                          background: active
                            ? `linear-gradient(145deg, #fff2c2 0%, ${av.color} 55%, #6b4509 100%)`
                            : 'linear-gradient(145deg, #e9c97a 0%, #c8922e 100%)',
                        }}
                      >
                        <img
                          src={av.image}
                          alt={av.name}
                          className="w-full aspect-square object-cover rounded-[10px]"
                        />
                      </div>
                      <div className="font-display font-bold text-base">
                        {av.name}
                      </div>
                      <div className={`text-xs font-bold ${active ? 'text-[#8ce9df]' : 'text-[#0d5c63]'}`}>
                        {av.role}
                      </div>
                      <div className={`mt-1.5 text-[11px] leading-snug ${active ? 'text-[#fbe294]' : 'text-[#784b0a]'}`}>
                        Perk: {av.startingPerk}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                sound.success();
                onLaunchStory(storyName.trim() || 'Navigator', selectedAvatar);
              }}
              className="btn-turquoise w-full sm:w-auto px-8 py-3.5 rounded-xl font-extrabold text-base transition inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              Begin Journey Across Iran
            </button>
          </div>
        ) : (
          <div className="parchment-panel rounded-2xl p-6 sm:p-8 overflow-hidden">
            <PersianCorners color="#C8922E" accent="#0D8A80" size={24} />
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-6 h-6 text-[#b45309]" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0c2630]">
                Board Battle Match Setup
              </h2>
            </div>
            <p className="text-sm text-[#2e424b] mb-6 font-medium">
              Play together on one screen (2–4 friends) or compete against smart AI Scholars. First Guardian to collect the target Seals wins!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="ivory-card rounded-xl p-4">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#0d5c63] mb-2">
                  Number of Players
                </div>
                <div className="flex gap-2">
                  {[2, 3, 4].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        sound.click();
                        setPlayerCount(n);
                      }}
                      className={`flex-1 py-2 rounded-lg font-bold text-sm transition cursor-pointer ${
                        playerCount === n
                          ? 'bg-[#0d5c63] text-[#fef3c7] shadow'
                          : 'bg-[#efe2c2] text-[#16242b] hover:bg-[#e5d2a4]'
                      }`}
                    >
                      {n} Players
                    </button>
                  ))}
                </div>
              </div>

              <div className="ivory-card rounded-xl p-4">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#9a6312] mb-2">
                  Victory Goal (Match Length)
                </div>
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                  {[
                    { count: 3, label: 'Quick (3 Seals)' },
                    { count: 4, label: 'Standard (4 Seals)' },
                    { count: 6, label: 'Grand (6 Seals)' },
                  ].map((opt) => (
                    <button
                      key={opt.count}
                      type="button"
                      onClick={() => {
                        sound.click();
                        setTargetSeals(opt.count);
                      }}
                      className={`py-2 px-1.5 sm:px-2 rounded-lg font-bold text-[11px] sm:text-xs leading-tight transition cursor-pointer ${
                        targetSeals === opt.count
                          ? 'bg-[#c8922e] text-white shadow'
                          : 'bg-[#efe2c2] text-[#16242b] hover:bg-[#e5d2a4]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
              {roster.slice(0, playerCount).map((slot, idx) => {
                const av = AVATARS[slot.avatarIdx];
                return (
                  <div
                    key={idx}
                    className="ivory-card rounded-xl p-4 flex items-center gap-3.5"
                  >
                    <img
                      src={av.image}
                      alt={av.name}
                      className="w-14 h-14 rounded-xl object-cover border-2"
                      style={{ borderColor: av.color }}
                    />
                    <div className="flex-1 min-w-0">
                      <input
                        type="text"
                        aria-label={`Player ${idx + 1} name`}
                        value={slot.name}
                        maxLength={20}
                        onChange={(e) => {
                          const next = [...roster];
                          next[idx] = { ...next[idx], name: e.target.value };
                          setRoster(next);
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#c8922e]/60 text-sm font-bold text-[#0c2630] mb-2"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            sound.click();
                            const next = [...roster];
                            next[idx] = { ...next[idx], isAI: false };
                            setRoster(next);
                          }}
                          className={`px-2.5 py-1 rounded-md text-xs font-bold flex items-center gap-1 cursor-pointer ${
                            !slot.isAI
                              ? 'bg-[#0d5c63] text-white'
                              : 'bg-[#efe2c2] text-slate-600'
                          }`}
                        >
                          <User className="w-3 h-3" /> Human
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            sound.click();
                            const next = [...roster];
                            next[idx] = { ...next[idx], isAI: true };
                            setRoster(next);
                          }}
                          className={`px-2.5 py-1 rounded-md text-xs font-bold flex items-center gap-1 cursor-pointer ${
                            slot.isAI
                              ? 'bg-[#c8922e] text-white'
                              : 'bg-[#efe2c2] text-slate-600'
                          }`}
                        >
                          <Bot className="w-3 h-3" /> AI Bot
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleLaunchBoard}
              className="btn-brass w-full sm:w-auto px-8 py-3.5 rounded-xl font-extrabold text-base transition inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              Start Tabletop Battle
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
