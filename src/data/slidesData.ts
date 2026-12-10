export type SlideKind =
  | 'title'
  | 'mystery'
  | 'what-is-matter'
  | 'kmt-postulates'
  | 'state-solid'
  | 'state-liquid'
  | 'state-gas'
  | 'comparison-table'
  | 'temp-ke'
  | 'heating-phase'
  | 'diffusion'
  | 'brownian'
  | 'intermolecular'
  | 'gas-pressure'
  | 'temp-pressure'
  | 'boyles-law'
  | 'charles-law'
  | 'applications'
  | 'misconceptions'
  | 'challenge-questions'
  | 'challenge-answers'
  | 'practice-questions'
  | 'practice-answers'
  | 'summary';

export interface SlideMeta {
  id: string;
  number: number;
  displayLabel: string;
  section: string;
  title: string;
  subtitle?: string;
  theme: 'navy' | 'light';
  kind: SlideKind;
  isDemoSlide?: boolean;
  demoOrder?: number;
  demoTiming?: string;
  speakerNotes: string;
}

export const GENERATED_IMAGES = {
  heroMolecules: '/src/assets/images/hero_molecular_motion_1796913917764.jpg',
  perfumeMystery: '/src/assets/images/mystery_perfume_diffusion_1796913917618.jpg',
  sugarDissolving: '/src/assets/images/mystery_sugar_dissolving_1796913917724.jpg',
  hotAirBalloon: '/src/assets/images/app_hot_air_balloon_1796913917979.jpg',
  tyrePressure: '/src/assets/images/app_vehicle_tyre_pressure_1796913917334.jpg',
} as const;

