'use client';
import { useEffect, useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Link from 'next/link';
import { modules, moduleCategories, moduleDifficulties } from '../data/modules';
import { Search, Clock, Users, Star, BookOpen } from 'lucide-react';
import { readStorage, STORAGE_KEYS } from '../lib/session';
import styles from './page.module.css';

export default function LearningPage() {
    const [category, setCategory] = useState('All');
    const [difficulty, setDifficulty] = useState('All');
    const [search, setSearch] = useState('');
    const [progressMap, setProgressMap] = useState({});

    useEffect(() => {
        const persistedProgress = readStorage(STORAGE_KEYS.learningProgress, {});
        setProgressMap(persistedProgress);
    }, []);

    const modulesWithProgress = useMemo(() => (
        modules.map((module) => ({
            ...module,
            progress: progressMap[module.id]?.progress ?? module.progress,
        }))
    ), [progressMap]);

    const filtered = modulesWithProgress.filter(m => {
        if (category !== 'All' && m.category !== category) return false;
        if (difficulty !== 'All' && m.difficulty !== difficulty) return false;
        if (search && !m.title.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
    });

    const recommended = modulesWithProgress.filter(m => m.progress > 0 && m.progress < 100).slice(0, 3);

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <header className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Learning Modules</h1>
                        <p className={styles.subtitle}>Curated courses with real projects, badges, and portfolio-ready deliverables.</p>
                    </div>
                </header>

                {/* Continue Learning */}
                {recommended.length > 0 && (
                    <section className={styles.continueSection}>
                        <h2 className={styles.sectionTitle}>📚 Continue Learning</h2>
                        <div className={styles.continueGrid}>
                            {recommended.map(m => (
                                <Link key={m.id} href={`/learning/${m.id}`} className={`glass-card ${styles.continueCard}`}>
                                    <div className={styles.continueTop}>
                                        <span className={`badge ${m.difficulty === 'Beginner' ? 'badge-green' : m.difficulty === 'Intermediate' ? 'badge-amber' : 'badge-coral'}`}>
                                            {m.difficulty}
                                        </span>
                                        <span className={styles.continueProgress}>{m.progress}%</span>
                                    </div>
                                    <h3 className={styles.continueTitle}>{m.title}</h3>
                                    <div className="progress-bar" style={{ marginTop: 'auto' }}>
                                        <div className="progress-fill" style={{ width: `${m.progress}%` }} />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                {/* Filters */}
                <div className={styles.filters}>
                    <div className={styles.searchWrap}>
                        <Search size={18} className={styles.searchIcon} />
                        <input className={`input ${styles.searchInput}`} placeholder="Search modules..." value={search} onChange={e => setSearch(e.target.value)} id="learning-search" />
                    </div>
                    <div className={styles.filterTabs}>
                        {moduleCategories.map(c => (
                            <button key={c} className={`${styles.filterTab} ${category === c ? styles.filterTabActive : ''}`} onClick={() => setCategory(c)}>{c}</button>
                        ))}
                    </div>
                    <div className={styles.filterTabs}>
                        {moduleDifficulties.map(d => (
                            <button key={d} className={`${styles.filterTab} ${difficulty === d ? styles.filterTabActive : ''}`} onClick={() => setDifficulty(d)}>{d}</button>
                        ))}
                    </div>
                </div>

                {/* Module Grid */}
                <div className={styles.modulesGrid}>
                    {filtered.map(m => (
                        <Link key={m.id} href={`/learning/${m.id}`} className={`glass-card ${styles.moduleCard}`}>
                            <div className={styles.moduleHeader}>
                                <span className={`badge ${m.difficulty === 'Beginner' ? 'badge-green' : m.difficulty === 'Intermediate' ? 'badge-amber' : 'badge-coral'}`}>
                                    {m.difficulty}
                                </span>
                                <span className={`badge badge-purple`}>{m.category}</span>
                            </div>
                            <h3 className={styles.moduleTitle}>{m.title}</h3>
                            <p className={styles.moduleDesc}>{m.description}</p>
                            <div className={styles.moduleTags}>
                                {m.skills.map(s => <span key={s} className="tag">{s}</span>)}
                            </div>
                            <div className={styles.moduleMeta}>
                                <span><Clock size={14} /> {m.duration}</span>
                                <span><BookOpen size={14} /> {m.lessons} lessons</span>
                                <span><Star size={14} /> {m.rating}</span>
                            </div>
                            {m.progress > 0 && (
                                <div className={styles.moduleProgress}>
                                    <div className="progress-bar">
                                        <div className="progress-fill" style={{ width: `${m.progress}%` }} />
                                    </div>
                                    <span className={styles.moduleProgressText}>{m.progress}% complete</span>
                                </div>
                            )}
                            <div className={styles.moduleFooter}>
                                <span className={styles.moduleEnrolled}><Users size={14} /> {m.enrolled.toLocaleString()} enrolled</span>
                                <span className={styles.moduleInstructor}>by {m.instructor}</span>
                            </div>
                        </Link>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className={styles.empty}>
                        <p>No modules found matching your filters.</p>
                    </div>
                )}
            </main>
            <Footer />
        </>
    );
}
