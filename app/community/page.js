'use client';
import { useEffect, useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { discussions, studyGroups, leaderboard, communityCategories } from '../data/community';
import { MessageSquare, Heart, Users, Trophy, Plus, CheckCircle2 } from 'lucide-react';
import { getSessionUser, readStorage, STORAGE_KEYS, writeStorage } from '../lib/session';
import styles from './page.module.css';

const DEFAULT_COMMUNITY_STATE = {
    customPosts: [],
    likedIds: [],
    likeCounts: {},
    joinedGroups: [],
};

export default function CommunityPage() {
    const [category, setCategory] = useState('All');
    const [tab, setTab] = useState('discussions');
    const [communityState, setCommunityState] = useState(DEFAULT_COMMUNITY_STATE);
    const [showComposer, setShowComposer] = useState(false);
    const [postTitle, setPostTitle] = useState('');
    const [postPreview, setPostPreview] = useState('');
    const [postCategory, setPostCategory] = useState('Learning');

    useEffect(() => {
        setCommunityState(readStorage(STORAGE_KEYS.community, DEFAULT_COMMUNITY_STATE));
    }, []);

    const persistCommunityState = (nextState) => {
        setCommunityState(nextState);
        writeStorage(STORAGE_KEYS.community, nextState);
    };

    const allDiscussions = useMemo(
        () => [...communityState.customPosts, ...discussions],
        [communityState.customPosts]
    );

    const filtered = allDiscussions.filter(d => category === 'All' || d.category === category);

    const getBaseLikes = (discussionId) => {
        const source = allDiscussions.find(item => item.id === discussionId);
        return source?.likes ?? 0;
    };

    const toggleLike = (discussionId) => {
        const currentlyLiked = communityState.likedIds.includes(discussionId);
        const baseLikes = getBaseLikes(discussionId);
        const currentLikes = communityState.likeCounts[discussionId] ?? baseLikes;
        const nextLikes = currentlyLiked ? Math.max(baseLikes, currentLikes - 1) : currentLikes + 1;

        const nextState = {
            ...communityState,
            likedIds: currentlyLiked
                ? communityState.likedIds.filter(id => id !== discussionId)
                : [...communityState.likedIds, discussionId],
            likeCounts: {
                ...communityState.likeCounts,
                [discussionId]: nextLikes,
            },
        };

        persistCommunityState(nextState);
    };

    const toggleGroupJoin = (groupId) => {
        const isJoined = communityState.joinedGroups.includes(groupId);
        const nextState = {
            ...communityState,
            joinedGroups: isJoined
                ? communityState.joinedGroups.filter(id => id !== groupId)
                : [...communityState.joinedGroups, groupId],
        };

        persistCommunityState(nextState);
    };

    const createPost = () => {
        const trimmedTitle = postTitle.trim();
        const trimmedPreview = postPreview.trim();
        if (!trimmedTitle || !trimmedPreview) return;

        const activeUser = getSessionUser();
        const newPost = {
            id: `custom-${Date.now()}`,
            title: trimmedTitle,
            author: activeUser?.name || 'Community Member',
            avatar: '✨',
            category: postCategory,
            replies: 0,
            likes: 0,
            time: 'Just now',
            preview: trimmedPreview,
        };

        const nextState = {
            ...communityState,
            customPosts: [newPost, ...communityState.customPosts],
        };

        persistCommunityState(nextState);
        setPostTitle('');
        setPostPreview('');
        setPostCategory('Learning');
        setShowComposer(false);
    };

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <header className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Community Hub</h1>
                        <p className={styles.subtitle}>Connect, collaborate, and learn together with peers worldwide.</p>
                    </div>
                    <button className="btn btn-primary" type="button" onClick={() => setShowComposer(v => !v)}>
                        <Plus size={16} /> {showComposer ? 'Close' : 'New Post'}
                    </button>
                </header>

                {showComposer && (
                    <section className={`glass-card ${styles.composer}`}>
                        <h2 className={styles.composerTitle}>Create a discussion post</h2>
                        <input
                            className="input"
                            value={postTitle}
                            onChange={(e) => setPostTitle(e.target.value)}
                            placeholder="Post title"
                        />
                        <textarea
                            className={`input ${styles.composerText}`}
                            value={postPreview}
                            onChange={(e) => setPostPreview(e.target.value)}
                            placeholder="What do you want to discuss?"
                            rows={4}
                        />
                        <div className={styles.composerActions}>
                            <select className="input" value={postCategory} onChange={(e) => setPostCategory(e.target.value)}>
                                {communityCategories.filter(c => c !== 'All').map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                            <button className="btn btn-primary" type="button" onClick={createPost}>
                                Publish Post
                            </button>
                        </div>
                    </section>
                )}

                <div className={styles.tabs}>
                    {['discussions', 'study-groups', 'leaderboard'].map(t => (
                        <button key={t} className={`${styles.tab} ${tab === t ? styles.tabActive : ''}`} onClick={() => setTab(t)}>
                            {t === 'discussions' ? <MessageSquare size={16} /> : t === 'study-groups' ? <Users size={16} /> : <Trophy size={16} />}
                            {t.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                        </button>
                    ))}
                </div>

                {tab === 'discussions' && (
                    <>
                        <div className={styles.filterTabs}>
                            {communityCategories.map(c => (
                                <button key={c} className={`${styles.filterTab} ${category === c ? styles.filterTabActive : ''}`} onClick={() => setCategory(c)}>{c}</button>
                            ))}
                        </div>

                        <div className={styles.discussionsList}>
                            {filtered.map(d => {
                                const isLiked = communityState.likedIds.includes(d.id);
                                const likes = communityState.likeCounts[d.id] ?? d.likes;

                                return (
                                    <div key={d.id} className={`glass-card ${styles.discussionCard}`}>
                                        <span className={styles.avatar}>{d.avatar}</span>
                                        <div className={styles.discussionContent}>
                                            <div className={styles.discussionTop}>
                                                <span className="badge badge-purple">{d.category}</span>
                                                <span className={styles.discussionTime}>{d.time}</span>
                                            </div>
                                            <h3 className={styles.discussionTitle}>{d.title}</h3>
                                            <p className={styles.discussionPreview}>{d.preview}</p>
                                            <div className={styles.discussionMeta}>
                                                <span className={styles.discussionAuthor}>{d.author}</span>
                                                <span><MessageSquare size={14} /> {d.replies}</span>
                                                <button
                                                    type="button"
                                                    className={`${styles.likeBtn} ${isLiked ? styles.likeBtnActive : ''}`}
                                                    onClick={() => toggleLike(d.id)}
                                                >
                                                    <Heart size={14} /> {likes}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}

                {tab === 'study-groups' && (
                    <div className={styles.groupsGrid}>
                        {studyGroups.map(g => {
                            const isJoined = communityState.joinedGroups.includes(g.id);

                            return (
                                <div key={g.id} className={`glass-card ${styles.groupCard}`}>
                                    <span className={styles.groupIcon}>{g.icon}</span>
                                    <h3 className={styles.groupName}>{g.name}</h3>
                                    <p className={styles.groupTopic}>{g.topic}</p>
                                    <div className={styles.groupMeta}>
                                        <span><Users size={14} /> {g.members} members</span>
                                        <span className={`badge ${g.active ? 'badge-green' : 'badge-coral'}`}>
                                            {g.active ? 'Active' : 'Inactive'}
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        className={`btn btn-sm ${isJoined ? styles.joinedBtn : 'btn-secondary'}`}
                                        style={{ width: '100%' }}
                                        onClick={() => toggleGroupJoin(g.id)}
                                    >
                                        {isJoined ? <><CheckCircle2 size={14} /> Joined</> : 'Join Group'}
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                )}

                {tab === 'leaderboard' && (
                    <div className={`glass-card ${styles.leaderboardCard}`}>
                        <div className={styles.leaderboardHeader}>
                            <span>#</span><span>Student</span><span>Score</span><span>Badges</span><span>Streak</span>
                        </div>
                        {leaderboard.map(l => (
                            <div key={l.rank} className={`${styles.leaderboardRow} ${l.rank <= 3 ? styles.leaderboardTop : ''}`}>
                                <span className={styles.leaderboardRank}>{l.avatar}</span>
                                <span className={styles.leaderboardName}>{l.name}</span>
                                <span className={styles.leaderboardScore}>{l.score.toLocaleString()}</span>
                                <span><Trophy size={14} /> {l.badges}</span>
                                <span><span>🔥</span> {l.streak}d</span>
                            </div>
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </>
    );
}
