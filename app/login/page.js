'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Zap } from 'lucide-react';
import { authenticateDummyUser, DUMMY_CREDENTIALS, getSessionUser } from '../lib/session';
import styles from './page.module.css';

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [nextPath, setNextPath] = useState('');
    const router = useRouter();

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const nextFromQuery = params.get('next') || '';
        setNextPath(nextFromQuery);

        const existingUser = getSessionUser();
        if (!existingUser) return;

        if (nextFromQuery) {
            router.replace(nextFromQuery);
            return;
        }

        router.replace(existingUser.role === 'admin' ? '/admin' : '/dashboard');
    }, [router]);

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        if (!email.trim() || !password.trim()) {
            setError('Enter both email and password to continue.');
            return;
        }

        setIsLoading(true);

        setTimeout(() => {
            const user = authenticateDummyUser(email, password);

            if (!user) {
                setError('Invalid credentials. Use one of the dummy accounts below.');
                setIsLoading(false);
                return;
            }

            const queryNext = new URLSearchParams(window.location.search).get('next');
            const destination = nextPath || queryNext || (user.role === 'admin' ? '/admin' : '/dashboard');
            setIsLoading(false);
            router.push(destination);
        }, 700);
    };

    const fillCredentials = (account) => {
        setEmail(account.email);
        setPassword(account.password);
        setError('');
    };

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <div className={styles.orbs}>
                    <div className={`bg-orb bg-orb-purple ${styles.orb1}`} />
                    <div className={`bg-orb bg-orb-teal ${styles.orb2}`} />
                </div>

                <div className={styles.card}>
                    <div className={styles.header}>
                        <div className={styles.logoIcon}><Zap size={24} /></div>
                        <h1 className={styles.title}>Welcome Back</h1>
                        <p className={styles.subtitle}>Sign in to continue your learning journey</p>
                    </div>

                    <form onSubmit={handleLogin} className={styles.form}>
                        <div className={styles.field}>
                            <label className={styles.label}>Email</label>
                            <div className={styles.inputWrap}>
                                <Mail size={18} className={styles.inputIcon} />
                                <input
                                    type="email"
                                    className={`input ${styles.input}`}
                                    placeholder="you@university.edu"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    id="login-email"
                                    autoComplete="username"
                                />
                            </div>
                        </div>

                        <div className={styles.field}>
                            <label className={styles.label}>Password</label>
                            <div className={styles.inputWrap}>
                                <Lock size={18} className={styles.inputIcon} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    className={`input ${styles.input}`}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    id="login-password"
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    className={styles.togglePassword}
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className={styles.options}>
                            <label className={styles.remember}>
                                <input type="checkbox" /> Remember me
                            </label>
                            <a href="#" className={styles.forgot}>Forgot password?</a>
                        </div>

                        {error && <p className={styles.errorText}>{error}</p>}

                        <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={isLoading}>
                            {isLoading ? 'Signing in...' : 'Sign In'} <ArrowRight size={18} />
                        </button>
                    </form>

                    <div className={styles.dummyBox}>
                        <p className={styles.dummyTitle}>Dummy Credentials</p>
                        {DUMMY_CREDENTIALS.map((account) => (
                            <button
                                key={account.email}
                                type="button"
                                className={styles.dummyBtn}
                                onClick={() => fillCredentials(account)}
                            >
                                <span>{account.role === 'admin' ? 'Admin' : 'Student'}</span>
                                <code>{account.email}</code>
                                <code>{account.password}</code>
                            </button>
                        ))}
                    </div>

                    <div className={styles.divider}>
                        <span>or continue with</span>
                    </div>

                    <div className={styles.socialButtons}>
                        <button className={styles.socialBtn} id="google-login">
                            <svg width="20" height="20" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                            Google
                        </button>
                        <button className={styles.socialBtn} id="linkedin-login">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="#0077B5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                            LinkedIn
                        </button>
                    </div>

                    <p className={styles.footer}>
                        Don&apos;t have an account? <Link href="/register" className={styles.link}>Sign up free</Link>
                    </p>
                </div>
            </main>
        </>
    );
}
