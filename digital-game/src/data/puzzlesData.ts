import type { RegionId } from '../types/game';

/* ---------------- 1. ISFAHAN: DIALOGUE + GIRIH TILE GRID + BROCHURE FIX ---------------- */
export const ISFAHAN_DATA = {
  dialogue: [
    {
      speaker: 'Master Bahram',
      prompt:
        'Salaam, young navigator! Look at these visitors rushing past our workshop to buy cheap plastic souvenirs. How would you invite them to respect real Persian art?',
      options: [
        {
          text: 'Hello! Every hand-painted turquoise tile tells a centuries-old story of math and patience.',
          feedback: 'Wonderful! Polite, clear English that connects craft, geometry, and heritage.',
          points: 20,
        },
        {
          text: 'Don’t waste your money on cheap plastic—those factory souvenirs have zero cultural value.',
          feedback: 'Too harsh—true cultural ambassadors persuade gently with pride and facts.',
          points: 5,
        },
        {
          text: 'You can see our handmade Girih patterns and calligraphy right here—would you like to try?',
          feedback: 'Inviting visitors to experience the art firsthand is warm and persuasive!',
          points: 20,
        },
      ],
    },
    {
      speaker: 'Master Bahram',
      prompt:
        'Excellent! Now a museum curator asks: "What makes Persian Girih tilework special compared to random decoration?"',
      options: [
        {
          text: 'It uses identical machine-printed stickers so artisans do not need to measure angles.',
          feedback: 'Actually, Girih masters measure exact geometric angles and cut each tile by hand.',
          points: 5,
        },
        {
          text: 'It combines mathematical symmetry with natural turquoise and lapis colors to create harmony.',
          feedback: 'Spot on! You explained both science (symmetry) and spiritual aesthetics (harmony).',
          points: 20,
        },
        {
          text: 'It is sketched freely without geometry so every corner looks irregular.',
          feedback: 'Not quite—Girih relies on precise geometric planning and balanced symmetry.',
          points: 5,
        },
      ],
    },
  ],
  girihRules: [
    'Rule 1: Place a Gold Rosette in the exact center (Row 2, Column 2).',
    'Rule 2: Place Turquoise Stars in all four corners of the 3x3 frame.',
    'Rule 3: Place Lapis Borders in the four remaining edge middle spaces.',
  ],
  // Expected 3x3 pattern:
  // star  border star
  // border rosette border
  // star  border star
  girihTarget: [
    'star', 'border', 'star',
    'border', 'rosette', 'border',
    'star', 'border', 'star',
  ] as const,
  brochureSegments: [
    {
      id: 'b1',
      before: 'Welcome to Naqsh-e Jahan Square in Isfahan! Its historic mosques are famous for ',
      buggy: 'plain gray concrete roofs',
      correct: 'brilliant turquoise tiled domes',
      options: [
        'plain gray concrete roofs',
        'simple flat wooden roofs',
        'brilliant turquoise tiled domes',
      ],
      after: ' that shine under the desert sky. ',
    },
    {
      id: 'b2',
      before: 'Inside the bazaar, skilled artisans create Mina’kari and carpets ',
      buggy: 'using careless factory machines',
      correct: 'by hand with traditional symmetry',
      options: [
        'using careless factory machines',
        'by hand with traditional symmetry',
        'without any cultural meaning',
      ],
      after: '. ',
    },
    {
      id: 'b3',
      before: 'Young students today preserve this living heritage by ',
      buggy: 'hiding old crafts in dark basements',
      correct: 'sharing authentic stories in English with the world',
      options: [
        'sharing authentic stories in English with the world',
        'hiding old crafts in dark basements',
        'copying mass-market plastic trends',
      ],
      after: '.',
    },
  ],
};

