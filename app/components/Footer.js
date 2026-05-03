import Link from 'next/link';
import { Zap, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    <div className={styles.brand}>
                        <Link href="/" className={styles.logo}>
                            <Zap className={styles.logoIcon} />
                            <span>Talent-<span className={styles.logoAccent}>BridgeX</span></span>
                        </Link>
                        <p className={styles.brandDesc}>
                            AI-powered platform connecting students with skills, guidance, and real-world opportunities.
                        </p>
                        <div className={styles.socials}>
                            <a href="#" className={styles.socialLink} aria-label="Twitter"><Twitter size={18} /></a>
                            <a href="#" className={styles.socialLink} aria-label="LinkedIn"><Linkedin size={18} /></a>
                            <a href="#" className={styles.socialLink} aria-label="GitHub"><Github size={18} /></a>
                            <a href="#" className={styles.socialLink} aria-label="Email"><Mail size={18} /></a>
                        </div>
                    </div>

                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Platform</h4>
                        <Link href="/dashboard" className={styles.footerLink}>Dashboard</Link>
                        <Link href="/opportunities" className={styles.footerLink}>Opportunities</Link>
                        <Link href="/learning" className={styles.footerLink}>Learning</Link>
                        <Link href="/community" className={styles.footerLink}>Community</Link>
                        <Link href="/assessment" className={styles.footerLink}>Skill Assessment</Link>
                    </div>

                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Resources</h4>
                        <a href="#" className={styles.footerLink}>Help Center</a>
                        <a href="#" className={styles.footerLink}>Documentation</a>
                        <a href="#" className={styles.footerLink}>Blog</a>
                        <a href="#" className={styles.footerLink}>API Reference</a>
                        <a href="#" className={styles.footerLink}>Status</a>
                    </div>

                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Company</h4>
                        <a href="#" className={styles.footerLink}>About Us</a>
                        <a href="#" className={styles.footerLink}>Careers</a>
                        <a href="#" className={styles.footerLink}>Privacy Policy</a>
                        <a href="#" className={styles.footerLink}>Terms of Service</a>
                        <a href="#" className={styles.footerLink}>Contact</a>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>&copy; 2026 Talent-BridgeX. All rights reserved.</p>
                    <p>Made with 💜 for students worldwide</p>
                </div>
            </div>
        </footer>
    );
}
