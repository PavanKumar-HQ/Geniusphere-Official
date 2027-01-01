import React, { useState, useRef } from 'react';
import {
  Play, RotateCcw, Copy, Check, Terminal, Code2,
  ChevronLeft, Loader2, AlertCircle, Download, Trash2, Plus, Award
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PYTHON_CHALLENGES, PythonChallenge, evaluatePythonChallenge } from '../utils/pythonChallenges';
import { tokenizePythonLine, extractPythonErrorLine, PythonTokenType } from '../utils/pythonHighlight';
import { useGamification } from '../hooks/useGamification';

interface PythonLabProps {
  onBack?: () => void;
}

declare global {
  interface Window {
    loadPyodide?: (config: { indexURL: string }) => Promise<any>;
    __gsPyodideInstance?: any;
  }
}

const PYODIDE_BASE = 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/';

const TOKEN_CLASSES: Record<PythonTokenType, string> = {
  keyword: 'text-purple-700 font-bold',
  builtin: 'text-sky-700 font-semibold',
  string: 'text-emerald-700',
  number: 'text-amber-600 font-semibold',
  comment: 'text-slate-400 italic',
  plain: 'text-slate-900',
};

const QUICK_SNIPPETS = [
  { label: 'print()', code: 'print("Hello!")' },
  { label: 'for loop', code: 'for i in range(5):\n    print(i)' },
  { label: 'if / else', code: 'if x > 0:\n    print("Positive")\nelse:\n    print("Zero or negative")' },
  { label: 'def func()', code: 'def greet(name):\n    print(f"Hi, {name}!")' },
];

async function getPyodideRuntime(): Promise<any> {
  if (window.__gsPyodideInstance) {
    return window.__gsPyodideInstance;
  }

  if (!window.loadPyodide) {
    await new Promise<void>((resolve, reject) => {
      const existing = document.querySelector<HTMLScriptElement>('script[data-pyodide="true"]');
      if (existing) {
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error('Failed to load Python runtime')), { once: true });
        return;
      }
      const script = document.createElement('script');
      script.src = `${PYODIDE_BASE}pyodide.js`;
      script.async = true;
      script.dataset.pyodide = 'true';
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Unable to load Python runtime. Check your internet connection.'));
      document.head.appendChild(script);
    });
  }

  if (!window.loadPyodide) {
    throw new Error('Python runtime failed to initialize.');
  }

  const pyodide = await window.loadPyodide({ indexURL: PYODIDE_BASE });
  window.__gsPyodideInstance = pyodide;
  return pyodide;
}

