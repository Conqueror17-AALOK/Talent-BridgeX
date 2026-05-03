'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import { Mail, Lock, User, GraduationCap, Target, ArrowRight, ArrowLeft, Check, Zap } from 'lucide-react';
import { setSessionUser } from '../lib/session';
import styles from './page.module.css';

const interestOptions = ['Machine Learning', 'Web Development', 'Data Science', 'Mobile Development', 'UI/UX Design', 'Cybersecurity', 'Cloud Computing', 'Blockchain', 'Game Development', 'DevOps'];
const skillOptions = ['Python', 'JavaScript', 'Java', 'C++', 'React', 'Node.js', 'SQL', 'R', 'Figma', 'AWS', 'Docker', 'Git'];
const goalOptions = ['Software Engineer', 'Data Scientist', 'Product Manager', 'UX Designer', 'ML Engineer', 'Full Stack Developer', 'Research Scientist', 'Entrepreneur'];

export default function RegisterPage() {
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({
        name: '', email: '', password: '',
        university: '', major: '', year: '',
        interests: [], skills: [], goal: '',
    });

    const router = useRouter();

    const toggleItem = (field, item) => {
        setForm(prev => ({
            ...prev,
            [field]: prev[field].includes(item)
                ? prev[field].filter(i => i !== item)
                : [...prev[field], item],
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (step < 3) {
            setStep(step + 1);
        } else {
            setSessionUser({
                id: 'student-1',
                ...form,
                isLoggedIn: true,
                role: 'student',
                signupTime: new Date().toISOString()
            });
            router.push('/assessment');
        }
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
                        <h1 className={styles.title}>Create Your Account</h1>
                        <p className={styles.subtitle}>Join 10,000+ students on Talent-BridgeX</p>
                    </div>

                    {/* Progress Steps */}
                    <div className={styles.progressSteps}>
                        {[1, 2, 3].map(s => (
                            <div key={s} className={`${styles.progressStep} ${step >= s ? styles.progressStepActive : ''} ${step > s ? styles.progressStepDone : ''}`}>
                                <div className={styles.progressDot}>
                                    {step > s ? <Check size={14} /> : s}
                                </div>
                                <span className={styles.progressLabel}>
                                    {s === 1 ? 'Account' : s === 2 ? 'Education' : 'Skills & Goals'}
                                </span>
                            </div>
                        ))}
                    </div>

                    <form onSubmit={handleSubmit} className={styles.form}>
                        {step === 1 && (
                            <div className={styles.stepContent}>
                                <div className={styles.field}>
                                    <label className={styles.label}>Full Name</label>
                                    <div className={styles.inputWrap}>
                                        <User size={18} className={styles.inputIcon} />
                                        <input type="text" className={`input ${styles.input}`} placeholder="Your full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} id="register-name" />
                                    </div>
                                </div>
                                <div className={styles.field}>
                                    <label className={styles.label}>Email</label>
                                    <div className={styles.inputWrap}>
                                        <Mail size={18} className={styles.inputIcon} />
                                        <input type="email" className={`input ${styles.input}`} placeholder="you@university.edu" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} id="register-email" />
                                    </div>
                                </div>
                                <div className={styles.field}>
                                    <label className={styles.label}>Password</label>
                                    <div className={styles.inputWrap}>
                                        <Lock size={18} className={styles.inputIcon} />
                                        <input type="password" className={`input ${styles.input}`} placeholder="Create a password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} id="register-password" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className={styles.stepContent}>
                                <div className={styles.field}>
                                    <label className={styles.label}>University</label>
                                    <div className={styles.inputWrap}>
                                        <GraduationCap size={18} className={styles.inputIcon} />
                                        <input type="text" className={`input ${styles.input}`} placeholder="Your university" value={form.university} onChange={e => setForm({ ...form, university: e.target.value })} id="register-university" />
                                    </div>
                                </div>
                                <div className={styles.field}>
                                    <label className={styles.label}>Major</label>
                                    <input type="text" className="input" placeholder="e.g. Computer Science" value={form.major} onChange={e => setForm({ ...form, major: e.target.value })} id="register-major" />
                                </div>
                                <div className={styles.field}>
                                    <label className={styles.label}>Year</label>
                                    <select className="input" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} id="register-year">
                                        <option value="">Select year</option>
                                        <option>Freshman</option>
                                        <option>Sophomore</option>
                                        <option>Junior</option>
                                        <option>Senior</option>
                                        <option>Graduate</option>
                                    </select>
                                </div>
                                <div className={styles.field}>
                                    <label className={styles.label}>Interests (select multiple)</label>
                                    <div className={styles.tagGrid}>
                                        {interestOptions.map(item => (
                                            <button key={item} type="button" className={`tag ${form.interests.includes(item) ? styles.tagSelected : ''}`} onClick={() => toggleItem('interests', item)}>
                                                {item}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className={styles.stepContent}>
                                <div className={styles.field}>
                                    <label className={styles.label}>Current Skills (select all that apply)</label>
                                    <div className={styles.tagGrid}>
                                        {skillOptions.map(item => (
                                            <button key={item} type="button" className={`tag ${form.skills.includes(item) ? styles.tagSelected : ''}`} onClick={() => toggleItem('skills', item)}>
                                                {item}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className={styles.field}>
                                    <label className={styles.label}>Career Goal</label>
                                    <div className={styles.inputWrap}>
                                        <Target size={18} className={styles.inputIcon} />
                                        <select className={`input ${styles.input}`} value={form.goal} onChange={e => setForm({ ...form, goal: e.target.value })} id="register-goal">
                                            <option value="">Select your career goal</option>
                                            {goalOptions.map(g => <option key={g}>{g}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className={styles.actions}>
                            {step > 1 && (
                                <button type="button" className="btn btn-secondary" onClick={() => setStep(step - 1)}>
                                    <ArrowLeft size={18} /> Back
                                </button>
                            )}
                            <button type="submit" className="btn btn-primary btn-lg" style={{ flex: 1 }}>
                                {step < 3 ? 'Continue' : 'Start Assessment'} <ArrowRight size={18} />
                            </button>
                        </div>
                    </form>

                    <p className={styles.footer}>
                        Already have an account? <Link href="/login" className={styles.link}>Sign in</Link>
                    </p>
                </div>
            </main>
        </>
    );
}
