import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Link from 'next/link';
import { ArrowRight, Brain, Target, BookOpen, Users, Briefcase, BarChart3, Sparkles, ChevronRight, Star, Zap, Rocket, Shield, Globe } from 'lucide-react';
import styles from './page.module.css';

export default function Home() {
  const features = [
    { icon: <Brain size={28} />, title: 'AI Skill Assessment', desc: 'Adaptive AI evaluates your technical, creative, and soft skills with personalized scoring.' },
    { icon: <Target size={28} />, title: 'Career Roadmaps', desc: 'AI-generated step-by-step career paths tailored to your goals and current skills.' },
    { icon: <BookOpen size={28} />, title: 'Learning Modules', desc: 'Curated courses with real projects, badges, and portfolio-ready deliverables.' },
    { icon: <Briefcase size={28} />, title: 'Opportunity Matching', desc: 'AI matches you with internships, freelance gigs, research, and startups.' },
    { icon: <Users size={28} />, title: 'Peer Community', desc: 'Form teams, discuss problems, share resources, and learn together.' },
    { icon: <BarChart3 size={28} />, title: 'Progress Analytics', desc: 'Track skill growth, learning hours, and opportunity success rates.' },
  ];

  const steps = [
    { num: '01', title: 'Create Your Profile', desc: 'Sign up and tell us about your skills, interests, and career goals.', icon: <Users size={32} /> },
    { num: '02', title: 'Take AI Assessment', desc: 'Our AI evaluates your skills across multiple dimensions.', icon: <Brain size={32} /> },
    { num: '03', title: 'Get Your Roadmap', desc: 'Receive a personalized career roadmap and learning plan.', icon: <Target size={32} /> },
    { num: '04', title: 'Unlock Opportunities', desc: 'Get matched with real-world internships, gigs, and projects.', icon: <Rocket size={32} /> },
  ];

  const testimonials = [
    { name: 'Priya Sharma', role: 'CS Student, Stanford', text: 'Talent-BridgeX helped me discover skill gaps I didn\'t know I had. Within 3 months, I landed a Google internship!', avatar: '👩‍💻', rating: 5 },
    { name: 'Marcus Johnson', role: 'Data Science, MIT', text: 'The AI career roadmap was a game-changer. It gave me clarity on exactly what to learn and when.', avatar: '👨‍🔬', rating: 5 },
    { name: 'Aisha Patel', role: 'Design, RISD', text: 'I found an amazing freelance project through the platform. The opportunity matching is incredibly accurate.', avatar: '👩‍🎨', rating: 5 },
  ];

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroOrbs}>
            <div className={`bg-orb bg-orb-purple ${styles.orb1}`} />
            <div className={`bg-orb bg-orb-teal ${styles.orb2}`} />
            <div className={`bg-orb bg-orb-coral ${styles.orb3}`} />
          </div>
          <div className={`container ${styles.heroContent}`}>
            <div className={styles.heroBadge}>
              <Sparkles size={14} />
              <span>AI-Powered Learning & Career Platform</span>
            </div>
            <h1 className={styles.heroTitle}>
              Discover Skills.<br />
              <span className="text-gradient">Build Careers.</span><br />
              Seize Opportunities.
            </h1>
            <p className={styles.heroDesc}>
              Talent-BridgeX connects students with personalized AI guidance, curated learning paths,
              and real-world opportunities — internships, freelance, research, and more.
            </p>
            <div className={styles.heroCtas}>
              <Link href="/register" className="btn btn-primary btn-lg">
                Get Started Free <ArrowRight size={18} />
              </Link>
              <Link href="/assessment" className="btn btn-secondary btn-lg">
                Take Skill Assessment
              </Link>
            </div>
            <div className={styles.heroStats}>
              <div className={styles.heroStat}>
                <span className={styles.heroStatNum}>10K+</span>
                <span className={styles.heroStatLabel}>Active Students</span>
              </div>
              <div className={styles.heroStatDivider} />
              <div className={styles.heroStat}>
                <span className={styles.heroStatNum}>500+</span>
                <span className={styles.heroStatLabel}>Opportunities</span>
              </div>
              <div className={styles.heroStatDivider} />
              <div className={styles.heroStat}>
                <span className={styles.heroStatNum}>95%</span>
                <span className={styles.heroStatLabel}>Match Rate</span>
              </div>
              <div className={styles.heroStatDivider} />
              <div className={styles.heroStat}>
                <span className={styles.heroStatNum}>50+</span>
                <span className={styles.heroStatLabel}>Universities</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className={`section ${styles.features}`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionLabel}>Features</span>
              <h2 className={styles.sectionTitle}>Everything You Need to <span className="text-gradient">Succeed</span></h2>
              <p className={styles.sectionDesc}>One platform for skill discovery, learning, career guidance, and opportunity matching.</p>
            </div>
            <div className={styles.featuresGrid}>
              {features.map((f, i) => (
                <div key={i} className={`glass-card ${styles.featureCard} animate-fade-in-up delay-${i + 1}`}>
                  <div className={styles.featureIcon}>{f.icon}</div>
                  <h3 className={styles.featureTitle}>{f.title}</h3>
                  <p className={styles.featureDesc}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className={`section ${styles.howItWorks}`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionLabel}>How It Works</span>
              <h2 className={styles.sectionTitle}>Your Journey in <span className="text-gradient">4 Steps</span></h2>
            </div>
            <div className={styles.stepsGrid}>
              {steps.map((s, i) => (
                <div key={i} className={styles.step}>
                  <div className={styles.stepNum}>{s.num}</div>
                  <div className={styles.stepIcon}>{s.icon}</div>
                  <h3 className={styles.stepTitle}>{s.title}</h3>
                  <p className={styles.stepDesc}>{s.desc}</p>
                  {i < steps.length - 1 && <div className={styles.stepConnector}><ChevronRight size={20} /></div>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className={`section ${styles.testimonials}`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionLabel}>Testimonials</span>
              <h2 className={styles.sectionTitle}>Loved by <span className="text-gradient">Students</span></h2>
            </div>
            <div className={styles.testimonialsGrid}>
              {testimonials.map((t, i) => (
                <div key={i} className={`glass-card ${styles.testimonialCard}`}>
                  <div className={styles.testimonialStars}>
                    {Array(t.rating).fill(0).map((_, j) => <Star key={j} size={16} fill="var(--accent-amber)" stroke="var(--accent-amber)" />)}
                  </div>
                  <p className={styles.testimonialText}>&quot;{t.text}&quot;</p>
                  <div className={styles.testimonialAuthor}>
                    <span className={styles.testimonialAvatar}>{t.avatar}</span>
                    <div>
                      <p className={styles.testimonialName}>{t.name}</p>
                      <p className={styles.testimonialRole}>{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className={`section ${styles.cta}`}>
          <div className="container">
            <div className={styles.ctaCard}>
              <div className={styles.ctaOrb1} />
              <div className={styles.ctaOrb2} />
              <h2 className={styles.ctaTitle}>Ready to Bridge the Gap?</h2>
              <p className={styles.ctaDesc}>Join thousands of students discovering skills, learning, and landing opportunities with AI-powered guidance.</p>
              <div className={styles.ctaActions}>
                <Link href="/register" className="btn btn-primary btn-lg">
                  Start Your Journey <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