export const PythonLab: React.FC<PythonLabProps> = ({ onBack }) => {
  const [selected, setSelected] = useState<PythonChallenge>(PYTHON_CHALLENGES[0]);
  const [code, setCode] = useState<string>(PYTHON_CHALLENGES[0].code);
  const [output, setOutput] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorLine, setErrorLine] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isBooting, setIsBooting] = useState(false);
  const [execTimeMs, setExecTimeMs] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [passedBadge, setPassedBadge] = useState<string | null>(null);
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('gs_python_badges');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const { awardPoints } = useGamification();

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLPreElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  const lines = code.split('\n');

  const syncScroll = () => {
    if (!textareaRef.current) return;
    const { scrollTop, scrollLeft } = textareaRef.current;
    if (highlightRef.current) {
      highlightRef.current.scrollTop = scrollTop;
      highlightRef.current.scrollLeft = scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = scrollTop;
    }
  };

  const handleSelectChallenge = (ch: PythonChallenge) => {
    setSelected(ch);
    setCode(ch.code);
    setOutput('');
    setErrorMsg(null);
    setErrorLine(null);
    setExecTimeMs(null);
    setPassedBadge(null);
  };

  const handleInsertSnippet = (snippetCode: string) => {
    setCode((prev) => (prev.trim() ? `${prev}\n${snippetCode}` : snippetCode));
    setErrorLine(null);
    textareaRef.current?.focus();
  };

  const handleDownloadPy = () => {
    const blob = new Blob([code], { type: 'text/x-python' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selected.id || 'main'}.py`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRun = async () => {
    setIsRunning(true);
    setErrorMsg(null);
    setErrorLine(null);
    setOutput('');

    try {
      if (!window.__gsPyodideInstance) {
        setIsBooting(true);
      }
      const pyodide = await getPyodideRuntime();
      setIsBooting(false);

      // Register browser-friendly input() bridge
      (window as any).__gsPyInput = (promptText: string) => window.prompt(promptText || 'Enter input:') ?? '';

      const start = performance.now();
      pyodide.runPython(`
import sys, io, builtins, js
_gs_stdout = io.StringIO()
_gs_stderr = io.StringIO()
sys.stdout = _gs_stdout
sys.stderr = _gs_stderr
def _gs_input(prompt=""):
    return str(js.__gsPyInput(prompt))
builtins.input = _gs_input
`);

      try {
        await pyodide.runPythonAsync(code);
        const stdoutText = pyodide.runPython('_gs_stdout.getvalue()');
        const stderrText = pyodide.runPython('_gs_stderr.getvalue()');
        setOutput(stdoutText || '(Program finished with no output)');
        if (stderrText) {
          setErrorMsg(stderrText);
          setErrorLine(extractPythonErrorLine(stderrText));
        } else {
          const check = evaluatePythonChallenge(selected.id, stdoutText || '');
          if (check.passed && check.badge) {
            setPassedBadge(check.badge);
            if (!unlockedBadges.includes(check.badge)) {
              const nextBadges = [...unlockedBadges, check.badge];
              setUnlockedBadges(nextBadges);
              localStorage.setItem('gs_python_badges', JSON.stringify(nextBadges));
              awardPoints(25);
              confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
            }
          }
        }
      } catch (pyErr: any) {
        const stdoutText = pyodide.runPython('_gs_stdout.getvalue()');
        if (stdoutText) setOutput(stdoutText);
        const msg = pyErr?.message || String(pyErr);
        setErrorMsg(msg);
        setErrorLine(extractPythonErrorLine(msg));
      } finally {
        pyodide.runPython(`
sys.stdout = sys.__stdout__
sys.stderr = sys.__stderr__
`);
        setExecTimeMs(Math.round(performance.now() - start));
      }
    } catch (err: any) {
      setIsBooting(false);
      setErrorMsg(err?.message || 'Failed to run Python code.');
    } finally {
      setIsRunning(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRun();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = code.substring(0, start) + '    ' + code.substring(end);
      setCode(next);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 4;
        }
      });
    }
  };

  return (
    <section className="pt-24 md:pt-28 pb-16 container mx-auto px-4 md:px-6 relative z-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors mb-3 text-xs font-extrabold uppercase tracking-wider min-h-[36px]"
            >
              <ChevronLeft size={16} /> Back to Home
            </button>
          )}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
              <Code2 size={22} />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">Python Code Lab</h1>
              <p className="text-slate-600 text-sm">Write and run real Python 3 programs with syntax colors & error lines.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleSelectChallenge(selected)}
            className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-1.5 shadow-sm min-h-[42px]"
          >
            <RotateCcw size={14} /> Reset
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-1.5 shadow-sm min-h-[42px]"
          >
            {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            type="button"
            onClick={handleDownloadPy}
            className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-1.5 shadow-sm min-h-[42px]"
          >
            <Download size={14} /> .py
          </button>
          <button
            type="button"
            onClick={handleRun}
            disabled={isRunning}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-extrabold flex items-center gap-2 shadow-md shadow-emerald-600/20 min-h-[42px]"
          >
            {isRunning ? <Loader2 size={15} className="animate-spin" /> : <Play size={15} fill="currentColor" />}
            {isBooting ? 'Loading Python...' : isRunning ? 'Running...' : 'Run Code'}
          </button>
        </div>
      </div>

      {/* Starter Challenges */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-3 no-scrollbar">
        {PYTHON_CHALLENGES.map((ch) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => handleSelectChallenge(ch)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-all min-h-[40px] ${
              selected.id === ch.id
                ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {ch.title}
          </button>
        ))}
      </div>

      {/* Challenge Prompt + Quick Snippets */}
      <div className="glass-card rounded-2xl p-4 mb-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center flex-wrap gap-2">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
            {selected.level}
          </span>
          <span className="text-sm font-semibold text-slate-700">{selected.description}</span>
          {unlockedBadges.includes(selected.badge) && (
            <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
              <Award size={12} /> {selected.badge}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] font-bold text-slate-500 mr-1">Insert:</span>
          {QUICK_SNIPPETS.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => handleInsertSnippet(s.code)}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-[11px] font-bold text-slate-700 inline-flex items-center gap-1 transition-colors"
            >
              <Plus size={11} className="text-blue-600" /> {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Editor + Output Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5">
        {/* Colored Syntax Editor with Line Numbers & Error Line Highlight */}
        <div className="glass-card rounded-3xl overflow-hidden flex flex-col min-w-0">
          <div className="px-5 py-3 bg-slate-100/90 border-b border-slate-200 flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-2">
              <Code2 size={14} className="text-blue-600" /> {selected.id}.py
            </span>
            <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
              {lines.length} {lines.length === 1 ? 'line' : 'lines'} • Ctrl/Cmd + Enter
            </span>
          </div>

          <div className="relative flex bg-white h-[260px] sm:h-[340px] md:h-[400px] overflow-hidden">
            {/* Line Numbers Gutter */}
            <div
              ref={gutterRef}
              aria-hidden="true"
              className="w-12 py-4 bg-slate-50 border-r border-slate-200 text-right font-mono text-xs leading-6 select-none overflow-hidden shrink-0"
            >
              {lines.map((_, idx) => {
                const lineNum = idx + 1;
                const isErr = errorLine === lineNum;
                return (
                  <div
                    key={lineNum}
                    className={`px-2.5 tabular-nums ${
                      isErr
                        ? 'bg-red-100 text-red-700 font-extrabold border-r-2 border-red-600'
                        : 'text-slate-400'
                    }`}
                  >
                    {lineNum}
                  </div>
                );
              })}
            </div>

            {/* Layered Highlighted Code + Transparent Textarea */}
            <div className="relative flex-1 overflow-hidden">
              <pre
                ref={highlightRef}
                aria-hidden="true"
                className="absolute inset-0 p-4 m-0 font-mono text-sm leading-6 whitespace-pre overflow-hidden pointer-events-none"
              >
                {lines.map((line, idx) => {
                  const lineNum = idx + 1;
                  const isErr = errorLine === lineNum;
                  const tokens = tokenizePythonLine(line);
                  return (
                    <div
                      key={lineNum}
                      className={isErr ? 'bg-red-50/90 -mx-4 px-4 rounded-sm' : undefined}
                    >
                      {tokens.map((tok, tIdx) => (
                        <span key={tIdx} className={TOKEN_CLASSES[tok.type]}>
                          {tok.text}
                        </span>
                      ))}
                      {line === '' ? '\u200B' : null}
                    </div>
                  );
                })}
              </pre>

              <textarea
                ref={textareaRef}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (errorLine !== null) setErrorLine(null);
                }}
                onScroll={syncScroll}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                wrap="off"
                aria-label="Python code editor"
                className="relative z-10 w-full h-full p-4 m-0 bg-transparent font-mono text-sm leading-6 text-transparent caret-slate-900 selection:bg-blue-200/60 outline-none resize-none overflow-auto whitespace-pre"
              />
            </div>
          </div>
        </div>

        {/* Console Output */}
        <div className="glass-card rounded-3xl overflow-hidden flex flex-col min-w-0">
          <div className="px-5 py-3 bg-slate-900 text-white border-b border-slate-800 flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-2">
              <Terminal size={14} className="text-emerald-400" /> Output Console
            </span>
            <div className="flex items-center gap-3">
              {execTimeMs !== null && (
                <span className="text-[11px] font-bold text-slate-300 tabular-nums">{execTimeMs} ms</span>
              )}
              {(output || errorMsg) && (
                <button
                  type="button"
                  onClick={() => {
                    setOutput('');
                    setErrorMsg(null);
                    setErrorLine(null);
                    setExecTimeMs(null);
                  }}
                  className="text-slate-400 hover:text-white transition-colors"
                  title="Clear console"
                  aria-label="Clear console"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
          <div className="flex-1 h-[240px] sm:h-[340px] md:h-[400px] p-4 sm:p-5 bg-slate-950 font-mono text-xs sm:text-sm overflow-auto">
            {isBooting && (
              <p className="text-sky-300">Downloading Python runtime (~10 MB) for first run...</p>
            )}
            {output && (
              <pre className="text-emerald-300 whitespace-pre-wrap break-words">{output}</pre>
            )}
            {passedBadge && (
              <div className="mt-3 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2 font-bold">
                <Award size={15} className="text-emerald-400 shrink-0" />
                <span>Challenge Passed! Badge unlocked: {passedBadge} (+25 XP)</span>
              </div>
            )}
            {errorMsg && (
              <div className="mt-3 p-3.5 rounded-xl bg-red-950/80 border border-red-500/40 text-red-200 text-xs space-y-2">
                <div className="flex items-center gap-2 font-extrabold text-red-300">
                  <AlertCircle size={15} className="shrink-0 text-red-400" />
                  <span>{errorLine ? `Error on Line ${errorLine}` : 'Python Error'}</span>
                </div>
                <pre className="whitespace-pre-wrap break-words font-mono text-red-200/90">{errorMsg}</pre>
              </div>
            )}
            {!isBooting && !output && !errorMsg && (
              <p className="text-slate-500">Click "Run Code" to see your Python output here.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
