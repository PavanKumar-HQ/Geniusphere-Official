export type PythonTokenType = 'keyword' | 'builtin' | 'string' | 'number' | 'comment' | 'plain';

export interface PythonToken {
  type: PythonTokenType;
  text: string;
}

const KEYWORDS = new Set([
  'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await',
  'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except',
  'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is',
  'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try',
  'while', 'with', 'yield',
]);

const BUILTINS = new Set([
  'abs', 'all', 'any', 'bool', 'dict', 'enumerate', 'float', 'input',
  'int', 'len', 'list', 'max', 'min', 'print', 'range', 'round',
  'set', 'sorted', 'str', 'sum', 'tuple', 'type', 'zip',
]);

const TOKEN_RE = /(#.*$|f?"(?:\\.|[^"\\])*"|f?'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/gm;

export function tokenizePythonLine(line: string): PythonToken[] {
  const tokens: PythonToken[] = [];
  let lastIndex = 0;

  TOKEN_RE.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = TOKEN_RE.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'plain', text: line.slice(lastIndex, match.index) });
    }

    const text = match[0];
    let type: PythonTokenType = 'plain';

    if (text.startsWith('#')) {
      type = 'comment';
    } else if (text.startsWith('"') || text.startsWith("'") || text.startsWith('f"') || text.startsWith("f'")) {
      type = 'string';
    } else if (/^\d/.test(text)) {
      type = 'number';
    } else if (KEYWORDS.has(text)) {
      type = 'keyword';
    } else if (BUILTINS.has(text)) {
      type = 'builtin';
    }

    tokens.push({ type, text });
    lastIndex = match.index + text.length;
  }

  if (lastIndex < line.length) {
    tokens.push({ type: 'plain', text: line.slice(lastIndex) });
  }

  return tokens.length > 0 ? tokens : [{ type: 'plain', text: '' }];
}

export function extractPythonErrorLine(traceback: string): number | null {
  if (!traceback) return null;
  const matches = [...traceback.matchAll(/File "<exec>", line (\d+)/g)];
  if (matches.length > 0) {
    return parseInt(matches[matches.length - 1][1], 10);
  }
  const fallback = traceback.match(/\bline (\d+)\b/);
  return fallback ? parseInt(fallback[1], 10) : null;
}
