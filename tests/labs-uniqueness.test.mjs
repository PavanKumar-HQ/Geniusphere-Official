import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();

test('All 15 LAB_CONFIGS labs have 10 subtopics with unique quiz, miniSim, videoUrl, and visualVariant', async () => {
  const { LAB_CONFIGS } = await import('../components/lab/LabData.ts');
  const labIds = Object.keys(LAB_CONFIGS);
  assert.equal(labIds.length, 15, `Expected 15 labs, got ${labIds.length}`);

  for (const labId of labIds) {
    const lab = LAB_CONFIGS[labId];
    assert.equal(lab.modules.length, 10, `${labId} must have 10 modules`);

    const seenVideos = new Set();
    const seenVariants = new Set();
    const seenQuestions = new Set();

    for (const mod of lab.modules) {
      // Unique quiz
      assert.ok(mod.quiz && mod.quiz.question.trim().length > 10, `${labId}/${mod.id} missing quiz question`);
      assert.ok(!seenQuestions.has(mod.quiz.question), `${labId}/${mod.id} has duplicate quiz question`);
      seenQuestions.add(mod.quiz.question);
      assert.equal(mod.quiz.options.length, 4, `${labId}/${mod.id} quiz must have 4 options`);
      assert.ok(mod.quiz.options.includes(mod.quiz.correctAnswer), `${labId}/${mod.id} correctAnswer must be in options`);
      assert.ok(mod.quiz.explanation.trim().length > 10, `${labId}/${mod.id} missing quiz explanation`);

      // Unique miniSim
      assert.ok(mod.miniSim && mod.miniSim.description.trim().length > 10, `${labId}/${mod.id} missing miniSim description`);
      assert.ok(mod.miniSim.options.length >= 2, `${labId}/${mod.id} miniSim needs >= 2 options`);
      assert.ok(mod.miniSim.options.some((o) => o.isCorrect), `${labId}/${mod.id} miniSim needs a correct option`);
      assert.ok(mod.miniSim.options.some((o) => !o.isCorrect), `${labId}/${mod.id} miniSim needs an incorrect option`);
      assert.ok(mod.miniSim.feedback.correct.trim().length > 5, `${labId}/${mod.id} missing miniSim correct feedback`);
      assert.ok(mod.miniSim.feedback.incorrect.trim().length > 5, `${labId}/${mod.id} missing miniSim incorrect feedback`);

      // Unique videoUrl per subtopic within lab
      assert.ok(mod.videoUrl && mod.videoUrl.startsWith('https://'), `${labId}/${mod.id} missing https videoUrl`);
      assert.ok(mod.videoTitle && mod.videoTitle.trim().length > 3, `${labId}/${mod.id} missing videoTitle`);
      assert.ok(!seenVideos.has(mod.videoUrl), `${labId}/${mod.id} reuses videoUrl ${mod.videoUrl}`);
      seenVideos.add(mod.videoUrl);

      // Unique visualVariant per subtopic within lab
      assert.ok(mod.visualVariant && mod.visualVariant.trim().length > 2, `${labId}/${mod.id} missing visualVariant`);
      assert.ok(!seenVariants.has(mod.visualVariant), `${labId}/${mod.id} reuses visualVariant ${mod.visualVariant}`);
      seenVariants.add(mod.visualVariant);
    }
  }
});

test('GeniusLabStudio renders quiz, miniSim, video walkthrough, and per-subtopic interactive sandbox', () => {
  const studio = fs.readFileSync(path.join(rootDir, 'components/lab/GeniusLabStudio.tsx'), 'utf8');
  assert.ok(studio.includes('currentModule.quiz'), 'GeniusLabStudio must render currentModule.quiz');
  assert.ok(studio.includes('currentModule.miniSim'), 'GeniusLabStudio must render currentModule.miniSim');
  assert.ok(studio.includes('currentModule.videoUrl'), 'GeniusLabStudio must render currentModule.videoUrl');
  assert.ok(studio.includes('SubtopicInteractiveSandbox') || studio.includes('SUBTOPIC_SANDBOX_CONFIGS'), 'GeniusLabStudio must dispatch unique per-subtopic sandboxes');
});

test('TopicSvgVisual supports visualVariant for distinct per-subtopic animations', () => {
  const svgVisual = fs.readFileSync(path.join(rootDir, 'components/lab/TopicSvgVisual.tsx'), 'utf8');
  assert.ok(svgVisual.includes('visualVariant'), 'TopicSvgVisual must accept and use visualVariant');
  assert.ok(svgVisual.includes('<defs>') && svgVisual.includes('linearGradient'), 'TopicSvgVisual must use SVG gradients for rich visuals');
  assert.ok(svgVisual.includes('repeat: Infinity'), 'TopicSvgVisual must include continuous Framer Motion ambient/particle animations');
  assert.ok(svgVisual.includes('isPlaying'), 'TopicSvgVisual must accept isPlaying prop');
  assert.ok(svgVisual.includes('renderDomainStoryObject') || svgVisual.includes('DomainIcon'), 'TopicSvgVisual must render domain-specific story objects per lab');
});
