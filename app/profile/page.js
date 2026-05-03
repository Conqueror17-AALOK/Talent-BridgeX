'use client';
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { mockUser, getActiveUser } from '../data/user';
import {
    MapPin, GraduationCap, Calendar, Briefcase, Edit2, Share2, Mail,
    Award, Github, ExternalLink, Sparkles, Trophy, BookOpen,
    CheckCircle2, Plus, Info, TrendingUp, Zap
} from 'lucide-react';
import { updateSessionUser } from '../lib/session';
import styles from './page.module.css';

export default function ProfilePage() {
    const [user, setUser] = useState(mockUser);
    const [isAILoading, setIsAILoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [headlineDraft, setHeadlineDraft] = useState(mockUser.headline);
    const [bioDraft, setBioDraft] = useState(mockUser.bio);

    useEffect(() => {
        const activeUser = getActiveUser();
        setUser(activeUser);
        setHeadlineDraft(activeUser.headline);
        setBioDraft(activeUser.bio);
    }, []);

    const handleAIGenerate = () => {
        setIsAILoading(true);
        setTimeout(() => setIsAILoading(false), 2000);
    };

    const handleSaveProfile = () => {
        const nextUser = {
            ...user,
            headline: headlineDraft.trim() || user.headline,
            bio: bioDraft.trim() || user.bio,
        };

        setUser(nextUser);
        updateSessionUser({
            headline: nextUser.headline,
            bio: nextUser.bio,
        });
        setIsEditing(false);
    };

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                {/* Cover Banner */}
                <div className={styles.bannerContainer}>
                    <img
                        src={user.coverImage}
                        alt="Profile Cover"
                        className={styles.bannerImage}
                    />
                    <div className={styles.bannerOverlay} />
                </div>

                <div className={styles.profileContainer}>
                    {/* Header Card */}
                    <div className={`glass-card ${styles.headerCard}`}>
                        <div className={styles.profilePhotoWrapper}>
                            <div className={styles.profilePhoto}>
                                {user.avatar ? (
                                    <img src={user.avatar} alt={user.name} className={styles.profilePhotoImg} />
                                ) : (
                                    <div className={styles.photoPlaceholder}>👤</div>
                                )}
                            </div>
                            <div className={styles.statusIndicator} title="Open to Opportunities" />
                        </div>

                        <div className={styles.headerInfo}>
                            <div className={styles.nameRow}>
                                <h1 className={styles.name}>{user.name}</h1>
                                <span className={styles.userName}>{user.userName}</span>
                            </div>
                            {isEditing ? (
                                <input
                                    className={`input ${styles.editInput}`}
                                    value={headlineDraft}
                                    onChange={(e) => setHeadlineDraft(e.target.value)}
                                    placeholder="Add your profile headline"
                                />
                            ) : (
                                <p className={styles.headline}>{user.headline}</p>
                            )}

                            <div className={styles.metaGrid}>
                                <div className={styles.metaItem}>
                                    <MapPin size={16} />
                                    <span>{user.location}</span>
                                </div>
                                <div className={styles.metaItem}>
                                    <GraduationCap size={16} />
                                    <span>{user.university}</span>
                                </div>
                                <div className={styles.metaItem}>
                                    <Briefcase size={16} />
                                    <span>{user.fieldOfStudy} · Class of {user.graduationYear}</span>
                                </div>
                                <div className={styles.metaItem}>
                                    <Calendar size={16} />
                                    <span>{user.availabilityStatus}</span>
                                </div>
                            </div>

                            <div className={styles.headerActions}>
                                {isEditing ? (
                                    <>
                                        <button type="button" className="btn btn-primary" onClick={handleSaveProfile}>
                                            <Edit2 size={16} /> Save Profile
                                        </button>
                                        <button type="button" className="btn btn-secondary" onClick={() => {
                                            setHeadlineDraft(user.headline);
                                            setBioDraft(user.bio);
                                            setIsEditing(false);
                                        }}>
                                            Cancel
                                        </button>
                                    </>
                                ) : (
                                    <button type="button" className="btn btn-primary" onClick={() => setIsEditing(true)}>
                                        <Edit2 size={16} /> Edit Profile
                                    </button>
                                )}
                                <button className="btn btn-outline"><Share2 size={16} /> Share</button>
                                <button className="btn btn-ghost"><Mail size={16} /> Contact</button>
                            </div>
                        </div>
                    </div>

                    <div className={styles.contentGrid}>
                        {/* Main Column */}
                        <div className={styles.mainColumn}>
                            {/* About Section */}
                            <section className={`glass-card ${styles.section}`}>
                                <h2 className={styles.sectionTitle}><Info size={20} /> About</h2>
                                {isEditing ? (
                                    <textarea
                                        className={`input ${styles.editArea}`}
                                        value={bioDraft}
                                        onChange={(e) => setBioDraft(e.target.value)}
                                        rows={5}
                                        placeholder="Tell people about your interests and experience"
                                    />
                                ) : (
                                    <p className={styles.aboutText}>{user.bio}</p>
                                )}
                                <button
                                    className={styles.aiSuggestBtn}
                                    onClick={handleAIGenerate}
                                >
                                    <Sparkles size={14} />
                                    {isAILoading ? 'AI is polishing...' : 'Improve with AI'}
                                </button>
                            </section>

                            {/* Portfolio / Projects */}
                            <section className={`glass-card ${styles.section}`}>
                                <div className={styles.sectionHead}>
                                    <h2 className={styles.sectionTitle}><FolderKanban size={20} /> Portfolio & Projects</h2>
                                </div>
                                <div className={styles.projectsGrid}>
                                    {user.projects.map(project => (
                                        <div key={project.id} className={`glass-card ${styles.projectCard}`}>
                                            <div className={styles.projectImageWrapper}>
                                                <img src={project.image} alt={project.title} className={styles.projectImage} />
                                            </div>
                                            <div className={styles.projectContent}>
                                                <div className={styles.projectTitleRow}>
                                                    <h3 className={styles.projectTitle}>{project.title}</h3>
                                                    <div className={styles.projectLinks}>
                                                        <a href={project.github} className={styles.projectLink} target="_blank" rel="noopener noreferrer">
                                                            <Github size={18} />
                                                        </a>
                                                        <a href={project.demo} className={styles.projectLink} target="_blank" rel="noopener noreferrer">
                                                            <ExternalLink size={18} />
                                                        </a>
                                                    </div>
                                                </div>
                                                <p className={styles.projectDesc}>{project.description}</p>
                                                <div className={styles.projectTech}>
                                                    {project.tech.map(t => (
                                                        <span key={t} className="tag">{t}</span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    <button className="btn btn-outline btn-full"><Plus size={16} /> Add New Project</button>
                                </div>
                            </section>

                            {/* Achievements */}
                            <section className={`glass-card ${styles.section}`}>
                                <h2 className={styles.sectionTitle}><Trophy size={20} /> Achievements & Certifications</h2>
                                <div className={styles.achievementsList}>
                                    {user.achievements.map(ach => (
                                        <div key={ach.id} className={styles.achievementItem}>
                                            <div className={styles.achievementIcon}>
                                                <Award size={24} />
                                            </div>
                                            <div className={styles.achievementContent}>
                                                <h3 className={styles.achievementTitle}>{ach.title}</h3>
                                                <div className={styles.achievementMeta}>
                                                    <span>{ach.type} · {ach.date}</span>
                                                </div>
                                            </div>
                                            <a href={ach.link} className="btn btn-ghost btn-sm">View</a>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>

                        {/* Side Column */}
                        <div className={styles.sideColumn}>
                            {/* Profile Strength */}
                            <section className={`glass-card ${styles.section} ${styles.strengthBox}`}>
                                <div className={styles.strengthHeader}>
                                    <span className={styles.strengthLabel}>Profile Strength</span>
                                    <span className={styles.strengthPercent}>{user.profileStrength}%</span>
                                </div>
                                <div className={`progress-bar ${styles.strengthBar}`}>
                                    <div className={styles.strengthFill} style={{ width: `${user.profileStrength}%` }} />
                                </div>
                                <div className={styles.suggestionList}>
                                    <span className={styles.suggestionTitle}>Next Steps:</span>
                                    <div className={styles.suggestionItem}><Plus size={14} /> Add 2 more certifications</div>
                                    <div className={styles.suggestionItem}><CheckCircle2 size={14} style={{ color: 'var(--accent-green)' }} /> Upload profile photo</div>
                                    <div className={styles.suggestionItem}><Plus size={14} /> Add your LinkedIn profile</div>
                                </div>
                            </section>

                            {/* Skills Section */}
                            <section className={`glass-card ${styles.section}`}>
                                <h2 className={styles.sectionTitle}><Zap size={20} /> Top Skills</h2>
                                <div className={styles.skillsList}>
                                    {user.skills.map(skill => (
                                        <div key={skill.name} className={styles.skillItem} style={{ marginBottom: 'var(--space-4)' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-1)' }}>
                                                <span style={{ fontWeight: 600 }}>{skill.name}</span>
                                                <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)' }}>{skill.level}</span>
                                            </div>
                                            <div className="progress-bar" style={{ height: '6px' }}>
                                                <div className="progress-fill" style={{ width: `${skill.percentage}%`, background: 'var(--gradient-primary)' }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button className="btn btn-outline btn-full btn-sm" style={{ marginTop: 'var(--space-4)' }}>Manage Skills</button>
                            </section>

                            {/* Opportunity Preferences */}
                            <section className={`glass-card ${styles.section}`}>
                                <h2 className={styles.sectionTitle}><TrendingUp size={20} /> Preferences</h2>
                                <div className={styles.prefsGrid}>
                                    <div className={styles.prefItem}>
                                        <span className={styles.prefLabel}>Target Role</span>
                                        <span className={styles.prefValue}>{user.opportunityPreferences.internshipType}</span>
                                    </div>
                                    <div className={styles.prefItem}>
                                        <span className={styles.prefLabel}>Location</span>
                                        <span className={styles.prefValue}>{user.opportunityPreferences.locationPreference}</span>
                                    </div>
                                    <div className={styles.prefItem}>
                                        <span className={styles.prefLabel}>Expected Stipend</span>
                                        <span className={styles.prefValue}>{user.opportunityPreferences.expectedStipend}</span>
                                    </div>
                                    <div className={styles.prefItem}>
                                        <span className={styles.prefLabel}>Industries</span>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-1)', marginTop: 'var(--space-1)' }}>
                                            {user.opportunityPreferences.preferredIndustries.map(ind => (
                                                <span key={ind} className="tag">{ind}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Quick Stats */}
                            <section className={`glass-card ${styles.section}`}>
                                <h2 className={styles.sectionTitle}><BookOpen size={20} /> Learning Stats</h2>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: 'var(--fs-2xl)', fontWeight: 800, color: 'var(--accent-teal)' }}>{user.learning.totalHours}</div>
                                        <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)' }}>Learning Hours</div>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: 'var(--fs-2xl)', fontWeight: 800, color: 'var(--accent-purple-light)' }}>{user.learning.projectsCompleted}</div>
                                        <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)' }}>Projects</div>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}

// Re-defining FolderKanban since it was missing in some lucide versions or just to be safe
function FolderKanban({ size }) {
    return <Briefcase size={size} />;
}
