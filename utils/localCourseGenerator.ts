import type { CourseModule, Question } from '../types.ts';

const MODULE_TEMPLATES = [
  { suffix: 'Welcome & Big Picture', duration: '08:00', focus: 'what the topic is and why it matters in everyday life' },
  { suffix: 'Core Building Blocks', duration: '10:00', focus: 'the key terms and simple mental models' },
  { suffix: 'How It Works Step by Step', duration: '11:00', focus: 'the step-by-step flow from start to finish' },
  { suffix: 'Real-World Examples', duration: '09:30', focus: 'everyday examples kids and teens can spot around them' },
  { suffix: 'Hands-On Mini Activity', duration: '12:00', focus: 'a quick guided practice exercise to test your understanding' },
  { suffix: 'Common Mistakes & Myths', duration: '08:30', focus: 'tricky traps to avoid and how to spot them early' },
  { suffix: 'Tools & Smart Habits', duration: '10:30', focus: 'practical habits and tools for safer, faster learning' },
  { suffix: 'Problem Solving Challenge', duration: '12:00', focus: 'applying concepts to solve a realistic scenario' },
  { suffix: 'Future Careers & Projects', duration: '09:00', focus: 'how creators and professionals use these skills' },
  { suffix: 'Final Review & Interactive Lab', duration: '15:00', focus: 'putting everything together in an interactive lab review' },
];

export function generateLocalCurriculum(courseTitle: string): CourseModule[] {
  const cleanTitle = courseTitle.trim() || 'New Course';
  const baseId = Date.now();

  return MODULE_TEMPLATES.map((tpl, i) => ({
    id: `mod_${baseId}_${i}`,
    title: `Module ${i + 1}: ${cleanTitle} — ${tpl.suffix}`,
    description: `Explore ${tpl.focus} for ${cleanTitle}.`,
    videoUrl: 'https://www.youtube.com/watch?v=ad79nYk2keg',
    duration: tpl.duration,
    contentMarkdown: `## Lesson Summary\n\n**Topic:** ${cleanTitle} (${tpl.suffix})\n\n* Understand ${tpl.focus}.\n* Practice with clear, bite-sized examples.\n\n### Hands-On Activity\nTry applying this lesson in the interactive lab or quiz.`,
  }));
}

export function generateLocalQuiz(courseTitle: string): Question[] {
  const cleanTitle = courseTitle.trim() || 'this course';
  const baseId = Date.now();

  const stems = [
    `What is the main goal when starting to learn ${cleanTitle}?`,
    `Which habit helps you master ${cleanTitle} faster?`,
    `When solving a problem in ${cleanTitle}, what should you do first?`,
    `Why are real-world examples useful in ${cleanTitle}?`,
    `What is the best way to check if you understood a ${cleanTitle} lesson?`,
    `How do interactive labs support ${cleanTitle}?`,
    `What should you do if you make a mistake while practicing ${cleanTitle}?`,
    `Which approach makes ${cleanTitle} easier for beginners?`,
    `Why is reviewing key terms important in ${cleanTitle}?`,
    `What is the final step after completing all modules in ${cleanTitle}?`,
  ];

  return stems.map((text, i) => ({
    id: `q_${baseId}_${i}`,
    text,
    options: [
      'Break the concept into small steps and practice with examples',
      'Skip the basics and guess randomly',
      'Memorize words without testing how they work',
      'Avoid asking questions or checking feedback',
    ],
    correctIndex: 0,
  }));
}
