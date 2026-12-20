import type {
  BoardActionCard,
  EventCard,
  GlossaryTerm,
  PlayerAvatar,
  RegionId,
  RegionInfo,
  Relic,
} from '../types/game';

export const GLOBAL_GLOSSARY: Record<string, GlossaryTerm> = {
  heritage: {
    word: 'heritage',
    definition: 'Valuable traditions, art, and knowledge passed down from earlier generations.',
    persian: 'میراث فرهنگی و معنوی',
    example: 'Iran has a rich scientific and artistic heritage.',
  },
  astrolabe: {
    word: 'astrolabe',
    definition: 'A classic brass instrument used by astronomers to measure stars and time.',
    persian: 'اسطرلاب',
    example: 'Al-Biruni improved the design of the astrolabe.',
  },
  algorithm: {
    word: 'algorithm',
    definition: 'A clear step-by-step set of rules for solving a problem or running software.',
    persian: 'الگوریتم',
    example: 'The word algorithm comes from the Persian scholar Al-Khwarizmi.',
  },
  qanat: {
    word: 'qanat',
    definition: 'An ancient Iranian underground water channel that brings mountain water without wasting it.',
    persian: 'قنات / کاریز',
    example: 'A qanat keeps water cool under the desert sun.',
  },
  symmetry: {
    word: 'symmetry',
    definition: 'Balanced beauty where shapes match evenly on opposite sides.',
    persian: 'تقارن',
    example: 'Persian tilework uses mathematical symmetry.',
  },
  prescription: {
    word: 'prescription',
    definition: 'Written advice or medicine given by a doctor to help someone recover.',
    persian: 'نسخه درمانی',
    example: 'Ibn Sina wrote a careful prescription for rest and balance.',
  },
  conservation: {
    word: 'conservation',
    definition: 'Protecting wild animals, plants, and natural places from harm.',
    persian: 'حفاظت از محیط زیست',
    example: 'Youth volunteers help cheetah conservation in Touran.',
  },
  hospitality: {
    word: 'hospitality',
    definition: 'Welcoming guests warmly with generosity and kindness.',
    persian: 'مهمان‌نوازی',
    example: 'Iranian hospitality makes visitors feel at home.',
  },
  verify: {
    word: 'verify',
    definition: 'To check carefully whether information is true using reliable facts.',
    persian: 'راستی‌آزمایی کردن',
    example: 'Always verify a headline before sharing it online.',
  },
  empathy: {
    word: 'empathy',
    definition: 'Understanding and caring about what another person feels.',
    persian: 'همدلی',
    example: "Saadi's poem Bani Adam teaches empathy across the world.",
  },
  calligraphy: {
    word: 'calligraphy',
    definition: 'The fine art of beautiful handwriting.',
    persian: 'خوشنویسی',
    example: 'Calligraphy adorns the turquoise domes of Isfahan.',
  },
  resilience: {
    word: 'resilience',
    definition: 'The strength to stay calm, adapt, and recover from stress or difficulty.',
    persian: 'تاب‌آوری',
    example: 'Healthy sleep and family support build resilience.',
  },
};

export const AVATARS: PlayerAvatar[] = [
  {
    id: 'sina',
    name: 'Sina',
    role: 'Compass Navigator',
    trait: 'Science & Logic Explorer',
    color: '#2EC4B6',
    image: './assets/avatar-sina.jpg',
    startingPerk: '+10 Starting Wisdom & Science intuition',
  },
  {
    id: 'darya',
    name: 'Darya',
    role: 'Manuscript Scholar',
    trait: 'Culture & Literature Expert',
    color: '#E9B949',
    image: './assets/avatar-darya.jpg',
    startingPerk: '+1 Free Hint in Reading & Poetry tasks',
  },
  {
    id: 'parsa',
    name: 'Parsa',
    role: 'Eco-Guardian',
    trait: 'Nature & Craft Defender',
    color: '#52B788',
    image: './assets/avatar-parsa.jpg',
    startingPerk: '+1 Extra Compass Energy capacity',
  },
  {
    id: 'noor',
    name: 'Noor',
    role: 'Cyber Chronicler',
    trait: 'AI & Media Literacy Specialist',
    color: '#72B5E8',
    image: './assets/avatar-noor.jpg',
    startingPerk: 'Extra shield against digital traps',
  },
];