export const SLIDES: SlideMeta[] = [
  {
    id: 'slide-1',
    number: 1,
    displayLabel: '01',
    section: 'Opening',
    title: 'Kinetic Molecular Theory of Matter',
    subtitle: 'Understanding Matter Through the Motion of Its Particles',
    theme: 'navy',
    kind: 'title',
    speakerNotes:
      'Welcome students warmly. Set an academic, inquisitive tone: today we will look past what objects look like on the surface and uncover the invisible microscopic motion governing solids, liquids, gases, pressure, and temperature.',
  },
  {
    id: 'slide-2',
    number: 2,
    displayLabel: '02',
    section: 'Opening Hook',
    title: 'Start With a Mystery',
    subtitle: 'Three everyday observations that demand a microscopic explanation',
    theme: 'light',
    kind: 'mystery',
    isDemoSlide: true,
    demoOrder: 1,
    demoTiming: '0:00 – 0:45',
    speakerNotes:
      'Recommended Opening Line: "Before we begin, I want you to imagine something. I spray perfume in one corner of this classroom. You are sitting at the opposite end. I haven\'t thrown anything towards you, yet after a few moments, you can smell it. How did those tiny particles travel all the way to you? Let\'s discover the invisible world of matter." Ask students to predict before revealing the scientific explanations.',
  },
  {
    id: 'slide-3',
    number: 3,
    displayLabel: '03',
    section: 'Foundations',
    title: 'What Is Matter?',
    subtitle: 'From macroscopic mass and volume to microscopic atoms and molecules',
    theme: 'light',
    kind: 'what-is-matter',
    speakerNotes:
      'Clarify the Grade 9 definition: matter is anything that has mass and occupies space (volume). Emphasize that a glass of water or an iron rod appears continuous to the eye, yet at the nanometer scale it consists of discrete atoms or molecules separated by space and constantly moving.',
  },
  {
    id: 'slide-4',
    number: 4,
    displayLabel: '04',
    section: 'Core Theory',
    title: 'The Fundamental Idea of Kinetic Molecular Theory',
    subtitle: 'Five core principles connecting particle motion to observable properties',
    theme: 'navy',
    kind: 'kmt-postulates',
    isDemoSlide: true,
    demoOrder: 2,
    demoTiming: '0:45 – 1:30',
    speakerNotes:
      'Walk through each of the 5 postulates using everyday anchors (ink in water, steam, thermal expansion). Highlight the crucial scientific distinction: general Kinetic Molecular Theory includes intermolecular forces and finite molecular size (essential for solids and liquids), whereas the simplified Ideal Gas Model assumes point particles with negligible attraction between collisions.',
  },
  {
    id: 'slide-5',
    number: 5,
    displayLabel: '05',
    section: 'States of Matter',
    title: 'Particle Arrangement in Solids',
    subtitle: 'Strong cohesion, ordered packing, and continuous thermal vibration',
    theme: 'light',
    kind: 'state-solid',
    isDemoSlide: true,
    demoOrder: 3,
    demoTiming: '1:30 – 1:50',
    speakerNotes:
      'Point out the live particle lattice. Crucial misconception check: particles in a solid are NOT stationary! They vibrate continuously about fixed mean positions. Strong intermolecular forces hold them tightly together, giving solids definite shape, definite volume, and negligible compressibility.',
  },
  {
    id: 'slide-6',
    number: 6,
    displayLabel: '06',
    section: 'States of Matter',
    title: 'Particle Arrangement in Liquids',
    subtitle: 'Close packing with freedom to slide, flow, and conform',
    theme: 'light',
    kind: 'state-liquid',
    isDemoSlide: true,
    demoOrder: 4,
    demoTiming: '1:50 – 2:10',
    speakerNotes:
      'Compare directly with solids: liquid particles are still closely packed (which is why liquids are nearly incompressible and retain a definite volume), but weaker intermolecular attraction lets particles roll and slide past neighbors—allowing liquids to flow and take the shape of their container.',
  },
  {
    id: 'slide-7',
    number: 7,
    displayLabel: '07',
    section: 'States of Matter',
    title: 'Particle Arrangement in Gases',
    subtitle: 'Wide separation, rapid random motion, and high compressibility',
    theme: 'navy',
    kind: 'state-gas',
    isDemoSlide: true,
    demoOrder: 5,
    demoTiming: '2:10 – 2:35',
    speakerNotes:
      'Ask students: "Looking at the spaces between gas particles compared to solids and liquids, which state can be compressed most easily?" Point out the velocity vectors: gas molecules move rapidly in straight lines between random collisions, filling any container completely.',
  },
  {
    id: 'slide-8',
    number: 8,
    displayLabel: '08',
    section: 'States of Matter',
    title: 'Comparison of the Three States of Matter',
    subtitle: 'Microscopic structure directly explains macroscopic behavior',
    theme: 'light',
    kind: 'comparison-table',
    speakerNotes:
      'Use this summary matrix as an exam-revision anchor for Matric students. Trace horizontally across each property to show cause and effect: intermolecular force strength controls spacing and mobility, which in turn determines shape, volume, and compressibility.',
  },
  {
    id: 'slide-9',
    number: 9,
    displayLabel: '09',
    section: 'Thermal Physics',
    title: 'Temperature and Kinetic Energy',
    subtitle: 'How absolute temperature measures average molecular translational energy',
    theme: 'navy',
    kind: 'temp-ke',
    speakerNotes:
      'Use the interactive temperature slider to show average speed changing. Introduce KE_avg = (3/2) k_B T gently: explain every symbol clearly and explicitly tell Grade 9 students that this formula is an advanced microscopic bridge to deepen understanding—not a required Matric numerical calculation.',
  },
  {
    id: 'slide-10',
    number: 10,
    displayLabel: '10',
    section: 'Thermal Physics',
    title: 'What Happens When We Heat Matter?',
    subtitle: 'Thermal energy overcomes intermolecular attractions during melting and boiling',
    theme: 'light',
    kind: 'heating-phase',
    speakerNotes:
      'Walk along the heating curve: during heating within a phase, kinetic energy and temperature rise. During melting and boiling (flat plateaus), added thermal energy breaks or weakens intermolecular bonds (increasing potential energy) rather than raising temperature.',
  },
  {
    id: 'slide-11',
    number: 11,
    displayLabel: '11',
    section: 'Molecular Evidence',
    title: 'Diffusion — Particles in Action',
    subtitle: 'Net movement from higher to lower concentration driven by random motion',
    theme: 'light',
    kind: 'diffusion',
    isDemoSlide: true,
    demoOrder: 6,
    demoTiming: '2:35 – 3:45',
    speakerNotes:
      'Return to the Slide 2 perfume mystery! Explain that individual perfume molecules undergo billions of random collisions per second, gradually spreading from the concentrated spray region throughout the room. Explain why gas diffusion is far faster than liquid diffusion: larger mean free path, faster speeds, and far fewer obstructions.',
  },
  {
    id: 'slide-12',
    number: 12,
    displayLabel: '12',
    section: 'Molecular Evidence',
    title: 'Brownian Motion',
    subtitle: 'Direct microscopic evidence for invisible, ceaseless molecular collisions',
    theme: 'navy',
    kind: 'brownian',
    speakerNotes:
      'Tell the story of botanist Robert Brown (1827) observing pollen grains jittering in water under a microscope. Explain why a visible smoke or pollen speck moves erratically: at any instant, slightly more invisible gas/water molecules strike one side than the opposite side, producing an unbalanced impulse.',
  },
  {
    id: 'slide-13',
    number: 13,
    displayLabel: '13',
    section: 'Forces & Structure',
    title: 'Intermolecular Forces',
    subtitle: 'Why condensed matter holds together while gases expand',
    theme: 'light',
    kind: 'intermolecular',
    speakerNotes:
      'Clarify that intermolecular forces act *between* neighboring molecules (distinct from covalent/ionic bonds inside a molecule). Strong forces lock solids in place; moderate forces keep liquids fluid yet cohesive; weak forces at ordinary conditions allow gas particles to separate.',
  },
  {
    id: 'slide-14',
    number: 14,
    displayLabel: '14',
    section: 'Gas Behavior',
    title: 'Pressure of a Gas',
    subtitle: 'Macroscopic pressure as the cumulative impact of molecular wall collisions',
    theme: 'navy',
    kind: 'gas-pressure',
    speakerNotes:
      'Connect mechanics to thermal physics: each gas molecule colliding elastically with a container wall reverses momentum, exerting a tiny force. Billions of impacts per second spread over wall area A produce steady pressure P = F / A in Pascals (N/m²).',
  },
  {
    id: 'slide-15',
    number: 15,
    displayLabel: '15',
    section: 'Gas Behavior',
    title: 'Effect of Temperature on Gas Pressure',
    subtitle: 'Heating a fixed volume of gas raises both collision speed and collision rate',
    theme: 'light',
    kind: 'temp-pressure',
    speakerNotes:
      'Emphasize the two constraints: fixed volume (rigid container) and fixed amount of gas. Raising temperature increases average kinetic energy, so particles strike the walls both harder (greater impulse) and more frequently—doubling the reason pressure rises!',
  },
  {
    id: 'slide-16',
    number: 16,
    displayLabel: '16',
    section: 'Gas Laws',
    title: "Boyle's Law",
    subtitle: 'Inverse relationship between pressure and volume at constant temperature',
    theme: 'light',
    kind: 'boyles-law',
    speakerNotes:
      'Demo cue: ask students to imagine blocking a syringe tip and pushing the plunger halfway down. Halving the volume doubles the concentration of molecules striking the walls per second (at constant temperature), doubling the pressure. Walk through the solved numerical step-by-step.',
  },
  {
    id: 'slide-17',
    number: 17,
    displayLabel: '17',
    section: 'Gas Laws',
    title: "Charles's Law",
    subtitle: 'Direct proportionality between volume and absolute Kelvin temperature',
    theme: 'navy',
    kind: 'charles-law',
    speakerNotes:
      'Stress the non-negotiable Kelvin rule: T(K) = T(°C) + 273.15 (note that some Matric worksheets round to 273, so show students both the exact 273.15 conversion and clean rounding). Explain why a balloon expands in warm air: faster particles hit the flexible rubber harder, expanding it until inside pressure matches atmospheric pressure.',
  },
  {
    id: 'slide-18',
    number: 18,
    displayLabel: '18',
    section: 'Applications',
    title: 'Real-Life Applications of Kinetic Theory',
    subtitle: 'Engineering and everyday phenomena powered by molecular motion',
    theme: 'light',
    kind: 'applications',
    speakerNotes:
      'Connect Matric physics to daily life in Pakistan and modern technology: why tyre pressure rises after highway driving, how hot-air balloons lift by lowering air density on heating, how syringes draw fluid via Boyle\'s Law, and why CNG/LPG cylinders store compressed gas safely.',
  },
  {
    id: 'slide-19',
    number: 19,
    displayLabel: '19',
    section: 'Conceptual Clarity',
    title: 'Common Misconceptions Corrected',
    subtitle: 'Replacing intuitive traps with precise particle physics',
    theme: 'navy',
    kind: 'misconceptions',
    speakerNotes:
      'Explicitly address the 5 classic student traps. Most common exam mistake: thinking individual atoms swell up when heated! Emphasize that particles remain the same size—only their speed and average spacing increase. Also clarify temperature vs. heat vs. internal energy.',
  },
  {
    id: 'slide-20',
    number: 20,
    displayLabel: '20',
    section: 'Assessment',
    title: 'Conceptual Challenge',
    subtitle: 'Five diagnostic questions to test deep understanding',
    theme: 'light',
    kind: 'challenge-questions',
    isDemoSlide: true,
    demoOrder: 7,
    demoTiming: '3:45 – 5:00',
    speakerNotes:
      'Wait 5–10 seconds after asking each question so students reason from particle motion rather than memorized phrases. In a 5-minute demo, pick Question 1 (warm perfume) or Question 2 (compressing gas vs. liquid) to show active formative assessment.',
  },
  {
    id: 'slide-21',
    number: 21,
    displayLabel: '20B',
    section: 'Assessment',
    title: 'Conceptual Challenge — Answer Reveal',
    subtitle: 'Complete particle-level explanations for all five challenge prompts',
    theme: 'light',
    kind: 'challenge-answers',
    speakerNotes:
      'Debrief each answer by naming the exact microscopic mechanism: average kinetic energy, interparticle spacing, molecular collision rate, or vibrational freedom.',
  },
  {
    id: 'slide-22',
    number: 22,
    displayLabel: '21A',
    section: 'Practice & Mastery',
    title: 'Numerical & Conceptual Practice',
    subtitle: 'Matric exam-style MCQs, conceptual prompts, and gas-law calculations',
    theme: 'navy',
    kind: 'practice-questions',
    speakerNotes:
      'Give students 4–5 minutes to attempt these problems independently. Remind them to convert Celsius to Kelvin before substituting into Charles\'s Law!',
  },
  {
    id: 'slide-23',
    number: 23,
    displayLabel: '21B',
    section: 'Practice & Mastery',
    title: 'Practice Answer Key & Step-by-Step Working',
    subtitle: 'Full Matric marking-scheme solutions with SI units and Kelvin checks',
    theme: 'light',
    kind: 'practice-answers',
    speakerNotes:
      'Review unit consistency carefully: pressure units must match on both sides of Boyle\'s Law, volume units must match on both sides of Charles\'s Law, and temperature MUST be in Kelvin.',
  },
  {
    id: 'slide-24',
    number: 24,
    displayLabel: '22',
    section: 'Synthesis',
    title: 'Final Summary & Educational References',
    subtitle: 'From invisible particle motion to macroscopic gas laws',
    theme: 'navy',
    kind: 'summary',
    speakerNotes:
      'Close with the unifying concept map and final takeaway statement. Invite questions and direct interested learners to PhET simulations and their Matric Physics textbook chapters on Properties of Matter & Thermal Properties.',
  },
];

