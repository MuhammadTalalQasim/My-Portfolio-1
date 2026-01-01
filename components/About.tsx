'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedSection from './AnimatedSection';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!textRef.current) return;

        const paragraphs = textRef.current.querySelectorAll('p');

        gsap.fromTo(
            paragraphs,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: textRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse',
                },
            }
        );
    }, []);

    return (
        <section id="about" className="py-32 px-6 bg-transparent relative overflow-hidden">
            {/* Background decoration */}
            {/* Background decoration */}
            <div className="absolute inset-0 z-0 opacity-20">
                <div className="absolute inset-0 bg-[url('/assets/tech-bg.png')] bg-cover bg-center bg-no-repeat mix-blend-screen opacity-30"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-maroon-950 opacity-30 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto max-w-6xl">
                <AnimatedSection animation="fadeIn">
                    <motion.h2
                        className="text-5xl md:text-6xl font-bold mb-16 text-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        About <span className="text-maroon-700">Me</span>
                    </motion.h2>
                </AnimatedSection>

                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Profile Image */}
                    <AnimatedSection animation="fadeInLeft">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-maroon-900 to-maroon-700 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000"></div>
                            <div className="relative">
                                <div className="aspect-square rounded-2xl bg-gradient-to-br from-maroon-950 to-black border-2 border-maroon-900 overflow-hidden">
                                    <div className="w-full h-full flex items-center justify-center text-9xl font-bold text-maroon-700 opacity-20">
                                        MT
                                    </div>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* About Text */}
                    <div ref={textRef} className="space-y-6 text-lg text-gray-300 leading-relaxed">
                        <p>
                            I&apos;m a passionate <span className="text-white font-semibold">Full-Stack Developer</span> specializing in building exceptional digital experiences. With expertise in modern web technologies, I transform ideas into scalable, high-performance applications.
                        </p>

                        <p>
                            My journey in web development has equipped me with a strong foundation in <span className="text-maroon-700 font-semibold">React, Next.js, and TypeScript</span>, allowing me to create seamless user interfaces and robust backend systems.
                        </p>

                        <p>
                            I&apos;m driven by a commitment to <span className="text-white font-semibold">clean code, user-centric design</span>, and continuous learning. Whether it&apos;s implementing complex animations with GSAP or optimizing performance, I approach every project with meticulous attention to detail.
                        </p>

                        <p>
                            When I&apos;m not coding, you&apos;ll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
