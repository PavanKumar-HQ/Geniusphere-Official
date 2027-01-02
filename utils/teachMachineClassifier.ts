export type AnimalLabel = 'cat' | 'dog' | 'bird';

export type AnimalFeatureKey =
  | 'whiskers'
  | 'pointyEars'
  | 'floppyEars'
  | 'beak'
  | 'wings'
  | 'feathers'
  | 'fur'
  | 'tail';

export const ANIMAL_FEATURE_LABELS: Record<AnimalFeatureKey, string> = {
  whiskers: 'Long Whiskers',
  pointyEars: 'Pointy Ears',
  floppyEars: 'Floppy Ears',
  beak: 'Hard Beak',
  wings: 'Wings',
  feathers: 'Feathers',
  fur: 'Soft Fur',
  tail: 'Long/Wagging Tail',
};

export const ALL_FEATURES = Object.keys(ANIMAL_FEATURE_LABELS) as AnimalFeatureKey[];
export const ALL_LABELS: AnimalLabel[] = ['cat', 'dog', 'bird'];

export interface AnimalExample {
  id: string;
  name: string;
  subtitle: string;
  trueLabel: AnimalLabel;
  userLabel: AnimalLabel | null;
  selectedForTraining: boolean;
  features: Record<AnimalFeatureKey, boolean>;
  artVariant:
    | 'tabby-cat'
    | 'tuxedo-cat'
    | 'siamese-cat'
    | 'golden-dog'
    | 'beagle-dog'
    | 'husky-dog'
    | 'bluejay-bird'
    | 'robin-bird'
    | 'owl-bird'
    | 'ginger-cat'
    | 'labrador-dog'
    | 'sparrow-bird'
    | 'fenn-dog'
    | 'penguin-bird';
  hint?: string;
}

export interface TrainedModel {
  trainedAt: number;
  totalExamples: number;
  classCounts: Record<AnimalLabel, number>;
  /** P(feature=true | class) with Laplace smoothing */
  featureProbs: Record<AnimalLabel, Record<AnimalFeatureKey, number>>;
  trainingIds: string[];
}

export interface FeatureInfluence {
  feature: AnimalFeatureKey;
  label: string;
  present: boolean;
  contribution: number;
}

export interface PredictionResult {
  predictedLabel: AnimalLabel | null;
  confidence: number;
  confidenceExplanation: string;
  scores: Record<AnimalLabel, number>;
  isCorrect: boolean | null;
  influences: FeatureInfluence[];
  reason: string;
}

export interface QuizQuestionItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

/**
 * Curated training pool. By default, the starter setup leaves out the pointy-eared Husky
 * and one Bird example so students can observe real mistakes on unseen animals,
 * investigate why, and improve the training set.
 */
