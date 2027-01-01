import { LabConfig } from './LabTypes';

const PLACEHOLDER_QUIZ = {
  question: '',
  options: [],
  correctAnswer: '',
  explanation: '',
};

const PLACEHOLDER_MINISIM = {
  description: '',
  options: [],
  feedback: { correct: '', incorrect: '' },
};

export const LAB_CONFIGS: Record<string, LabConfig> = {
  'sim_blockchain_hash': {
    id: 'sim_blockchain_hash',
    title: 'Blockchain & Crypto Lab',
    theme: 'amber',
    modules: [
      {
        id: 'hashing',
        title: 'Cryptographic Hashing',
        description: 'See how a digital fingerprint secures every transaction on a blockchain.',
        analogy: 'Like a blender that turns any fruit into a unique smoothie—you can recognize the flavor, but never turn the smoothie back into the original fruit.',
        icon: 'Hash',
        animationType: 'hashing',
        animationSteps: [
          { time: 0, label: 'Input Data', text: 'A transaction or message is sent into the hashing algorithm.', microcopy: 'Raw Data' },
          { time: 3, label: 'Scrambling Math', text: 'SHA-256 mixes the bits through 64 rounds of math.', microcopy: 'Crunching bits...' },
          { time: 6, label: 'Unique Fingerprint', text: 'A fixed 64-character hash is produced for that exact input.', microcopy: 'Hash generated' },
          { time: 9, label: 'Tamper Check', text: 'Changing even one letter changes the entire hash completely.', microcopy: 'Tamper evident!' },
        ],
        keyPoints: [
          { title: 'One-Way Math', description: 'Easy to compute forward, impossible to reverse backward.' },
          { title: 'Avalanche Effect', description: 'A tiny 1-bit change produces a totally different hash.' },
          { title: 'Tamper Proof', description: 'Every block stores the previous block hash to lock history.' },
        ],
        quiz: PLACEHOLDER_QUIZ,
        miniSim: PLACEHOLDER_MINISIM,
        funFact: 'Bitcoin uses the SHA-256 hashing algorithm, producing 2^256 possible fingerprints.',
        badge: 'Hash Hero',
      },
      {
        id: 'blocks-chain',
        title: 'Linking Blocks in a Chain',
        description: 'Watch how blocks connect together so nobody can rewrite past records.',
        analogy: 'Like sealing numbered envelopes inside each other—opening an old one breaks every seal after it.',
        icon: 'Layers',
        animationType: 'process_flow',
        animationSteps: [
          { time: 0, label: 'Collect Transactions', text: 'Pending transactions are grouped into a new candidate block.', microcopy: 'Block #104' },
          { time: 3, label: 'Link Previous Hash', text: 'The new block embeds Block #103 fingerprint inside its header.', microcopy: 'Chain linked' },
          { time: 6, label: 'Network Consensus', text: 'Independent nodes verify every signature and balance.', microcopy: 'Nodes agree' },
          { time: 9, label: 'Ledger Finalized', text: 'Block #104 is appended permanently to the shared ledger.', microcopy: 'Immutable record' },
        ],
        keyPoints: [
          { title: 'Decentralized', description: 'Thousands of nodes keep identical copies of the ledger.' },
          { title: 'Consensus', description: 'Rules ensure only valid transactions enter new blocks.' },
        ],
        quiz: PLACEHOLDER_QUIZ,
        miniSim: PLACEHOLDER_MINISIM,
        funFact: 'The very first block in any blockchain is called the Genesis Block.',
        badge: 'Chain Builder',
      },
    ],
  },

  'sim_iot_smart': {
    id: 'sim_iot_smart',
    title: 'IoT & Smart Cities Lab',
    theme: 'blue',
    modules: [
      {
        id: 'sensors',
        title: 'Sensors & Smart Automation',
        description: 'Watch how smart sensors detect changes, send cloud data, and trigger actions.',
        analogy: 'Like digital eyes and ears that tell a smart home when to turn on the lights or save energy.',
        icon: 'Wifi',
        animationType: 'iot_sensor',
        animationSteps: [
          { time: 0, label: 'Sense Environment', text: 'Temperature or moisture rises in the room or garden.', microcopy: 'Temp: 31°C' },
          { time: 3, label: 'Digitize Signal', text: 'The IoT sensor converts physical readings into digital packets.', microcopy: 'Analog -> Digital' },
          { time: 6, label: 'Cloud Sync', text: 'Encrypted telemetry travels over Wi-Fi/MQTT to the cloud.', microcopy: 'Sending data...' },
          { time: 9, label: 'Automated Action', text: 'The smart controller adjusts cooling or sprinklers automatically.', microcopy: 'Device activated!' },
        ],
        keyPoints: [
          { title: 'Edge Sensing', description: 'Sensors capture real-world light, heat, sound, and motion.' },
          { title: 'Secure Connectivity', description: 'Devices encrypt packets before sending them over Wi-Fi.' },
          { title: 'Smart Rules', description: 'Automation saves water, electricity, and time.' },
        ],
        quiz: PLACEHOLDER_QUIZ,
        miniSim: PLACEHOLDER_MINISIM,
        funFact: 'There are more connected IoT devices on Earth than there are people!',
        badge: 'IoT Innovator',
      },
    ],
  },

  'sim_office': {
    id: 'sim_office',
    title: 'Digital Productivity & Office Lab',
    theme: 'blue',
    modules: [
      {
        id: 'spreadsheet-flow',
        title: 'Formulas & Data Workflow',
        description: 'See how raw numbers flow through spreadsheet formulas into instant charts.',
        analogy: 'Like a smart calculator table that updates your whole report the second one number changes.',
        icon: 'Database',
        animationType: 'process_flow',
        animationSteps: [
          { time: 0, label: 'Enter Raw Data', text: 'Student scores or monthly expenses are entered into clean columns.', microcopy: 'Rows & Columns' },
          { time: 3, label: 'Apply Formulas', text: 'SUM, AVERAGE, and IF formulas calculate totals automatically.', microcopy: '=AVERAGE(B2:B10)' },
          { time: 6, label: 'Spot Trends', text: 'Conditional formatting highlights top scores and missing items.', microcopy: 'Auto-highlight' },
          { time: 9, label: 'Visual Chart', text: 'Clean bar and pie charts turn numbers into a clear story.', microcopy: 'Report ready!' },
        ],
        keyPoints: [
          { title: 'Dynamic Formulas', description: 'Never manually add numbers when a formula updates live.' },
          { title: 'Clean Formatting', description: 'Consistent headers and alignments make documents easy to read.' },
        ],
        quiz: PLACEHOLDER_QUIZ,
        miniSim: PLACEHOLDER_MINISIM,
        funFact: 'Electronic spreadsheets were inspired by paper accounting sheets used for centuries.',
        badge: 'Productivity Pro',
      },
    ],
  },

  'sim_digital_privacy': {
    id: 'sim_digital_privacy',
    title: 'Digital Privacy & Footprint Lab',
    theme: 'purple',
    modules: [
      {
        id: 'footprint-trace',
        title: 'How Your Digital Footprint Travels',
        description: 'Watch how posts, cookies, and permissions leave traces online—and how privacy shields block trackers.',
        analogy: 'Like walking on wet sand—unless you wear protective shoes, every step leaves a print anyone can follow.',
        icon: 'Shield',
        animationType: 'process_flow',
        animationSteps: [
          { time: 0, label: 'App or Website Visit', text: 'Opening a site or app sends your browser info and IP address.', microcopy: 'Request sent' },
          { time: 3, label: 'Tracker Check', text: 'Third-party cookies try to log which pages you visited.', microcopy: '3 trackers found' },
          { time: 6, label: 'Privacy Shield', text: 'Strict permissions, 2FA, and tracker blockers filter out leaks.', microcopy: 'Shields active' },
          { time: 9, label: 'Safe Browsing', text: 'Only essential data is shared; your personal identity stays private.', microcopy: 'Footprint minimized' },
        ],
        keyPoints: [
          { title: 'Least Privilege', description: 'Only grant camera, mic, and location access when an app truly needs it.' },
          { title: 'Permanent Trail', description: 'Screenshots and cached pages mean public posts can last forever.' },
        ],
        quiz: PLACEHOLDER_QUIZ,
        miniSim: PLACEHOLDER_MINISIM,
        funFact: 'Turning off third-party cookies stops most cross-site ad tracking automatically.',
        badge: 'Privacy Guardian',
      },
    ],
  },

  'sim_intro_finance': {
    id: 'sim_intro_finance',
    title: 'Financial Literacy Lab',
    theme: 'green',
    modules: [
      {
        id: 'compound-growth',
        title: 'How Compound Growth Works',
        description: 'Watch how saving early lets your interest earn its own interest over time.',
        analogy: 'Like rolling a small snowball down a snowy hill—each turn picks up more snow and grows faster.',
        icon: 'TrendingUp',
        animationType: 'growth_chart',
        animationSteps: [
          { time: 0, label: 'Initial Deposit', text: 'You start by saving a steady amount from allowance or earnings.', microcopy: 'Principal: $100' },
          { time: 3, label: 'First Interest', text: 'Your savings earn interest at the end of the first period.', microcopy: '+8% earned' },
          { time: 6, label: 'Snowball Effect', text: 'Next period, you earn interest on BOTH your deposit and past interest.', microcopy: 'Compounding!' },
          { time: 9, label: 'Long-Term Goal', text: 'Over years, growth curves upward much faster than simple saving.', microcopy: 'Goal reached' },
        ],
        keyPoints: [
          { title: 'Start Early', description: 'Time is the strongest multiplier in compounding.' },
          { title: 'Needs vs Wants', description: 'Separating essentials from impulse buys frees up savings.' },
        ],
        quiz: PLACEHOLDER_QUIZ,
        miniSim: PLACEHOLDER_MINISIM,
        funFact: 'Albert Einstein reportedly called compound interest the eighth wonder of the world.',
        badge: 'Savings Strategist',
      },
    ],
  },

  'sim_fintech': {
    id: 'sim_fintech',
    title: 'FinTech & Digital Payments Lab',
    theme: 'cyan',
    modules: [
      {
        id: 'upi-flow',
        title: 'How Instant Digital Payments Work',
        description: 'Follow a tap-to-pay or QR payment from your phone through bank verification in under 2 seconds.',
        analogy: 'Like a super-fast digital courier that checks your lockbox key and hands cash to the shopkeeper instantly.',
        icon: 'Smartphone',
        animationType: 'process_flow',
        animationSteps: [
          { time: 0, label: 'Scan & Enter PIN', text: 'You scan a merchant QR code and confirm with PIN or biometrics.', microcopy: 'Authenticated' },
          { time: 3, label: 'Encrypted Token', text: 'Your phone sends a one-time encrypted token—not your raw card number.', microcopy: 'Tokenized' },
          { time: 6, label: 'Bank Verification', text: 'The payment network verifies funds and fraud checks in milliseconds.', microcopy: 'Balance verified' },
          { time: 9, label: 'Instant Settlement', text: 'Merchant receives confirmation and your ledger updates live.', microcopy: 'Paid in 1.2s' },
        ],
        keyPoints: [
          { title: 'Tokenization', description: 'Apps hide your real account number behind temporary tokens.' },
          { title: 'Two-Factor Lock', description: 'Device + PIN/biometrics prevents unauthorized transfers.' },
        ],
        quiz: PLACEHOLDER_QUIZ,
        miniSim: PLACEHOLDER_MINISIM,
        funFact: 'Modern instant payment rails process thousands of transactions every single second.',
        badge: 'FinTech Explorer',
      },
    ],
  },

  'sim_finance_budget': {
    id: 'sim_finance_budget',
    title: 'Banking & Smart Budgeting Lab',
    theme: 'green',
    modules: [
      {
        id: 'budget-50-30-20',
        title: 'The 50 / 30 / 20 Budget Split',
        description: 'Visualize how every dollar splits cleanly into Needs, Wants, and Future Savings.',
        analogy: 'Like dividing your plate into three healthy portions so you never run out before the month ends.',
        icon: 'PieChart',
        animationType: 'budget_pie',
        animationSteps: [
          { time: 0, label: 'Total Income', text: 'Start with your monthly allowance, stipend, or paycheck.', microcopy: '100% Income' },
          { time: 3, label: '50% Needs', text: 'Cover essentials first: food, school supplies, transport, bills.', microcopy: '50% Essentials' },
          { time: 6, label: '30% Wants', text: 'Enjoy hobbies, games, and outings without guilt or overspending.', microcopy: '30% Lifestyle' },
          { time: 9, label: '20% Savings', text: 'Pay your future self first into an emergency fund or goal jar.', microcopy: '20% Future Fund' },
        ],
        keyPoints: [
          { title: 'Pay Yourself First', description: 'Move savings aside right when you receive money.' },
          { title: 'Zero Overdraft', description: 'Tracking limits keeps your bank account stress-free.' },
        ],
        quiz: PLACEHOLDER_QUIZ,
        miniSim: PLACEHOLDER_MINISIM,
        funFact: 'Automating your 20% savings transfer makes you 3x more likely to hit your goal.',
        badge: 'Budget Master',
      },
    ],
  },

  'sim_stock_market': {
    id: 'sim_stock_market',
    title: 'Stock Market & Investing Lab',
    theme: 'green',
    modules: [
      {
        id: 'market-cycles',
        title: 'Supply, Demand & Long-Term Growth',
        description: 'Watch how company performance and diversification smooth out market ups and downs.',
        analogy: 'Like owning tiny slices of many different orchards—if one has a rainy season, the others still grow.',
        icon: 'TrendingUp',
        animationType: 'growth_chart',
        animationSteps: [
          { time: 0, label: 'Buy a Share', text: 'A stock represents a small piece of ownership in a real company.', microcopy: '1 Share = Ownership' },
          { time: 3, label: 'Market Fluctuation', text: 'Prices move daily based on news, earnings, and investor demand.', microcopy: 'Short-term waves' },
          { time: 6, label: 'Diversify Basket', text: 'Spreading across tech, health, and energy lowers single-stock risk.', microcopy: 'Index diversification' },
          { time: 9, label: 'Long-Term Horizon', text: 'Patient investors ride out dips as businesses grow over years.', microcopy: 'Steady growth' },
        ],
        keyPoints: [
          { title: 'Diversification', description: 'Never put all your eggs in one basket.' },
          { title: 'Patience Wins', description: 'Time in the market beats trying to guess daily swings.' },
        ],
        quiz: PLACEHOLDER_QUIZ,
        miniSim: PLACEHOLDER_MINISIM,
        funFact: 'The oldest stock exchange still operating today was founded in Amsterdam in 1602.',
        badge: 'Market Navigator',
      },
    ],
  },

  'sim_crypto': {
    id: 'sim_crypto',
    title: 'Digital Money & Crypto Lab',
    theme: 'amber',
    modules: [
      {
        id: 'public-private-keys',
        title: 'Public & Private Key Wallets',
        description: 'See how digital signatures prove ownership without revealing your secret key.',
        analogy: 'Your public key is your mailbox slot (anyone can drop mail in); your private key is the only key that opens it.',
        icon: 'Lock',
        animationType: 'hashing',
        animationSteps: [
          { time: 0, label: 'Generate Keypair', text: 'A wallet creates a linked Public Address and Secret Private Key.', microcopy: 'Keypair created' },
          { time: 3, label: 'Sign Transfer', text: 'Your Private Key stamps a unique mathematical signature on the transfer.', microcopy: 'Signed locally' },
          { time: 6, label: 'Public Verification', text: 'Anyone on the network verifies the signature using your Public Address.', microcopy: 'Signature valid' },
          { time: 9, label: 'Balance Updated', text: 'Funds move safely while your Private Key never leaves your device.', microcopy: 'Zero secret leak' },
        ],
        keyPoints: [
          { title: 'Never Share Seed Keys', description: 'Anyone with your private key or recovery phrase controls your wallet.' },
          { title: 'Math Verification', description: 'Public keys verify signatures without exposing secrets.' },
        ],
        quiz: PLACEHOLDER_QUIZ,
        miniSim: PLACEHOLDER_MINISIM,
        funFact: 'Every transaction signature is unique—reusing it for another transfer automatically fails.',
        badge: 'Crypto Explorer',
      },
    ],
  },

  'sim_global_economy': {
    id: 'sim_global_economy',
    title: 'Global Economics Simulation Lab',
    theme: 'cyan',
    modules: [
      {
        id: 'supply-chain-trade',
        title: 'Global Trade & Supply Chains',
        description: 'Follow how raw materials, factories, shipping, and currency exchange connect every product.',
        analogy: 'Like a giant relay race where one country grows cocoa, another makes wrappers, and ships deliver chocolate worldwide.',
        icon: 'Globe',
        animationType: 'process_flow',
        animationSteps: [
          { time: 0, label: 'Raw Resources', text: 'Minerals, crops, or energy are sourced where climates and skills fit best.', microcopy: 'Origin source' },
          { time: 3, label: 'Manufacturing Hub', text: 'Components are assembled into finished phones, bikes, or laptops.', microcopy: 'Assembly complete' },
          { time: 6, label: 'Ocean & Air Freight', text: 'Container ships and cargo planes route goods across trade corridors.', microcopy: 'In transit' },
          { time: 9, label: 'Local Market', text: 'Supply and demand set fair prices in stores and online.', microcopy: 'Delivered!' },
        ],
        keyPoints: [
          { title: 'Comparative Advantage', description: 'Countries specialize in what they produce most efficiently.' },
          { title: 'Supply & Demand', description: 'Shortages raise prices; abundant supply lowers them.' },
        ],
        quiz: PLACEHOLDER_QUIZ,
        miniSim: PLACEHOLDER_MINISIM,
        funFact: 'Around 80% of all international goods travel by ocean container ship at some point.',
        badge: 'Global Strategist',
      },
    ],
  },

  'sim_prof_skills': {
    id: 'sim_prof_skills',
    title: 'Professional Skills & Career Lab',
    theme: 'purple',
    modules: [
      {
        id: 'team-sprint',
        title: 'How High-Performing Teams Deliver',
        description: 'Watch how clear goals, feedback loops, and teamwork turn an idea into a finished project.',
        analogy: 'Like a pit crew in Formula 1—every person knows their exact job and communicates in seconds.',
        icon: 'Users',
        animationType: 'classroom',
        animationSteps: [
          { time: 0, label: 'Define Clear Goal', text: 'The team aligns on what success looks like and splits tasks.', microcopy: 'Plan set' },
          { time: 3, label: 'Collaborate Daily', text: 'Teammates share blockers early instead of hiding problems.', microcopy: 'Sync & unblock' },
          { time: 6, label: 'Review & Polish', text: 'Peer feedback catches mistakes and sharpens quality.', microcopy: 'Quality check' },
          { time: 9, label: 'Ship & Reflect', text: 'Project launches on time and the team celebrates wins.', microcopy: 'Goal achieved!' },
        ],
        keyPoints: [
          { title: 'Ownership', description: 'Take responsibility for your part and help teammates when stuck.' },
          { title: 'Active Listening', description: 'Understand someone else’s idea fully before replying.' },
        ],
        quiz: PLACEHOLDER_QUIZ,
        miniSim: PLACEHOLDER_MINISIM,
        funFact: 'Teams that run short 5-minute check-ins finish projects faster with fewer surprises.',
        badge: 'Team Catalyst',
      },
    ],
  },

  'sim_time_matrix': {
    id: 'sim_time_matrix',
    title: 'Time Management & Focus Lab',
    theme: 'purple',
    modules: [
      {
        id: 'eisenhower-flow',
        title: 'Prioritizing Urgent vs Important Tasks',
        description: 'See how sorting tasks into 4 clear buckets turns chaos into calm, focused progress.',
        analogy: 'Like packing a backpack—put heavy, important books in first before small snacks take up all the space.',
        icon: 'Cpu',
        animationType: 'process_flow',
        animationSteps: [
          { time: 0, label: 'Capture All Tasks', text: 'List homework, chores, projects, and distractions in one place.', microcopy: 'Brain dump' },
          { time: 3, label: 'Do Urgent & Important', text: 'Tackle today’s key deadline first while your energy is fresh.', microcopy: 'Quadrant 1: Do Now' },
          { time: 6, label: 'Schedule Growth', text: 'Block focused 25-minute Pomodoro sessions for big long-term goals.', microcopy: 'Quadrant 2: Focus' },
          { time: 9, label: 'Trim Distractions', text: 'Mute non-urgent pings so you finish early and still have free time.', microcopy: 'Zero burnout' },
        ],
        keyPoints: [
          { title: 'Focus Blocks', description: '25 minutes of single-tasking beats 2 hours of multitasking.' },
          { title: 'Plan Tomorrow', description: 'Picking your top 3 tasks saves morning decision fatigue.' },
        ],
        quiz: PLACEHOLDER_QUIZ,
        miniSim: PLACEHOLDER_MINISIM,
        funFact: 'Multitasking between tabs can cut your study speed by up to 40%.',
        badge: 'Focus Master',
      },
    ],
  },

  'sim_soft_comm': {
    id: 'sim_soft_comm',
    title: 'Communication & Empathy Lab',
    theme: 'blue',
    modules: [
      {
        id: 'active-listening',
        title: 'Clear & Confident Conversation Flow',
        description: 'Watch how tone, body language, and active listening build trust in any conversation.',
        analogy: 'Communication is like a game of catch—you don’t throw the ball until the other person is looking and ready.',
        icon: 'MessageSquare',
        animationType: 'conversation',
        animationSteps: [
          { time: 0, label: 'Listen First', text: 'Give full attention without interrupting or checking your phone.', microcopy: 'Eye contact & focus' },
          { time: 3, label: 'Paraphrase Back', text: 'Confirm understanding: "So what you mean is..."', microcopy: 'Shared clarity' },
          { time: 6, label: 'Speak Clearly', text: 'Share your point with calm tone and concrete examples.', microcopy: 'Respectful message' },
          { time: 9, label: 'Mutual Agreement', text: 'Both sides feel heard and agree on the next step.', microcopy: 'Trust built!' },
        ],
        keyPoints: [
          { title: 'Listen to Understand', description: 'Don’t just wait for your turn to talk.' },
          { title: 'Calm Clarity', description: 'Short, kind sentences land better than long arguments.' },
        ],
        quiz: PLACEHOLDER_QUIZ,
        miniSim: PLACEHOLDER_MINISIM,
        funFact: 'Over 55% of how people read our message comes from body language and tone, not just words.',
        badge: 'Communicator Pro',
      },
    ],
  },

  'sim_social_profile': {
    id: 'sim_social_profile',
    title: 'Digital Presence & Portfolio Lab',
    theme: 'cyan',
    modules: [
      {
        id: 'portfolio-builder',
        title: 'Building a Standout Student Portfolio',
        description: 'See how projects, clear storytelling, and verified skills turn into a strong digital profile.',
        analogy: 'Your portfolio is your highlight reel—show what you actually built, not just a list of words.',
        icon: 'Globe',
        animationType: 'process_flow',
        animationSteps: [
          { time: 0, label: 'Pick Best Work', text: 'Select 2–3 real projects, code labs, or essays you are proud of.', microcopy: 'Quality over quantity' },
          { time: 3, label: 'Explain Your Role', text: 'Describe the problem, what you built, and what you learned.', microcopy: 'Clear story' },
          { time: 6, label: 'Add Proof', text: 'Include screenshots, demo links, and earned skill badges.', microcopy: 'Verified skills' },
          { time: 9, label: 'Ready to Share', text: 'Mentors, schools, and teams understand your strengths in 30 seconds.', microcopy: 'Profile live!' },
        ],
        keyPoints: [
          { title: 'Show, Don’t Just Tell', description: 'A working mini-project speaks louder than ten buzzwords.' },
          { title: 'Keep It Safe', description: 'Share your work proudly while keeping private personal details off public pages.' },
        ],
        quiz: PLACEHOLDER_QUIZ,
        miniSim: PLACEHOLDER_MINISIM,
        funFact: 'Students with project portfolios stand out in hackathons, internships, and university applications.',
        badge: 'Portfolio Builder',
      },
    ],
  },
};
