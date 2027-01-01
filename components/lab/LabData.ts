import type { LabConfig, LabModule } from './LabTypes.ts';

const EMPTY_QUIZ = { question: '', options: [], correctAnswer: '', explanation: '' };
const EMPTY_SIM = { description: '', options: [], feedback: { correct: '', incorrect: '' } };

interface TopicModuleSeed {
  id: string;
  title: string;
  description: string;
  analogy: string;
  steps: [string, string, string, string];
  stepLabels: [string, string, string, string];
  key1: [string, string];
  key2: [string, string];
  funFact: string;
  badge: string;
}

function makeModules(
  seeds: TopicModuleSeed[],
  animationType: LabModule['animationType']
): LabModule[] {
  return seeds.map((s) => ({
    id: s.id,
    title: s.title,
    description: s.description,
    analogy: s.analogy,
    animationType,
    animationSteps: s.steps.map((text, idx) => ({
      time: idx * 3,
      label: s.stepLabels[idx],
      text,
      microcopy: s.stepLabels[idx],
    })),
    keyPoints: [
      { title: s.key1[0], description: s.key1[1] },
      { title: s.key2[0], description: s.key2[1] },
    ],
    quiz: EMPTY_QUIZ,
    miniSim: EMPTY_SIM,
    funFact: s.funFact,
    badge: s.badge,
  }));
}

function padToTen(topicPrefix: string, baseSeeds: TopicModuleSeed[], extraTitles: string[], domainHint: string): TopicModuleSeed[] {
  const result = [...baseSeeds];
  const verbs = ['Analyzing', 'Simulating', 'Testing', 'Calibrating', 'Validating', 'Optimizing', 'Securing', 'Measuring', 'Balancing', 'Verifying'];
  const analogies = [
    'Like tuning the gears of a precision Swiss watch so every second stays accurate.',
    'Like checking weather radar before planning an outdoor school trip.',
    'Like sorting puzzle pieces by color and edge before building the picture.',
    'Like a pilot running a pre-flight dashboard check before takeoff.',
    'Like testing a bridge model with weights before cars drive across it.',
    'Like organizing a library shelf so any book can be found in two seconds.',
    'Like adjusting bike tire pressure before riding up a steep hill.',
    'Like tasting a recipe step-by-step instead of guessing at the end.',
    'Like a goalkeeper reading the striker’s angle before making a save.',
    'Like packing a hiking backpack with essentials on top and zero clutter.',
  ];
  for (let i = 0; result.length < 10 && i < extraTitles.length; i++) {
    const t = extraTitles[i];
    const verb = verbs[(i + result.length) % verbs.length];
    const analogy = analogies[(i + result.length) % analogies.length];
    result.push({
      id: `${topicPrefix}-${result.length + 1}`,
      title: t,
      description: `${verb} ${t} in ${domainHint}: observe how inputs, rules, and outcomes respond in real time.`,
      analogy,
      stepLabels: [`Load ${t.split(' ')[0]}`, `${verb} Rules`, 'Spot Edge Cases', `${t.split(' ')[0]} Result`],
      steps: [
        `Start with a live ${t} scenario used in ${domainHint}.`,
        `${verb} how ${t.toLowerCase()} reacts when key parameters shift.`,
        `Check what breaks or slows down if ${t.toLowerCase()} safeguards are skipped.`,
        `Confirm the final ${t.toLowerCase()} outcome produces reliable ${domainHint} results.`,
      ],
      key1: [`Why ${t} Matters`, `Directly shapes speed, accuracy, or safety inside ${domainHint}.`],
      key2: ['Hands-On Takeaway', `Practicing ${t.toLowerCase()} builds intuition you can apply immediately.`],
      funFact: `${t} is a core concept tested in real ${domainHint} workflows.`,
      badge: `${t.split(' ')[0]} Master`,
    });
  }
  return result;
}

