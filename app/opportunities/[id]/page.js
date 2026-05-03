'use client';
import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { opportunities } from '../../data/opportunities';
import { ArrowLeft, MapPin, Clock, Users, CheckCircle2, ExternalLink, Calendar } from 'lucide-react';
import { readStorage, STORAGE_KEYS, writeStorage } from '../../lib/session';
import styles from './page.module.css';

export default function OpportunityDetailPage() {
    const params = useParams();
    const opportunityId = Array.isArray(params?.id) ? params.id[0] : params?.id;
    const [appliedIds, setAppliedIds] = useState([]);

    useEffect(() => {
        setAppliedIds(readStorage(STORAGE_KEYS.appliedOpportunities, []));
    }, []);

    const opp = useMemo(
        () => opportunities.find(o => o.id === opportunityId),
        [opportunityId]
    );

    if (!opp) {
        return (
            <>
                <Navbar />
                <main className={styles.page}>
                    <div className={styles.notFound}>
                        <h1>Opportunity not found</h1>
                        <Link href="/opportunities" className="btn btn-primary">Browse Opportunities</Link>
                    </div>
                </main>
            </>
        );
    }

    const getTypeColor = (t) => {
        const colors = { internship: 'badge-purple', freelance: 'badge-teal', research: 'badge-amber', startup: 'badge-green', hackathon: 'badge-coral', 'part-time': 'badge-purple' };
        return colors[t] || 'badge-purple';
    };

    const isApplied = appliedIds.includes(opp.id);

    const handleApply = () => {
        if (isApplied) return;

        const nextAppliedIds = [...appliedIds, opp.id];
        setAppliedIds(nextAppliedIds);
        writeStorage(STORAGE_KEYS.appliedOpportunities, nextAppliedIds);
    };

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <Link href="/opportunities" className={styles.backLink}><ArrowLeft size={16} /> Back to Opportunities</Link>

                <div className={styles.grid}>
                    <div className={styles.mainContent}>
                        <div className={styles.badges}>
                            <span className={`badge ${getTypeColor(opp.type)}`}>{opp.type}</span>
                            <span className={`badge ${opp.difficulty === 'Advanced' ? 'badge-coral' : 'badge-amber'}`}>{opp.difficulty}</span>
                            {isApplied && <span className="badge badge-green">Applied</span>}
                        </div>

                        <h1 className={styles.title}>{opp.title}</h1>
                        <p className={styles.company}>{opp.company}</p>

                        <div className={styles.meta}>
                            <span><MapPin size={16} /> {opp.location}</span>
                            <span><Clock size={16} /> {opp.duration}</span>
                            <span><Users size={16} /> {opp.applicants} applicants</span>
                            <span><Calendar size={16} /> Posted {opp.posted}</span>
                        </div>

                        <section className={styles.section}>
                            <h2>About this Opportunity</h2>
                            <p className={styles.description}>{opp.description}</p>
                        </section>

                        <section className={styles.section}>
                            <h2>Requirements</h2>
                            <ul className={styles.reqList}>
                                {opp.requirements.map((r, i) => (
                                    <li key={i} className={styles.reqItem}>
                                        <CheckCircle2 size={16} className={styles.reqIcon} />
                                        <span>{r}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section className={styles.section}>
                            <h2>Skills Needed</h2>
                            <div className={styles.skillTags}>
                                {opp.skills.map(s => <span key={s} className="badge badge-purple">{s}</span>)}
                            </div>
                        </section>
                    </div>

                    <aside className={styles.sidebar}>
                        <div className={`glass-card ${styles.sidebarCard}`}>
                            <div className={styles.matchScore}>
                                <div className={styles.matchCircle}>
                                    <svg viewBox="0 0 100 100" className={styles.matchSvg}>
                                        <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                                        <circle cx="50" cy="50" r="42" fill="none" stroke="url(#matchGrad)" strokeWidth="6"
                                            strokeDasharray={`${opp.matchScore * 2.64} ${264 - opp.matchScore * 2.64}`}
                                            strokeDashoffset="66" strokeLinecap="round"
                                        />
                                        <defs><linearGradient id="matchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="var(--accent-green)" />
                                            <stop offset="100%" stopColor="var(--accent-teal)" />
                                        </linearGradient></defs>
                                    </svg>
                                    <div className={styles.matchValue}>
                                        <span className={styles.matchNum}>{opp.matchScore}%</span>
                                        <span className={styles.matchLabel}>AI Match</span>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="button"
                                className={`btn btn-lg ${isApplied ? styles.applyBtnApplied : 'btn-primary'}`}
                                style={{ width: '100%', marginBottom: 'var(--space-4)' }}
                                onClick={handleApply}
                                disabled={isApplied}
                            >
                                {isApplied ? (
                                    <>
                                        <CheckCircle2 size={16} /> Application Submitted
                                    </>
                                ) : (
                                    <>
                                        Apply Now <ExternalLink size={16} />
                                    </>
                                )}
                            </button>

                            <div className={styles.sidebarInfo}>
                                <div className={styles.sidebarRow}>
                                    <span>Compensation</span>
                                    <span className={styles.sidebarValue}>{opp.stipend}</span>
                                </div>
                                <div className={styles.sidebarRow}>
                                    <span>Duration</span>
                                    <span className={styles.sidebarValue}>{opp.duration}</span>
                                </div>
                                <div className={styles.sidebarRow}>
                                    <span>Location</span>
                                    <span className={styles.sidebarValue}>{opp.location.split('/')[0].trim()}</span>
                                </div>
                                <div className={styles.sidebarRow}>
                                    <span>Deadline</span>
                                    <span className={styles.sidebarValue}>{opp.deadline}</span>
                                </div>
                                <div className={styles.sidebarRow}>
                                    <span>Applicants</span>
                                    <span className={styles.sidebarValue}>{opp.applicants}</span>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>
            <Footer />
        </>
    );
}
