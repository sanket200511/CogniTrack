// src/services/api.js - Mock API with localStorage for persistence
const USER_KEY = 'cognitrack_user';
const DATA_KEY = 'cognitrack_data';
const SETTINGS_KEY = 'cognitrack_settings';

const initialUserData = {
    id: 'admin_001',
    name: 'Administrator',
    email: 'admin@cognitrack.app',
    role: 'admin',
    initialSetup: true,
};

const initialSettings = {
    appName: 'CogniTrack',
    theme: 'system',
    recognitionThreshold: 85,
    notifications: true,
    timezone: 'Asia/Kolkata',
    autoEnroll: false,
};

// Seed initial data if not present
if (!localStorage.getItem(USER_KEY)) {
    localStorage.setItem(USER_KEY, JSON.stringify(initialUserData));
    localStorage.setItem(DATA_KEY, JSON.stringify({ users: [{ id: 'admin_001', username: 'admin', password: 'password' }] }));
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(initialSettings));
}

// --- Auth Endpoints ---

export const getCurrentUser = () => {
    try {
        const userId = localStorage.getItem('auth_user_id');
        if (userId) {
            return JSON.parse(localStorage.getItem(USER_KEY));
        }
        return null;
    } catch (e) {
        console.error('Error fetching current user:', e);
        return null;
    }
};

export const login = (username, password) => {
    const data = JSON.parse(localStorage.getItem(DATA_KEY));
    const user = data?.users?.find(u => u?.username === username && u?.password === password);

    if (user) {
        localStorage.setItem('auth_user_id', user?.id);
        return { success: true, user: JSON.parse(localStorage.getItem(USER_KEY)) };
    } else {
        return { success: false, message: 'Invalid credentials. Try "admin" / "password"' };
    }
};

export const logout = () => {
    localStorage.removeItem('auth_user_id');
    return { success: true };
};

// --- Settings Endpoints ---

export const getSettings = () => {
    return JSON.parse(localStorage.getItem(SETTINGS_KEY)) || initialSettings;
};

export const updateSettings = (newSettings) => {
    const currentSettings = getSettings();
    const updatedSettings = { ...currentSettings, ...newSettings };
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(updatedSettings));
    return updatedSettings;
};