'use client';
import { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import { Send, Bot, User, FileText, GraduationCap, Briefcase, MessageCircle, RotateCcw } from 'lucide-react';
import { readStorage, STORAGE_KEYS, writeStorage } from '../lib/session';
import styles from './page.module.css';

const quickPrompts = [
    { label: 'Resume Review', icon: <FileText size={16} />, prompt: 'Can you review my resume and suggest improvements?' },
    { label: 'Interview Prep', icon: <MessageCircle size={16} />, prompt: 'Help me prepare for a software engineering interview.' },
    { label: 'Career Advice', icon: <GraduationCap size={16} />, prompt: 'What career path should I take as a CS junior interested in AI?' },
    { label: 'Skill Suggestions', icon: <Briefcase size={16} />, prompt: 'What skills should I learn next based on my profile?' },
];

const INITIAL_MESSAGES = [
    { role: 'assistant', content: 'Hi! I\'m your AI Career Assistant. I can help with resume reviews, interview prep, career advice, and skill recommendations. How can I help you today?' },
];

const aiResponses = {
    resume: `Great question! Here are key tips for your resume:\n\n**1. Lead with impact** - Start bullets with action verbs and quantify achievements (e.g., "Increased API performance by 40%").\n\n**2. Tailor for each role** - Customize your skills section to match the job description.\n\n**3. Projects matter** - Include 2-3 relevant projects with tech stack and links.\n\n**4. Keep it concise** - One page for students, focus on relevance over quantity.\n\n**5. Add a skills section** - List languages, frameworks, and tools clearly.\n\nWould you like me to review a specific section?`,
    interview: `Let's prepare you for success! Here's a structured approach:\n\n**Technical Round Prep:**\n- Practice 2-3 LeetCode problems daily (focus on arrays, trees, graphs)\n- Review system design basics (load balancers, caching, databases)\n- Be ready to explain your projects in depth\n\n**Behavioral Round Prep:**\n- Use the STAR method (Situation, Task, Action, Result)\n- Prepare stories about teamwork, conflict resolution, and leadership\n- Research the company's mission and recent products\n\n**Mock Interview Tips:**\n- Practice thinking out loud while coding\n- Ask clarifying questions before diving in\n- Discuss time/space complexity proactively\n\nWant me to run a mock technical question?`,
    career: `Based on your profile as a CS junior interested in AI, here's my recommendation:\n\n**Short-term (Next 6 months):**\n1. Strengthen Python + ML fundamentals\n2. Complete 2-3 ML projects for your portfolio\n3. Learn SQL and data visualization\n\n**Medium-term (6-12 months):**\n1. Apply for ML/Data Science internships\n2. Explore deep learning (PyTorch/TensorFlow)\n3. Contribute to open-source AI projects\n\n**Long-term Career Paths:**\n- **ML Engineer** - Build production ML systems\n- **Data Scientist** - Analyze data, build models\n- **Research Scientist** - Push boundaries of AI\n- **AI Product Manager** - Bridge AI and business\n\nYour strongest path seems to be **Data Scientist** given your current skills. Shall I create a detailed roadmap?`,
    skills: `Based on your current skill profile, here are my top recommendations:\n\n**High Priority (Skill Gaps):**\n1. **Machine Learning** - Your gap score shows room for growth. Start with scikit-learn.\n2. **Statistics** - Essential for data science. Focus on hypothesis testing and regression.\n3. **Leadership** - Join team projects and take initiative.\n\n**Growth Areas:**\n4. **Deep Learning** - Natural next step after ML basics\n5. **Cloud (AWS/GCP)** - Critical for deploying models\n6. **Docker** - Industry standard for deployment\n\n**Strengths to Leverage:**\n- Your Python and communication skills are strong - use these in team ML projects\n- Teamwork score is excellent - seek collaborative opportunities\n\nWant me to suggest specific courses for any of these?`,
    default: `I'd be happy to help with that! As your AI career assistant, I can help with:\n\n- **Resume optimization** and feedback\n- **Interview preparation** with mock questions\n- **Career path guidance** based on your skills\n- **Skill recommendations** for your goals\n- **Internship suggestions** matching your profile\n- **Project ideas** to build your portfolio\n\nWhat would you like to explore? Feel free to ask anything!`,
};

function getAIResponse(message) {
    const lower = message.toLowerCase();
    if (lower.includes('resume')) return aiResponses.resume;
    if (lower.includes('interview')) return aiResponses.interview;
    if (lower.includes('career') || lower.includes('path')) return aiResponses.career;
    if (lower.includes('skill') || lower.includes('learn')) return aiResponses.skills;
    return aiResponses.default;
}

function renderMessage(content) {
    return content
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br/>');
}

export default function AssistantPage() {
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        const storedMessages = readStorage(STORAGE_KEYS.assistantMessages, null);
        if (storedMessages && Array.isArray(storedMessages) && storedMessages.length > 0) {
            setMessages(storedMessages);
        }
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        writeStorage(STORAGE_KEYS.assistantMessages, messages);
    }, [messages]);

    const sendMessage = (text) => {
        if (!text.trim()) return;
        const userMsg = { role: 'user', content: text.trim() };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        setTimeout(() => {
            const aiMsg = { role: 'assistant', content: getAIResponse(text) };
            setMessages(prev => [...prev, aiMsg]);
            setIsTyping(false);
        }, 700);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        sendMessage(input);
    };

    const resetConversation = () => {
        setMessages(INITIAL_MESSAGES);
        setIsTyping(false);
    };

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <div className={styles.chatContainer}>
                    <div className={styles.chatHeader}>
                        <div className={styles.chatHeaderIcon}><Bot size={24} /></div>
                        <div>
                            <h1 className={styles.chatTitle}>AI Career Assistant</h1>
                            <p className={styles.chatStatus}>
                                <span className={styles.statusDot} /> Online - Powered by AI
                            </p>
                        </div>
                        <button type="button" className={`btn btn-ghost btn-sm ${styles.resetBtn}`} onClick={resetConversation}>
                            <RotateCcw size={14} /> Reset
                        </button>
                    </div>

                    <div className={styles.messages}>
                        {messages.map((msg, i) => (
                            <div key={`${msg.role}-${i}`} className={`${styles.message} ${msg.role === 'user' ? styles.messageUser : styles.messageAssistant}`}>
                                <div className={styles.messageAvatar}>
                                    {msg.role === 'assistant' ? <Bot size={18} /> : <User size={18} />}
                                </div>
                                <div className={styles.messageBubble}>
                                    <div
                                        className={styles.messageContent}
                                        dangerouslySetInnerHTML={{ __html: renderMessage(msg.content) }}
                                    />
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className={`${styles.message} ${styles.messageAssistant}`}>
                                <div className={styles.messageAvatar}><Bot size={18} /></div>
                                <div className={styles.messageBubble}>
                                    <div className={styles.typingIndicator}>
                                        <span></span><span></span><span></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className={styles.quickPrompts}>
                        {quickPrompts.map((qp, i) => (
                            <button key={i} className={styles.quickPrompt} onClick={() => sendMessage(qp.prompt)}>
                                {qp.icon} {qp.label}
                            </button>
                        ))}
                    </div>

                    <form onSubmit={handleSubmit} className={styles.inputForm}>
                        <input
                            className={`input ${styles.chatInput}`}
                            placeholder="Ask me anything about your career..."
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            id="assistant-input"
                        />
                        <button type="submit" className={`btn btn-primary ${styles.sendBtn}`} disabled={!input.trim()}>
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            </main>
        </>
    );
}
