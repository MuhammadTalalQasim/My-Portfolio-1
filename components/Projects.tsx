'use client';

import React from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import AnimatedSection from './AnimatedSection';

const InfiniteMenu = dynamic(() => import('./InfiniteMenu'), { ssr: false });

const projects = [
    {
        title: 'E-Commerce Platform',
        description: 'A full-featured e-commerce platform with real-time inventory management, payment integration, and admin dashboard.',
        techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
        modelUrl: 'https://cdn.jsdelivr.net/gh/pmndrs/drei-assets@master/mac-draco.glb', // Verified MacBook model
        image: '/assets/terminal.png'
    },
    {
        title: 'Task Management App',
        description: 'Collaborative task management tool with drag-and-drop functionality, real-time updates, and team collaboration features.',
        techStack: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Framer Motion'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
        modelUrl: 'https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/iphone-x/model.gltf', // Reverting to Supabase for iPhone
        image: '/assets/coding-setup.png'
    },
    {
        title: 'Portfolio Generator',
        description: 'AI-powered portfolio generator that creates stunning developer portfolios based on GitHub profiles and user input.',
        techStack: ['Next.js', 'OpenAI', 'GSAP', 'Tailwind CSS'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
        image: '/assets/terminal.png'
    },
    {
        title: 'Weather Dashboard',
        description: 'Beautiful weather app with location-based forecasts, interactive maps, and detailed weather analytics.',
        techStack: ['React', 'TypeScript', 'Chart.js', 'Weather API'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
        image: '/assets/coding-setup.png'
    },
];

const Projects: React.FC = () => {
    return (
        <section id="projects" className="py-32 bg-transparent relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-maroon-950 opacity-20 rounded-full blur-3xl"></div>

            <div className="container mx-auto max-w-7xl relative z-10 mb-16">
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
                    <p className="text-xl text-gray-400 text-center max-w-2xl mx-auto">
                        An interactive showcase of recent work. Drag or scroll to explore projects in 3D.
                    </p>
                </AnimatedSection>
            </div>

            <div className="w-full relative px-4">
                <InfiniteMenu items={projects} />
            </div>
        </section>
    );
};

export default Projects;
