'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code, Coffee, Briefcase, Users } from 'lucide-react';

interface Stat {
    icon: React.ElementType;
    value: number;
    label: string;
    suffix?: string;
}

const stats: Stat[] = [
    { icon: Briefcase, value: 50, label: 'Projects Completed', suffix: '+' },
    { icon: Code, value: 100000, label: 'Lines of Code', suffix: '+' },
    { icon: Users, value: 30, label: 'Happy Clients', suffix: '+' },
    { icon: Coffee, value: 1000, label: 'Cups of Coffee', suffix: '+' },
];

const Counter: React.FC<{ value: number; suffix?: string }> = ({ value, suffix = '' }) => {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;

        let start = 0;
        const duration = 2000;
        const increment = value / (duration / 16);

        const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
                setCount(value);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    }, [isInView, value]);

    return (
        <span ref={ref}>
            {count.toLocaleString()}
            {suffix}
        </span>
    );
};

const StatsCounter: React.FC = () => {
    return (
        <section className="py-20 px-6 bg-transparent">
            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            className="glass rounded-2xl p-6 text-center hover:bg-maroon-950/20 transition-all duration-300"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                        >
                            <div className="flex justify-center mb-4">
                                <div className="p-3 bg-maroon-900 rounded-lg">
                                    <stat.icon className="w-8 h-8 text-white" />
                                </div>
                            </div>
                            <div className="text-4xl font-bold text-white mb-2">
                                <Counter value={stat.value} suffix={stat.suffix} />
                            </div>
                            <div className="text-gray-400 text-sm">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsCounter;
