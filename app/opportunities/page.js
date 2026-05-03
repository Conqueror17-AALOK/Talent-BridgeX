'use client';
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Link from 'next/link';
import { opportunities, opportunityTypes } from '../data/opportunities';
import { Search, MapPin, Clock, Users, TrendingUp, CheckCircle2 } from 'lucide-react';
import { readStorage, STORAGE_KEYS } from '../lib/session';
import styles from './page.module.css';

export default function OpportunitiesPage() {
    const [type, setType] = useState('all');
    const [search, setSearch] = useState('');
    const [appliedIds, setAppliedIds] = useState([]);

    useEffect(() => {
        setAppliedIds(readStorage(STORAGE_KEYS.appliedOpportunities, []));
    }, []);

    const filtered = opportunities.filter(o => {
        if (type !== 'all' && o.type !== type) return false;
        if (search && !o.title.toLowerCase().includes(search.toLowerCase()) && !o.company.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
    }).sort((a, b) => b.matchScore - a.matchScore);

    const getTypeColor = (t) => {
        const colors = { internship: 'badge-purple', freelance: 'badge-teal', research: 'badge-amber', startup: 'badge-green', hackathon: 'badge-coral', 'part-time': 'badge-purple' };
        return colors[t] || 'badge-purple';
    };

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <header className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Opportunity Matchmaking</h1>
                        <p className={styles.subtitle}>AI-matched opportunities tailored to your skills, interests, and learning progress.</p>
                    </div>
                </header>

                <div className={styles.filters}>
                    <div className={styles.searchWrap}>
                        <Search size={18} className={styles.searchIcon} />
                        <input className={`input ${styles.searchInput}`} placeholder="Search opportunities..." value={search} onChange={e => setSearch(e.target.value)} id="opp-search" />
                    </div>
                    <div className={styles.typeTabs}>
                        {opportunityTypes.map(t => (
                            <button key={t.value} className={`${styles.typeTab} ${type === t.value ? styles.typeTabActive : ''}`} onClick={() => setType(t.value)}>
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>

                <p className={styles.resultCount}>{filtered.length} opportunities found</p>

                <div className={styles.oppsGrid}>
                    {filtered.map(opp => (
                        <Link key={opp.id} href={`/opportunities/${opp.id}`} className={`glass-card ${styles.oppCard}`}>
                            <div className={styles.oppTop}>
                                <span className={`badge ${getTypeColor(opp.type)}`}>{opp.type}</span>
                                <div className={styles.matchBadge}>
                                    <TrendingUp size={14} />
                                    <span>{opp.matchScore}% match</span>
                                </div>
                            </div>
                            {appliedIds.includes(opp.id) && (
                                <div className={styles.appliedFlag}>
                                    <CheckCircle2 size={14} /> Applied
                                </div>
                            )}
                            <h3 className={styles.oppTitle}>{opp.title}</h3>
                            <p className={styles.oppCompany}>{opp.company}</p>
                            <p className={styles.oppDesc}>{opp.description.slice(0, 120)}...</p>
                            <div className={styles.oppTags}>
                                {opp.skills.map(s => <span key={s} className="tag">{s}</span>)}
                            </div>
                            <div className={styles.oppMeta}>
                                <span><MapPin size={14} /> {opp.location}</span>
                                <span><Clock size={14} /> {opp.duration}</span>
                            </div>
                            <div className={styles.oppFooter}>
                                <span className={styles.oppStipend}>{opp.stipend}</span>
                                <span className={styles.oppDeadline}>Deadline: {opp.deadline}</span>
                            </div>
                        </Link>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className={styles.empty}><p>No opportunities match your current filters.</p></div>
                )}
            </main>
            <Footer />
        </>
    );
}
