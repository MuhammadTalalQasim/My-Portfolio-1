'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Zap } from 'lucide-react';

type Theme = 'dark' | 'light' | 'cyberpunk';

const ThemeSwitcher: React.FC = () => {
    const [theme, setTheme] = useState<Theme>('dark');
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') as Theme;
        if (savedTheme) {
            setTheme(savedTheme);
            applyTheme(savedTheme);
        }
    }, []);

    const applyTheme = (newTheme: Theme) => {
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    };

    const handleThemeChange = (newTheme: Theme) => {
        setTheme(newTheme);
        applyTheme(newTheme);
        setIsOpen(false);
    };

    const themes = [
        { name: 'dark', icon: Moon, label: 'Dark' },
        { name: 'light', icon: Sun, label: 'Light' },
        { name: 'cyberpunk', icon: Zap, label: 'Cyberpunk' },
    ];

    return (
        <div className="fixed bottom-8 left-8 z-50">
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="p-4 glass rounded-full hover:bg-maroon-950/30 transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
            >
                {theme === 'dark' && <Moon className="w-6 h-6 text-maroon-700" />}
                {theme === 'light' && <Sun className="w-6 h-6 text-maroon-700" />}
                {theme === 'cyberpunk' && <Zap className="w-6 h-6 text-maroon-700" />}
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="absolute bottom-20 left-0 glass rounded-2xl p-4 space-y-2"
                    >
                        {themes.map((t) => (
                            <motion.button
                                key={t.name}
                                onClick={() => handleThemeChange(t.name as Theme)}
                                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all w-full ${theme === t.name
                                        ? 'bg-maroon-900 text-white'
                                        : 'hover:bg-maroon-950/20 text-gray-300'
                                    }`}
                                whileHover={{ x: 5 }}
                            >
                                <t.icon className="w-5 h-5" />
                                <span className="font-medium">{t.label}</span>
                            </motion.button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ThemeSwitcher;