/* ---------------- 2. HAMADAN: AVICENNA APOTHECARY + PRESCRIPTION ---------------- */
export const HAMADAN_DATA = {
  patients: [
    {
      id: 'p1',
      name: 'Aria (Grade 8 Student)',
      complaint:
        '“I stay up scrolling on my phone until 1:00 AM before English quizzes. My eyes hurt, I feel anxious, and I skip breakfast.”',
      neededIds: ['saffron-tea', 'digital-sunset', 'balanced-breakfast'],
      items: [
        { id: 'energy-drink', label: 'Double Sugar Energy Drink', tag: 'Quick Caffeine', healthy: false },
        { id: 'saffron-tea', label: 'Warm Saffron & Rosewater Tea', tag: 'Calm Mind', healthy: true },
        { id: 'late-gaming', label: 'Extra 2 Hours of Midnight Gaming', tag: 'Midnight Screen', healthy: false },
        { id: 'digital-sunset', label: 'Screen-Free Sunset at 9:30 PM', tag: 'Sleep Routine', healthy: true },
        { id: 'balanced-breakfast', label: 'Dates, Walnuts & Warm Milk', tag: 'Morning Fuel', healthy: true },
        { id: 'skip-lunch', label: 'Skip Meals to Study Faster', tag: 'Meal Skipping', healthy: false },
      ],
      successNote:
        "Ibn Sina's Canon teaches balance! Calm sleep, healthy food, and stepping away from screens restore mental resilience.",
    },
    {
      id: 'p2',
      name: 'Grandfather Karim (Age 72)',
      complaint:
        '“My joints feel stiff in the morning, and I feel lonely because my grandchildren stay glued to separate screens all evening.”',
      neededIds: ['family-story', 'garden-walk', 'herbal-compress'],
      items: [
        { id: 'family-story', label: 'Screen-Free Family Story & Tea Hour', tag: 'Family Bond', healthy: true },
        { id: 'isolate-room', label: 'Stay Alone Indoors All Day', tag: 'Alone Indoors', healthy: false },
        { id: 'ignore-pain', label: 'Carry Heavy Boxes Alone', tag: 'Heavy Lifting', healthy: false },
        { id: 'garden-walk', label: 'Gentle Morning Courtyard Walk', tag: 'Daily Vitality', healthy: true },
        { id: 'fast-food', label: 'Salty Processed Snacks Only', tag: 'Salty Snacks', healthy: false },
        { id: 'herbal-compress', label: 'Warm Chamomile Herbal Compress', tag: 'Joint Relief', healthy: true },
      ],
      successNote:
        'Respecting and caring for elders brings joy and wisdom to the whole family—a core pillar of Iranian-Islamic lifestyle!',
    },
  ],
  prescriptionBlanks: [
    {
      id: 'rx1',
      sentenceBefore: 'To protect your mental and physical health, you ',
      blankLabel: 'modal advice',
      correct: 'should',
      options: ['must not', 'should', 'forgot'],
      sentenceAfter: ' turn off bright screens at least one hour before sleep.',
    },
    {
      id: 'rx2',
      sentenceBefore: 'Spend time talking with parents and elders ',
      blankLabel: 'connector',
      correct: 'because',
      options: ['unless', 'although', 'because'],
      sentenceAfter: ' their life experience gives us calm wisdom.',
    },
    {
      id: 'rx3',
      sentenceBefore: 'Choose fresh natural food and sunlight ',
      blankLabel: 'contrast',
      correct: 'instead of',
      options: ['inside of', 'instead of', 'afraid of'],
      sentenceAfter: ' stressful midnight habits.',
    },
  ],
};