export const TRAINING_ANIMALS: AnimalExample[] = [
  {
    id: 'train-tabby',
    name: 'Milo (Tabby)',
    subtitle: 'Striped house cat',
    trueLabel: 'cat',
    userLabel: 'cat',
    selectedForTraining: true,
    artVariant: 'tabby-cat',
    features: { whiskers: true, pointyEars: true, floppyEars: false, beak: false, wings: false, feathers: false, fur: true, tail: true },
  },
  {
    id: 'train-tuxedo',
    name: 'Luna (Tuxedo)',
    subtitle: 'Black & white cat',
    trueLabel: 'cat',
    userLabel: 'cat',
    selectedForTraining: true,
    artVariant: 'tuxedo-cat',
    features: { whiskers: true, pointyEars: true, floppyEars: false, beak: false, wings: false, feathers: false, fur: true, tail: true },
  },
  {
    id: 'train-siamese',
    name: 'Cleo (Siamese)',
    subtitle: 'Cream & brown cat',
    trueLabel: 'cat',
    userLabel: 'cat',
    selectedForTraining: true,
    artVariant: 'siamese-cat',
    features: { whiskers: true, pointyEars: true, floppyEars: false, beak: false, wings: false, feathers: false, fur: true, tail: true },
  },
  {
    id: 'train-golden',
    name: 'Sunny (Golden)',
    subtitle: 'Friendly retriever',
    trueLabel: 'dog',
    userLabel: 'dog',
    selectedForTraining: true,
    artVariant: 'golden-dog',
    features: { whiskers: false, pointyEars: false, floppyEars: true, beak: false, wings: false, feathers: false, fur: true, tail: true },
  },
  {
    id: 'train-beagle',
    name: 'Biscuit (Beagle)',
    subtitle: 'Tri-color pup',
    trueLabel: 'dog',
    userLabel: 'dog',
    selectedForTraining: true,
    artVariant: 'beagle-dog',
    features: { whiskers: false, pointyEars: false, floppyEars: true, beak: false, wings: false, feathers: false, fur: true, tail: true },
  },
  {
    id: 'train-husky',
    name: 'Koda (Husky)',
    subtitle: 'Pointy-eared sled dog',
    trueLabel: 'dog',
    userLabel: 'dog',
    selectedForTraining: false,
    artVariant: 'husky-dog',
    hint: 'Notice Koda is a dog with pointy ears instead of floppy ears!',
    features: { whiskers: false, pointyEars: true, floppyEars: false, beak: false, wings: false, feathers: false, fur: true, tail: true },
  },
  {
    id: 'train-bluejay',
    name: 'Sky (Blue Jay)',
    subtitle: 'Backyard songbird',
    trueLabel: 'bird',
    userLabel: 'bird',
    selectedForTraining: true,
    artVariant: 'bluejay-bird',
    features: { whiskers: false, pointyEars: false, floppyEars: false, beak: true, wings: true, feathers: true, fur: false, tail: true },
  },
  {
    id: 'train-robin',
    name: 'Pip (Robin)',
    subtitle: 'Red-breasted bird',
    trueLabel: 'bird',
    userLabel: 'bird',
    selectedForTraining: false,
    artVariant: 'robin-bird',
    features: { whiskers: false, pointyEars: false, floppyEars: false, beak: true, wings: true, feathers: true, fur: false, tail: true },
  },
  {
    id: 'train-owl',
    name: 'Ollie (Barn Owl)',
    subtitle: 'Night-flying bird',
    trueLabel: 'bird',
    userLabel: 'bird',
    selectedForTraining: false,
    artVariant: 'owl-bird',
    features: { whiskers: false, pointyEars: true, floppyEars: false, beak: true, wings: true, feathers: true, fur: false, tail: true },
  },
];

export const TEST_ANIMALS: AnimalExample[] = [
  {
    id: 'test-ginger-cat',
    name: 'Ginger',
    subtitle: 'Unseen orange tabby',
    trueLabel: 'cat',
    userLabel: null,
    selectedForTraining: false,
    artVariant: 'ginger-cat',
    features: { whiskers: true, pointyEars: true, floppyEars: false, beak: false, wings: false, feathers: false, fur: true, tail: true },
  },
  {
    id: 'test-lab-dog',
    name: 'Buddy',
    subtitle: 'Unseen yellow labrador',
    trueLabel: 'dog',
    userLabel: null,
    selectedForTraining: false,
    artVariant: 'labrador-dog',
    features: { whiskers: false, pointyEars: false, floppyEars: true, beak: false, wings: false, feathers: false, fur: true, tail: true },
  },
  {
    id: 'test-sparrow-bird',
    name: 'chirpy',
    subtitle: 'Unseen brown sparrow',
    trueLabel: 'bird',
    userLabel: null,
    selectedForTraining: false,
    artVariant: 'sparrow-bird',
    features: { whiskers: false, pointyEars: false, floppyEars: false, beak: true, wings: true, feathers: true, fur: false, tail: true },
  },
  {
    id: 'test-fenn-dog',
    name: 'Fenn',
    subtitle: 'Unseen fox-eared pup',
    trueLabel: 'dog',
    userLabel: null,
    selectedForTraining: false,
    artVariant: 'fenn-dog',
    hint: 'Why might the machine confuse Fenn with a cat if it has only seen floppy-eared dogs?',
    features: { whiskers: false, pointyEars: true, floppyEars: false, beak: false, wings: false, feathers: false, fur: true, tail: true },
  },
  {
    id: 'test-penguin-bird',
    name: 'Pingu',
    subtitle: 'Unseen flightless bird',
    trueLabel: 'bird',
    userLabel: null,
    selectedForTraining: false,
    artVariant: 'penguin-bird',
    hint: 'Pingu has feathers and a beak, even though it does not fly.',
    features: { whiskers: false, pointyEars: false, floppyEars: false, beak: true, wings: true, feathers: true, fur: false, tail: false },
  },
];

/**
 * Deterministic Bernoulli Naive Bayes classifier trained only on the
 * currently selected and labelled training examples.
 */
