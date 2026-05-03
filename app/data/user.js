import { readStorage, STORAGE_KEYS } from '../lib/session';

export const mockUser = {
    id: 'u1',
    name: 'Alex Rivera',
    userName: '@arivera_dev',
    email: 'alex.rivera@university.edu',
    avatar: null, // Will use a placeholder/icon in UI
    coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop',
    headline: 'AI Enthusiast | Web Developer | Data Science Learner',
    bio: 'Junior Computer Science student at Stanford with a passion for building AI-driven solutions. I specialize in Python and JavaScript, with a deep interest in Machine Learning and UX design. Currently on a mission to bridge the gap between complex algorithms and intuitive user interfaces.',
    university: 'Stanford University',
    fieldOfStudy: 'Computer Science',
    graduationYear: '2027',
    location: 'Palo Alto, CA',
    availabilityStatus: 'Open to Internships & Freelance',
    careerGoal: 'Data Scientist',

    strengths: ['Communication', 'Teamwork', 'Python', 'Critical Thinking'],
    skillGaps: ['Machine Learning', 'Leadership', 'Statistics'],

    skills: [
        { name: 'Python', level: 'Intermediate', percentage: 82 },
        { name: 'JavaScript', level: 'Advanced', percentage: 75 },
        { name: 'Machine Learning', level: 'Beginner', percentage: 60 },
        { name: 'SQL', level: 'Intermediate', percentage: 70 },
        { name: 'React', level: 'Advanced', percentage: 72 },
        { name: 'UI/UX Design', level: 'Intermediate', percentage: 65 },
        { name: 'Statistics', level: 'Intermediate', percentage: 68 },
    ],

    projects: [
        {
            id: 'p1',
            title: 'AI Symptom Checker',
            description: 'A web application that uses a custom-trained ML model to suggest potential health conditions based on user-inputted symptoms. Features a clean, accessible interface designed for elderly users.',
            tech: ['React', 'Python', 'Flask', 'TensorFlow'],
            github: 'https://github.com/alex-rivera/ai-symptom-checker',
            demo: 'https://symptom-checker-demo.io',
            image: 'https://images.unsplash.com/photo-1576091160550-217359f42f8c?q=80&w=2070&auto=format&fit=crop'
        },
        {
            id: 'p2',
            title: 'EcoTrack Dashboard',
            description: 'A real-time carbon footprint tracker for small businesses. Integrates with various APIs to pull energy consumption data and visualizes it using interactive D3.js charts.',
            tech: ['JavaScript', 'D3.js', 'Node.js', 'MongoDB'],
            github: 'https://github.com/alex-rivera/ecotrack',
            demo: 'https://ecotrack.vercel.app',
            image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2070&auto=format&fit=crop'
        }
    ],

    achievements: [
        { id: 'a1', title: 'Stanford AI Innovation Hackathon - 1st Place', type: 'Award', date: 'March 2026', link: '#' },
        { id: 'a2', title: 'NVIDIA Deep Learning Institute Certification', type: 'Certificate', date: 'Jan 2026', link: '#' },
        { id: 'a3', title: 'Google Step Internship Alternate', type: 'Recognition', date: 'Dec 2025', link: '#' }
    ],

    opportunityPreferences: {
        internshipType: 'Summer Internship',
        freelanceInterests: ['Frontend Dev', 'ML Models', 'UI Prototyping'],
        preferredIndustries: ['HealthTech', 'FinTech', 'Sustainability'],
        locationPreference: 'Remote / SF Bay Area',
        expectedStipend: '$7,000 - $9,000 / month'
    },

    learning: {
        hoursThisWeek: 12,
        totalHours: 342,
        modulesCompleted: 14,
        modulesInProgress: 3,
        projectsCompleted: 8,
        streakDays: 23,
    },

    badges: [
        { id: 'b1', name: 'Python Pro', icon: '🐍', earned: true },
        { id: 'b2', name: 'Data Wrangler', icon: '📊', earned: true },
        { id: 'b3', name: 'Team Player', icon: '🤝', earned: true },
        { id: 'b4', name: 'ML Apprentice', icon: '🤖', earned: false },
        { id: 'b5', name: 'Full Stack Dev', icon: '💻', earned: false },
        { id: 'b6', name: 'Research Scholar', icon: '🔬', earned: true },
    ],

    recentActivity: [
        { type: 'module', text: 'Completed "Intro to Neural Networks"', time: '2 hours ago' },
        { type: 'project', text: 'Submitted ML Classification project', time: '1 day ago' },
        { type: 'badge', text: 'Earned "Data Wrangler" badge', time: '2 days ago' },
        { type: 'opportunity', text: 'Applied to Google AI internship', time: '3 days ago' },
        { type: 'community', text: 'Posted in "ML Study Group"', time: '4 days ago' },
    ],

    progressHistory: [65, 68, 70, 71, 73, 74, 76],
    progressLabels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    profileStrength: 85
};