export const REGIONS: RegionInfo[] = [
  {
    id: 'isfahan',
    cardCodePrefix: 'ISF',
    name: 'Isfahan',
    subtitle: 'Dome of Sacred Geometry',
    persianTheme: 'هویت اسلامی–ایرانی: هنر، معماری و صنایع دستی',
    modernHook: 'Cultural Preservation & Art vs. Mass Imitation',
    textbookLink: 'Grade 11 Lesson 3 (Culture & Art) + Page 6 #6 & #12',
    scholarOrSymbol: 'Master Tile-Maker of Naqsh-e Jahan',
    image: './assets/region-isfahan.jpg',
    accentColor: '#2EC4B6',
    mapPos: { x: 44, y: 50 },
    neighbors: ['hamadan', 'tehran', 'touran', 'shiraz'],
    sealName: 'Seal of Sacred Craft',
    introNarration:
      'Welcome to Isfahan! In the Naqsh-e Jahan workshop, an online guidebook has mixed up Persian arts, and a Girih mosaic panel is missing. Speak with the master artisan, rebuild the geometric tiles, and fix the brochure.',
    culturalTakeaway:
      'Iranian-Islamic art unites mathematical symmetry, natural materials, and spiritual harmony—reminding youth to value authentic craft over careless imitation.',
    keyVocab: [
      GLOBAL_GLOSSARY.symmetry,
      GLOBAL_GLOSSARY.calligraphy,
      GLOBAL_GLOSSARY.heritage,
    ],
  },
  {
    id: 'hamadan',
    cardCodePrefix: 'HAM',
    name: 'Hamadan & Ray',
    subtitle: 'House of Healing & Elders',
    persianTheme: 'مرجعیت علمی (ابن‌سینا و رازی) + سبک زندگی سالم و احترام به بزرگترها',
    modernHook: 'Mental Health & Balance in a Hyper-Connected World',
    textbookLink: 'Grade 10 L3, Grade 11 L2 & Grade 12 L1 + Page 6 #2',
    scholarOrSymbol: 'Ibn Sina (Avicenna) & Zakariya al-Razi',
    image: './assets/region-hamadan.jpg',
    accentColor: '#E9B949',
    mapPos: { x: 36, y: 39 },
    neighbors: ['maragheh', 'tehran', 'isfahan'],
    sealName: 'Seal of Balanced Healing',
    introNarration:
      "Inside Avicenna's historic healing study, two visitors seek help: a screen-exhausted student and a tired grandfather. Use English medical notes, balance the brass apothecary scale, and write a wise prescription!",
    culturalTakeaway:
      'Centuries before modern wellness apps, Iranian-Islamic medicine taught that physical health, mental peace, nature, and gratitude toward elders belong together.',
    keyVocab: [
      GLOBAL_GLOSSARY.prescription,
      GLOBAL_GLOSSARY.resilience,
    ],
  },
  {
    id: 'maragheh',
    cardCodePrefix: 'MAR',
    name: 'Maragheh & Nishapur',
    subtitle: 'The Starlit Observatory',
    persianTheme: 'مرجعیت علمی ایران در نجوم و ریاضیات و اخلاق علم',
    modernHook: 'AI Ethics, Scientific Truth & Future Learning',
    textbookLink: 'Grade 10 Lesson 3 (Value of Knowledge) + Page 6 #3 & #10',
    scholarOrSymbol: 'Al-Biruni, Al-Khwarizmi & Nasir al-Din al-Tusi',
    image: './assets/region-maragheh.jpg',
    accentColor: '#72B5E8',
    mapPos: { x: 31, y: 24 },
    neighbors: ['hamadan', 'tehran'],
    sealName: 'Seal of Celestial Truth',
    introNarration:
      'High above Maragheh, an AI encyclopedia has scrambled the contributions of Al-Biruni, Al-Khwarizmi, and Al-Tusi. Align the rotating brass astrolabe and debug the AI errors!',
    culturalTakeaway:
      'Modern computer algorithms and astronomy stand on the shoulders of Iranian-Islamic scholars who pursued truth with accuracy and ethical responsibility.',
    keyVocab: [
      GLOBAL_GLOSSARY.astrolabe,
      GLOBAL_GLOSSARY.algorithm,
      GLOBAL_GLOSSARY.verify,
    ],
  },
  {
    id: 'touran',
    cardCodePrefix: 'TOU',
    name: 'Touran Reserve',
    subtitle: 'Trail of the Persian Cheetah',
    persianTheme: 'حفاظت از طبیعت و یوز ایرانی + مهندسی بومی قنات',
    modernHook: 'Climate Crisis, Water Wisdom & Youth Eco-Action',
    textbookLink: 'Grade 10 Lesson 1 (Saving Nature) + Page 6 #1 & #9',
    scholarOrSymbol: 'Asiatic Cheetah & Ancient Qanat Engineers',
    image: './assets/region-touran.jpg',
    accentColor: '#52B788',
    mapPos: { x: 56, y: 35 },
    neighbors: ['tehran', 'isfahan', 'shiraz'],
    sealName: 'Seal of Living Earth',
    introNarration:
      'Drought threatens the Touran wildlife corridor! Read the English ranger dispatches, restore ancient underground Qanat channels, protect the endangered Iranian Cheetah, and craft a youth climate pledge.',
    culturalTakeaway:
      'Protecting biodiversity combines ancient sustainable Iranian engineering like Qanats with active youth responsibility today.',
    keyVocab: [
      GLOBAL_GLOSSARY.qanat,
      GLOBAL_GLOSSARY.conservation,
    ],
  },
  {
    id: 'shiraz',
    cardCodePrefix: 'SHZ',
    name: 'Shiraz & Mashhad',
    subtitle: 'Gates of Hospitality & Soul',
    persianTheme: 'مرجعیت معنوی، فرهنگ زیارت، گردشگری و ادب فارسی',
    modernHook: 'Global Peace, Cultural Diplomacy & Overcoming Stereotypes',
    textbookLink: 'Grade 10 Lesson 4 (Tourism) + Page 6 #6 & #11',
    scholarOrSymbol: 'Saadi of Shiraz & Khorasan Hospitality',
    image: './assets/region-shiraz.jpg',
    accentColor: '#F4A261',
    mapPos: { x: 47, y: 66 },
    neighbors: ['isfahan', 'touran'],
    sealName: 'Seal of Radiant Soul',
    introNarration:
      'An international travel writer is visiting Iran for the first time with confusing rumors in mind. Guide her with warm, confident English dialogue and rebuild Saadi’s universal verse, Bani Adam!',
    culturalTakeaway:
      'From Mashhad’s generous hospitality to Saadi’s Bani Adam woven on a Persian carpet at the UN, Iran’s spiritual culture speaks a universal language of kindness and dignity.',
    keyVocab: [
      GLOBAL_GLOSSARY.hospitality,
      GLOBAL_GLOSSARY.empathy,
    ],
  },
  {
    id: 'tehran',
    cardCodePrefix: 'TEH',
    name: 'Tehran Cyber-Hub',
    subtitle: 'The Modern Media Nexus',
    persianTheme: 'نقش نوجوان ایرانی در فضای مجازی، سواد رسانه‌ای و آینده شغلی',
    modernHook: 'Media Literacy, Digital Privacy & Future Careers',
    textbookLink: 'Page 6 #4 (Media), #5 (Future of Work), #7 (Cybersecurity), #13',
    scholarOrSymbol: 'Young Iranian Digital Ambassadors',
    image: './assets/region-tehran.jpg',
    accentColor: '#38BDF8',
    mapPos: { x: 45, y: 34 },
    neighbors: ['maragheh', 'hamadan', 'touran', 'isfahan'],
    sealName: 'Seal of Enlightened Future',
    introNarration:
      'Warning! Viral misinformation and unsafe links are flooding the Youth Archive Terminal. Put on your fact-checker badge, test suspicious messages in real time, and protect digital truth!',
    culturalTakeaway:
      'Being a proud modern Iranian student means mastering English and technology with critical thinking, digital safety, and honest storytelling.',
    keyVocab: [
      GLOBAL_GLOSSARY.verify,
      GLOBAL_GLOSSARY.algorithm,
    ],
  },
];

