'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

type ButtonVariant = 'primary' | 'secondary' | 'outline';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
    children: React.ReactNode;
    variant?: ButtonVariant;
    href?: string;
}

const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    href,
    className = '',
    ...props
}) => {
    const baseStyles = 'px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 cursor-pointer inline-block text-center';

    const variants = {
        primary: 'bg-maroon-900 hover:bg-maroon-600 text-black border-2 border-maroon-900 hover:border-maroon-600 font-bold',
        secondary: 'bg-white hover:bg-gray-100 text-black border-2 border-white',
        outline: 'bg-transparent hover:bg-maroon-900 hover:text-black text-white border-2 border-maroon-900',
    };

    const Component = href ? motion.a : motion.button;
    const additionalProps = href ? { href } : {};

    return (
        <Component
            className={`${baseStyles} ${variants[variant]} ${className}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            {...additionalProps}
            {...(props as any)}
        >
            {children}
        </Component>
    );
};

export default Button;