/* ---------------- 3. MARAGHEH: ASTROLABE DIALS + AI FACT DEBUGGER ---------------- */
export const MARAGHEH_DATA = {
  scholars: ['Al-Khwarizmi', 'Al-Biruni', 'Al-Tusi', 'Omar Khayyam'],
  breakthroughs: [
    'Pioneered Algebra & Algorithms',
    "Measured Earth's Radius",
    'Built Maragheh Observatory',
    'Reformed Solar Calendar',
  ],
  modernLinks: [
    'Modern Computer Coding',
    'Global Mapping & GPS',
    'Collaborative Space Science',
    'Precise Year Calculation',
  ],
  missions: [
    {
      clue: 'Mission 1: Align the 9th-century Persian mathematician whose Latinized name gave the world the word "Algorithm" with his breakthrough and modern technology!',
      targetScholar: 0,
      targetBreakthrough: 0,
      targetModern: 0,
    },
    {
      clue: 'Mission 2: Now calibrate the astrolabe for the scholar who measured Earth’s radius from a mountain peak using trigonometry!',
      targetScholar: 1,
      targetBreakthrough: 1,
      targetModern: 1,
    },
    {
      clue: 'Mission 3: Finally, align the astronomer who founded the international Maragheh research observatory in northwestern Iran!',
      targetScholar: 2,
      targetBreakthrough: 2,
      targetModern: 2,
    },
  ],
  aiClaims: [
    {
      id: 'ai1',
      statement: 'The English word "algorithm" comes from the name of the Iranian mathematician Muhammad ibn Musa al-Khwarizmi.',
      isTrue: true,
      explanation: 'Verified! His treatises translated into Latin gave rise to "algorismi" -> "algorithm".',
    },
    {
      id: 'ai2',
      statement: 'Nasir al-Din al-Tusi built the Maragheh Observatory in 1995 using modern satellites.',
      isTrue: false,
      explanation: 'AI Hallucination! Al-Tusi founded the Maragheh Observatory in 1259 CE (7th century AH).',
    },
    {
      id: 'ai3',
      statement: 'Al-Biruni believed scientific truth requires careful observation, math, and honesty—not careless guessing.',
      isTrue: true,
      explanation: 'Verified! Al-Biruni is praised worldwide for experimental rigor and ethical scholarship.',
    },
    {
      id: 'ai4',
      statement: 'Because AI writes fluent English sentences, students never need to verify its historical dates or sources.',
      isTrue: false,
      explanation: 'False! AI can sound fluent while inventing wrong facts; critical thinkers always verify sources.',
    },
  ],
};

/* ---------------- 4. TOURAN RESERVE: ECO-GRID + CLIMATE PLEDGE ---------------- */
export type EcoTileType = 'empty' | 'spring' | 'den' | 'highway' | 'village' | 'qanat' | 'bridge' | 'solar';

export const TOURAN_DATA = {
  // 4x4 Grid coordinates (row 0..3, col 0..3)
  // Start Spring at (0,0), Village at (0,3), Highway barrier across row 2 except bridgeable cells, Cheetah Den at (3,3)
  initialGrid: [
    ['spring', 'empty', 'empty', 'village'],
    ['empty', 'empty', 'empty', 'empty'],
    ['highway', 'highway', 'highway', 'highway'],
    ['empty', 'empty', 'empty', 'den'],
  ] as EcoTileType[][],
  dispatches: [
    'Ranger Report 1: Dig 2 underground Qanat channels down from the Mountain Spring (Row 0, Col 0) through (Row 1, Col 0) and (Row 1, Col 1) so desert heat does not dry the water!',
    'Ranger Report 2: The busy road blocks the Asiatic Cheetah! Build 1 Green Wildlife Bridge on the highway at (Row 2, Col 1) so animals cross safely.',
    'Ranger Report 3: Extend water & green cover from the bridge down at (Row 3, Col 1) and (Row 3, Col 2) to reach the Cheetah Oasis at (Row 3, Col 3)!',
  ],
  budget: 6,
  pledgeOptions: [
    {
      id: 'pl1',
      text: 'I will save water at home and raise awareness about the endangered Iranian Cheetah in English and Persian.',
      strong: true,
    },
    {
      id: 'pl2',
      text: 'I will learn from sustainable Persian Qanat engineering to inspire eco-friendly school projects.',
      strong: true,
    },
    {
      id: 'pl3',
      text: 'I will use disposable plastic bottles on nature trips because carrying reusable ones takes extra effort.',
      strong: false,
    },
    {
      id: 'pl4',
      text: 'I will encourage friends to protect native trees and wildlife habitats during family trips.',
      strong: true,
    },
    {
      id: 'pl5',
      text: 'Climate problems are too big for students to influence, so youth should leave conservation only to adults.',
      strong: false,
    },
  ],
};