export const RELICS: Relic[] = [
  {
    id: 'relic-tile',
    name: 'Lapis Girih Compass',
    regionId: 'isfahan',
    persianTitle: 'قطب‌نمای گره‌چینی لاجورد',
    powerTitle: 'Artisan Eye',
    powerDescription: 'Highlights spatial geometry clues and grants +15 bonus Wisdom on accuracy.',
    iconName: 'Sparkles',
  },
  {
    id: 'relic-scale',
    name: "Avicenna's Brass Scale",
    regionId: 'hamadan',
    persianTitle: 'ترازوی حکمت ابن‌سینا',
    powerTitle: 'Restorative Pulse',
    powerDescription: 'Can be activated once to restore +2 Compass Energy on the map.',
    iconName: 'Scale',
  },
  {
    id: 'relic-astrolabe',
    name: "Al-Biruni's Star Ring",
    regionId: 'maragheh',
    persianTitle: 'حلقه نجومی ابوریحان',
    powerTitle: 'Precision Sight',
    powerDescription: 'Reveals one guaranteed true answer or verifies a claim in any challenge.',
    iconName: 'Compass',
  },
  {
    id: 'relic-qanat',
    name: 'Emerald Qanat Seal',
    regionId: 'touran',
    persianTitle: 'مهر آب حیات قنات',
    powerTitle: 'Flowing Reserve',
    powerDescription: 'Reduces travel energy fatigue and unlocks bonus eco-facts in the Codex.',
    iconName: 'Droplets',
  },
  {
    id: 'relic-scroll',
    name: 'Scroll of Bani Adam',
    regionId: 'shiraz',
    persianTitle: 'طومار بنی‌آدم سعدی',
    powerTitle: 'Envoy Grace',
    powerDescription: 'Increases Cultural Empathy score and protects against negative Event outcomes.',
    iconName: 'Feather',
  },
  {
    id: 'relic-lens',
    name: 'Prism Truth Key',
    regionId: 'tehran',
    persianTitle: 'کلید منشور حقیقت',
    powerTitle: 'Signal Shield',
    powerDescription: 'Unlocks the Grand Convergence Finale when paired with the other Seals.',
    iconName: 'ShieldCheck',
  },
];

