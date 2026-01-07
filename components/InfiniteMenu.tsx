'use client';

import React, { useRef } from 'react';
import { motion, useSpring, useScroll, useTransform, useVelocity, useAnimationFrame } from 'framer-motion';

// Custom wrap function to replace @motionone/utils
const wrap = (min: number, max: number, v: number) => {
    const rangeSize = max - min;
    return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

import ProjectCard from './ProjectCard';

interface Project {
    title: string;
    description: string;
    techStack: string[];
    liveUrl?: string;
    githubUrl?: string;
    image?: string;
    modelUrl?: string;
}

interface InfiniteMenuProps {
    items: Project[];
    baseVelocity?: number;
}

const ParallaxRow = ({ items, baseVelocity = 100 }: { items: Project[]; baseVelocity: number }) => {
    const baseX = useSpring(0, { stiffness: 300, damping: 30 });
    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);
    const smoothVelocity = useSpring(scrollVelocity, {
        stiffness: 400,
        damping: 50
    });
    const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
        clamp: false
    });

    /**
     * This is a magic number for the length of the list.
     * It's used to wrap the motion value so that the list loops.
     */
    const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

    const directionFactor = useRef<number>(1);
    useAnimationFrame((t, delta) => {
        let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

        /**
         * This is what changes the direction of the scroll based on
         * the scroll speed and direction.
         */
        if (velocityFactor.get() < 0) {
            directionFactor.current = -1;
        } else if (velocityFactor.get() > 0) {
            directionFactor.current = 1;
        }

        moveBy += directionFactor.current * moveBy * velocityFactor.get();

        baseX.set(baseX.get() + moveBy);
    });

    return (
        <div className="flex flex-nowrap whitespace-nowrap overflow-hidden py-8">
            <motion.div className="flex gap-8 px-4" style={{ x }}>
                {/* Render items multiple times for seamless looping */}
                {[...items, ...items, ...items, ...items].map((project, index) => (
                    <div key={index} className="w-[450px] shrink-0">
                        <ProjectCard {...project} />
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

const InfiniteMenu: React.FC<InfiniteMenuProps> = ({ items }) => {
    if (!items || items.length === 0) return null;

    // Split items into two rows for variety
    const midpoint = Math.ceil(items.length / 2);
    const row1 = items.slice(0, midpoint);
    const row2 = items.slice(midpoint);

    return (
        <div className="relative w-full overflow-hidden bg-transparent">
            {/* Top row - scrolls right */}
            <ParallaxRow items={items} baseVelocity={-2} />

            {/* Bottom row - scrolls left */}
            <ParallaxRow items={[...items].reverse()} baseVelocity={2} />

            {/* Gradient Overlays for smooth edges */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-20 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-20 pointer-events-none" />
        </div>
    );
};

export default InfiniteMenu;
