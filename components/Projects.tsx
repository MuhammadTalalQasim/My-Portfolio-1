'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedSection from './AnimatedSection';
import ProjectCard from './ProjectCard';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: 'E-Commerce Platform',
        description: 'A full-featured e-commerce platform with real-time inventory management, payment integration, and admin dashboard.',
        techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
    },
    {
        title: 'Task Management App',
        description: 'Collaborative task management tool with drag-and-drop functionality, real-time updates, and team collaboration features.',
        techStack: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Framer Motion'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
    },
    {
        title: 'Portfolio Generator',
        description: 'AI-powered portfolio generator that creates stunning developer portfolios based on GitHub profiles and user input.',
        techStack: ['Next.js', 'OpenAI', 'GSAP', 'Tailwind CSS'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
    },
    {
        title: 'Weather Dashboard',
        description: 'Beautiful weather app with location-based forecasts, interactive maps, and detailed weather analytics.',
        techStack: ['React', 'TypeScript', 'Chart.js', 'Weather API'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
    },
];

const Projects: React.FC = () => {
    const projectsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!projectsRef.current) return;

        const cards = projectsRef.current.querySelectorAll('.project-card');

        gsap.fromTo(
            cards,
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: projectsRef.current,
                    start: 'top 70%',
                    toggleActions: 'play none none reverse',
                },
            }
        );
    }, []);

    return (
        <section id="projects" className="py-32 px-6 bg-transparent relative overflow-hidden">
            {/* Background decoration */}
            {/* Background decoration */}
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-maroon-950 opacity-20 rounded-full blur-3xl"></div>

            <div className="container mx-auto max-w-7xl relative z-10">
                <AnimatedSection animation="fadeIn">
                    <motion.h2
                        className="text-5xl md:text-6xl font-bold mb-6 text-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        Featured <span className="text-maroon-700">Projects</span>
                    </motion.h2>
                    <p className="text-xl text-gray-400 mb-16 text-center max-w-2xl mx-auto">
                        A showcase of my recent work and creative solutions
                    </p>
                </AnimatedSection>

                <div ref={projectsRef} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <div key={index} className="project-card">
                            <ProjectCard
                                {...project}
                                image={index === 0 ? '/assets/terminal.png' : index === 1 ? '/assets/coding-setup.png' : undefined}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