export interface ConceptualQA {
  id: number;
  question: string;
  answer: string;
  keyMechanism: string;
}

export const CONCEPTUAL_CHALLENGES: ConceptualQA[] = [
  {
    id: 1,
    question: 'Why does perfume spread faster in a warm room than in a cold room?',
    answer:
      'Higher temperature increases the average translational kinetic energy of both perfume and air molecules. Moving faster, they collide and disperse across the concentration gradient in less time.',
    keyMechanism: 'Higher T -> higher average molecular speed',
  },
  {
    id: 2,
    question: 'Why can a gas be compressed much more easily than a liquid?',
    answer:
      'Gas molecules have vast empty spaces between them compared to their own size, so pressure easily pushes them closer together. Liquid molecules are already closely packed with strong short-range repulsion.',
    keyMechanism: 'Large interparticle spacing in gases',
  },
  {
    id: 3,
    question:
      'Why does a balloon expand when heated, if the surrounding pressure is approximately constant?',
    answer:
      'Heating increases molecular speed, causing more forceful and frequent impacts against the inner rubber wall. The flexible wall expands outward until the internal gas pressure drops back to match external atmospheric pressure (Charles\'s Law).',
    keyMechanism: 'Constant P requires larger V as T rises',
  },
  {
    id: 4,
    question: 'Why do particles in a solid still move even though the solid maintains its shape?',
    answer:
      'Because the solid has thermal energy above absolute zero, its atoms or molecules continuously vibrate about fixed equilibrium lattice positions without breaking free to translate past one another.',
    keyMechanism: 'Vibrational kinetic energy within a fixed lattice',
  },
  {
    id: 5,
    question: 'Why does gas pressure increase when a gas is heated in a sealed rigid container?',
    answer:
      'Because the rigid walls keep volume constant, faster-moving molecules strike the walls with greater momentum change per impact and at a higher collision frequency, increasing total force per unit area (P = F/A).',
    keyMechanism: 'Constant V -> harder, more frequent wall collisions',
  },
];

