import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Trophy, Activity, MessageCircle, Star, Lightbulb, X, ArrowRight, Brain, BookOpen, Calendar, Flame, FlaskConical, Play } from 'lucide-react';
import confetti from 'canvas-confetti';
import { VIDEOS } from '../constants';
import { SectorType } from '../types';
import { useGamification } from '../hooks/useGamification';

// --- Daily Challenge Component ---
export const DailyChallengeWidget: React.FC = () => {
    const [completed, setCompleted] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);

    // Challenges list with categories
    const challenges = [
        {
            title: "Micro-Learner",
            task: "Watch 1 Finance Video today",
            xp: 50,
            category: SectorType.FINANCE
        },
        {
            title: "Tech Explorer",
            task: "Discover a new AI Tool",
            xp: 60,
            category: SectorType.TECHNOLOGY
        },
        {
            title: "Skill Builder",
            task: "Learn a Professional Soft Skill",
            xp: 55,
            category: SectorType.PROFESSIONAL
        }
    ];

    const currentChallenge = challenges[currentIndex];

    // Rotate challenge every 10 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            if (!completed && !videoUrl) { // Stop rotating if user is interacting/completed or watching video
                setCurrentIndex((prev) => (prev + 1) % challenges.length);
            }
        }, 10000);
        return () => clearInterval(interval);
    }, [completed, videoUrl]);

    const handleComplete = () => {
        if (completed) return;
        setCompleted(true);
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#3b82f6', '#06b6d4', '#8b5cf6']
        });

        // Open random relevant video
        const relevantVideos = VIDEOS.filter(v => v.category === currentChallenge.category);
        if (relevantVideos.length > 0) {
            const randomVideo = relevantVideos[Math.floor(Math.random() * relevantVideos.length)];
            // Convert plain youtube URL to embed URL if needed
            let embedUrl = randomVideo.videoUrl;
            if (embedUrl.includes('watch?v=')) {
                embedUrl = embedUrl.replace('watch?v=', 'embed/');
            }
            setVideoUrl(embedUrl);
        }
    };

    return (
        <>
            <div className="relative group overflow-hidden rounded-3xl glass-card p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-extrabold uppercase tracking-wider">Daily Quest</span>
                    <span className="text-xs text-slate-500 font-semibold flex items-center gap-1"><ClockWidget /></span>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 16 }}
                        transition={{ duration: 0.35 }}
                        className="my-auto py-3"
                    >
                        <div className="w-11 h-11 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-3">
                            <Trophy size={22} />
                        </div>
                        <h3 className="text-xl font-extrabold text-slate-900 mb-1">{currentChallenge.title}</h3>
                        <p className="text-slate-600 text-sm font-medium mb-4">{currentChallenge.task}</p>
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
                            <span className="font-bold text-slate-600">Quest Reward</span>
                            <span className="font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full tabular-nums">+{currentChallenge.xp} XP</span>
                        </div>
                    </motion.div>
                </AnimatePresence>

                <button
                    type="button"
                    onClick={handleComplete}
                    disabled={completed}
                    className={`mt-4 w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${completed
                        ? 'bg-emerald-100 text-emerald-700 border border-emerald-200 cursor-default'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/20 hover:scale-[1.02]'
                        }`}
                >
                    {completed ? (
                        <><CheckCircle size={18} /> Completed (+{currentChallenge.xp} XP)</>
                    ) : (
                        <>Complete Challenge</>
                    )}
                </button>
            </div>

            {/* Video Modal */}
            <AnimatePresence>
                {videoUrl && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4"
                        onClick={() => setVideoUrl(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-white border border-slate-200 rounded-2xl overflow-hidden w-full max-w-3xl shadow-2xl relative"
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-slate-50">
                                <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                                    <Activity size={18} className="text-indigo-600" /> Learning Module
                                </h3>
                                <button type="button" onClick={() => setVideoUrl(null)} className="p-1.5 hover:bg-slate-200 rounded-full text-slate-500 hover:text-slate-900 transition-colors">
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="aspect-video bg-black">
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src={videoUrl}
                                    title="Quest Video"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className="w-full h-full"
                                ></iframe>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

const ClockWidget = () => {
    const [time, setTime] = useState("12h 00m");
    // Just a static visual for now to imply countdown
    return <span>Resets in 12h</span>;
};

// --- Facts Marquee Component ---
export const FactsMarqueeWidget: React.FC = () => {
    const facts = [
        // Tech Facts (10)
        "The first domain name ever registered was Symbolics.com.",
        "Python is one of the most popular languages for Data Science.",
        "The first computer bug was a real moth found in a relay.",
        "Most of the world's digital data was created in recent years.",
        "People unlock their smartphones dozens of times every day.",
        "Quantum computers solve certain math problems far faster than classical PCs.",
        "The first webcam was invented to check a coffee pot.",
        "Billions of people use mobile devices to access information daily.",
        "Cybersecurity skills are in high demand worldwide.",
        "AI systems can assist doctors in spotting patterns in medical scans.",

        // Finance Facts (8)
        "Compound interest helps savings grow faster over time.",
        "A 'Bull Market' means prices are rising; 'Bear Market' means falling.",
        "Diversification helps reduce risk by spreading investments.",
        "The first credit card was introduced by Diners Club in 1950.",
        "Bitcoin's creator, Satoshi Nakamoto, remains anonymous.",
        "Inflation erodes the purchasing power of money over time.",
        "The rule of 72 estimates time to double your money.",
        "Warren Buffett bought his first stock at age 11.",

        // Professional Skills Facts (8)
        "Emotional Intelligence (EQ) is often more important than IQ for leaders.",
        "Active listening is the most underrated communication skill.",
        "85% of job success comes from soft skills, not just technical ones.",
        "Networking is about building genuine relationships over time.",
        "Adaptability is one of the top skills sought by employers.",
        "Public speaking is a skill anyone can improve with practice.",
        "Time management is actually energy management.",
        "Critical thinking allows you to analyze facts to form a judgment."
    ];

    return (
        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-center overflow-hidden relative group">
            <div className="flex items-center gap-2 mb-4 relative z-10">
                <span className="px-2.5 py-1 rounded-lg bg-pink-50 border border-pink-200 text-pink-700 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                    <Lightbulb size={12} /> Tech & Finance Facts
                </span>
            </div>

            <div className="relative w-full overflow-hidden mask-linear-fade h-48 flex items-center">
                {/* Gradient Masks */}
                <div className="absolute top-0 left-0 w-8 h-full bg-gradient-to-r from-white/0 z-10" />
                <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-white/0 z-10" />

                <div
                    className="flex flex-col gap-3 animate-marquee will-change-transform"
                >
                    {[...facts, ...facts].map((fact, i) => (
                        <div key={i} className="p-3 bg-slate-50 border border-slate-200 rounded-xl shadow-sm flex items-center gap-3 hover:bg-sky-50 transition-colors group/fact transform-gpu">
                            <span className="w-2 h-2 shrink-0 rounded-full bg-pink-500 group-hover/fact:scale-125 transition-transform" />
                            <span className="text-slate-700 text-sm font-medium leading-relaxed">{fact}</span>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                .mask-linear-fade {
                    mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
                    -webkit-mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
                }
                
                @keyframes marquee {
                    0% { transform: translateY(0); }
                    100% { transform: translateY(-50%); }
                }

                .animate-marquee {
                    animation: marquee 60s linear infinite;
                }
                
                .will-change-transform {
                    will-change: transform;
                }

                /* Pause on hover for better UX and performance when reading */
                .group:hover .animate-marquee {
                    animation-play-state: paused;
                }
            `}</style>
        </div>
    );
};

// --- Trivia Component ---
export const QuickTriviaWidget: React.FC = () => {
    const [step, setStep] = useState<'question' | 'success' | 'fail'>('question');
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

    const questions = [
        // --- Technology ---
        {
            q: "What does 'HTTP' stand for?",
            options: ["HyperText Transfer Protocol", "High Transfer Text Protocol", "HyperText Transmission Process"],
            correct: 0
        },
        {
            q: "Which coding language is known for web styling?",
            options: ["Python", "CSS", "Java"],
            correct: 1
        },
        {
            q: "What is 'Phishing' in cybersecurity?",
            options: ["Fishing game", "A cyber attack via email", "Installing software"],
            correct: 1
        },
        {
            q: "Which component is the 'brain' of a computer?",
            options: ["Hard Drive", "RAM", "CPU"],
            correct: 2
        },
        {
            q: "What is a 'Blockchain'?",
            options: ["A metal chain", "A decentralized digital ledger", "A type of firewall"],
            correct: 1
        },

        // --- Finance ---
        {
            q: "What does 'ROI' stand for?",
            options: ["Rate of Inflation", "Return on Investment", "Risk of Investment"],
            correct: 1
        },
        {
            q: "What is the 'Rule of 72' used for?",
            options: ["Calculating inflation", "Estimating time to double money", "Retirement age"],
            correct: 1
        },
        {
            q: "Which is generally considered a low-risk investment?",
            options: ["Government Bonds", "Cryptocurrency", "Startups"],
            correct: 0
        },
        {
            q: "What is a 'Dividend'?",
            options: ["A tax payment", "A share of company profits", "A bank fee"],
            correct: 1
        },
        {
            q: "What happens during 'Inflation'?",
            options: ["Prices rise, money buys less", "Prices fall, money buys more", "Prices stay the same"],
            correct: 0
        },

        // --- Professional Skills ---
        {
            q: "What is the 'Pomodoro Technique'?",
            options: ["A cooking method", "A time management method", "A leadership style"],
            correct: 1
        },
        {
            q: "What does 'EQ' stand for?",
            options: ["Emotional Quotient", "Efficiency Quotient", "Energy Quality"],
            correct: 0
        },
        {
            q: "What is 'Active Listening'?",
            options: ["Listening while running", "Interrupting frequently", "Fully concentrating on the speaker"],
            correct: 2
        },
        {
            q: "What does the 'S' in SMART goals stand for?",
            options: ["Simple", "Specific", "Super"],
            correct: 1
        },
        {
            q: "Which skill is best for resolving conflict?",
            options: ["Empathy", "Aggression", "Ignoring it"],
            correct: 0
        }
    ];

    const currentTrivia = questions[currentQuestionIndex];

    const nextQuestion = () => {
        setStep('question');
        setCurrentQuestionIndex((prev) => (prev + 1) % questions.length);
    };

    // Auto-advance if no attempt is made within 20 seconds
    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (step === 'question') {
            timer = setTimeout(() => {
                nextQuestion();
            }, 20000);
        }
        return () => clearTimeout(timer);
    }, [currentQuestionIndex, step]);


    const handleAnswer = (idx: number) => {
        const isCorrect = idx === currentTrivia.correct;
        setStep(isCorrect ? 'success' : 'fail');

        if (isCorrect) {
            confetti({
                particleCount: 50,
                spread: 50,
                origin: { x: 0.7, y: 0.6 },
                colors: ['#10b981', '#34d399']
            });
        }

        // Auto-advance after 3 seconds for BOTH success and fail
        setTimeout(() => {
            nextQuestion();
        }, 3000);
    };

    return (
        <div className="relative rounded-2xl glass-card p-6 min-h-[220px]">
            <div className="absolute top-0 right-0 p-4 opacity-15 text-emerald-600">
                <Brain size={56} />
            </div>

            <div className="flex items-center gap-2 mb-4">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold uppercase tracking-wider">Brain Teaser</span>
            </div>

            <AnimatePresence mode="wait">
                {step === 'question' && (
                    <motion.div
                        key={`q-${currentQuestionIndex}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                    >
                        <p className="text-slate-900 font-extrabold mb-4 min-h-[3rem] flex items-center">{currentTrivia.q}</p>
                        <div className="space-y-2">
                            {currentTrivia.options.map((opt, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={() => handleAnswer(i)}
                                    className="w-full text-left p-2.5 rounded-xl bg-white/80 hover:bg-emerald-50 text-sm text-slate-800 hover:text-emerald-900 font-semibold transition-colors border border-slate-200 hover:border-emerald-300"
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}

                {step === 'success' && (
                    <motion.div
                        key="s"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-center py-6"
                    >
                        <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3 text-white">
                            <CheckCircle size={24} />
                        </div>
                        <h3 className="text-xl font-extrabold text-emerald-600 mb-1">Correct!</h3>
                        <p className="text-slate-600 text-xs font-semibold">+10 Knowledge Points</p>
                    </motion.div>
                )}

                {step === 'fail' && (
                    <motion.div
                        key="f"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-center py-6"
                    >
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3 text-red-600">
                            <X size={24} />
                        </div>
                        <h3 className="text-lg font-extrabold text-red-600 mb-2">Oops!</h3>
                        <p className="text-slate-600 text-xs font-semibold">Better luck next time!</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// --- Daily Word Widget ---
export const DailyWordWidget: React.FC = () => {
    // List of words to cycle through
    const words = [
        { word: "Arbitrage", definition: "Buying in one market and simultaneously selling in another to profit from price differences.", type: "Finance" },
        { word: "Latency", definition: "The time delay between an action and its effect (crucial in gaming and trading).", type: "Tech" },
        { word: "Equity", definition: "Ownership interest in a company, usually in the form of stock.", type: "Finance" },
        { word: "Algorithm", definition: "A step-by-step set of operations to perform a calculation or solve a problem.", type: "Tech" },
        { word: "Networking", definition: "The process of interacting with others to exchange information and develop professional contacts.", type: "Professional" },
        { word: "Bull Market", definition: "A financial market of a group of securities in which prices are rising or are expected to rise.", type: "Finance" },
        { word: "Encryption", definition: "The process of converting information or data into a code, especially to prevent unauthorized access.", type: "Tech" },
        { word: "Empathy", definition: "The ability to understand and share the feelings of another.", type: "Professional" },
        { word: "Liquidity", definition: "How easily an asset can be converted into cash without affecting its market price.", type: "Finance" },
        { word: "API", definition: "Application Programming Interface - a set of functions allowing applications to access data and interact with external software components.", type: "Tech" }
    ];

    // Select a word based on the date to make it "Daily" but repetitive/cycling
    const dailyWord = React.useMemo(() => {
        const today = new Date();
        const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
        return words[dayOfYear % words.length];
    }, []);

    return (
        <div className="rounded-2xl glass-card p-6 flex flex-col justify-between min-h-[220px] group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-15 text-blue-600 group-hover:opacity-25 transition-opacity">
                <BookOpen size={72} />
            </div>

            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1 border
                        ${dailyWord.type === 'Finance' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                            dailyWord.type === 'Tech' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                'bg-purple-50 text-purple-700 border-purple-200'}`}>
                        <BookOpen size={12} /> Word of the Day
                    </span>
                </div>

                <h3 className="text-2xl font-extrabold text-slate-900 mb-2">{dailyWord.word}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                    {dailyWord.definition}
                </p>
            </div>

            <div className="flex items-center gap-2 mt-4 text-xs text-slate-500 relative z-10">
                <span className="w-2 h-2 rounded-full bg-slate-500"></span>
                <span>{dailyWord.type}</span>
            </div>
        </div>
    );
};

// --- Easter Egg Robot ---
export const EasterEggRobot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    // Fun facts array
    const facts = [
        "Did you know? The first computer bug was an actual moth!",
        "Coding is just writing instructions for a rock to think!",
        "AI can't taste pizza... yet.",
        "Python is named after Monty Python, not the snake!",
        "The cloud is just someone else's computer."
    ];

    const [fact, setFact] = useState(facts[0]);

    const handleClick = () => {
        setFact(facts[Math.floor(Math.random() * facts.length)]);
        setIsOpen(true);
    };

    return (
        <div className="fixed bottom-24 md:bottom-6 left-4 md:left-6 z-40">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="absolute bottom-16 left-0 w-64 p-4 bg-white border border-blue-200 rounded-2xl shadow-xl mb-2"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-wider">Curiosity Bot</span>
                            <button type="button" aria-label="Close curiosity tip" onClick={(e) => { e.stopPropagation(); setIsOpen(false); }} className="text-slate-400 hover:text-slate-700"><X size={14} /></button>
                        </div>
                        <p className="text-slate-700 text-sm leading-relaxed">
                            {fact}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleClick}
                className="w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-600/25 transition-colors"
                title="Click me for a fact!"
                aria-label="Curiosity Bot"
            >
                <Lightbulb size={22} />
            </motion.button>
        </div>
    );
};

// --- Student Profile, 7-Day Streak & Task List Card ---
export const StudentProfileStreakWidget: React.FC = () => {
    const { streak, points } = useGamification();
    const [tasks, setTasks] = useState<{ id: string; title: string; subtitle: string; done: boolean }[]>(() => {
        const defaults = [
            { id: 't1', title: 'Complete 1 Course Module', subtitle: 'Video & Lesson Notes', done: false },
            { id: 't2', title: 'Try an Interactive Lab', subtitle: 'Hands-on Simulation', done: false },
            { id: 't3', title: 'Answer Daily Brain Teaser', subtitle: 'Quick Knowledge Check', done: false },
            { id: 't4', title: 'Explore Resource Library', subtitle: 'Videos & Guides', done: false },
        ];
        try {
            const saved = localStorage.getItem('gs_student_tasks');
            return saved ? JSON.parse(saved) : defaults;
        } catch {
            return defaults;
        }
    });

    const toggleTask = (id: string) => {
        setTasks(prev => {
            const next = prev.map(t => (t.id === id ? { ...t, done: !t.done } : t));
            localStorage.setItem('gs_student_tasks', JSON.stringify(next));
            return next;
        });
    };

    const doneCount = tasks.filter(t => t.done).length;
    const completionPct = Math.round((doneCount / tasks.length) * 100);
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const todayIdx = (new Date().getDay() + 6) % 7; // Monday = 0

    return (
        <div className="glass-card rounded-3xl p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-extrabold text-slate-900">Profile</h3>
                <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold tabular-nums">
                    {points} XP
                </span>
            </div>

            <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full bg-slate-900 text-white font-extrabold flex items-center justify-center text-sm shrink-0">
                    GS
                </div>
                <div>
                    <div className="text-sm font-extrabold text-slate-900">Learner</div>
                    <div className="text-xs text-slate-500 font-medium tabular-nums">{completionPct}% daily tasks done</div>
                </div>
            </div>

            {/* 7-Day Learning Streak */}
            <div className="bg-slate-800 rounded-2xl p-4 text-white mb-5">
                <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                        <Flame size={14} className="text-amber-400" />
                        {streak > 0 ? `${streak}-Day Learning Streak` : '7-Day Learning Streak'}
                    </span>
                    <Calendar size={14} className="text-slate-400" />
                </div>
                <div className="grid grid-cols-7 gap-1.5">
                    {days.map((d, i) => {
                        const isToday = i === todayIdx;
                        return (
                            <div
                                key={i}
                                className={`h-8 rounded-full flex items-center justify-center text-xs font-extrabold transition-colors ${isToday
                                    ? 'bg-amber-400 text-slate-900 shadow-sm'
                                    : 'bg-slate-700/80 text-slate-300'
                                    }`}
                            >
                                {d}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Task List */}
            <div>
                <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3">Task List</h4>
                <div className="space-y-2">
                    {tasks.map(task => (
                        <button
                            key={task.id}
                            type="button"
                            onClick={() => toggleTask(task.id)}
                            className="w-full text-left flex items-center gap-3 p-2.5 rounded-xl bg-white/80 hover:bg-white border border-slate-200/80 transition-colors"
                        >
                            <span className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors ${task.done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-emerald-500/60 bg-white'}`}>
                                {task.done && <CheckCircle size={12} />}
                            </span>
                            <div className="min-w-0">
                                <div className={`text-xs font-bold truncate ${task.done ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                                    {task.title}
                                </div>
                                <div className="text-[11px] text-slate-500 truncate">{task.subtitle}</div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

// --- Main Container for Dashboard Usage ---
export const StudentInteractiveZone: React.FC = () => {
    return (
        <section className="py-20 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 text-center"
                >
                    <span className="text-blue-600 font-extrabold tracking-widest uppercase text-sm mb-2 block">
                        Fun Zone
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                        Level Up Your <span className="text-blue-600">Knowledge</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    <div className="lg:col-span-5 flex flex-col">
                        <StudentProfileStreakWidget />
                    </div>
                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <DailyChallengeWidget />
                        <QuickTriviaWidget />
                        <FactsMarqueeWidget />
                        <DailyWordWidget />
                    </div>
                </div>
            </div>
        </section>
    );
};
