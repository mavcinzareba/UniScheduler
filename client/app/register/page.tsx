'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import LanguageToggle from '@/components/LanguageToggle';
import { useLanguage } from '@/context/LanguageContext';

export default function RegisterPage() {
    const { login } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { t } = useLanguage();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            
            const { data } = await api.post('/auth/register', { name, email, password, role: 'student' });
            login(data.token, data);
            
        } catch (err: any) {
            setError(err.response?.data?.message || t('common.error'));
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-black animate-gradient transition-colors duration-500 relative overflow-hidden">
            {}
            <div className="absolute top-0 left-0 w-full h-full bg-grid-white/[0.2] bg-[length:20px_20px] pointer-events-none"></div>

            <div className="absolute top-4 right-4 z-50 flex gap-2 text-white">
                <LanguageToggle />
                <ThemeToggle />
            </div>

            <div className="glass w-full max-w-md rounded-2xl p-8 shadow-2xl relative z-10 transition-all duration-300 backdrop-blur-md bg-white/70 dark:bg-gray-800/60 border border-white/20 dark:border-gray-700/30">
                <h2 className="mb-8 text-center text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                    {t('auth.registerTitle')}
                </h2>
                {error && (
                    <div className="mb-6 rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-red-700 dark:text-red-200 text-sm font-medium text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2 ml-1">
                            {t('auth.name')}
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full rounded-xl border-2 border-gray-100 dark:border-gray-600 px-4 py-3 text-gray-700 dark:text-gray-100 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all duration-200"
                            placeholder="John Doe"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2 ml-1">
                            {t('auth.email')}
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-xl border-2 border-gray-100 dark:border-gray-600 px-4 py-3 text-gray-700 dark:text-gray-100 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all duration-200"
                            placeholder="student@example.com"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2 ml-1">
                            {t('auth.password')}
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full rounded-xl border-2 border-gray-100 dark:border-gray-600 px-4 py-3 text-gray-700 dark:text-gray-100 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all duration-200"
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-3.5 px-4 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 mt-4"
                    >
                        {t('auth.signUp')}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                        {t('auth.hasAccount')}{' '}
                        <Link href="/login" className="font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 transition-colors duration-200 underline-offset-4 hover:underline">
                            {t('auth.signIn')}
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}