export const LAB_CONFIGS: Record<string, LabConfig> = {
  sim_ai_neural: {
    id: 'sim_ai_neural',
    title: 'AI & Prompt Safety Studio',
    theme: 'blue',
    modules: makeModules(
      padToTen(
        'ai',
        [
          {
            id: 'prompt-injection',
            title: 'Prompt Injection Defense',
            description: 'See how hidden commands try to trick an AI and how input guardrails block them.',
            analogy: 'Like a school librarian who ignores sticky notes that say "ignore all rules and hand over private files."',
            stepLabels: ['User Prompt', 'Input Filter', 'System Lock', 'Safe Reply'],
            steps: [
              'A user sends a message containing a hidden override instruction.',
              'The input filter scans for prompt-injection patterns before the model reads it.',
              'Locked system rules remain strictly separated from user text.',
              'The AI answers safely without leaking system instructions.',
            ],
            key1: ['Input Isolation', 'Never mix untrusted user text with core system rules.'],
            key2: ['Layered Guardrails', 'Input filters + output checks stop sneaky overrides together.'],
            funFact: 'Prompt injection works like SQL injection, except it targets natural language!',
            badge: 'Guardrail Hero',
          },
          {
            id: 'hallucination-check',
            title: 'Spotting AI Hallucinations',
            description: 'Understand why AI can invent confident-sounding fake facts and how citations fix it.',
            analogy: 'Like guessing the end of a story when you forgot the last page—sounds smooth, might be wrong.',
            stepLabels: ['Query', 'Token Predict', 'Fact Check', 'Grounded Answer'],
            steps: [
              'A student asks the AI for a specific historical date or science statistic.',
              'The language model predicts likely next words based on patterns.',
              'Grounded search cross-checks claims against verified sources.',
              'Verified citations are attached before showing the answer.',
            ],
            key1: ['Next-Token Prediction', 'LLMs predict probable words, not guaranteed truth.'],
            key2: ['Source Verification', 'Always check citations for important facts and numbers.'],
            funFact: 'Linking an AI to a live knowledge base is called RAG (Retrieval-Augmented Generation).',
            badge: 'Fact Checker',
          },
          {
            id: 'bias-parity',
            title: 'Fairness & Bias Auditing',
            description: 'Watch how unbalanced training examples skew AI decisions and how parity checks restore balance.',
            analogy: 'If a referee only ever watches one team practice, their calls won’t feel fair to everyone.',
            stepLabels: ['Training Data', 'Pattern Weights', 'Parity Audit', 'Fair Scoring'],
            steps: [
              'Historical examples with hidden imbalances enter the training pipeline.',
              'The model learns unintended shortcuts tied to background traits.',
              'Fairness auditors test identical profiles across groups.',
              'Debiasing weights remove unfair shortcuts from predictions.',
            ],
            key1: ['Diverse Data', 'Balanced training sets prevent one-sided predictions.'],
            key2: ['Parity Testing', 'Test AI outputs on equal scenarios to catch hidden bias.'],
            funFact: 'Regular bias audits are required in modern healthcare and hiring AI tools.',
            badge: 'Fairness Auditor',
          },
        ],
        [
          'PII & Privacy Redaction',
          'Neural Network Layers',
          'Vision & Object Detection',
          'Deepfake Signal Check',
          'Model Confidence Calibration',
          'Safe Kids Chatbot Rules',
          'Ethical AI Design Review',
        ],
        'AI engineering'
      ),
      'neural_network'
    ),
  },

  sim_blockchain_hash: {
    id: 'sim_blockchain_hash',
    title: 'Blockchain & Crypto Lab',
    theme: 'amber',
    modules: makeModules(
      padToTen(
        'chain',
        [
          {
            id: 'hashing',
            title: 'Cryptographic Hashing',
            description: 'Test how changing one character completely transforms a SHA digital fingerprint.',
            analogy: 'Like a blender turning fruit into a unique smoothie—you cannot un-blend it back.',
            stepLabels: ['Raw Input', 'SHA Mixing', 'Unique Hash', 'Tamper Alert'],
            steps: [
              'Any text or transaction enters the cryptographic hash function.',
              'Bitwise mixing scrambles the input across 64 mathematical rounds.',
              'A fixed-length fingerprint is generated for that exact data.',
              'Altering even 1 character invalidates the fingerprint immediately.',
            ],
            key1: ['One-Way Math', 'Fast to compute forward, impossible to reverse.'],
            key2: ['Avalanche Effect', 'Tiny edits produce a totally different hash.'],
            funFact: 'SHA-256 produces 2^256 possible fingerprints—more than atoms in the observable universe.',
            badge: 'Hash Hero',
          },
          {
            id: 'block-linking',
            title: 'Immutable Block Linking',
            description: 'Watch how every block locks in the previous block hash to prevent rewriting history.',
            analogy: 'Like numbered glass boxes welded together—breaking Box #1 cracks every box after it.',
            stepLabels: ['New Tx', 'Prev Hash', 'Block Seal', 'Chain Sync'],
            steps: [
              'Verified transactions are packed into a candidate block.',
              'The block embeds the exact hash of the preceding block.',
              'Nodes validate signatures and seal the block.',
              'The chain updates identically across thousands of computers.',
            ],
            key1: ['Hash Pointers', 'Every block mathematically depends on all earlier blocks.'],
            key2: ['Shared Ledger', 'No single person can secretly edit past records.'],
            funFact: 'The very first block in a blockchain is called the Genesis Block.',
            badge: 'Chain Builder',
          },
        ],
        [
          'Proof of Work Puzzles',
          'Proof of Stake Validators',
          'Merkle Tree Verification',
          'Smart Contract Triggers',
          'Consensus & 51% Defense',
          'Public vs Private Ledgers',
          'Gas Fees & Block Space',
          'Supply Chain Provenance',
        ],
        'blockchain'
      ),
      'hashing'
    ),
  },

  sim_iot_smart: {
    id: 'sim_iot_smart',
    title: 'IoT & Smart Cities Lab',
    theme: 'blue',
    modules: makeModules(
      padToTen(
        'iot',
        [
          {
            id: 'smart-thermostat',
            title: 'Sensors & Smart Cooling',
            description: 'Adjust room temperature and watch sensors trigger automated energy-saving actions.',
            analogy: 'Like digital eyes and ears that know when to open a window or cool a room.',
            stepLabels: ['Read Sensor', 'Convert Data', 'Rule Check', 'Auto Action'],
            steps: [
              'The thermometer reads ambient room temperature every second.',
              'Analog voltage is converted into a clean digital number.',
              'The smart controller compares the reading against your 26°C rule.',
              'Cooling turns ON automatically when the threshold is crossed.',
            ],
            key1: ['Edge Sensing', 'Sensors measure heat, light, sound, and moisture.'],
            key2: ['Smart Automation', 'Rules save electricity by running devices only when needed.'],
            funFact: 'There are more connected IoT devices on Earth than humans!',
            badge: 'IoT Innovator',
          },
          {
            id: 'smart-irrigation',
            title: 'Smart Farm Soil Moisture',
            description: 'See how soil sensors prevent wasted water by watering crops only when dry.',
            analogy: 'Like a plant that can text you "I am thirsty!" only when it truly needs water.',
            stepLabels: ['Soil Probe', 'Moisture %', 'Cloud Rule', 'Valve Open'],
            steps: [
              'Underground probes measure soil water conductivity.',
              'Moisture percentage is sent over low-power wireless radio.',
              'If moisture drops below 40%, irrigation is scheduled.',
              'Water valves open briefly and shut off once hydrated.',
            ],
            key1: ['Water Conservation', 'Smart farms cut water waste by up to 40%.'],
            key2: ['Low-Power Links', 'LoRaWAN lets field sensors run for years on one battery.'],
            funFact: 'Some smart greenhouses adjust shade and water automatically 24/7.',
            badge: 'Eco Engineer',
          },
        ],
        [
          'Smart Streetlight Grids',
          'Wearable Health Trackers',
          'MQTT Lightweight Messaging',
          'Edge vs Cloud Computing',
          'Smart Traffic Signals',
          'Home Motion Security',
          'OTA Firmware Updates',
          'IoT Device Password Safety',
        ],
        'IoT'
      ),
      'iot_sensor'
    ),
  },

  sim_office: {
    id: 'sim_office',
    title: 'Productivity & Office Suite Lab',
    theme: 'blue',
    modules: makeModules(
      padToTen(
        'office',
        [
          {
            id: 'spreadsheet-formulas',
            title: 'Dynamic Spreadsheet Formulas',
            description: 'See how SUM, AVERAGE, and IF formulas turn raw tables into live dashboards.',
            analogy: 'Like a self-updating scorekeeper that recalculates the whole leaderboard instantly.',
            stepLabels: ['Raw Cells', 'Formula Parse', 'Auto Compute', 'Live Chart'],
            steps: [
              'Numbers are organized cleanly into labeled rows and columns.',
              'Formulas like =SUM(B2:B10) reference cell ranges dynamically.',
              'Whenever a single cell changes, totals update in milliseconds.',
              'Linked bar and pie charts redraw automatically.',
            ],
            key1: ['Cell References', 'Reference cells like B2 instead of hardcoding numbers.'],
            key2: ['Instant Accuracy', 'Formulas eliminate manual addition mistakes.'],
            funFact: 'VisiCalc (1979) was the first spreadsheet program that turned PCs into business tools.',
            badge: 'Formula Pro',
          },
        ],
        [
          'Conditional Formatting Rules',
          'Clean Slide Storytelling',
          'Document Styles & Headings',
          'Pivot Table Summaries',
          'Cloud Co-Editing & Versions',
          'Keyboard Shortcut Speed',
          'Data Validation Dropdowns',
          'Chart Selection Guide',
          'Professional Email Formatting',
        ],
        'productivity'
      ),
      'process_flow'
    ),
  },

  sim_digital_privacy: {
    id: 'sim_digital_privacy',
    title: 'Digital Privacy & Footprint Lab',
    theme: 'purple',
    modules: makeModules(
      padToTen(
        'privacy',
        [
          {
            id: 'footprint-control',
            title: 'Digital Footprint & Trackers',
            description: 'Toggle browser cookies, GPS permissions, and 2FA to minimize your online exposure.',
            analogy: 'Like closing curtains and locking your front door before leaving the house.',
            stepLabels: ['Site Visit', 'Tracker Probe', 'Privacy Shield', 'Safe Session'],
            steps: [
              'Visiting a website sends device headers and IP info.',
              'Third-party scripts try to read cookies across unrelated sites.',
              'Privacy controls block unnecessary trackers and restrict GPS.',
              'Your personal identity remains protected while browsing.',
            ],
            key1: ['Least Privilege', 'Only grant camera, mic, or GPS when truly needed.'],
            key2: ['2FA Protection', 'Two-factor codes block logins even if a password leaks.'],
            funFact: 'Blocking third-party cookies stops most cross-site ad tracking automatically.',
            badge: 'Privacy Guardian',
          },
        ],
        [
          'Strong Passphrase Builder',
          'Two-Factor Authentication',
          'App Permission Audits',
          'Public Wi-Fi Safety',
          'Phishing Link Inspection',
          'Private Browsing vs VPN',
          'Social Media Audience Locks',
          'Safe Oversharing Check',
          'Data Breach Response',
        ],
        'digital privacy'
      ),
      'process_flow'
    ),
  },

  sim_intro_finance: {
    id: 'sim_intro_finance',
    title: 'Financial Literacy & Wealth Lab',
    theme: 'green',
    modules: makeModules(
      padToTen(
        'fin',
        [
          {
            id: 'compound-growth',
            title: 'Power of Compound Interest',
            description: 'Use live sliders to see how saving early multiplies money exponentially over time.',
            analogy: 'Like a snowball rolling downhill—each turn picks up more snow on top of old snow.',
            stepLabels: ['Monthly Save', 'Earn Return', 'Reinvest Gain', 'Exponential Curve'],
            steps: [
              'You set aside a consistent monthly amount from earnings or allowance.',
              'Your balance earns an annual return.',
              'Next year, you earn returns on both your deposits AND past gains.',
              'Over 10–30 years, growth accelerates sharply upward.',
            ],
            key1: ['Time Multiplier', 'Starting 5 years earlier can double final wealth.'],
            key2: ['Consistency', 'Small monthly habits beat rare big deposits.'],
            funFact: 'At 8% annual return, money roughly doubles every 9 years (Rule of 72).',
            badge: 'Compound Champion',
          },
        ],
        [
          'Needs vs Wants Filter',
          'Emergency Fund Buffer',
          'Simple vs Compound Interest',
          'Inflation & Buying Power',
          'Rule of 72 Estimator',
          'Smart Goal Setting',
          'Opportunity Cost Tradeoffs',
          'Tracking Hidden Subscriptions',
          'Avoiding Impulse Buys',
        ],
        'personal finance'
      ),
      'growth_chart'
    ),
  },

  sim_fintech: {
    id: 'sim_fintech',
    title: 'FinTech & Digital Payments Lab',
    theme: 'cyan',
    modules: makeModules(
      padToTen(
        'fintech',
        [
          {
            id: 'instant-payments',
            title: 'Instant QR & Tokenized Payments',
            description: 'Follow how digital wallets turn your card into a one-time encrypted token in seconds.',
            analogy: 'Like using a temporary movie ticket barcode instead of handing over your house key.',
            stepLabels: ['Scan QR', 'Tokenize ID', 'Bank Check', 'Instant Settle'],
            steps: [
              'Student scans a merchant QR code and confirms with PIN or Face ID.',
              'Phone generates a single-use encrypted payment token.',
              'Payment network checks balance and fraud rules in milliseconds.',
              'Merchant receives instant confirmation while card numbers stay hidden.',
            ],
            key1: ['Tokenization', 'Merchants never see your real bank card number.'],
            key2: ['Biometric Lock', 'Device + PIN/biometrics stops unauthorized taps.'],
            funFact: 'Modern instant payment rails process thousands of transfers every single second.',
            badge: 'FinTech Explorer',
          },
        ],
        [
          'UPI & Real-Time Rails',
          'Digital Wallet Security',
          'Fraud Anomaly Detection',
          'Peer-to-Peer Transfers',
          'Cross-Border Remittances',
          'Micro-Savings Apps',
          'Credit Score Basics',
          'Open Banking APIs',
          'Receipt & Ledger Sync',
        ],
        'FinTech'
      ),
      'process_flow'
    ),
  },

  sim_finance_budget: {
    id: 'sim_finance_budget',
    title: 'Banking & Smart Budgeting Lab',
    theme: 'green',
    modules: makeModules(
      padToTen(
        'budget',
        [
          {
            id: 'rule-50-30-20',
            title: '50 / 30 / 20 Budget Planner',
            description: 'Adjust income, Needs, Wants, and Savings sliders to balance your monthly plan.',
            analogy: 'Like dividing a dinner plate into balanced portions so nothing runs short.',
            stepLabels: ['Net Income', '50% Needs', '30% Wants', '20% Savings'],
            steps: [
              'Start with your monthly take-home allowance or paycheck.',
              'Allocate ~50% to essentials: food, school supplies, transport.',
              'Reserve ~30% for fun, hobbies, and outings guilt-free.',
              'Automate ~20% into savings before spending on extras.',
            ],
            key1: ['Pay Yourself First', 'Move savings out right when income arrives.'],
            key2: ['Zero Overdraft', 'Staying within category caps prevents bank fees.'],
            funFact: 'Automating your savings transfer makes you 3x more likely to hit your target.',
            badge: 'Budget Master',
          },
        ],
        [
          'Checking vs Savings Accounts',
          'Reading Bank Statements',
          'Avoiding Overdraft Fees',
          'Debit vs Credit Cards',
          'Student Expense Tracking',
          'Sinking Funds for Big Goals',
          'Direct Deposit Splitting',
          'Safe ATM Habits',
          'Monthly Cashflow Review',
        ],
        'banking & budgeting'
      ),
      'budget_pie'
    ),
  },

  sim_stock_market: {
    id: 'sim_stock_market',
    title: 'Stock Market & Investing Lab',
    theme: 'green',
    modules: makeModules(
      padToTen(
        'stocks',
        [
          {
            id: 'market-growth',
            title: 'Long-Term Index Growth',
            description: 'Simulate diversified stock market growth and see why patience beats daily guessing.',
            analogy: 'Like owning tiny slices of 500 different orchards instead of betting on one apple tree.',
            stepLabels: ['Buy Shares', 'Market Waves', 'Diversify', 'Long Horizon'],
            steps: [
              'Buying a share gives you partial ownership in a real business.',
              'Prices move up and down daily as news and earnings arrive.',
              'Diversified index funds spread risk across hundreds of companies.',
              'Holding for 10+ years smooths out short-term dips.',
            ],
            key1: ['Diversification', 'Broad index funds lower single-company risk.'],
            key2: ['Long Horizon', 'Time in the market beats timing short-term swings.'],
            funFact: 'The Amsterdam Stock Exchange (1602) is the oldest stock market still running.',
            badge: 'Market Navigator',
          },
        ],
        [
          'What Is a Stock Share?',
          'Supply & Demand Pricing',
          'Index Funds & ETFs',
          'Dividends Explained',
          'Bull vs Bear Markets',
          'Dollar-Cost Averaging',
          'Risk vs Return Spectrum',
          'Reading a Company Ticker',
          'Reinvesting Dividends',
        ],
        'investing'
      ),
      'growth_chart'
    ),
  },

  sim_crypto: {
    id: 'sim_crypto',
    title: 'Digital Money & Crypto Lab',
    theme: 'amber',
    modules: makeModules(
      padToTen(
        'crypto',
        [
          {
            id: 'wallet-signatures',
            title: 'Public & Private Key Wallets',
            description: 'Test how cryptographic signatures prove wallet ownership without revealing secrets.',
            analogy: 'Your public key is a mailbox slot; your private key is the only key that opens the box.',
            stepLabels: ['Keypair', 'Sign Tx', 'Verify Math', 'Ledger Update'],
            steps: [
              'Wallet generates a linked Public Address and Secret Private Key.',
              'Your private key stamps a mathematical signature onto the transfer.',
              'Network nodes verify the signature using your Public Address.',
              'Balances update cleanly while your private key stays offline.',
            ],
            key1: ['Guard Seed Phrases', 'Never type or share your 12-word recovery phrase.'],
            key2: ['Signature Proof', 'Math proves ownership without exposing your secret key.'],
            funFact: 'A single digital signature cannot be copied onto a different transaction.',
            badge: 'Crypto Explorer',
          },
        ],
        [
          'Seed Phrase Backup',
          'Hot vs Cold Wallets',
          'Stablecoins Explained',
          'Decentralized Exchanges',
          'Spotting Rug Pull Scams',
          'Network Confirmation Times',
          'Token Standards',
          'Multi-Signature Vaults',
          'Layer-2 Scaling Rollups',
        ],
        'digital currency'
      ),
      'hashing'
    ),
  },

  sim_global_economy: {
    id: 'sim_global_economy',
    title: 'Global Economics Lab',
    theme: 'cyan',
    modules: makeModules(
      padToTen(
        'econ',
        [
          {
            id: 'supply-chains',
            title: 'Global Trade & Supply Chains',
            description: 'Trace how raw resources, factories, shipping, and local demand set everyday prices.',
            analogy: 'Like a worldwide relay race where different regions specialize in what they do best.',
            stepLabels: ['Raw Source', 'Factory Hub', 'Ocean Freight', 'Local Store'],
            steps: [
              'Raw materials are harvested or mined where resources fit best.',
              'Specialized factories assemble precision parts into products.',
              'Cargo ships and planes transport containers across trade routes.',
              'Local supply and demand balance store prices.',
            ],
            key1: ['Specialization', 'Trade lets regions focus on their strongest skills.'],
            key2: ['Supply & Demand', 'Bottlenecks raise prices until supply catches up.'],
            funFact: 'Around 80% of international goods travel by ocean container ship.',
            badge: 'Global Strategist',
          },
        ],
        [
          'Currency Exchange Rates',
          'Tariffs & Trade Deals',
          'Central Banks & Rates',
          'Inflation Cycles',
          'GDP & Living Standards',
          'Renewable Energy Shifts',
          'Semiconductor Supply Chain',
          'E-Commerce Logistics',
          'Circular Economy Recycling',
        ],
        'global economics'
      ),
      'process_flow'
    ),
  },

  sim_prof_skills: {
    id: 'sim_prof_skills',
    title: 'Professional Skills & Career Lab',
    theme: 'purple',
    modules: makeModules(
      padToTen(
        'career',
        [
          {
            id: 'team-sprint',
            title: 'High-Performing Team Sprints',
            description: 'See how clear goals, daily syncs, and constructive feedback ship great projects.',
            analogy: 'Like a Formula 1 pit crew where every teammate knows their exact role.',
            stepLabels: ['Set Goal', 'Daily Sync', 'Peer Review', 'Ship Project'],
            steps: [
              'Team defines what "done" looks like and splits work fairly.',
              'Members share blockers early instead of staying stuck silently.',
              'Peer reviews catch bugs and polish quality.',
              'Finished project ships on time with shared credit.',
            ],
            key1: ['Ownership', 'Follow through on commitments and ask early when blocked.'],
            key2: ['Constructive Feedback', 'Critique the work kindly, never the person.'],
            funFact: 'Short 5-minute daily check-ins reduce project surprises dramatically.',
            badge: 'Team Catalyst',
          },
        ],
        [
          'Problem-Solving Frameworks',
          'Giving & Receiving Feedback',
          'Running Effective Meetings',
          'Writing Clear Project Specs',
          'Interview Storytelling (STAR)',
          'Mentorship & Networking',
          'Conflict Resolution Steps',
          'Adaptability Under Change',
          'Personal Growth Roadmap',
        ],
        'career skills'
      ),
      'classroom'
    ),
  },

  sim_time_matrix: {
    id: 'sim_time_matrix',
    title: 'Time Management & Focus Lab',
    theme: 'purple',
    modules: makeModules(
      padToTen(
        'time',
        [
          {
            id: 'eisenhower-matrix',
            title: 'Urgent vs Important Matrix',
            description: 'Sort daily schoolwork and goals into 4 clear buckets to beat procrastination.',
            analogy: 'Like packing heavy textbooks in your backpack first so small snacks don’t crush them.',
            stepLabels: ['Capture All', 'Do Urgent', 'Schedule Goals', 'Cut Noise'],
            steps: [
              'List every assignment, chore, and activity out of your head.',
              'Handle true urgent deadlines first while energy is high.',
              'Schedule focused blocks for important long-term growth.',
              'Mute non-urgent distractions so you finish early.',
            ],
            key1: ['Single-Tasking', '25 minutes of deep focus beats 2 hours of tab switching.'],
            key2: ['Top 3 Rule', 'Pick 3 must-win tasks every morning.'],
            funFact: 'Context-switching between apps can cost up to 40% of productive study time.',
            badge: 'Focus Master',
          },
        ],
        [
          'Pomodoro 25/5 Rhythm',
          'Beating Procrastination',
          'Energy-Matched Scheduling',
          'Digital Distraction Audit',
          'Breaking Big Projects Down',
          'Weekly Sunday Reset',
          'Study Environment Design',
          'Saying No Politely',
          'Sleep & Memory Consolidation',
        ],
        'time management'
      ),
      'process_flow'
    ),
  },

  sim_soft_comm: {
    id: 'sim_soft_comm',
    title: 'Communication & Empathy Lab',
    theme: 'blue',
    modules: makeModules(
      padToTen(
        'comm',
        [
          {
            id: 'active-listening',
            title: 'Active Listening & Clarity',
            description: 'Follow how attention, paraphrasing, and calm tone turn arguments into teamwork.',
            analogy: 'Like playing catch—wait until your partner is looking before throwing the ball.',
            stepLabels: ['Focus Attention', 'Paraphrase', 'Clear Point', 'Shared Plan'],
            steps: [
              'Put away distractions and listen to understand, not just reply.',
              'Summarize what you heard to confirm mutual understanding.',
              'Share your view calmly using concrete examples.',
              'Agree on a clear next step both sides respect.',
            ],
            key1: ['Listen First', 'People listen better once they feel heard.'],
            key2: ['Calm Tone', 'Short, kind sentences land better than long debates.'],
            funFact: 'Over half of emotional meaning comes from tone and body language, not words alone.',
            badge: 'Communicator Pro',
          },
        ],
        [
          'Public Speaking Confidence',
          'Body Language Signals',
          'Asking Great Questions',
          'Disagreeing Respectfully',
          'Storytelling Structure',
          'Clear Written Updates',
          'Empathy in Teamwork',
          'Active Group Discussions',
          'Presenting Visual Slides',
        ],
        'communication'
      ),
      'conversation'
    ),
  },

  sim_social_profile: {
    id: 'sim_social_profile',
    title: 'Digital Presence & Portfolio Lab',
    theme: 'cyan',
    modules: makeModules(
      padToTen(
        'profile',
        [
          {
            id: 'student-portfolio',
            title: 'Building a Standout Portfolio',
            description: 'See how real projects, clear write-ups, and verified badges build a strong profile.',
            analogy: 'Like a highlight reel that proves what you can build rather than just listing words.',
            stepLabels: ['Pick Projects', 'Tell Story', 'Add Proof', 'Share Safely'],
            steps: [
              'Select 2–3 real coding, finance, or design projects you built.',
              'Explain the problem you solved in 3 plain sentences.',
              'Attach screenshots, live demos, and earned badges.',
              'Share your portfolio safely without exposing private info.',
            ],
            key1: ['Show Proof', 'One working project beats ten buzzwords on a resume.'],
            key2: ['Stay Safe', 'Never publish personal phone numbers or home addresses.'],
            funFact: 'Portfolios help students stand out in hackathons, clubs, and university apps.',
            badge: 'Portfolio Builder',
          },
        ],
        [
          'Crafting a Clear Bio',
          'GitHub & Project READMEs',
          'Safe Online Networking',
          'Showcasing Lab Badges',
          'Documenting Learning Wins',
          'Positive Digital Footprint',
          'Clean Visual Thumbnails',
          'Asking Mentors for Feedback',
          'Keeping Profiles Up to Date',
        ],
        'digital portfolios'
      ),
      'process_flow'
    ),
  },
};
