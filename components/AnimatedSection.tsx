'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedSectionProps {
    children: React.ReactNode;
    className?: string;
    animation?: 'fadeIn' | 'fadeInLeft' | 'fadeInRight' | 'fadeInScale';
}

const AnimatedSection: React.FC<AnimatedSectionProps> = ({
    children,
    className = '',
    animation = 'fadeIn'
}) => {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const element = sectionRef.current;

        const animations = {
            fadeIn: { opacity: 0, y: 50 },
            fadeInLeft: { opacity: 0, x: -50 },
            fadeInRight: { opacity: 0, x: 50 },
            fadeInScale: { opacity: 0, scale: 0.9 },
        };

        gsap.fromTo(
            element,
            animations[animation],
            {
                opacity: 1,
                y: 0,
                x: 0,
                scale: 1,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse',
                },
            }
        );
    }, [animation]);

    return (
        <div ref={sectionRef} className={className}>
            {children}
        </div>
    );
};

export default AnimatedSection;
