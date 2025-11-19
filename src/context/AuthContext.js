'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockBackend } from '@/utils/mockBackend';
import { useRouter } from 'next/navigation';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const checkUser = async () => {
            try {
                const userData = await mockBackend.getUser();
                setUser(userData);
            } catch (error) {
                console.error('Auth check failed', error);
            } finally {
                setLoading(false);
            }
        };
        checkUser();
    }, []);

    const login = async (email, password) => {
        try {
            const userData = await mockBackend.login(email, password);
            setUser(userData);
            if (userData.isPaid) {
                router.push('/dashboard');
            } else {
                router.push('/payment');
            }
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    const logout = () => {
        localStorage.removeItem('ai_influencer_user');
        setUser(null);
        router.push('/');
    };

    const pay = async () => {
        if (!user) return;
        try {
            const updatedUser = await mockBackend.pay(user.id);
            setUser(updatedUser);
            router.push('/dashboard');
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    const generateImage = async (prompt) => {
        if (!user) return;
        try {
            const result = await mockBackend.generateImage(user.id, prompt);
            // Update local user credits
            setUser(prev => ({ ...prev, credits: result.remainingCredits }));
            return result;
        } catch (error) {
            throw error;
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, pay, generateImage }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