/* ---------------- 5. SHIRAZ & MASHHAD: ENVOY DIALOGUE + BANI ADAM BRIDGE ---------------- */
export const SHIRAZ_DATA = {
  dialogueTurns: [
    {
      visitorLine:
        "Hi! I'm Elena, a travel journalist. Honestly, some online videos made me nervous that people in Iran might not welcome foreign visitors. Is that true?",
      choices: [
        {
          text: 'Welcome to Iran! Actually, hospitality is deep in our culture—families love sharing tea, smiles, and helpful English directions.',
          trustDelta: 25,
          reply: "Really? You've already made me feel so welcome! Thank you.",
        },
        {
          text: "Don't believe anything on the internet, just walk around quietly by yourself.",
          trustDelta: 5,
          reply: 'Oh... I see. I guess I still have many questions.',
        },
        {
          text: 'Come visit Shiraz and Mashhad! You will quickly see warm generosity and safe, lively streets full of kindness.',
          trustDelta: 25,
          reply: 'That sounds wonderful—I cannot wait to explore both cities!',
        },
      ],
    },
    {
      visitorLine:
        'I noticed many families visiting historic gardens in Shiraz and shrines in Mashhad with great peace and respect. What brings everyone together like that?',
      choices: [
        {
          text: 'People mostly visit just to take quick photos and leave right away.',
          trustDelta: 5,
          reply: 'Hmm, it looked much deeper than just taking photos to me.',
        },
        {
          text: 'Our spiritual heritage teaches respect for elders, kindness to travelers, and gratitude for beauty and faith.',
          trustDelta: 25,
          reply: 'That combination of spirituality and everyday warmth is deeply moving.',
        },
        {
          text: 'It is mainly a weekend shopping routine without much spiritual meaning.',
          trustDelta: 5,
          reply: 'I noticed far more warmth and reflection than a simple shopping trip!',
        },
      ],
    },
    {
      visitorLine:
        'Before I write my article, could you share one Iranian poet whose message belongs to the whole world today?',
      choices: [
        {
          text: 'Classical Persian poetry is mostly for old textbooks, not for modern teenagers.',
          trustDelta: 5,
          reply: 'I think classic wisdom can still speak powerfully to youth!',
        },
        {
          text: 'Saadi of Shiraz! His poem Bani Adam reminds all humanity that we belong to one body and must care for each other.',
          trustDelta: 25,
          reply: "I've seen that verse quoted at the United Nations! Let's read it together.",
        },
        {
          text: 'Iranian poets only wrote about ancient kings, so their ideas do not fit today’s world.',
          trustDelta: 5,
          reply: 'Actually, many Persian poets wrote timeless lessons about kindness and humanity!',
        },
      ],
    },
  ],
  baniAdamLines: [
    { id: 'l1', text: 'Human beings are members of a whole,' },
    { id: 'l2', text: 'In creation of one essence and soul.' },
    { id: 'l3', text: 'If one member is afflicted with pain,' },
    { id: 'l4', text: 'Other members uneasy will remain.' },
  ],
};

