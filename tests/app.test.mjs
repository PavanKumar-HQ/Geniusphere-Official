import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();

test('no @google/genai or GEMINI_API_KEY remains in app dependencies or Vite config', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
  assert.equal(pkg.dependencies['@google/genai'], undefined, '@google/genai should be removed from package.json');

  const viteConfig = fs.readFileSync(path.join(rootDir, 'vite.config.ts'), 'utf8');
  assert.equal(viteConfig.includes('GEMINI_API_KEY'), false, 'vite.config.ts must not reference GEMINI_API_KEY');
  assert.equal(viteConfig.includes('process.env.API_KEY'), false, 'vite.config.ts must not expose process.env.API_KEY');
});

test('CourseBuilder and LocalCommunitySpace do not import @google/genai or require API keys', () => {
  const courseBuilder = fs.readFileSync(path.join(rootDir, 'components/CourseBuilder.tsx'), 'utf8');
  const communitySpace = fs.readFileSync(path.join(rootDir, 'components/LocalCommunitySpace.tsx'), 'utf8');

  assert.equal(courseBuilder.includes('@google/genai'), false, 'CourseBuilder must not import @google/genai');
  assert.equal(courseBuilder.includes('API_KEY'), false, 'CourseBuilder must not reference API_KEY');
  assert.equal(communitySpace.includes('@google/genai'), false, 'LocalCommunitySpace must not import @google/genai');
  assert.equal(communitySpace.includes('API_KEY'), false, 'LocalCommunitySpace must not reference API_KEY');
});

test('generateLocalCurriculum produces 10 structured modules without API keys', async () => {
  const { generateLocalCurriculum } = await import('../utils/localCourseGenerator.ts');
  const modules = generateLocalCurriculum('Solar System Explorers');

  assert.equal(modules.length, 10);
  assert.ok(modules[0].title.includes('Solar System Explorers'));
  assert.ok(modules[9].title.toLowerCase().includes('final review'));
  for (const mod of modules) {
    assert.ok(mod.id);
    assert.ok(mod.videoUrl.startsWith('https://'));
    assert.ok(mod.contentMarkdown.includes('## Lesson Summary'));
  }
});

test('generateLocalQuiz produces 10 valid multiple-choice questions without API keys', async () => {
  const { generateLocalQuiz } = await import('../utils/localCourseGenerator.ts');
  const questions = generateLocalQuiz('Cyber Safety');

  assert.ok(questions.length >= 10);
  for (const q of questions) {
    assert.ok(q.text.includes('Cyber Safety'));
    assert.equal(q.options.length, 4);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
  }
});

test('getLocalStudyBuddyReply returns helpful kid-friendly offline responses', async () => {
  const { getLocalStudyBuddyReply } = await import('../utils/localStudyBuddy.ts');

  const helpReply = getLocalStudyBuddyReply('help me focus');
  assert.ok(helpReply.length > 10);

  const quizReply = getLocalStudyBuddyReply('quiz me on this');
  assert.ok(quizReply.toLowerCase().includes('question') || quizReply.toLowerCase().includes('quiz'));
});

test('index.html uses light theme without dark class', () => {
  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  assert.equal(html.includes('class="dark"'), false, 'index.html should not force dark mode');
  assert.ok(html.includes('#F8FAFC') || html.includes('bg-slate-50'), 'index.html should use light background');
});

test('PYTHON_CHALLENGES provides kid-friendly starter Python programs', async () => {
  const { PYTHON_CHALLENGES } = await import('../utils/pythonChallenges.ts');
  assert.ok(Array.isArray(PYTHON_CHALLENGES) && PYTHON_CHALLENGES.length >= 4);
  for (const ch of PYTHON_CHALLENGES) {
    assert.ok(ch.id && ch.title && ch.code.includes('print('));
  }
});

test('App.tsx wires PythonLab view into navigation', () => {
  const appTsx = fs.readFileSync(path.join(rootDir, 'App.tsx'), 'utf8');
  assert.ok(appTsx.includes('python-lab'), 'App.tsx should support python-lab view');
  assert.ok(appTsx.includes('PythonLab'), 'App.tsx should lazy-load PythonLab');
});