export const EVENT_CARDS: EventCard[] = [
  {
    id: 'evt-1',
    code: 'EVT-01',
    title: 'The Viral Rumor',
    category: 'Modern Challenge',
    scenario:
      'On the road, a classmate shares a dramatic video claiming "ancient Persian Qanats no longer work anywhere in Iran." No source is shown.',
    choices: [
      {
        label: 'Politely ask for a reliable source and share UNESCO facts about active Qanats in Yazd & Gonabad.',
        outcomeText: 'Great critical thinking! Your classmate appreciates the real facts and learns to verify sources.',
        wisdomDelta: 20,
        energyDelta: 0,
        competency: 'criticalThinking',
      },
      {
        label: 'Repost it immediately so people notice the water problem faster.',
        outcomeText: 'Spreading unverified claims creates confusion even when intentions are good. Always check first!',
        wisdomDelta: 5,
        energyDelta: -1,
        competency: 'criticalThinking',
      },
    ],
  },
  {
    id: 'evt-2',
    code: 'EVT-02',
    title: 'Caravansarai Elder',
    category: 'Silk Road Blessing',
    scenario:
      'At an old roadside teahouse, an elderly calligrapher offers to share traditional wisdom if you take time to listen carefully without rushing to your phone.',
    choices: [
      {
        label: 'Take a quick selfie for social media and hurry back onto the road.',
        outcomeText: 'You saved a few minutes, but missed a rich life lesson from an elder.',
        wisdomDelta: 5,
        energyDelta: 0,
        competency: 'civicEmpathy',
      },
      {
        label: 'Put your phone away, greet him respectfully in English & Persian, and take notes in your journal.',
        outcomeText: 'He smiles warmly and gifts you a traditional proverb plus fresh saffron tea (+1 Energy, +20 Wisdom)!',
        wisdomDelta: 20,
        energyDelta: 1,
        competency: 'civicEmpathy',
      },
    ],
  },
  {
    id: 'evt-3',
    code: 'EVT-03',
    title: 'Fast-Fashion Temptation',
    category: 'Cultural Dilemma',
    scenario:
      'Your team needs souvenirs for an international youth festival. One shop sells cheap plastic imitations; next door, a local family sells hand-printed Kalamkari cloth.',
    choices: [
      {
        label: 'Choose authentic hand-printed Kalamkari and prepare an English story card explaining the craft.',
        outcomeText: 'Guests love the real story behind the art, and local artisans thrive!',
        wisdomDelta: 25,
        energyDelta: 0,
        competency: 'culturalWisdom',
      },
      {
        label: 'Buy the cheap plastic copies to hand out bigger bags.',
        outcomeText: 'The plastic breaks quickly and teaches visitors nothing about Iranian craftsmanship.',
        wisdomDelta: 5,
        energyDelta: -1,
        competency: 'culturalWisdom',
      },
    ],
  },
  {
    id: 'evt-4',
    code: 'EVT-04',
    title: 'Late-Night Screen Trap',
    category: 'Modern Challenge',
    scenario:
      'It is 1:00 AM before your school English presentation. Your phone keeps buzzing with short videos, while Avicenna’s rule reminds you that sleep sharpens memory.',
    choices: [
      {
        label: 'Keep scrolling until 3:00 AM to relax.',
        outcomeText: 'Blue light exhausts your focus. You lose 1 Compass Energy from fatigue.',
        wisdomDelta: 0,
        energyDelta: -1,
        competency: 'scienceLogic',
      },
      {
        label: 'Enable airplane mode, drink warm herbal tea, and get 7 hours of peaceful sleep.',
        outcomeText: 'Smart self-care! You wake up energized with crystal-clear focus.',
        wisdomDelta: 20,
        energyDelta: 1,
        competency: 'scienceLogic',
      },
    ],
  },
  {
    id: 'evt-5',
    code: 'EVT-05',
    title: 'AI Translation Slip',
    category: 'Modern Challenge',
    scenario:
      'An automatic translator misspells the Persian name "Khwarizmi" and calls algebra a purely European invention on a school poster.',
    choices: [
      {
        label: 'Edit the English text yourself, cite Al-Khwarizmi’s book Al-Jabr, and double-check every name.',
        outcomeText: 'Your careful English editing turns a robotic mistake into a proud scientific correction!',
        wisdomDelta: 25,
        energyDelta: 0,
        competency: 'fluency',
      },
      {
        label: 'Leave the AI text untouched because fixing it takes time.',
        outcomeText: 'Blindly trusting AI spreads historical errors. Good scholars always review!',
        wisdomDelta: 5,
        energyDelta: -1,
        competency: 'fluency',
      },
    ],
  },
  {
    id: 'evt-6',
    code: 'EVT-06',
    title: 'Lost Backpacker at the Bazaar',
    category: 'Silk Road Blessing',
    scenario:
      'A polite tourist asks for help in English near a crossroads, holding an outdated paper map while searching for the Historic Mosque and Pottery Market.',
    choices: [
      {
        label: 'Point silently and walk away quickly.',
        outcomeText: 'Missed a golden chance to practice English and represent warm Iranian hospitality.',
        wisdomDelta: 5,
        energyDelta: 0,
        competency: 'civicEmpathy',
      },
      {
        label: 'Give clear step-by-step English directions ("Go straight, turn left at the turquoise arch...") and walk partway with them.',
        outcomeText: 'True Iranian hospitality in action! Your clear English earns deep gratitude.',
        wisdomDelta: 25,
        energyDelta: 0,
        competency: 'fluency',
      },
    ],
  },
];