export const careerRoadmap = [
    {
        stage: 1,
        title: 'Foundation',
        status: 'completed',
        items: ['Python Programming', 'Statistics Basics', 'SQL Fundamentals', 'Data Visualization'],
    },
    {
        stage: 2,
        title: 'Core Skills',
        status: 'in-progress',
        items: ['Machine Learning', 'Data Wrangling', 'Feature Engineering', 'Model Evaluation'],
    },
    {
        stage: 3,
        title: 'Advanced',
        status: 'upcoming',
        items: ['Deep Learning', 'NLP', 'Computer Vision', 'MLOps'],
    },
    {
        stage: 4,
        title: 'Professional',
        status: 'upcoming',
        items: ['Internships', 'Freelance Projects', 'Research Papers', 'Portfolio Building'],
    },
];
// Utility to get the active user (merged from session)
export const getActiveUser = () => {
    if (typeof window === 'undefined') return mockUser;

    try {
        const sessionUser = readStorage(STORAGE_KEYS.user, null);
        const assessmentResults = readStorage(STORAGE_KEYS.assessmentResults, null);

        let activeUser = { ...mockUser };

        if (sessionUser) {
            activeUser = {
                ...activeUser,
                ...sessionUser,
                // Ensure name and goal are prioritized from session
                name: sessionUser.name || activeUser.name,
                careerGoal: sessionUser.goal || activeUser.careerGoal
            };
        }

        if (assessmentResults) {
            const results = assessmentResults;
            activeUser = {
                ...activeUser,
                overallScore: results.overall,
                careerGoal: results.recommendedCareer || activeUser.careerGoal,
                strengths: results.strengths.length > 0 ? results.strengths : activeUser.strengths,
                skillGaps: results.gaps.length > 0 ? results.gaps : activeUser.skillGaps,
                // Map broad category scores to relevant profile skills.
                skills: activeUser.skills.map(s => {
                    const skillName = s.name.toLowerCase();
                    if (skillName.includes('machine') && results.categoryScores['Technical']) return { ...s, percentage: results.categoryScores['Technical'] };
                    if (skillName.includes('python') && results.categoryScores['Technical']) return { ...s, percentage: results.categoryScores['Technical'] };
                    if (skillName.includes('react') && results.categoryScores['Creativity']) return { ...s, percentage: results.categoryScores['Creativity'] };
                    if (skillName.includes('design') && results.categoryScores['Creativity']) return { ...s, percentage: results.categoryScores['Creativity'] };
                    if (skillName.includes('statistics') && results.categoryScores['Problem Solving']) return { ...s, percentage: results.categoryScores['Problem Solving'] };
                    if (skillName.includes('sql') && results.categoryScores['Problem Solving']) return { ...s, percentage: results.categoryScores['Problem Solving'] };
                    return s;
                })
            };
        }

        return activeUser;
    } catch (e) {
        console.error('Failed to parse user session', e);
        return mockUser;
    }
};
