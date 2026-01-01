// Animation configuration utilities for GSAP and Framer Motion

import { Variants } from 'framer-motion';

// GSAP Animation Configurations
export const gsapConfig = {
    scrollTrigger: {
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
    },
    fadeIn: {
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: 'power3.out',
    },
    fadeInLeft: {
        opacity: 0,
        x: -50,
        duration: 0.8,
        ease: 'power3.out',
    },
    fadeInRight: {
        opacity: 0,
        x: 50,
        duration: 0.8,
        ease: 'power3.out',
    },
    stagger: {
        amount: 0.3,
    },
};

// Framer Motion Animation Variants
export const fadeInUp: Variants = {
    initial: {
        opacity: 0,
        y: 20,
    },
    animate: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export const fadeInScale: Variants = {
    initial: {
        opacity: 0,
        scale: 0.9,
    },
    animate: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export const staggerContainer: Variants = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
        },
    },
};

export const hoverScale = {
    scale: 1.05,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
};

export const tapScale = {
    scale: 0.95,
};

// Page transition variants
export const pageTransition: Variants = {
    initial: {
        opacity: 0,
        y: 20,
    },
    animate: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
        },
    },
    exit: {
        opacity: 0,
        y: -20,
        transition: {
            duration: 0.3,
        },
    },
};