export function trainClassifier(examples: AnimalExample[]): TrainedModel {
  const active = examples.filter((ex) => ex.selectedForTraining && ex.userLabel !== null);

  const classCounts: Record<AnimalLabel, number> = { cat: 0, dog: 0, bird: 0 };
  const featureCounts: Record<AnimalLabel, Record<AnimalFeatureKey, number>> = {
    cat: { whiskers: 0, pointyEars: 0, floppyEars: 0, beak: 0, wings: 0, feathers: 0, fur: 0, tail: 0 },
    dog: { whiskers: 0, pointyEars: 0, floppyEars: 0, beak: 0, wings: 0, feathers: 0, fur: 0, tail: 0 },
    bird: { whiskers: 0, pointyEars: 0, floppyEars: 0, beak: 0, wings: 0, feathers: 0, fur: 0, tail: 0 },
  };

  for (const ex of active) {
    const label = ex.userLabel!;
    classCounts[label] += 1;
    for (const f of ALL_FEATURES) {
      if (ex.features[f]) {
        featureCounts[label][f] += 1;
      }
    }
  }

  // Laplace-smoothed feature probabilities P(feature=true | class)
  const alpha = 0.5;
  const featureProbs: Record<AnimalLabel, Record<AnimalFeatureKey, number>> = {
    cat: { whiskers: 0.5, pointyEars: 0.5, floppyEars: 0.5, beak: 0.5, wings: 0.5, feathers: 0.5, fur: 0.5, tail: 0.5 },
    dog: { whiskers: 0.5, pointyEars: 0.5, floppyEars: 0.5, beak: 0.5, wings: 0.5, feathers: 0.5, fur: 0.5, tail: 0.5 },
    bird: { whiskers: 0.5, pointyEars: 0.5, floppyEars: 0.5, beak: 0.5, wings: 0.5, feathers: 0.5, fur: 0.5, tail: 0.5 },
  };

  for (const c of ALL_LABELS) {
    const totalC = classCounts[c];
    for (const f of ALL_FEATURES) {
      featureProbs[c][f] = totalC === 0 ? 0.5 : (featureCounts[c][f] + alpha) / (totalC + 2 * alpha);
    }
  }

  return {
    trainedAt: Date.now(),
    totalExamples: active.length,
    classCounts,
    featureProbs,
    trainingIds: active.map((a) => a.id),
  };
}

export function predictExample(model: TrainedModel, example: AnimalExample): PredictionResult {
  const trainedClasses = ALL_LABELS.filter((c) => model.classCounts[c] > 0);
  if (model.totalExamples === 0 || trainedClasses.length === 0) {
    return {
      predictedLabel: null,
      confidence: 0,
      confidenceExplanation:
        'No training examples are selected yet. Select and label examples, then press Train Classifier.',
      scores: { cat: 0, dog: 0, bird: 0 },
      isCorrect: null,
      influences: [],
      reason: 'The classifier has no training data to learn patterns from.',
    };
  }

  const logScores: Record<AnimalLabel, number> = { cat: -Infinity, dog: -Infinity, bird: -Infinity };

  for (const c of trainedClasses) {
    let logLikelihood = Math.log(model.classCounts[c] / model.totalExamples);
    for (const f of ALL_FEATURES) {
      const p = model.featureProbs[c][f];
      logLikelihood += example.features[f] ? Math.log(p) : Math.log(1 - p);
    }
    logScores[c] = logLikelihood;
  }

  // Softmax normalization across trained classes only
  const maxLog = Math.max(...trainedClasses.map((c) => logScores[c]));
  const expScores: Record<AnimalLabel, number> = { cat: 0, dog: 0, bird: 0 };
  let expSum = 0;
  for (const c of trainedClasses) {
    const val = Math.exp(logScores[c] - maxLog);
    expScores[c] = val;
    expSum += val;
  }

  const scores: Record<AnimalLabel, number> = {
    cat: expSum > 0 ? Math.round((expScores.cat / expSum) * 100) : 0,
    dog: expSum > 0 ? Math.round((expScores.dog / expSum) * 100) : 0,
    bird: expSum > 0 ? Math.round((expScores.bird / expSum) * 100) : 0,
  };

  let predictedLabel = trainedClasses[0];
  for (const c of trainedClasses) {
    if (logScores[c] > logScores[predictedLabel]) {
      predictedLabel = c;
    }
  }

  const confidence = scores[predictedLabel];

  // Feature influence: compare P(feature state | predictedLabel) vs average across other trained classes
  const others = trainedClasses.filter((c) => c !== predictedLabel);
  const influences: FeatureInfluence[] = ALL_FEATURES.map((f) => {
    const present = example.features[f];
    const pPred = present ? model.featureProbs[predictedLabel][f] : 1 - model.featureProbs[predictedLabel][f];
    const pOther =
      others.length === 0
        ? 0.5
        : others.reduce((acc, oc) => acc + (present ? model.featureProbs[oc][f] : 1 - model.featureProbs[oc][f]), 0) /
          others.length;
    const contribution = Number((Math.log(pPred) - Math.log(Math.max(0.01, pOther))).toFixed(2));
    return {
      feature: f,
      label: ANIMAL_FEATURE_LABELS[f],
      present,
      contribution,
    };
  })
    .filter((item) => item.present && Math.abs(item.contribution) > 0.05)
    .sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution));

  const topFeatures = influences
    .filter((i) => i.contribution > 0)
    .slice(0, 3)
    .map((i) => i.label.toLowerCase());

  const reason =
    topFeatures.length > 0
      ? `Predicted ${predictedLabel.toUpperCase()} mainly because this animal has ${topFeatures.join(', ')}.`
      : `Predicted ${predictedLabel.toUpperCase()} based on the overall pattern of your ${model.totalExamples} training examples.`;

  return {
    predictedLabel,
    confidence,
    confidenceExplanation:
      'In this simplified simulation, confidence shows how strongly this animal’s visible features match the patterns in your selected training examples compared to the other trained categories.',
    scores,
    isCorrect: predictedLabel === example.trueLabel,
    influences,
    reason,
  };
}