test('tokenizePythonLine classifies keywords, builtins, strings, numbers, and comments', async () => {
  const { tokenizePythonLine } = await import('../utils/pythonHighlight.ts');
  const tokens = tokenizePythonLine('for i in range(5): # loop');
  assert.ok(tokens.some(t => t.type === 'keyword' && t.text === 'for'));
  assert.ok(tokens.some(t => t.type === 'builtin' && t.text === 'range'));
  assert.ok(tokens.some(t => t.type === 'number' && t.text === '5'));
  assert.ok(tokens.some(t => t.type === 'comment' && t.text === '# loop'));

  const strTokens = tokenizePythonLine('print("hello")');
  assert.ok(strTokens.some(t => t.type === 'builtin' && t.text === 'print'));
  assert.ok(strTokens.some(t => t.type === 'string' && t.text === '"hello"'));
});

test('extractPythonErrorLine extracts the line number from a Python traceback', async () => {
  const { extractPythonErrorLine } = await import('../utils/pythonHighlight.ts');
  const tb = 'Traceback (most recent call last):\n  File "<exec>", line 4, in <module>\nNameError: name "x" is not defined';
  assert.equal(extractPythonErrorLine(tb), 4);
  assert.equal(extractPythonErrorLine('No line info here'), null);
});

test('App.tsx removes DailyWisdom and moves mode switching to URL', () => {
  const appTsx = fs.readFileSync(path.join(rootDir, 'App.tsx'), 'utf8');
  assert.equal(appTsx.includes('DailyWisdom'), false, 'DailyWisdom should be removed from App.tsx');
  assert.equal(appTsx.includes('Switch to Teacher'), false, 'Navbar must not have mode switcher');
  assert.ok(appTsx.includes("mode === 'teacher'") || appTsx.includes("get('mode')"), 'URL mode parameter should be supported');
  assert.ok(appTsx.includes('isAppMode'), 'App.tsx should distinguish Website vs Downloaded App mode');
});

test('CourseCard.tsx includes circuit board SVG pattern', () => {
  const cardTsx = fs.readFileSync(path.join(rootDir, 'components/CourseCard.tsx'), 'utf8');
  assert.ok(cardTsx.includes('<svg') && cardTsx.includes('<path') && cardTsx.includes('<circle'), 'CourseCard should render circuit board SVG traces and nodes');
});

test('CourseLeaderboard component exists and is wired into App.tsx courses view', () => {
  assert.ok(fs.existsSync(path.join(rootDir, 'components/CourseLeaderboard.tsx')));
  const appTsx = fs.readFileSync(path.join(rootDir, 'App.tsx'), 'utf8');
  assert.ok(appTsx.includes('CourseLeaderboard'), 'Courses view should render CourseLeaderboard');
});

test('evaluatePythonChallenge grades student stdout against challenge expectations', async () => {
  const { evaluatePythonChallenge } = await import('../utils/pythonChallenges.ts');
  const pass = evaluatePythonChallenge('loops', 'Row 1: *\nRow 2: **\nRow 3: ***\nRow 4: ****\nRow 5: *****\n');
  assert.equal(pass.passed, true);
  assert.ok(pass.badge);

  const fail = evaluatePythonChallenge('loops', 'wrong output');
  assert.equal(fail.passed, false);
});

test('gamificationLogic tracks daily XP goal and streak freeze protection', async () => {
  const { getDailyGoalStatus, evaluateStreakUpdate } = await import('../utils/gamificationLogic.ts');
  const goal = getDailyGoalStatus(30, 50);
  assert.equal(goal.percentage, 60);
  assert.equal(goal.reached, false);

  const reached = getDailyGoalStatus(60, 50);
  assert.equal(reached.percentage, 100);
  assert.equal(reached.reached, true);

  // Missed 1 day with freeze available -> preserves streak and consumes 1 freeze
  const frozen = evaluateStreakUpdate({ currentStreak: 5, daysMissed: 1, freezesAvailable: 1 });
  assert.equal(frozen.streak, 5);
  assert.equal(frozen.freezesRemaining, 0);
  assert.equal(frozen.usedFreeze, true);

  // Missed 1 day with 0 freezes -> resets streak to 1
  const reset = evaluateStreakUpdate({ currentStreak: 5, daysMissed: 1, freezesAvailable: 0 });
  assert.equal(reset.streak, 1);
  assert.equal(reset.usedFreeze, false);
});

