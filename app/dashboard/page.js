'use client';
import { useEffect, useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { mockUser, careerRoadmap, getActiveUser } from '../data/user';
import { opportunities } from '../data/opportunities';
import {
    BarChart3, Clock, FolderKanban, Trophy, Flame, TrendingUp,
    ArrowRight, Sparkles, CheckCircle2, Circle, Lock,
    BookOpen, Briefcase, MessageSquare, Bot, LogOut
} from 'lucide-react';
import { logoutSession, onUserSessionChange } from '../lib/session';
import styles from './page.module.css';

export default function DashboardPage() {
    const [user, setUser] = useState(mockUser);
    const router = useRouter();

    useEffect(() => {
        setUser(getActiveUser());
        return onUserSessionChange(() => {
            setUser(getActiveUser());
        });
    }, []);

    const topOpportunities = opportunities.slice(0, 4);

    const overallScore = useMemo(() => {
        if (user.overallScore) return user.overallScore;
        const total = user.skills.reduce((sum, skill) => sum + skill.percentage, 0);
        return Math.round(total / user.skills.length);
    }, [user]);

    const skillData = useMemo(() => (
        user.skills.slice(0, 8).map(s => ({
            name: s.name,
            value: s.percentage,
            color: s.name === 'Python' ? 'var(--accent-teal)' :
                s.name === 'JavaScript' ? 'var(--accent-amber)' :
                    s.name === 'Machine Learning' ? 'var(--accent-coral)' :
                        s.name === 'SQL' ? 'var(--accent-blue)' :
                            s.name === 'React' ? 'var(--accent-green)' :
                                s.name === 'UI/UX Design' ? 'var(--accent-purple)' :
                                    s.name === 'Statistics' ? 'var(--accent-blue)' : 'var(--accent-teal)'
        }))
    ), [user]);

    const stats = [
        { label: 'Skill Score', value: overallScore, icon: <TrendingUp size={20} />, color: 'var(--accent-purple)' },
        { label: 'Learning Hours', value: user.learning.totalHours, icon: <Clock size={20} />, color: 'var(--accent-teal)' },
        { label: 'Projects Done', value: user.learning.projectsCompleted, icon: <FolderKanban size={20} />, color: 'var(--accent-coral)' },
        { label: 'Day Streak', value: user.learning.streakDays, icon: <Flame size={20} />, color: 'var(--accent-amber)' },
    ];

    const quickLinks = [
        { label: 'Learning', href: '/learning', icon: <BookOpen size={20} />, color: 'var(--accent-teal)' },
        { label: 'Opportunities', href: '/opportunities', icon: <Briefcase size={20} />, color: 'var(--accent-purple)' },
        { label: 'Community', href: '/community', icon: <MessageSquare size={20} />, color: 'var(--accent-amber)' },
        { label: 'AI Assistant', href: '/assistant', icon: <Bot size={20} />, color: 'var(--accent-green)' },
    ];

    const handleLogout = () => {
        logoutSession();
        router.push('/login');
    };

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                {/* Welcome */}
                <section className={styles.welcome}>
                    <div className={styles.welcomeLeft}>
                        <span className={styles.greeting}>Welcome back,</span>
                        <h1 className={styles.userName}>{user.name} 👋</h1>
                        <p className={styles.welcomeDesc}>Your learning streak is on fire! Keep up the great work on your journey to becoming a {user.careerGoal}.</p>
                    </div>
                    <div className={styles.welcomeRight}>
                        <button type="button" className={`btn btn-secondary ${styles.logoutCta}`} onClick={handleLogout}>
                            <LogOut size={16} /> Logout
                        </button>
                        <div className={styles.quickLinks}>
                            {quickLinks.map((ql, i) => (
                                <Link key={i} href={ql.href} className={styles.quickLink}>
                                    <span className={styles.quickLinkIcon} style={{ color: ql.color }}>{ql.icon}</span>
                                    <span>{ql.label}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Stats */}
                <section className={styles.statsGrid}>
                    {stats.map((s, i) => (
                        <div key={i} className={`glass-card ${styles.statCard}`}>
                            <div className={styles.statIcon} style={{ color: s.color, background: `${s.color}15` }}>{s.icon}</div>
                            <div>
                                <div className={styles.statValue}>{s.value}</div>
                                <div className={styles.statLabel}>{s.label}</div>
                            </div>
                        </div>
                    ))}
                </section>

                <div className={styles.mainGrid}>
                    {/* Skill Map */}
                    <section className={`glass-card ${styles.skillMapSection}`}>
                        <div className={styles.sectionHead}>
                            <h2 className={styles.sectionTitle}><BarChart3 size={20} /> Skill Map</h2>
                            <Link href="/assessment" className={styles.sectionLink}>Retake Assessment <ArrowRight size={14} /></Link>
                        </div>
                        <div className={styles.skillBars}>
                            {skillData.map((skill, i) => (
                                <div key={i} className={styles.skillItem}>
                                    <div className={styles.skillInfo}>
                                        <span className={styles.skillName}>{skill.name}</span>
                                        <span className={styles.skillPercent}>{skill.value}%</span>
                                    </div>
                                    <div className="progress-bar">
                                        <div className="progress-fill" style={{ width: `${skill.value}%`, background: skill.color }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className={styles.skillTags}>
                            <div>
                                <span className={styles.tagLabel}>Strengths:</span>
                                {user.strengths.map(s => <span key={s} className="badge badge-green">{s}</span>)}
                            </div>
                            <div>
                                <span className={styles.tagLabel}>Gaps:</span>
                                {user.skillGaps.map(g => <span key={g} className="badge badge-coral">{g}</span>)}
                            </div>
                        </div>
                    </section>

                    {/* Career Roadmap */}
                    <section className={`glass-card ${styles.roadmapSection}`}>
                        <div className={styles.sectionHead}>
                            <h2 className={styles.sectionTitle}><Sparkles size={20} /> Career Roadmap</h2>
                            <span className="badge badge-purple">Goal: {user.careerGoal}</span>
                        </div>
                        <div className={styles.roadmap}>
                            {careerRoadmap.map((stage, i) => (
                                <div key={i} className={`${styles.roadmapStage} ${styles[`roadmap_${stage.status}`]}`}>
                                    <div className={styles.roadmapLine}>
                                        <div className={styles.roadmapDot}>
                                            {stage.status === 'completed' ? <CheckCircle2 size={18} /> :
                                                stage.status === 'in-progress' ? <Circle size={18} /> :
                                                    <Lock size={14} />}
                                        </div>
                                        {i < careerRoadmap.length - 1 && <div className={styles.roadmapConnector} />}
                                    </div>
                                    <div className={styles.roadmapContent}>
                                        <div className={styles.roadmapHeader}>
                                            <span className={styles.roadmapStageNum}>Stage {stage.stage}</span>
                                            <h3 className={styles.roadmapTitle}>{stage.title}</h3>
                                        </div>
                                        <div className={styles.roadmapItems}>
                                            {stage.items.map((item, j) => (
                                                <span key={j} className="tag">{item}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Recommended Opportunities */}
                <section className={styles.oppsSection}>
                    <div className={styles.sectionHead}>
                        <h2 className={styles.sectionTitle}><Briefcase size={20} /> Recommended Opportunities</h2>
                        <Link href="/opportunities" className={styles.sectionLink}>View All <ArrowRight size={14} /></Link>
                    </div>
                    <div className={styles.oppsGrid}>
                        {topOpportunities.map(opp => (
                            <Link key={opp.id} href={`/opportunities/${opp.id}`} className={`glass-card ${styles.oppCard}`}>
                                <div className={styles.oppTop}>
                                    <span className={`badge ${opp.type === 'internship' ? 'badge-purple' : opp.type === 'freelance' ? 'badge-teal' : opp.type === 'research' ? 'badge-amber' : 'badge-green'}`}>
                                        {opp.type}
                                    </span>
                                    <span className={styles.oppMatch}>{opp.matchScore}% match</span>
                                </div>
                                <h3 className={styles.oppTitle}>{opp.title}</h3>
                                <p className={styles.oppCompany}>{opp.company}</p>
                                <div className={styles.oppTags}>
                                    {opp.skills.slice(0, 3).map(s => <span key={s} className="tag">{s}</span>)}
                                </div>
                                <div className={styles.oppMeta}>
                                    <span>{opp.location}</span>
                                    <span>{opp.stipend}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Recent Activity & Badges */}
                <div className={styles.bottomGrid}>
                    <section className={`glass-card ${styles.activitySection}`}>
                        <h2 className={styles.sectionTitle}>📋 Recent Activity</h2>
                        <div className={styles.activityList}>
                            {user.recentActivity.map((a, i) => (
                                <div key={i} className={styles.activityItem}>
                                    <div className={styles.activityDot} />
                                    <div className={styles.activityContent}>
                                        <p className={styles.activityText}>{a.text}</p>
                                        <span className={styles.activityTime}>{a.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className={`glass-card ${styles.badgesSection}`}>
                        <h2 className={styles.sectionTitle}><Trophy size={20} /> Badges</h2>
                        <div className={styles.badgesGrid}>
                            {user.badges.map(b => (
                                <div key={b.id} className={`${styles.badge} ${!b.earned ? styles.badgeLocked : ''}`}>
                                    <span className={styles.badgeEmoji}>{b.icon}</span>
                                    <span className={styles.badgeName}>{b.name}</span>
                                    {!b.earned && <Lock size={12} className={styles.badgeLockIcon} />}
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
        </>
    );
}
