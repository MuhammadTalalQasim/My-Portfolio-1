'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
    {
        company: 'Tech Innovations Inc.',
        role: 'Senior Full-Stack Developer',
        duration: 'Jan 2023 - Present',
        description: [
            'Led development of enterprise SaaS platform serving 10,000+ users',
            'Architected scalable microservices using Next.js and Node.js',
            'Improved application performance by 40% through optimization',
            'Mentored junior developers and conducted code reviews',
        ],
    },
    {
        company: 'Creative Digital Agency',
        role: 'Front-End Developer',
        duration: 'Jun 2021 - Dec 2022',
        description: [
            'Built responsive web applications for Fortune 500 clients',
            'Implemented complex animations using GSAP and Framer Motion',
            'Collaborated with designers to create pixel-perfect UIs',
            'Reduced page load times by 50% through code optimization',
        ],
    },
    {
        company: 'Startup Ventures',
        role: 'Junior Developer',
        duration: 'Jan 2020 - May 2021',
        description: [
            'Developed and maintained React-based web applications',
            'Integrated RESTful APIs and third-party services',
            'Participated in agile development cycles and sprint planning',
            'Contributed to open-source projects and technical documentation',
        ],
    },
];

const Experience: React.FC = () => {
    const timelineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!timelineRef.current) return;

        const items = timelineRef.current.querySelectorAll('.timeline-item');

        gsap.fromTo(
            items,
            { opacity: 0, x: -50 },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: timelineRef.current,
                    start: 'top 70%',
                    toggleActions: 'play none none reverse',
                },
            }
        );
    }, []);

    return (
        <section id="experience" className="py-32 px-6 bg-transparent relative overflow-hidden">
            <div className="container mx-auto max-w-6xl">
                <AnimatedSection animation="fadeIn">
                    <motion.h2
                        className="text-5xl md:text-6xl font-bold mb-6 text-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        Work <span className="text-maroon-700">Experience</span>
                    </motion.h2>
                    <p className="text-xl text-gray-400 mb-16 text-center max-w-2xl mx-auto">
                        My professional journey in web development
                    </p>
                </AnimatedSection>

                <div ref={timelineRef} className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-maroon-900 via-maroon-700 to-maroon-900 transform md:-translate-x-1/2"></div>

                    {/* Timeline Items */}
                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                className={`timeline-item relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                    }`}
                            >
                                {/* Timeline Dot */}
                                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-maroon-700 rounded-full transform -translate-x-1/2 md:translate-x-0 z-10 border-4 border-black"></div>

                                {/* Content */}
                                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                                    <div className="glass rounded-2xl p-6 md:p-8 hover:bg-maroon-950/20 transition-all duration-300 ml-8 md:ml-0">
                                        <div className="flex items-center gap-3 mb-4 md:justify-end">
                                            <Briefcase className="w-5 h-5 text-maroon-700" />
                                            <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                                        </div>

                                        <h4 className="text-xl text-maroon-700 font-semibold mb-2">{exp.company}</h4>

                                        <div className="flex items-center gap-2 mb-4 text-gray-400 md:justify-end">
                                            <Calendar className="w-4 h-4" />
                                            <span>{exp.duration}</span>
                                        </div>

                                        <ul className={`space-y-2 text-gray-300 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                                            {exp.description.map((desc, i) => (
                                                <li key={i} className="flex items-start gap-2">
                                                    <span className={`text-maroon-700 ${index % 2 === 0 ? 'md:order-2' : ''}`}>•</span>
                                                    <span>{desc}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
