'use client';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import { ArrowRight, ArrowLeft, Brain, CheckCircle2, BarChart3, Target, Lightbulb, Users, Sparkles } from 'lucide-react';
import { assessmentQuestions, calculateAssessmentResults } from '../data/assessmentQuestions';
import styles from './page.module.css';

export default function AssessmentPage() {
    const [started, setStarted] = useState(false);
    const [currentQ, setCurrentQ] = useState(0);
    const [answers, setAnswers] = useState({});
    const [finished, setFinished] = useState(false);
    const [results, setResults] = useState(null);

    const question = assessmentQuestions[currentQ];
    const progress = ((currentQ + 1) / assessmentQuestions.length) * 100;

    const handleAnswer = (value) => {
        if (question.type === 'multi-select') {
            const current = answers[currentQ] || [];
            const updated = current.includes(value)
                ? current.filter(v => v !== value)
                : [...current, value];
            setAnswers({ ...answers, [currentQ]: updated });
        } else {
            setAnswers({ ...answers, [currentQ]: value });
        }
    };

    const handleNext = () => {
        if (currentQ < assessmentQuestions.length - 1) {
            setCurrentQ(currentQ + 1);
        } else {
            const res = calculateAssessmentResults(answers);
            setResults(res);
            setFinished(true);
        }
    };

    const handlePrev = () => {
        if (currentQ > 0) setCurrentQ(currentQ - 1);
    };

    const isAnswered = answers[currentQ] !== undefined && (
        Array.isArray(answers[currentQ]) ? answers[currentQ].length > 0 : true
    );

    const categoryIcons = {
        'Technical': <BarChart3 size={20} />,
        'Problem Solving': <Target size={20} />,
        'Creativity': <Lightbulb size={20} />,
        'Soft Skills': <Users size={20} />,
        'Collaboration': <Users size={20} />,
    };

    if (!started) {
        return (
            <>
                <Navbar />
                <main className={styles.page}>
                    <div className={styles.orbs}>
                        <div className={`bg-orb bg-orb-purple ${styles.orb1}`} />
                        <div className={`bg-orb bg-orb-teal ${styles.orb2}`} />
                    </div>
                    <div className={styles.introCard}>
                        <div className={styles.introIcon}><Brain size={48} /></div>
                        <h1 className={styles.introTitle}>AI Skill Assessment</h1>
                        <p className={styles.introDesc}>
                            Our AI will evaluate your skills across multiple dimensions — technical ability, problem-solving, creativity, soft skills, and collaboration. Takes about 5 minutes.
                        </p>
                        <div className={styles.introFeatures}>
                            <div className={styles.introFeature}><CheckCircle2 size={18} className={styles.introCheck} /> 10 adaptive questions</div>
                            <div className={styles.introFeature}><CheckCircle2 size={18} className={styles.introCheck} /> Personalized results</div>
                            <div className={styles.introFeature}><CheckCircle2 size={18} className={styles.introCheck} /> Skill gap analysis</div>
                            <div className={styles.introFeature}><CheckCircle2 size={18} className={styles.introCheck} /> Career recommendations</div>
                        </div>
                        <button className="btn btn-primary btn-lg" onClick={() => setStarted(true)} id="start-assessment">
                            Start Assessment <ArrowRight size={18} />
                        </button>
                    </div>
                </main>
            </>
        );
    }

    if (finished && results) {
        return (
            <>
                <Navbar />
                <main className={styles.page}>
                    <div className={styles.orbs}>
                        <div className={`bg-orb bg-orb-purple ${styles.orb1}`} />
                        <div className={`bg-orb bg-orb-teal ${styles.orb2}`} />
                    </div>
                    <div className={styles.resultsContainer}>
                        <div className={styles.resultsHeader}>
                            <Sparkles size={32} className={styles.resultsIcon} />
                            <h1 className={styles.resultsTitle}>Your Skill Profile</h1>
                            <p className={styles.resultsSubtitle}>Based on your assessment responses</p>
                        </div>

                        <div className={styles.overallScore}>
                            <div className={styles.scoreCircle}>
                                <svg viewBox="0 0 120 120" className={styles.scoreSvg}>
                                    <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                                    <circle cx="60" cy="60" r="52" fill="none" stroke="url(#scoreGrad)" strokeWidth="8"
                                        strokeDasharray={`${results.overall * 3.27} ${327 - results.overall * 3.27}`}
                                        strokeDashoffset="82" strokeLinecap="round"
                                    />
                                    <defs><linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="var(--accent-purple)" />
                                        <stop offset="100%" stopColor="var(--accent-teal)" />
                                    </linearGradient></defs>
                                </svg>
                                <div className={styles.scoreValue}>
                                    <span className={styles.scoreNum}>{results.overall}</span>
                                    <span className={styles.scoreLabel}>Overall</span>
                                </div>
                            </div>
                        </div>
                        <div className={styles.recommendation}>
                            <span className="badge badge-teal">Recommended Career: {results.recommendedCareer}</span>
                        </div>

                        <div className={styles.resultsGrid}>
                            {Object.entries(results.categoryScores).map(([cat, score]) => (
                                <div key={cat} className={`glass-card ${styles.categoryCard}`}>
                                    <div className={styles.categoryHeader}>
                                        <span className={styles.categoryIcon}>{categoryIcons[cat]}</span>
                                        <span className={styles.categoryName}>{cat}</span>
                                        <span className={styles.categoryScore}>{score}%</span>
                                    </div>
                                    <div className="progress-bar">
                                        <div className="progress-fill" style={{ width: `${score}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className={styles.insightsGrid}>
                            <div className={`glass-card ${styles.insightCard}`}>
                                <h3 className={styles.insightTitle}>💪 Strengths</h3>
                                <div className={styles.insightItems}>
                                    {results.strengths.length > 0
                                        ? results.strengths.map(s => <span key={s} className="badge badge-green">{s}</span>)
                                        : <span className={styles.insightEmpty}>Complete more questions to identify strengths</span>
                                    }
                                </div>
                            </div>
                            <div className={`glass-card ${styles.insightCard}`}>
                                <h3 className={styles.insightTitle}>📈 Skill Gaps</h3>
                                <div className={styles.insightItems}>
                                    {results.gaps.length > 0
                                        ? results.gaps.map(g => <span key={g} className="badge badge-coral">{g}</span>)
                                        : <span className={styles.insightEmpty}>Great job! No significant gaps detected</span>
                                    }
                                </div>
                            </div>
                        </div>

                        <div className={styles.resultsActions}>
                            <a href="/dashboard" className="btn btn-primary btn-lg">
                                Go to Dashboard <ArrowRight size={18} />
                            </a>
                            <button className="btn btn-secondary btn-lg" onClick={() => { setStarted(false); setFinished(false); setAnswers({}); setCurrentQ(0); }}>
                                Retake Assessment
                            </button>
                        </div>
                    </div>
                </main>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <div className={styles.orbs}>
                    <div className={`bg-orb bg-orb-purple ${styles.orb1}`} />
                    <div className={`bg-orb bg-orb-teal ${styles.orb2}`} />
                </div>
                <div className={styles.quizCard}>
                    <div className={styles.quizProgress}>
                        <div className={styles.quizProgressInfo}>
                            <span className="badge badge-purple">{question.category}</span>
                            <span className={styles.quizCount}>{currentQ + 1} / {assessmentQuestions.length}</span>
                        </div>
                        <div className="progress-bar">
                            <div className="progress-fill" style={{ width: `${progress}%` }} />
                        </div>
                    </div>

                    <h2 className={styles.quizQuestion}>{question.question}</h2>

                    <div className={styles.optionsGrid}>
                        {question.options.map((opt, i) => {
                            const isSelected = question.type === 'multi-select'
                                ? (answers[currentQ] || []).includes(opt.value)
                                : answers[currentQ] === opt.value;

                            return (
                                <button
                                    key={i}
                                    className={`${styles.option} ${isSelected ? styles.optionSelected : ''}`}
                                    onClick={() => handleAnswer(opt.value)}
                                >
                                    <span className={styles.optionIndicator}>{isSelected ? <CheckCircle2 size={18} /> : <span className={styles.optionDot} />}</span>
                                    <span>{opt.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    <div className={styles.quizActions}>
                        <button className="btn btn-ghost" onClick={handlePrev} disabled={currentQ === 0}>
                            <ArrowLeft size={18} /> Previous
                        </button>
                        <button className="btn btn-primary" onClick={handleNext} disabled={!isAnswered}>
                            {currentQ < assessmentQuestions.length - 1 ? 'Next' : 'See Results'} <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </main>
        </>
    );
}
