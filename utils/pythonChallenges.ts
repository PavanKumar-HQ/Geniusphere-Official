export interface PythonChallenge {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate';
  description: string;
  code: string;
  expectedSubstring: string;
  badge: string;
}

export const PYTHON_CHALLENGES: PythonChallenge[] = [
  {
    id: 'hello',
    title: 'Hello, Python!',
    level: 'Beginner',
    description: 'Use print() and variables to introduce yourself.',
    expectedSubstring: 'Hello,',
    badge: 'Hello Coder',
    code: `name = "Alex"
age = 12
print("Hello, " + name + "!")
print(f"In 5 years, you will be {age + 5} years old.")`,
  },
  {
    id: 'loops',
    title: 'Loops & Patterns',
    level: 'Beginner',
    description: 'Use a for loop to build a number and star pyramid.',
    expectedSubstring: 'Row 5: *****',
    badge: 'Loop Master',
    code: `for step in range(1, 6):
    print(f"Row {step}: " + "*" * step)`,
  },
  {
    id: 'calculator',
    title: 'Smart Calculator',
    level: 'Beginner',
    description: 'Write a reusable function to add, multiply, and divide.',
    expectedSubstring: '24 + 6 = 30',
    badge: 'Calculator Pro',
    code: `def calculate(a, b):
    print(f"{a} + {b} = {a + b}")
    print(f"{a} * {b} = {a * b}")
    print(f"{a} / {b} = {a / b:.2f}")

calculate(24, 6)`,
  },
  {
    id: 'lists',
    title: 'List & Average',
    level: 'Intermediate',
    description: 'Calculate the highest score and class average from a list.',
    expectedSubstring: 'Highest: 96',
    badge: 'Data Analyst',
    code: `scores = [85, 92, 78, 96, 88]
average = sum(scores) / len(scores)

print("Scores:", scores)
print("Highest:", max(scores))
print(f"Average: {average:.1f}")`,
  },
  {
    id: 'even-odd',
    title: 'Even or Odd Checker',
    level: 'Intermediate',
    description: 'Combine loops and if/else conditions to classify numbers.',
    expectedSubstring: '22 is Even',
    badge: 'Logic Builder',
    code: `numbers = [3, 8, 15, 22, 41]

for n in numbers:
    kind = "Even" if n % 2 == 0 else "Odd"
    print(f"{n} is {kind}")`,
  },
];

export function evaluatePythonChallenge(
  challengeId: string,
  stdout: string
): { passed: boolean; badge: string | null; expected: string | null } {
  const challenge = PYTHON_CHALLENGES.find((c) => c.id === challengeId);
  if (!challenge) {
    return { passed: false, badge: null, expected: null };
  }
  const passed = stdout.includes(challenge.expectedSubstring);
  return {
    passed,
    badge: passed ? challenge.badge : null,
    expected: challenge.expectedSubstring,
  };
}
