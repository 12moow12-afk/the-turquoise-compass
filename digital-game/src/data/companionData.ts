export interface PhysicalCardLookup {
  code: string;
  region: string;
  type: 'Mission Card' | 'Event Card' | 'Action Card';
  title: string;
  englishPrompt: string;
  audioScript: string;
  answerExplanation: string;
  pedagogyNote: string;
}

export const COMPANION_CARDS: PhysicalCardLookup[] = [
  {
    code: 'ISF-M1',
    region: 'Isfahan — Dome of Sacred Geometry',
    type: 'Mission Card',
    title: 'Girih Tile Symmetry',
    englishPrompt:
      'Place a Gold Rosette in the center square, Turquoise Stars in all four corners, and Lapis Borders along the four middle edges. Explain in English why symmetry matters in Persian mosques.',
    audioScript:
      'Welcome to Isfahan! Place the Gold Rosette in the center, Turquoise Stars in the corners, and Lapis Borders on the middle edges. Symmetry reflects beauty and mathematical order.',
    answerExplanation:
      'Center = Gold Rosette | 4 Corners = Turquoise Stars | 4 Middle Edges = Lapis Borders. Oral check: player uses at least 2 spatial words (center, corner, edge, opposite).',
    pedagogyNote: 'Grade 11 L3 Culture & Art + Prospect Spatial Prepositions',
  },
  {
    code: 'ISF-M2',
    region: 'Isfahan — Dome of Sacred Geometry',
    type: 'Mission Card',
    title: 'Brochure Error Hunt',
    englishPrompt:
      'Find and correct 3 mistakes in this brochure: "Naqsh-e Jahan has plain gray roofs. Artisans use factory machines and hide crafts in dark basements."',
    audioScript:
      'Listen carefully and fix the tourist brochure: Naqsh-e Jahan is famous for brilliant turquoise tiled domes made by hand with traditional symmetry.',
    answerExplanation:
      '1) plain gray roofs -> turquoise tiled domes; 2) factory machines -> handmade symmetry; 3) hide crafts -> share stories globally.',
    pedagogyNote: 'Reading accuracy + Cultural Preservation (#6)',
  },
  {
    code: 'HAM-M1',
    region: 'Hamadan & Ray — House of Healing',
    type: 'Mission Card',
    title: "Avicenna's Student Prescription",
    englishPrompt:
      'A student scrolls until 1:00 AM and skips breakfast. Select 3 healthy Iranian-Islamic habits and give polite advice using "should" and "because".',
    audioScript:
      'Ibn Sina taught balance of body and mind. You should turn off bright screens early and eat warm dates and milk because healthy rest strengthens memory.',
    answerExplanation:
      '3 Remedies: Warm Saffron & Rosewater Tea + Screen-Free Sunset at 9:30 PM + Dates, Walnuts & Warm Milk. Sentence must use "should" + "because".',
    pedagogyNote: 'Grade 10 L3 + Grade 11 L2 Healthy Lifestyle + Page 6 #2 Mental Health',
  },
  {
    code: 'HAM-M2',
    region: 'Hamadan & Ray — House of Healing',
    type: 'Mission Card',
    title: 'Elder Respect Mission',
    englishPrompt:
      'Grandfather Karim feels lonely at home. Name 3 ways young people can care for elders and learn from their experience.',
    audioScript:
      'Grandparents carry precious life wisdom. Putting away our phones for family tea and taking gentle walks together shows gratitude and respect.',
    answerExplanation:
      '3 Remedies: Screen-Free Family Story & Tea Hour + Gentle Morning Courtyard Walk + Warm Chamomile Herbal Compress.',
    pedagogyNote: 'Grade 12 L1 Respect for Elders + Iranian-Islamic Identity',
  },
  {
    code: 'MAR-M1',
    region: 'Maragheh & Nishapur — Observatory',
    type: 'Mission Card',
    title: 'Astrolabe Calibration',
    englishPrompt:
      'Match the three Iranian scholars (Al-Khwarizmi, Al-Biruni, Al-Tusi) to their breakthroughs and explain how their work powers modern science.',
    audioScript:
      'Al-Khwarizmi founded algebra and inspired the word algorithm. Al-Biruni measured Earth’s radius accurately. Al-Tusi built the great Maragheh Observatory.',
    answerExplanation:
      'Al-Khwarizmi -> Algebra/Algorithm -> Coding; Al-Biruni -> Earth’s Radius -> Mapping; Al-Tusi -> Maragheh Observatory -> Space Science.',
    pedagogyNote: 'Grade 10 L3 Value of Knowledge + Page 6 #3 AI Ethics',
  },
  {
    code: 'MAR-M2',
    region: 'Maragheh & Nishapur — Observatory',
    type: 'Mission Card',
    title: 'AI Fact Debugger',
    englishPrompt:
      'Spot the AI hallucination: "Nasir al-Din al-Tusi built the Maragheh Observatory in 1995 using modern satellites." Correct the true date and explain why students check AI.',
    audioScript:
      'Wait! Al-Tusi founded the Maragheh Observatory in 1259 CE, not 1995. Good scholars always verify automated answers.',
    answerExplanation:
      'True date = 1259 CE (13th century CE / 7th century AH). AI tools can invent confident false dates unless students verify sources.',
    pedagogyNote: 'AI Literacy & Scientific Verification (#3)',
  },
  {
    code: 'TOU-M1',
    region: 'Touran Reserve — Cheetah Trail',
    type: 'Mission Card',
    title: 'Qanat & Wildlife Corridor',
    englishPrompt:
      'Route mountain spring water underground via Qanats and place a Green Wildlife Bridge across the highway to save the Asiatic Iranian Cheetah.',
    audioScript:
      'To save the endangered Iranian Cheetah, connect ancient underground Qanat channels to keep water cool and build a green wildlife crossing over the highway.',
    answerExplanation:
      'Route water underground (prevents evaporation) + Green Bridge at highway junction + protect the Cheetah Den from highway traffic.',
    pedagogyNote: 'Grade 10 L1 Saving Nature + Page 6 #1 Climate Crisis',
  },
  {
    code: 'TOU-M2',
    region: 'Touran Reserve — Cheetah Trail',
    type: 'Mission Card',
    title: 'Youth Eco-Action Pledge',
    englishPrompt:
      'Speak 2 realistic actions in English that Iranian students can do at home and during nature trips to protect water and wildlife.',
    audioScript:
      'Young people can save water daily, keep natural parks plastic-free, and tell the world about protecting the Iranian Cheetah.',
    answerExplanation:
      'Accept clear English action commitments mentioning water saving, zero litter, and wildlife awareness.',
    pedagogyNote: 'Page 6 #1 Climate Crisis & #9 UN SDGs',
  },
  {
    code: 'SHZ-M1',
    region: 'Shiraz & Mashhad — Gates of Soul',
    type: 'Mission Card',
    title: 'Envoy Dialogue & Bani Adam',
    englishPrompt:
      'Answer a foreign reporter asking about Iranian hospitality in 2 polite English sentences, then order the 4 lines of Saadi’s Bani Adam.',
    audioScript:
      'Human beings are members of a whole, in creation of one essence and soul. If one member is afflicted with pain, other members uneasy will remain.',
    answerExplanation:
      'Order: (1) Human beings are members of a whole, (2) In creation of one essence and soul. (3) If one member is afflicted with pain, (4) Other members uneasy will remain.',
    pedagogyNote: 'Grade 10 L4 Tourism & Pilgrimage + Page 6 #11 Global Peace',
  },
  {
    code: 'SHZ-M2',
    region: 'Shiraz & Mashhad — Gates of Soul',
    type: 'Mission Card',
    title: 'Four-Season Iran Guide',
    englishPrompt:
      'Invite an international traveler to visit two contrasting seasons or sites in Iran (such as Mashhad spirituality and Shiraz gardens) using welcoming English.',
    audioScript:
      'Welcome to Iran, land of four seasons! From Mashhad’s warm hospitality to Shiraz’s cypress gardens, every guest is greeted with kindness.',
    answerExplanation:
      'Player uses welcoming phrases and names at least 2 real cultural/geographical strengths accurately.',
    pedagogyNote: 'Grade 10 L4 Tourism & Iranian Hospitality',
  },
  {
    code: 'TEH-M1',
    region: 'Tehran Cyber-Hub — Media Nexus',
    type: 'Mission Card',
    title: 'Fact-Check & Cyber Shield',
    englishPrompt:
      'Compare two headlines aloud: (A) "UNESCO recognizes Isfahan & Persian Qanats as World Heritage" and (B) "URGENT: Enter your school password to win a free gaming tablet!" Identify the Verified Fact, the Privacy Trap, and give 1 English cybersecurity rule.',
    audioScript:
      'Always verify sources before sharing. Never enter your school ID or password on urgent giveaway links!',
    answerExplanation:
      '(A) UNESCO Qanats & Heritage = Verified Fact. (B) Free-tablet link asking for school password = Cyber Privacy Trap. Rule: Never share passwords or personal IDs on urgent giveaway links.',
    pedagogyNote: 'Page 6 #4 Media Literacy + #7 Cybersecurity',
  },
  {
    code: 'TEH-M2',
    region: 'Tehran Cyber-Hub — Media Nexus',
    type: 'Mission Card',
    title: '2035 Career Bridge',
    englishPrompt:
      'Explain in 1 English sentence how learning English alongside math, art, or biology prepares you for a meaningful future career.',
    audioScript:
      'Combining English with science, design, and ethics lets Iranian youth build sustainable technologies and share truth globally.',
    answerExplanation:
      'Accept any coherent English sentence connecting a school subject + English skill to an ethical future role.',
    pedagogyNote: 'Page 6 #5 Future of Work & #13 Textbooks to Careers',
  },
  {
    code: 'EVT-01',
    region: 'Silk Road Event',
    type: 'Event Card',
    title: 'The Viral Rumor',
    englishPrompt:
      'A classmate shares an unsourced video claiming Persian Qanats no longer work. Verify or share?',
    audioScript:
      'Wait before sharing! Ask for a reliable source and share UNESCO facts about active Qanats in Yazd and Gonabad.',
    answerExplanation:
      'Choosing to verify and cite real facts awards +20 Wisdom and Critical Thinking points.',
    pedagogyNote: 'Media Literacy & Critical Thinking',
  },
  {
    code: 'EVT-02',
    region: 'Silk Road Event',
    type: 'Event Card',
    title: 'Caravansarai Elder',
    englishPrompt:
      'An elderly calligrapher offers wisdom at a roadside teahouse. Put away your phone and listen respectfully, or rush off?',
    audioScript:
      'Put your phone away, greet the elder respectfully in English and Persian, and write down his wisdom.',
    answerExplanation:
      'Listening respectfully earns +1 Compass Energy and +20 Wisdom.',
    pedagogyNote: 'Grade 12 L1 Respect for Elders',
  },
  {
    code: 'EVT-03',
    region: 'Silk Road Event',
    type: 'Event Card',
    title: 'Fast-Fashion Temptation',
    englishPrompt:
      'Buy cheap disposable plastic souvenirs or authentic handmade Kalamkari cloth with an English story card?',
    audioScript:
      'Choose authentic handmade Kalamkari cloth and write an English story card celebrating local artisans.',
    answerExplanation:
      'Supporting authentic craft earns +25 Wisdom and Cultural Wisdom points.',
    pedagogyNote: 'Page 6 #8 Ethics of Consumption & Grade 11 L3',
  },
  {
    code: 'EVT-04',
    region: 'Silk Road Event',
    type: 'Event Card',
    title: 'Late-Night Screen Trap',
    englishPrompt:
      'It is 1:00 AM before your English presentation. Keep scrolling social media or follow Avicenna’s sleep wisdom?',
    audioScript:
      'Enable airplane mode, drink warm herbal tea, and sleep well—Avicenna reminds us rest sharpens memory!',
    answerExplanation:
      'Smart sleep hygiene restores +1 Energy and +20 Wisdom.',
    pedagogyNote: 'Page 6 #2 Mental Health & Grade 11 L2',
  },
  {
    code: 'EVT-05',
    region: 'Silk Road Event',
    type: 'Event Card',
    title: 'AI Translation Slip',
    englishPrompt:
      'An auto-translator misspells Khwarizmi and gets algebra’s history wrong on a school poster. Edit it yourself or leave it?',
    audioScript:
      'Edit the English text yourself and cite Al-Khwarizmi’s classic book Al-Jabr accurately!',
    answerExplanation:
      'Reviewing and correcting AI errors awards +25 Wisdom.',
    pedagogyNote: 'Page 6 #3 AI Dilemmas & Grade 10 L3',
  },
  {
    code: 'EVT-06',
    region: 'Silk Road Event',
    type: 'Event Card',
    title: 'Lost Backpacker at the Bazaar',
    englishPrompt:
      'A polite tourist asks for directions to the Pottery Market. Give clear step-by-step English directions!',
    audioScript:
      'Go straight past the turquoise arch, turn left at the fountain, and welcome to our bazaar!',
    answerExplanation:
      'Practicing polite English directions earns +25 Wisdom and Civic Empathy.',
    pedagogyNote: 'Prospect 7–9 Directions + Iranian Hospitality',
  },
];
