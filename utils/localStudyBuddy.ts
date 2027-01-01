export function getLocalStudyBuddyReply(message: string): string {
  const lower = message.toLowerCase().trim();

  if (!lower) {
    return 'Ask me for a study tip, a quick quiz question, or help breaking down a topic!';
  }
  if (lower.includes('quiz') || lower.includes('test')) {
    return 'Quick quiz question: Can you explain the main idea of what you just studied in 1 simple sentence? Try typing it here!';
  }
  if (lower.includes('focus') || lower.includes('tired') || lower.includes('break')) {
    return 'Try a 15-minute focus sprint: pick one small goal, silence distractions, and take a 3-minute stretch break when done.';
  }
  if (lower.includes('help') || lower.includes('stuck') || lower.includes('hard')) {
    return 'When a topic feels tricky, break it into 3 tiny steps: 1) What is it? 2) Give 1 real-life example. 3) Try 1 practice question.';
  }
  return `Great note! To lock "${message.slice(0, 60)}" into memory, try writing one real-world example on the whiteboard or testing yourself with a quick question.`;
}
