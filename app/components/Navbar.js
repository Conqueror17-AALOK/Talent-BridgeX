'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Zap, LogOut, Shield } from 'lucide-react';
import { getSessionUser, logoutSession, onUserSessionChange } from '../lib/session';
import styles from './Navbar.module.css';

const PUBLIC_ROUTES = new Set(['/', '/login', '/register']);

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [user, setUser] = useState(null);
    const [authReady, setAuthReady] = useState(false);
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        setUser(getSessionUser());
        setAuthReady(true);

        return onUserSessionChange((nextUser) => {
            setUser(nextUser);
        });
    }, []);

    useEffect(() => {
        if (!authReady || !pathname) return;

        const isPublic = PUBLIC_ROUTES.has(pathname);
        if (!isPublic && !user) {
            router.replace(`/login?next=${encodeURIComponent(pathname)}`);
            return;
        }

        if (pathname.startsWith('/admin') && user?.role !== 'admin') {
            router.replace('/dashboard');
        }
    }, [authReady, pathname, router, user]);

    const closeMenu = () => setMobileOpen(false);

    const handleLogout = () => {
        closeMenu();
        logoutSession();
        router.push('/login');
    };

    const firstName = user?.name?.split(' ')[0] || 'Learner';

    return (
        <nav className={styles.nav}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    <Zap className={styles.logoIcon} />
                    <span>Talent-<span className={styles.logoAccent}>BridgeX</span></span>
                </Link>

                <div className={`${styles.links} ${mobileOpen ? styles.linksOpen : ''}`}>
                    <Link href="/dashboard" className={styles.link} onClick={closeMenu}>Dashboard</Link>
                    <Link href="/profile" className={styles.link} onClick={closeMenu}>Profile</Link>
                    <Link href="/opportunities" className={styles.link} onClick={closeMenu}>Opportunities</Link>
                    <Link href="/learning" className={styles.link} onClick={closeMenu}>Learning</Link>
                    <Link href="/community" className={styles.link} onClick={closeMenu}>Community</Link>
                    <Link href="/assistant" className={styles.link} onClick={closeMenu}>AI Assistant</Link>
                    {user?.role === 'admin' && (
                        <Link href="/admin" className={styles.link} onClick={closeMenu}>
                            <Shield size={16} /> Admin
                        </Link>
                    )}

                    {user ? (
                        <div className={styles.mobileActions}>
                            <button onClick={handleLogout} className={`${styles.link} ${styles.logoutBtn}`}>
                                <LogOut size={18} /> Logout
                            </button>
                        </div>
                    ) : (
                        <div className={styles.mobileActions}>
                            <Link href="/login" className="btn btn-ghost" onClick={closeMenu}>Log In</Link>
                            <Link href="/register" className="btn btn-primary" onClick={closeMenu}>Sign Up Free</Link>
                        </div>
                    )}
                </div>

                <div className={styles.actions}>
                    {user ? (
                        <div className={styles.authLinks}>
                            <span className={styles.userNameNav}>Hi, {firstName}</span>
                            <button onClick={handleLogout} className={styles.logoutBtn}>
                                <LogOut size={18} /> Logout
                            </button>
                        </div>
                    ) : (
                        <>
                            <Link href="/login" className="btn btn-ghost">Log In</Link>
                            <Link href="/register" className="btn btn-primary">Sign Up Free</Link>
                        </>
                    )}
                </div>

                <button
                    className={styles.hamburger}
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                    aria-expanded={mobileOpen}
                >
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>
    );
}