/* ---------------- 6. TEHRAN CYBER-HUB: MEDIA LITERACY + FUTURE CAREERS ---------------- */
export const TEHRAN_DATA = {
  feedPosts: [
    {
      id: 'post1',
      handle: '@SciencePulse_Daily',
      title: 'Iranian Teenagers Win Medals in International Robotics & Informatics',
      body: 'High school teams from Iran earned gold and silver medals by designing smart disaster-rescue algorithms.',
      clue: 'Source check: Confirmed by official International Olympiad archives and reputable science outlets.',
      verdict: 'verified' as const,
      explanation: 'Verified Fact! Iranian students regularly excel globally in Informatics, Physics, Math, and Robotics.',
    },
    {
      id: 'post2',
      handle: '@FreeGifts_Now99',
      title: 'URGENT: Enter Your School ID & Password to Claim a Free Gaming Tablet!',
      body: 'Only 10 minutes left! Click bit.ly/win-prize-fast and share with 5 friends in your class group!',
      clue: 'Source check: Suspicious shortened link asking for private login passwords with urgent countdown pressure.',
      verdict: 'trap' as const,
      explanation: 'Cyber Privacy Trap! Never share passwords, school IDs, or personal info on urgent giveaway links.',
    },
    {
      id: 'post3',
      handle: '@ViralHistoryClick',
      title: 'SHOCKING: Ancient Persian Gardens Used Zero Science — Just Luck!',
      body: 'A viral video claims ancient Iranian gardens survived purely by lucky rainstorms without real Qanat science!',
      clue: 'Source check: Emotional clickbait title ("SHOCKING"), zero citations, and ignores UNESCO Persian Garden & Qanat hydrology records.',
      verdict: 'fake' as const,
      explanation: 'Misleading Spin! Persian gardens like Fin and Shazdeh relied on brilliant gravity hydraulics and microclimate design.',
    },
    {
      id: 'post4',
      handle: '@UNESCO_HeritageWatch',
      title: 'Isfahan Naqsh-e Jahan & Persian Qanats Recognized as World Heritage',
      body: 'UNESCO highlights Iran’s historical architecture and sustainable underground water systems as global cultural treasures.',
      clue: 'Source check: Cross-referenced directly with UNESCO World Heritage official list.',
      verdict: 'verified' as const,
      explanation: 'Verified Fact! Iran ranks among the world’s top countries for UNESCO cultural and natural heritage.',
    },
    {
      id: 'post5',
      handle: '@RumorStorm_Feed',
      title: 'AI Says Learning English Means Forgetting Your Own Native Culture!',
      body: 'Anonymous post claiming students who speak English lose their Iranian-Islamic identity.',
      clue: 'Source check: False dilemma! Multilingual skill actually helps you introduce Iranian identity to the world.',
      verdict: 'fake' as const,
      explanation: 'Misleading Spin! Learning foreign languages empowers Iranian youth to share our culture and science globally.',
    },
  ],
  careerMatches: [
    {
      skill: 'English + AI & Fact-Checking',
      career: 'Ethical AI & Global Science Communicator',
      options: [
        'Interactive Heritage & Architecture Designer',
        'Ethical AI & Global Science Communicator',
        'Sustainable Climate & Wildlife Specialist',
      ],
    },
    {
      skill: 'Geometry + Art + Digital Design',
      career: 'Interactive Heritage & Architecture Designer',
      options: [
        'Sustainable Climate & Wildlife Specialist',
        'Ethical AI & Global Science Communicator',
        'Interactive Heritage & Architecture Designer',
      ],
    },
    {
      skill: 'Biology + Qanat Engineering + Teamwork',
      career: 'Sustainable Climate & Wildlife Specialist',
      options: [
        'Sustainable Climate & Wildlife Specialist',
        'Interactive Heritage & Architecture Designer',
        'Ethical AI & Global Science Communicator',
      ],
    },
  ],
};

/* ---------------- 7. GRAND CONVERGENCE FINALE ---------------- */
export const FINALE_DATA = {
  pillars: {
    science: [
      {
        id: 'sci-good',
        title: "Al-Khwarizmi & Ibn Sina's Ethical Science",
        desc: 'Pursue AI, medicine, and technology with verification, curiosity, and service to humanity.',
        correct: true,
      },
      {
        id: 'sci-bad',
        title: 'Fast Automation Without Verification',
        desc: 'Rely on instant AI outputs without checking sources, accuracy, or human ethics.',
        correct: false,
      },
    ],
    identity: [
      {
        id: 'id-bad',
        title: 'Mass Imitation Over Local Craft',
        desc: 'Trade authentic Iranian cultural traditions for disposable global trends and fast copies.',
        correct: false,
      },
      {
        id: 'id-good',
        title: 'Proud Iranian-Islamic Hospitality & Craft',
        desc: 'Celebrate sacred geometry, Saadi’s empathy, healthy lifestyle, and respect for elders.',
        correct: true,
      },
    ],
    action: [
      {
        id: 'act-bad',
        title: 'Passive Online Observation',
        desc: 'Wait for adults or automated tools to solve environmental and cultural challenges.',
        correct: false,
      },
      {
        id: 'act-good',
        title: 'Active Youth Voices in English & Action',
        desc: 'Protect nature like the Iranian Cheetah, verify media, and share Iran’s true story globally.',
        correct: true,
      },
    ],
  },
};

export const REGION_ORDER: RegionId[] = [
  'isfahan',
  'hamadan',
  'maragheh',
  'touran',
  'shiraz',
  'tehran',
];
