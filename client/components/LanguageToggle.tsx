'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function LanguageToggle() {
    const { language, setLanguage } = useLanguage();

    return (
        <button
            onClick={() => setLanguage(language === 'pl' ? 'en' : 'pl')}
            className="relative flex items-center justify-center rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
            title={language === 'pl' ? 'Switch to English' : 'Zmień na Polski'}
        >
            <span className="font-bold text-sm tracking-wide">
                {language.toUpperCase()}
            </span>
        </button>
    );
}