test('authSession validates Google user payload cleanly', async () => {
  const { normalizeGoogleUser } = await import('../utils/authSession.ts');
  const user = normalizeGoogleUser({
    sub: '12345',
    email: 'student@school.edu',
    name: 'Aarav Patel',
    picture: 'https://example.com/a.png',
  });
  assert.equal(user.id, '12345');
  assert.equal(user.email, 'student@school.edu');
  assert.equal(user.name, 'Aarav Patel');
  assert.equal(normalizeGoogleUser({ email: '' }), null);
});

test('financeSim computes compound growth series and 50/30/20 budget splits accurately', async () => {
  const { calculateCompoundGrowth, calculateBudgetSplit } = await import('../utils/financeSim.ts');
  const series = calculateCompoundGrowth(100, 12, 2);
  assert.equal(series.length, 3);
  assert.equal(series[0].contributed, 0);
  assert.equal(series[2].contributed, 2400);
  assert.ok(series[2].totalValue > 2400);

  const split = calculateBudgetSplit(1000, 50, 30, 20);
  assert.equal(split.needsAmount, 500);
  assert.equal(split.wantsAmount, 300);
  assert.equal(split.savingsAmount, 200);
  assert.equal(split.isBalanced, true);
});

test('pwaInstall detects iOS vs Chromium vs installed standalone mode', async () => {
  const { detectInstallPlatform } = await import('../utils/pwaInstall.ts');
  assert.equal(detectInstallPlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)', false), 'ios');
  assert.equal(detectInstallPlatform('Mozilla/5.0 (Linux; Android 14) Chrome/120.0.0.0', false), 'chromium');
  assert.equal(detectInstallPlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)', true), 'installed');
});

test('LAB_CONFIGS provides 10 unique lab modules for every course topic', async () => {
  const { LAB_CONFIGS } = await import('../components/lab/LabData.ts');
  const expectedIds = [
    'sim_ai_neural',
    'sim_blockchain_hash',
    'sim_iot_smart',
    'sim_office',
    'sim_digital_privacy',
    'sim_intro_finance',
    'sim_fintech',
    'sim_finance_budget',
    'sim_stock_market',
    'sim_crypto',
    'sim_global_economy',
    'sim_prof_skills',
    'sim_time_matrix',
    'sim_soft_comm',
    'sim_social_profile',
  ];
  for (const id of expectedIds) {
    assert.ok(LAB_CONFIGS[id], `Missing LAB_CONFIGS entry for ${id}`);
    assert.equal(LAB_CONFIGS[id].modules.length, 10, `Expected 10 modules for ${id}, got ${LAB_CONFIGS[id].modules.length}`);
    for (const mod of LAB_CONFIGS[id].modules) {
      assert.ok(!mod.description.includes('observe how inputs, rules, and outcomes respond in real time'), `Generic description in ${id}/${mod.id}`);
      assert.ok(!mod.funFact.includes('core concept tested in real'), `Generic funFact in ${id}/${mod.id}`);
    }
  }
});

test('advancedLabCalculators computes Rule of 72 doubling years and inflation buying power', async () => {
  const { calculateRuleOf72, calculateInflationBuyingPower } = await import('../utils/advancedLabCalculators.ts');
  assert.equal(calculateRuleOf72(8), 9);
  assert.equal(calculateRuleOf72(12), 6);
  const realValue = calculateInflationBuyingPower(1000, 3, 10);
  assert.ok(realValue < 760 && realValue > 720, `Expected ~744, got ${realValue}`);
});

