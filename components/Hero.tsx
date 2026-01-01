'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { ArrowDown } from 'lucide-react';

const roles = [
    'Front-End Engineer',
    'React Developer',
    'Next.js Specialist',
    'Full-Stack Developer',
];

const Hero: React.FC = () => {
    const [currentRole, setCurrentRole] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [typingSpeed, setTypingSpeed] = useState(150);

    useEffect(() => {
        const handleTyping = () => {
            const currentFullText = roles[currentRole];

            if (!isDeleting) {
                if (displayText.length < currentFullText.length) {
                    setDisplayText(currentFullText.substring(0, displayText.length + 1));
                    setTypingSpeed(150);
                } else {
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                if (displayText.length > 0) {
                    setDisplayText(currentFullText.substring(0, displayText.length - 1));
                    setTypingSpeed(100);
                } else {
                    setIsDeleting(false);
                    setCurrentRole((prev) => (prev + 1) % roles.length);
                }
            }
        };

        const timer = setTimeout(handleTyping, typingSpeed);
        return () => clearTimeout(timer);
    }, [displayText, isDeleting, currentRole, typingSpeed]);

    const scrollToProjects = () => {
        const projectsSection = document.getElementById('projects');
        projectsSection?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToContact = () => {
        const contactSection = document.getElementById('contact');
        contactSection?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated Background */}
            {/* Clean Background with Gradient */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-br from-black via-maroon-950/20 to-black animate-gradient"></div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                    <motion.h1
                        className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-gradient"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Hi, I&apos;m <span className="text-maroon-700 block mt-2">Muhammad Talal</span>
                    </motion.h1>

                    <motion.div
                        className="text-3xl md:text-4xl lg:text-5xl font-mono text-gray-300 mb-8 min-h-[4rem] flex items-center justify-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <span>{displayText}</span>
                        <span className="cursor-blink text-maroon-700 ml-1">|</span>
                    </motion.div>

                    <motion.p
                        className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        Crafting exceptional digital experiences with modern technologies and creative solutions.
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        <Button variant="primary" onClick={scrollToProjects}>
                            View Projects
                        </Button>
                        <Button variant="outline" onClick={scrollToContact}>
                            Contact Me
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    onClick={scrollToProjects}
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <ArrowDown className="w-8 h-8 text-maroon-700" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
