import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();

test('Teach the Machine classifier handles empty training data safely', async () => {
  const { trainClassifier, predictExample, TEST_ANIMALS } = await import('../utils/teachMachineClassifier.ts');
  const emptyModel = trainClassifier([]);
  assert.equal(emptyModel.totalExamples, 0);

  const res = predictExample(emptyModel, TEST_ANIMALS[0]);
  assert.equal(res.predictedLabel, null);
  assert.equal(res.confidence, 0);
  assert.ok(res.reason.toLowerCase().includes('no training'));
});

test('Teach the Machine classifier predicts from current training data and reveals feature influences', async () => {
  const { TRAINING_ANIMALS, TEST_ANIMALS, trainClassifier, predictExample } = await import('../utils/teachMachineClassifier.ts');
  const allTrained = TRAINING_ANIMALS.map((a) => ({ ...a, selectedForTraining: true, userLabel: a.trueLabel }));
  const model = trainClassifier(allTrained);
  assert.equal(model.totalExamples, TRAINING_ANIMALS.length);

  const catTest = TEST_ANIMALS.find((t) => t.trueLabel === 'cat');
  const catPred = predictExample(model, catTest);
  assert.equal(catPred.predictedLabel, 'cat');
  assert.equal(catPred.isCorrect, true);
  assert.ok(catPred.confidence > 30 && catPred.confidence <= 100);
  assert.ok(catPred.influences.length > 0);
  assert.ok(catPred.confidenceExplanation.length > 20);
});

test('Changing training labels changes classifier predictions', async () => {
  const { TRAINING_ANIMALS, TEST_ANIMALS, trainClassifier, predictExample } = await import('../utils/teachMachineClassifier.ts');
  const birdTest = TEST_ANIMALS.find((t) => t.trueLabel === 'bird');

  // Mislabel all birds as cats
  const mislabelled = TRAINING_ANIMALS.map((a) => ({
    ...a,
    selectedForTraining: true,
    userLabel: a.trueLabel === 'bird' ? 'cat' : a.trueLabel,
  }));
  const skewedModel = trainClassifier(mislabelled);
  const pred = predictExample(skewedModel, birdTest);
  assert.equal(pred.predictedLabel, 'cat');
  assert.equal(pred.isCorrect, false);
});

test('Adding missing pointy-eared dog to training fixes misclassification after retraining', async () => {
  const { TRAINING_ANIMALS, TEST_ANIMALS, trainClassifier, predictExample } = await import('../utils/teachMachineClassifier.ts');
  const pointyDogTest = TEST_ANIMALS.find((t) => t.id === 'test-fenn-dog');
  assert.ok(pointyDogTest, 'Missing test-fenn-dog in TEST_ANIMALS');

  // Train without the pointy-eared husky in training
  const withoutHusky = TRAINING_ANIMALS.map((a) => ({
    ...a,
    selectedForTraining: a.id !== 'train-husky',
    userLabel: a.trueLabel,
  }));
  const initialModel = trainClassifier(withoutHusky);
  const beforePred = predictExample(initialModel, pointyDogTest);
  assert.equal(beforePred.predictedLabel, 'cat', 'Without pointy-eared dog in training, should misclassify as cat');
  assert.equal(beforePred.isCorrect, false);

  // Now include the pointy-eared dog in training and retrain
  const withHusky = TRAINING_ANIMALS.map((a) => ({
    ...a,
    selectedForTraining: true,
    userLabel: a.trueLabel,
  }));
  const retrainedModel = trainClassifier(withHusky);
  const afterPred = predictExample(retrainedModel, pointyDogTest);
  assert.equal(afterPred.predictedLabel, 'dog', 'After adding pointy-eared dog to training, should predict dog');
  assert.equal(afterPred.isCorrect, true);
});

test('TEACH_MACHINE_QUIZ has 5 conceptual and experiment-based questions', async () => {
  const { TEACH_MACHINE_QUIZ } = await import('../utils/teachMachineClassifier.ts');
  assert.equal(TEACH_MACHINE_QUIZ.length, 5);
  for (const q of TEACH_MACHINE_QUIZ) {
    assert.ok(q.question.length > 15);
    assert.equal(q.options.length, 4);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
    assert.ok(q.explanation.length > 15);
  }
});

test('Teach the Machine lab is wired into InteractiveLearning and LabsHub', () => {
  const il = fs.readFileSync(path.join(rootDir, 'components/InteractiveLearning.tsx'), 'utf8');
  const hub = fs.readFileSync(path.join(rootDir, 'components/LabsHub.tsx'), 'utf8');
  const tm = fs.readFileSync(path.join(rootDir, 'components/lab/TeachMachineLab.tsx'), 'utf8');
  const art = fs.readFileSync(path.join(rootDir, 'components/lab/TeachMachineArtwork.tsx'), 'utf8');
  assert.ok(il.includes('teach-the-machine'), 'InteractiveLearning must register teach-the-machine in SPECIAL_LABS');
  assert.ok(hub.includes('teach-the-machine'), 'LabsHub must list teach-the-machine');
  assert.ok(tm.includes('<aside') && tm.includes('SIDEBAR_MODULES'), 'TeachMachineLab must have a sidebar menu with 10 modules/assessments');
  assert.ok(art.includes('WorkshopProcessStage'), 'TeachMachineArtwork must export WorkshopProcessStage for step-by-step ML simulation');
  assert.ok(art.includes('ModuleSpecificStage') && art.includes('m1-explore') && art.includes('m9-mislabel-test'), 'TeachMachineArtwork must export ModuleSpecificStage with distinct animations per sidebar module');
  assert.ok(tm.includes('ModuleSpecificStage') && tm.includes('simStep'), 'TeachMachineLab must render ModuleSpecificStage with step-by-step simulation controls');
  assert.ok(tm.includes('isSidebarCollapsed'), 'TeachMachineLab must allow collapsing the sidebar to extend the workspace');
});