export const BOARD_ACTION_CARDS: BoardActionCard[] = [
  {
    id: 'act-shortcut',
    title: 'Silk Road Caravan',
    description: 'Jump +2 extra spaces along the Silk Road on your next move!',
    type: 'shortcut',
  },
  {
    id: 'act-boost',
    title: "Scholar's Momentum",
    description: 'Gain +20 Bonus Wisdom when you claim your next Sanctuary Seal!',
    type: 'boost',
  },
  {
    id: 'act-shield',
    title: 'Astrolabe Shield',
    description: 'Protects you from losing a turn or Wisdom on hazard spaces.',
    type: 'shield',
  },
  {
    id: 'act-debate',
    title: 'Friendly Debate',
    description: 'Challenge all rivals with an English fact: earn +15 Wisdom!',
    type: 'debate',
  },
];

// 18-node physical/digital tabletop track connecting all 6 Sanctuaries cleanly
export interface BoardTrackNode {
  index: number;
  label: string;
  kind: 'gate' | 'sanctuary' | 'event' | 'caravansarai' | 'hazard';
  regionId?: RegionId;
  x: number;
  y: number;
}

export const BOARD_TRACK_NODES: BoardTrackNode[] = [
  { index: 0, label: 'Heritage Gate', kind: 'gate', x: 39, y: 63 },
  { index: 1, label: 'Artisan Path', kind: 'caravansarai', x: 34, y: 52 },
  { index: 2, label: 'Hamadan & Ray', kind: 'sanctuary', regionId: 'hamadan', x: 36, y: 39 },
  { index: 3, label: 'Scroll Bazaar', kind: 'event', x: 30, y: 31 },
  { index: 4, label: 'Maragheh Observatory', kind: 'sanctuary', regionId: 'maragheh', x: 31, y: 24 },
  { index: 5, label: 'Mountain Pass', kind: 'caravansarai', x: 39, y: 28 },
  { index: 6, label: 'Tehran Cyber-Hub', kind: 'sanctuary', regionId: 'tehran', x: 45, y: 34 },
  { index: 7, label: 'Silk Crossroads', kind: 'event', x: 52, y: 29 },
  { index: 8, label: 'Touran Reserve', kind: 'sanctuary', regionId: 'touran', x: 56, y: 35 },
  { index: 9, label: 'Desert Mirage', kind: 'hazard', x: 64, y: 41 },
  { index: 10, label: 'Qanat Oasis', kind: 'caravansarai', x: 64, y: 53 },
  { index: 11, label: 'Signal Storm', kind: 'hazard', x: 62, y: 65 },
  { index: 12, label: 'Caravan Bridge', kind: 'event', x: 55, y: 73 },
  { index: 13, label: 'Shiraz & Mashhad', kind: 'sanctuary', regionId: 'shiraz', x: 47, y: 66 },
  { index: 14, label: 'Elder Teahouse', kind: 'caravansarai', x: 53, y: 58 },
  { index: 15, label: 'Wisdom Trial', kind: 'event', x: 51, y: 48 },
  { index: 16, label: 'Isfahan Sanctuary', kind: 'sanctuary', regionId: 'isfahan', x: 44, y: 50 },
  { index: 17, label: 'Lantern Plaza', kind: 'caravansarai', x: 41, y: 56 },
];
