'use client';
import { useEffect, useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import { Users, Briefcase, TrendingUp, Activity, CheckCircle2, XCircle, Eye, Search, Shield } from 'lucide-react';
import { readStorage, STORAGE_KEYS, writeStorage } from '../lib/session';
import styles from './page.module.css';

const defaultListings = [
    { id: 1, title: 'ML Intern - Google', type: 'internship', employer: 'Google DeepMind', status: 'approved', applicants: 234, posted: '2 days ago' },
    { id: 2, title: 'Frontend Dev - Stripe', type: 'internship', employer: 'Stripe', status: 'approved', applicants: 189, posted: '5 days ago' },
    { id: 3, title: 'Data Dashboard Project', type: 'freelance', employer: 'ShopifyPlus Startup', status: 'pending', applicants: 45, posted: '1 day ago' },
    { id: 4, title: 'NLP Research Assistant', type: 'research', employer: 'MIT CSAIL', status: 'approved', applicants: 112, posted: '1 week ago' },
    { id: 5, title: 'Co-Founder (Tech)', type: 'startup', employer: 'EduFlow AI', status: 'pending', applicants: 67, posted: '3 days ago' },
    { id: 6, title: 'Mobile UI Designer', type: 'freelance', employer: 'HealthTech Labs', status: 'rejected', applicants: 78, posted: '6 days ago' },
];

const recentUsers = [
    { id: 1, name: 'Alex Rivera', university: 'Stanford', skill: 76, status: 'active', joined: 'Jan 15, 2026' },
    { id: 2, name: 'Priya Sharma', university: 'MIT', skill: 82, status: 'active', joined: 'Feb 03, 2026' },
    { id: 3, name: 'Marcus Johnson', university: 'Caltech', skill: 71, status: 'active', joined: 'Feb 10, 2026' },
    { id: 4, name: 'Aisha Patel', university: 'RISD', skill: 68, status: 'inactive', joined: 'Feb 18, 2026' },
    { id: 5, name: 'Thomas Lee', university: 'Harvard', skill: 74, status: 'active', joined: 'Mar 01, 2026' },
];

export default function AdminPage() {
    const [listingTab, setListingTab] = useState('all');
    const [search, setSearch] = useState('');
    const [listings, setListings] = useState(defaultListings);

    useEffect(() => {
        setListings(readStorage(STORAGE_KEYS.adminListings, defaultListings));
    }, []);

    const persistListings = (nextListings) => {
        setListings(nextListings);
        writeStorage(STORAGE_KEYS.adminListings, nextListings);
    };

    const handleStatusChange = (listingId, status) => {
        const nextListings = listings.map((listing) => (
            listing.id === listingId ? { ...listing, status } : listing
        ));
        persistListings(nextListings);
    };

    const filteredListings = listings
        .filter((listing) => listingTab === 'all' || listing.status === listingTab)
        .filter((listing) => {
            if (!search.trim()) return true;
            const term = search.trim().toLowerCase();
            return listing.title.toLowerCase().includes(term) || listing.employer.toLowerCase().includes(term);
        });

    const adminStats = useMemo(() => {
        const activeListings = listings.filter(listing => listing.status !== 'rejected').length;
        const totalApplicants = listings.reduce((sum, listing) => sum + listing.applicants, 0);
        const engagementRate = Math.round((recentUsers.filter(user => user.status === 'active').length / recentUsers.length) * 100);

        return [
            { label: 'Total Students', value: '10,482', change: '+12%', icon: <Users size={20} />, color: 'var(--accent-purple)' },
            { label: 'Active Listings', value: String(activeListings), change: '+8%', icon: <Briefcase size={20} />, color: 'var(--accent-teal)' },
            { label: 'Engagement Rate', value: `${engagementRate}%`, change: '+5%', icon: <Activity size={20} />, color: 'var(--accent-green)' },
            { label: 'Total Applicants', value: totalApplicants.toLocaleString(), change: '+22%', icon: <TrendingUp size={20} />, color: 'var(--accent-amber)' },
        ];
    }, [listings]);

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <header className={styles.header}>
                    <div>
                        <div className={styles.adminBadge}><Shield size={14} /> Admin Dashboard</div>
                        <h1 className={styles.title}>Platform Overview</h1>
                        <p className={styles.subtitle}>Monitor and manage the Talent-BridgeX platform.</p>
                    </div>
                </header>

                <div className={styles.statsGrid}>
                    {adminStats.map((s, i) => (
                        <div key={i} className={`glass-card ${styles.statCard}`}>
                            <div className={styles.statIcon} style={{ color: s.color, background: `${s.color}15` }}>{s.icon}</div>
                            <div className={styles.statContent}>
                                <div className={styles.statValue}>{s.value}</div>
                                <div className={styles.statLabel}>{s.label}</div>
                            </div>
                            <span className={styles.statChange}>{s.change}</span>
                        </div>
                    ))}
                </div>

                <div className={styles.mainGrid}>
                    <section className={`glass-card ${styles.tableSection}`}>
                        <div className={styles.tableHeader}>
                            <h2 className={styles.sectionTitle}><Briefcase size={18} /> Manage Listings</h2>
                            <div className={styles.tableFilters}>
                                {['all', 'approved', 'pending', 'rejected'].map(t => (
                                    <button key={t} className={`${styles.miniTab} ${listingTab === t ? styles.miniTabActive : ''}`} onClick={() => setListingTab(t)}>
                                        {t.charAt(0).toUpperCase() + t.slice(1)}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className={styles.searchWrap}>
                            <Search size={16} className={styles.searchIcon} />
                            <input
                                className={`input ${styles.searchInput}`}
                                placeholder="Search by role or employer..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <div className={styles.tableWrap}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Type</th>
                                        <th>Employer</th>
                                        <th>Status</th>
                                        <th>Applicants</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredListings.map(l => (
                                        <tr key={l.id}>
                                            <td className={styles.cellTitle}>{l.title}</td>
                                            <td><span className="badge badge-purple">{l.type}</span></td>
                                            <td>{l.employer}</td>
                                            <td>
                                                <span className={`badge ${l.status === 'approved' ? 'badge-green' : l.status === 'pending' ? 'badge-amber' : 'badge-coral'}`}>
                                                    {l.status}
                                                </span>
                                            </td>
                                            <td>{l.applicants}</td>
                                            <td>
                                                <div className={styles.actions}>
                                                    <button className={styles.actionBtn} title="View" type="button"><Eye size={14} /></button>
                                                    {l.status === 'pending' && (
                                                        <>
                                                            <button
                                                                className={`${styles.actionBtn} ${styles.approveBtn}`}
                                                                title="Approve"
                                                                type="button"
                                                                onClick={() => handleStatusChange(l.id, 'approved')}
                                                            >
                                                                <CheckCircle2 size={14} />
                                                            </button>
                                                            <button
                                                                className={`${styles.actionBtn} ${styles.rejectBtn}`}
                                                                title="Reject"
                                                                type="button"
                                                                onClick={() => handleStatusChange(l.id, 'rejected')}
                                                            >
                                                                <XCircle size={14} />
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className={`glass-card ${styles.tableSection}`}>
                        <div className={styles.tableHeader}>
                            <h2 className={styles.sectionTitle}><Users size={18} /> Student Engagement</h2>
                        </div>
                        <div className={styles.tableWrap}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>University</th>
                                        <th>Skill Score</th>
                                        <th>Status</th>
                                        <th>Joined</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentUsers.map(u => (
                                        <tr key={u.id}>
                                            <td className={styles.cellTitle}>{u.name}</td>
                                            <td>{u.university}</td>
                                            <td>
                                                <div className={styles.skillBar}>
                                                    <div className="progress-bar" style={{ width: 80 }}>
                                                        <div className="progress-fill" style={{ width: `${u.skill}%` }} />
                                                    </div>
                                                    <span>{u.skill}%</span>
                                                </div>
                                            </td>
                                            <td>
                                                <span className={`badge ${u.status === 'active' ? 'badge-green' : 'badge-coral'}`}>
                                                    {u.status}
                                                </span>
                                            </td>
                                            <td className={styles.cellDate}>{u.joined}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </main>
        </>
    );
}
