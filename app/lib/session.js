export const STORAGE_KEYS = {
    user: 'talentBridgeUser',
    assessmentResults: 'assessmentResults',
    learningProgress: 'talentBridgeLearningProgress',
    appliedOpportunities: 'talentBridgeApplications',
    community: 'talentBridgeCommunity',
    assistantMessages: 'talentBridgeAssistantMessages',
    adminListings: 'talentBridgeAdminListings',
};

export const DUMMY_CREDENTIALS = [
    {
        email: 'student@talentbridgex.dev',
        password: 'student123',
        name: 'Alex Rivera',
        role: 'student',
    },
    {
        email: 'admin@talentbridgex.dev',
        password: 'admin123',
        name: 'Platform Admin',
        role: 'admin',
    },
];

const USER_CHANGED_EVENT = 'talent-bridge-user-change';

function canUseStorage() {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
}

function dispatchUserChange() {
    if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event(USER_CHANGED_EVENT));
    }
}

export function readStorage(key, fallback) {
    if (!canUseStorage()) return fallback;

    try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        return JSON.parse(raw);
    } catch {
        return fallback;
    }
}

export function writeStorage(key, value) {
    if (!canUseStorage()) return;
    localStorage.setItem(key, JSON.stringify(value));
}

export function removeStorage(key) {
    if (!canUseStorage()) return;
    localStorage.removeItem(key);
}

export function getSessionUser() {
    return readStorage(STORAGE_KEYS.user, null);
}

export function setSessionUser(user) {
    writeStorage(STORAGE_KEYS.user, user);
    dispatchUserChange();
}

export function updateSessionUser(patch) {
    const current = getSessionUser();
    if (!current) return null;

    const next = { ...current, ...patch };
    setSessionUser(next);
    return next;
}

export function logoutSession() {
    removeStorage(STORAGE_KEYS.user);
    dispatchUserChange();
}

export function authenticateDummyUser(email, password) {
    const normalizedEmail = email.trim().toLowerCase();
    const account = DUMMY_CREDENTIALS.find(
        (entry) => entry.email.toLowerCase() === normalizedEmail && entry.password === password
    );

    if (!account) return null;

    const sessionUser = {
        id: account.role === 'admin' ? 'admin-1' : 'student-1',
        name: account.name,
        email: account.email,
        role: account.role,
        isLoggedIn: true,
        loginTime: new Date().toISOString(),
    };

    setSessionUser(sessionUser);
    return sessionUser;
}

export function onUserSessionChange(callback) {
    if (typeof window === 'undefined') {
        return () => {};
    }

    const handler = () => callback(getSessionUser());
    const storageHandler = (event) => {
        if (event.key === STORAGE_KEYS.user) {
            callback(getSessionUser());
        }
    };

    window.addEventListener(USER_CHANGED_EVENT, handler);
    window.addEventListener('storage', storageHandler);

    return () => {
        window.removeEventListener(USER_CHANGED_EVENT, handler);
        window.removeEventListener('storage', storageHandler);
    };
}