export const TEACH_MACHINE_QUIZ: QuizQuestionItem[] = [
  {
    id: 'tm-q1',
    question: 'In the workshop, why did the classifier struggle to identify Fenn (the fox-eared dog) before you added Koda (the Husky)?',
    options: [
      'Every dog in its training examples had floppy ears, so it associated pointy ears only with cats.',
      'The computer forgot how to count past 5.',
      'Dogs cannot be classified using features.',
      'The Train button only works once per browser session.',
    ],
    correctIndex: 0,
    explanation:
      'The classifier only learns from the examples you give it. Without a pointy-eared dog in the training set, it treated pointy ears as a strong clue for "cat".',
  },
  {
    id: 'tm-q2',
    question: 'What is "training data" in machine learning?',
    options: [
      'Labelled examples the system studies to discover feature patterns.',
      'Secret answers hidden inside the test animals.',
      'A list of random guesses generated without examples.',
      'Only the final score after a quiz.',
    ],
    correctIndex: 0,
    explanation:
      'Training data consists of labelled examples. The classifier compares their features to learn which patterns belong to each category.',
  },
  {
    id: 'tm-q3',
    question: 'Why do we test a classifier on unseen examples instead of only the examples it trained on?',
    options: [
      'To check if it learned general patterns rather than just memorizing training cards.',
      'Because unseen examples have no features.',
      'To make the training dataset smaller.',
      'Because unseen examples always get 100% accuracy.',
    ],
    correctIndex: 0,
    explanation:
      'Testing on unfamiliar examples shows whether the model can generalize its learned patterns to new real-world cases.',
  },
  {
    id: 'tm-q4',
    question: 'What happens if you accidentally label a bird example as a "cat" and retrain?',
    options: [
      'The classifier learns misleading patterns (feathers/beak = cat) and makes more mistakes.',
      'The classifier automatically corrects your label.',
      'Nothing changes because labels are ignored.',
      'All cats turn into birds.',
    ],
    correctIndex: 0,
    explanation:
      'Machine-learning systems trust the labels in their training data. Mislabelled examples teach the wrong associations.',
  },
  {
    id: 'tm-q5',
    question: 'If you add better, more diverse training examples, what is true about the classifier?',
    options: [
      'Its predictions usually improve, though unusual new cases can still cause errors.',
      'It is guaranteed to be 100% right on every animal in the universe forever.',
      'It stops needing features to make predictions.',
      'It can predict categories it was never trained on.',
    ],
    correctIndex: 0,
    explanation:
      'Better, representative training data reduces errors, but no model is guaranteed to be perfect on every unseen edge case.',
  },
];
