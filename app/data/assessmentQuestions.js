import { STORAGE_KEYS, writeStorage } from '../lib/session';

export const assessmentQuestions = [
    {
        id: 'q1',
        category: 'Interests',
        question: 'Which of these areas of technology and business excite you the most? (Select up to 3)',
        type: 'multi-select',
        options: [
            { label: 'Building sleek user interfaces and digital experiences', value: 'design', career: 'UI/UX Design' },
            { label: 'Analyzing large datasets to uncover hidden patterns', value: 'data', career: 'Data Science' },
            { label: 'Architecting complex systems and software infrastructure', value: 'dev', career: 'Software Engineering' },
            { label: 'Leading teams and bringing products to market', value: 'pm', career: 'Product Management' },
            { label: 'Exploring cutting-edge AI and Machine Learning', value: 'ai', career: 'AI/ML Engineer' },
            { label: 'Solving real-world problems through entrepreneurship', value: 'startup', career: 'Entrepreneur' },
        ],
    },
    {
        id: 'q2',
        category: 'Interests',
        question: 'What kind of work environment do you envision your career in?',
        type: 'single-select',
        options: [
            { label: 'Fast-paced startup building from zero to one', value: 'startup' },
            { label: 'Big tech company working on global-scale products', value: 'scale' },
            { label: 'Specialized research lab pushing scientific boundaries', value: 'research' },
            { label: 'Creative agency or freelance for diverse clients', value: 'creative' },
        ],
    },
    {
        id: 'q3',
        category: 'Technical',
        question: 'How comfortable are you with translating a complex problem into code or a system design?',
        type: 'scale',
        options: [
            { label: 'I prefer logical planning over implementation', value: 2 },
            { label: 'I can build basic prototypes', value: 3 },
            { label: 'I am comfortable architecting and coding full systems', value: 5 },
        ],
    },
    {
        id: 'q4',
        category: 'Problem Solving',
        question: 'A critical system fails right before a major deadline. What is your immediate reaction?',
        type: 'single-select',
        options: [
            { label: 'Analyze logs and traces to find the root cause', value: 'analyze', score: 5, category: 'Technical' },
            { label: 'Coordinate the team to manage stakeholder expectations', value: 'coordinate', score: 5, category: 'Soft Skills' },
            { label: 'Quickly find a creative work-around to hit the deadline', value: 'workaround', score: 4, category: 'Creativity' },
        ],
    },
    {
        id: 'q5',
        category: 'Soft Skills',
        question: 'How do you enjoy communicating your progress and findings?',
        type: 'single-select',
        options: [
            { label: 'Detailed technical documentation and diagrams', value: 4 },
            { label: 'Engaging presentations and high-level summaries', value: 5 },
            { label: 'One-on-one deep dives with peers', value: 3 },
        ],
    },
    {
        id: 'q6',
        category: 'Creativity',
        question: 'When asked to design a new feature, do you focus more on how it works or how it looks and feels?',
        type: 'single-select',
        options: [
            { label: 'Focus on efficiency, speed, and robustness', value: 'technical' },
            { label: 'Focus on user delight, intuition, and aesthetics', value: 'design' },
            { label: 'Focus on the business value and market fit', value: 'pm' },
        ],
    },
    {
        id: 'q7',
        category: 'Career Aspirations',
        question: 'Where do you want to be in 5 years?',
        type: 'single-select',
        options: [
            { label: 'Senior Technical Expert / Individual Contributor', value: 'tech_lead' },
            { label: 'Managerial Role leading large departments', value: 'leadership' },
            { label: 'Founder of my own technology startup', value: 'founder' },
            { label: 'Academic Researcher or Industry Scientist', value: 'researcher' },
        ],
    },
];

export function calculateAssessmentResults(answers) {
    const categoryScores = {
        'Technical': { total: 0, count: 0 },
        'Problem Solving': { total: 0, count: 0 },
        'Creativity': { total: 0, count: 0 },
        'Soft Skills': { total: 0, count: 0 },
        'Interests': { total: 0, count: 0 },
    };

    const careerMatching = {
        'Software Engineering': 0,
        'Data Science': 0,
        'UI/UX Design': 0,
        'Product Management': 0,
        'AI/ML Engineer': 0,
        'Entrepreneur': 0
    };

    assessmentQuestions.forEach((q, index) => {
        const answer = answers[index];
        if (answer === undefined) return;

        // Interest Mapping for Q1
        if (q.id === 'q1') {
            answer.forEach(val => {
                const opt = q.options.find(o => o.value === val);
                if (opt && opt.career) careerMatching[opt.career] += 20;
            });
        }

        // Standard Scoring
        let score;
        if (typeof answer === 'number') {
            score = answer;
        } else if (Array.isArray(answer)) {
            score = Math.min(answer.length * 1.5, 5);
        } else if (q.id === 'q4') {
            const selectedOption = q.options.find(o => o.value === answer);
            score = selectedOption?.score ?? 3;
        } else {
            score = 3;
        }

        if (categoryScores[q.category]) {
            categoryScores[q.category].total += score;
            categoryScores[q.category].count += 1;
        }

        // Secondary Category Scoring for Q4
        if (q.id === 'q4') {
            const opt = q.options.find(o => o.value === answer);
            if (opt && opt.category && categoryScores[opt.category]) {
                categoryScores[opt.category].total += opt.score;
                categoryScores[opt.category].count += 1;
            }
        }
    });

    const results = {};
    Object.entries(categoryScores).forEach(([cat, data]) => {
        results[cat] = data.count > 0 ? Math.round((data.total / (data.count * 5)) * 100) : 60;
    });

    // Pick top career match
    const recommendedCareer = Object.entries(careerMatching).sort((a, b) => b[1] - a[1])[0][0];

    const overall = Math.round(Object.values(results).reduce((a, b) => a + b, 0) / Object.keys(results).length);

    const strengths = Object.entries(results)
        .filter(([, score]) => score >= 70)
        .map(([cat]) => cat);

    const gaps = Object.entries(results)
        .filter(([, score]) => score < 60)
        .map(([cat]) => cat);

    const finalResults = {
        categoryScores: results,
        overall,
        strengths,
        gaps,
        recommendedCareer
    };

    // Save to localStorage so Dashboard can pick it up
    if (typeof window !== 'undefined') {
        writeStorage(STORAGE_KEYS.assessmentResults, finalResults);
    }

    return finalResults;
}