export interface PracticeMCQ {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const PRACTICE_MCQS: PracticeMCQ[] = [
  {
    id: 'mcq-1',
    question:
      'Which statement accurately describes the particles inside an iron block at room temperature (25 °C)?',
    options: [
      'They are completely motionless in a rigid crystal lattice.',
      'They vibrate continuously about fixed mean positions.',
      'They slide freely past one another throughout the block.',
      'They physically grow larger when the iron is warmed.',
    ],
    correctIndex: 1,
    explanation:
      'Particles in any solid at room temperature possess thermal energy and vibrate continuously around fixed equilibrium positions.',
  },
  {
    id: 'mcq-2',
    question:
      'A sealed syringe containing trapped air is compressed slowly at constant temperature from 40 cm³ to 10 cm³. What happens to the gas pressure inside?',
    options: [
      'It drops to one-quarter of the initial pressure.',
      'It remains constant because temperature did not change.',
      'It increases to four times the initial pressure.',
      'It doubles because the gas molecules become twice as large.',
    ],
    correctIndex: 2,
    explanation:
      'By Boyle\'s Law (P₁V₁ = P₂V₂), reducing volume to 1/4 at constant temperature multiplies collision rate per unit wall area by 4, quadrupling the pressure.',
  },
];

export interface PracticeWorkedProblem {
  id: string;
  category: string;
  prompt: string;
  given: string[];
  formula: string;
  steps: string[];
  finalAnswer: string;
}

export const WORKED_PROBLEMS: PracticeWorkedProblem[] = [
  {
    id: 'num-boyle',
    category: "Boyle's Law Numerical",
    prompt:
      'A gas occupies a volume of 4.0 L at a pressure of 100 kPa. Calculate its new pressure if it is compressed to 1.6 L while keeping temperature constant.',
    given: ['P₁ = 100 kPa', 'V₁ = 4.0 L', 'V₂ = 1.6 L', 'T = constant'],
    formula: 'P₁V₁ = P₂V₂',
    steps: [
      'Rearrange for P₂:  P₂ = (P₁ × V₁) / V₂',
      'Substitute values: P₂ = (100 kPa × 4.0 L) / 1.6 L',
      'Compute:           P₂ = 400 / 1.6 = 250 kPa',
    ],
    finalAnswer: 'P₂ = 250 kPa',
  },
  {
    id: 'num-charles',
    category: "Charles's Law Numerical",
    prompt:
      'A sample of nitrogen gas has a volume of 546 mL at 0 °C. What volume will it occupy if heated to 50 °C at constant pressure?',
    given: [
      'V₁ = 546 mL',
      'T₁ = 0 °C = 0 + 273.15 = 273.15 K',
      'T₂ = 50 °C = 50 + 273.15 = 323.15 K',
      'P = constant',
    ],
    formula: 'V₁ / T₁ = V₂ / T₂',
    steps: [
      'Always convert Celsius to Kelvin first: T₁ = 273.15 K, T₂ = 323.15 K',
      'Rearrange for V₂:  V₂ = (V₁ × T₂) / T₁',
      'Substitute values: V₂ = (546 mL × 323.15 K) / 273.15 K ≈ 645.94 mL',
    ],
    finalAnswer: 'V₂ ≈ 646 mL',
  },
];
