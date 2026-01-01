'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, Mail, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const socialLinks = [
        { icon: Github, url: 'https://github.com/yourusername', label: 'GitHub' },
        { icon: Linkedin, url: 'https://linkedin.com/in/yourusername', label: 'LinkedIn' },
        { icon: Instagram, url: 'https://instagram.com/yourusername', label: 'Instagram' },
        { icon: Mail, url: 'mailto:your.email@example.com', label: 'Email' },
    ];

    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-transparent text-gray-400 py-12 relative overflow-hidden border-t border-maroon-900/20">
            <div className="container mx-auto max-w-7xl">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    {/* Branding */}
                    <motion.div
                        className="text-center md:text-left"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="text-2xl font-bold mb-2">
                            Muhammad <span className="text-maroon-700">Talal</span>
                        </h3>
                        <p className="text-gray-400">Full-Stack Developer</p>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        className="flex gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        {socialLinks.map((social, index) => (
                            <motion.a
                                key={index}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 glass rounded-lg hover:bg-maroon-950/30 transition-all duration-300"
                                whileHover={{ y: -5, scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                aria-label={social.label}
                            >
                                <social.icon className="w-5 h-5 text-maroon-700 hover:text-maroon-600 transition-colors" />
                            </motion.a>
                        ))}
                    </motion.div>

                    {/* Copyright */}
                    <motion.div
                        className="text-center md:text-right text-gray-400"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <p>&copy; {currentYear} Muhammad Talal. All rights reserved.</p>
                    </motion.div>
                </div>
            </div>

            {/* Back to Top Button */}
            <motion.button
                onClick={scrollToTop}
                className="fixed bottom-8 right-8 p-4 bg-maroon-900 hover:bg-maroon-800 rounded-full shadow-lg transition-all duration-300 z-50"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
            >
                <ArrowUp className="w-6 h-6 text-white" />
            </motion.button>
        </footer>
    );
};

export default Footer;
