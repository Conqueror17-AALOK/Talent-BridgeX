'use client';
import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { modules } from '../../data/modules';
import { CheckCircle2, Circle, Clock, BookOpen, Users, Star, ArrowLeft, Trophy } from 'lucide-react';
import { readStorage, STORAGE_KEYS, writeStorage } from '../../lib/session';
import styles from './page.module.css';

export default function ModuleDetailPage() {
    const params = useParams();
    const moduleId = Array.isArray(params?.id) ? params.id[0] : params?.id;
    const [progressMap, setProgressMap] = useState({});

    useEffect(() => {
        setProgressMap(readStorage(STORAGE_KEYS.learningProgress, {}));
    }, []);

    const baseModule = modules.find(m => m.id === moduleId);
    const mod = useMemo(() => {
        if (!baseModule) return null;
        const savedProgress = progressMap[baseModule.id]?.progress;
        return {
            ...baseModule,
            progress: savedProgress ?? baseModule.progress,
        };
    }, [baseModule, progressMap]);

    if (!mod) {
        return (
            <>
                <Navbar />
                <main className={styles.page}>
                    <div className={styles.notFound}>
                        <h1>Module not found</h1>
                        <Link href="/learning" className="btn btn-primary">Back to Learning</Link>
                    </div>
                </main>
            </>
        );
    }

    const completedLessonsByDefault = mod.syllabus.filter(s => s.completed).length;
    const completedLessonsByProgress = Math.floor((mod.progress / 100) * mod.syllabus.length);
    const completedLessons = Math.max(completedLessonsByDefault, completedLessonsByProgress);

    const persistProgress = (nextProgress) => {
        const normalized = Math.max(0, Math.min(100, Math.round(nextProgress)));
        const nextState = {
            ...progressMap,
            [mod.id]: {
                progress: normalized,
                updatedAt: new Date().toISOString(),
            },
        };

        setProgressMap(nextState);
        writeStorage(STORAGE_KEYS.learningProgress, nextState);
    };

    const handleStartOrContinue = () => {
        if (mod.progress === 0) {
            persistProgress(10);
            return;
        }

        const lessonIncrement = 100 / mod.syllabus.length;
        persistProgress(mod.progress + lessonIncrement);
    };

    const handleMarkLessonComplete = () => {
        const lessonIncrement = 100 / mod.syllabus.length;
        persistProgress(mod.progress + lessonIncrement);
    };

    const ctaLabel = mod.progress === 0 ? 'Start Module' : mod.progress >= 100 ? 'Module Completed' : 'Continue Learning';

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <Link href="/learning" className={styles.backLink}><ArrowLeft size={16} /> Back to Modules</Link>

                <div className={styles.grid}>
                    <div className={styles.mainContent}>
                        <div className={styles.headerBadges}>
                            <span className={`badge ${mod.difficulty === 'Beginner' ? 'badge-green' : mod.difficulty === 'Intermediate' ? 'badge-amber' : 'badge-coral'}`}>
                                {mod.difficulty}
                            </span>
                            <span className="badge badge-purple">{mod.category}</span>
                        </div>

                        <h1 className={styles.title}>{mod.title}</h1>
                        <p className={styles.description}>{mod.description}</p>

                        <div className={styles.meta}>
                            <span><Clock size={16} /> {mod.duration}</span>
                            <span><BookOpen size={16} /> {mod.lessons} lessons</span>
                            <span><Users size={16} /> {mod.enrolled.toLocaleString()} enrolled</span>
                            <span><Star size={16} fill="var(--accent-amber)" stroke="var(--accent-amber)" /> {mod.rating}</span>
                        </div>

                        <div className={`glass-card ${styles.progressSection}`}>
                            <div className={styles.progressHead}>
                                <span>Your Progress</span>
                                <span className={styles.progressPct}>{mod.progress}%</span>
                            </div>
                            <div className="progress-bar">
                                <div className="progress-fill" style={{ width: `${mod.progress}%` }} />
                            </div>
                            <p className={styles.progressDetail}>{completedLessons} of {mod.syllabus.length} topics completed</p>
                        </div>

                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Syllabus</h2>
                            <div className={styles.syllabus}>
                                {mod.syllabus.map((item, i) => {
                                    const isCompleted = i < completedLessons || item.completed;

                                    return (
                                        <div key={i} className={`${styles.syllabusItem} ${isCompleted ? styles.syllabusCompleted : ''}`}>
                                            <span className={styles.syllabusIcon}>
                                                {isCompleted ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                                            </span>
                                            <span className={styles.syllabusNum}>Lesson {i + 1}</span>
                                            <span className={styles.syllabusTitle}>{item.title}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>

                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Projects</h2>
                            <div className={styles.projects}>
                                {mod.projectList.map((proj, i) => (
                                    <div key={i} className={`glass-card ${styles.projectCard}`}>
                                        <div className={styles.projectBadge}>
                                            <span className={`badge ${proj.type === 'mini' ? 'badge-teal' : proj.type === 'capstone' ? 'badge-coral' : 'badge-amber'}`}>
                                                {proj.type}
                                            </span>
                                        </div>
                                        <h3 className={styles.projectTitle}>{proj.title}</h3>
                                        <button className="btn btn-secondary btn-sm">Start Project</button>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    <aside className={styles.sidebar}>
                        <div className={`glass-card ${styles.sidebarCard}`}>
                            <button
                                type="button"
                                className="btn btn-primary btn-lg"
                                style={{ width: '100%', marginBottom: 'var(--space-3)' }}
                                onClick={handleStartOrContinue}
                                disabled={mod.progress >= 100}
                            >
                                {ctaLabel}
                            </button>

                            <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                style={{ width: '100%', marginBottom: 'var(--space-4)' }}
                                onClick={handleMarkLessonComplete}
                                disabled={mod.progress >= 100}
                            >
                                Mark Next Lesson Complete
                            </button>

                            <div className={styles.sidebarInfo}>
                                <div className={styles.sidebarRow}>
                                    <span>Instructor</span>
                                    <span className={styles.sidebarValue}>{mod.instructor}</span>
                                </div>
                                <div className={styles.sidebarRow}>
                                    <span>Duration</span>
                                    <span className={styles.sidebarValue}>{mod.duration}</span>
                                </div>
                                <div className={styles.sidebarRow}>
                                    <span>Lessons</span>
                                    <span className={styles.sidebarValue}>{mod.lessons}</span>
                                </div>
                                <div className={styles.sidebarRow}>
                                    <span>Projects</span>
                                    <span className={styles.sidebarValue}>{mod.projects}</span>
                                </div>
                                <div className={styles.sidebarRow}>
                                    <span>Rating</span>
                                    <span className={styles.sidebarValue}>⭐ {mod.rating}</span>
                                </div>
                            </div>

                            <div className={styles.sidebarSkills}>
                                <h4>Skills You&apos;ll Learn</h4>
                                <div className={styles.sidebarTags}>
                                    {mod.skills.map(s => <span key={s} className="badge badge-purple">{s}</span>)}
                                </div>
                            </div>
                        </div>

                        <div className={`glass-card ${styles.sidebarCard}`}>
                            <div className={styles.badgePreview}>
                                <Trophy size={32} className={styles.badgeIcon} />
                                <h4>Earn a Badge</h4>
                                <p>Complete this module to earn the <strong>{mod.title}</strong> badge for your profile.</p>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>
            <Footer />
        </>
    );
}
