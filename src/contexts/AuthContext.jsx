import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCurrentUser, login as apiLogin, logout as apiLogout } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Mock authentication check on mount
        const fetchUser = () => {
            const loggedInUser = getCurrentUser();
            setUser(loggedInUser);
            setLoading(false);
        };
        fetchUser();
    }, []);

    const login = async (username, password) => {
        setLoading(true);
        const result = apiLogin(username, password);
        if (result?.success) {
            setUser(result?.user);
        }
        setLoading(false);
        return result;
    };

    const logout = async () => {
        apiLogout();
        setUser(null);
        window.location.href = '/login'; // Redirect to login page
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};