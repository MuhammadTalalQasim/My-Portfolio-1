'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedSection from './AnimatedSection';

gsap.registerPlugin(ScrollTrigger);

const skills = [
    {
        category: 'Frontend',
        items: [
            { name: 'HTML5', level: 95, icon: '🌐' },
            { name: 'CSS3', level: 90, icon: '🎨' },
            { name: 'JavaScript', level: 92, icon: '⚡' },
            { name: 'TypeScript', level: 88, icon: '📘' },
        ],
    },
    {
        category: 'Frameworks & Libraries',
        items: [
            { name: 'React', level: 93, icon: '⚛️' },
            { name: 'Next.js', level: 90, icon: '▲' },
        ],
    },
    {
        category: 'Styling & Animation',
        items: [
            { name: 'Tailwind CSS', level: 95, icon: '💨' },
            { name: 'GSAP', level: 85, icon: '🎬' },
            { name: 'Framer Motion', level: 87, icon: '🎭' },
        ],
    },
];

const Skills: React.FC = () => {
    const skillsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!skillsRef.current) return;

        const cards = skillsRef.current.querySelectorAll('.skill-card');

        gsap.fromTo(
            cards,
            { opacity: 0, y: 50, scale: 0.9 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.6,
                stagger: 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: skillsRef.current,
                    start: 'top 70%',
                    toggleActions: 'play none none reverse',
                },
            }
        );
    }, []);

    return (
        <section id="skills" className="py-32 px-6 bg-gradient-to-b from-black via-maroon-950/10 to-black">
            <div className="container mx-auto max-w-7xl">
                <AnimatedSection animation="fadeIn">
                    <motion.h2
                        className="text-5xl md:text-6xl font-bold mb-6 text-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        Skills & <span className="text-maroon-700">Expertise</span>
                    </motion.h2>
                    <p className="text-xl text-gray-400 mb-16 text-center max-w-2xl mx-auto">
                        Technologies and tools I use to bring ideas to life
                    </p>
                </AnimatedSection>

                <div ref={skillsRef} className="space-y-12">
                    {skills.map((category, categoryIndex) => (
                        <div key={categoryIndex} className="skill-card">
                            <h3 className="text-3xl font-bold mb-8 text-maroon-700">{category.category}</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {category.items.map((skill, skillIndex) => (
                                    <motion.div
                                        key={skillIndex}
                                        className="glass rounded-xl p-6 group hover:bg-maroon-950/20 transition-all duration-300"
                                        whileHover={{ y: -5 }}
                                    >
                                        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                            {skill.icon}
                                        </div>
                                        <h4 className="text-xl font-semibold mb-3 text-white">{skill.name}</h4>

                                        {/* Progress Bar */}
                                        <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
                                            <motion.div
                                                className="absolute top-0 left-0 h-full bg-gradient-to-r from-maroon-900 to-maroon-700"
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1, delay: 0.2 + skillIndex * 0.1 }}
                                            />
                                        </div>
                                        <p className="text-sm text-gray-400 mt-2 text-right">{skill.level}%</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
