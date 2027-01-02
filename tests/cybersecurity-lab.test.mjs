import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();

test('CybersecurityLab renders miniSim, quiz, collapsible sidebar, and completion persistence', () => {
  const lab = fs.readFileSync(path.join(rootDir, 'components/cybersecurity/CybersecurityLab.tsx'), 'utf8');
  assert.ok(lab.includes('currentModule.miniSim'), 'CybersecurityLab must render currentModule.miniSim');
  assert.ok(lab.includes('currentModule.quiz'), 'CybersecurityLab must render currentModule.quiz');
  assert.ok(lab.includes('isSidebarCollapsed'), 'CybersecurityLab must support collapsing the sidebar menu');
  assert.ok(lab.includes('gs_studio_completed'), 'CybersecurityLab must persist completed modules in gs_studio_completed');
  assert.ok(lab.includes('useGamification'), 'CybersecurityLab must award XP via useGamification');
});

test('cybersecurity_constants ATTACK_MODULES all include valid miniSim and quiz data', () => {
  const src = fs.readFileSync(path.join(rootDir, 'cybersecurity_constants.ts'), 'utf8');
  const moduleCount = (src.match(/^\s*id:\s*'[^']+',/gm) || []).length;
  const quizCount = (src.match(/quiz:\s*\{/g) || []).length;
  const miniSimCount = (src.match(/miniSim:\s*\{/g) || []).length;
  assert.ok(moduleCount >= 10, `Expected at least 10 attack modules, found ${moduleCount}`);
  assert.ok(quizCount >= 10, `Expected quiz on attack modules, found ${quizCount}`);
  assert.ok(miniSimCount >= 10, `Expected miniSim on attack modules, found ${miniSimCount}`);
});
