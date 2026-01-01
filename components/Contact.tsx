'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Instagram, Send } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import Button from './Button';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitStatus('success');
            setFormData({ name: '', email: '', message: '' });

            setTimeout(() => {
                setSubmitStatus('idle');
            }, 3000);
        }, 1500);
    };

    const socialLinks = [
        { icon: Github, url: 'https://github.com/yourusername', label: 'GitHub' },
        { icon: Linkedin, url: 'https://linkedin.com/in/yourusername', label: 'LinkedIn' },
        { icon: Instagram, url: 'https://instagram.com/yourusername', label: 'Instagram' },
    ];

    return (
        <section id="contact" className="py-32 px-6 bg-transparent relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 right-0 w-96 h-96 bg-maroon-950 opacity-10 rounded-full blur-3xl"></div>

            <div className="container mx-auto max-w-5xl">
                <AnimatedSection animation="fadeIn">
                    <motion.h2
                        className="text-5xl md:text-6xl font-bold mb-6 text-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        Get In <span className="text-maroon-700">Touch</span>
                    </motion.h2>
                    <p className="text-xl text-gray-400 mb-16 text-center max-w-2xl mx-auto">
                        Have a project in mind or just want to chat? I&apos;d love to hear from you!
                    </p>
                </AnimatedSection>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <AnimatedSection animation="fadeInLeft">
                        <motion.form
                            onSubmit={handleSubmit}
                            className="space-y-6"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div>
                                <label htmlFor="name" className="block text-sm font-semibold mb-2 text-gray-300">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:outline-none focus:border-maroon-700 transition-colors text-white"
                                    placeholder="Your name"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold mb-2 text-gray-300">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:outline-none focus:border-maroon-700 transition-colors text-white"
                                    placeholder="your.email@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-semibold mb-2 text-gray-300">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={6}
                                    className="w-full px-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:outline-none focus:border-maroon-700 transition-colors text-white resize-none"
                                    placeholder="Your message..."
                                />
                            </div>

                            <Button
                                type="submit"
                                variant="primary"
                                disabled={isSubmitting}
                                className="w-full flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? (
                                    <>
                                        <motion.div
                                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                        />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-5 h-5" />
                                        Send Message
                                    </>
                                )}
                            </Button>

                            {submitStatus === 'success' && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-4 bg-green-900/20 border border-green-700 rounded-lg text-green-400 text-center"
                                >
                                    Message sent successfully! I&apos;ll get back to you soon.
                                </motion.div>
                            )}
                        </motion.form>
                    </AnimatedSection>

                    {/* Contact Info */}
                    <AnimatedSection animation="fadeInRight">
                        <div className="space-y-8">
                            <motion.div
                                className="glass rounded-2xl p-8"
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="p-3 bg-maroon-900 rounded-lg">
                                        <Mail className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-white">Email</h3>
                                        <p className="text-gray-400">your.email@example.com</p>
                                    </div>
                                </div>

                                <p className="text-gray-300 leading-relaxed">
                                    Feel free to reach out anytime. I typically respond within 24 hours.
                                </p>
                            </motion.div>

                            {/* Social Links */}
                            <div>
                                <h3 className="text-2xl font-bold mb-6 text-white">Connect With Me</h3>
                                <div className="flex gap-4">
                                    {socialLinks.map((social, index) => (
                                        <motion.a
                                            key={index}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-4 glass rounded-lg hover:bg-maroon-950/30 transition-all duration-300"
                                            whileHover={{ scale: 1.1, y: -5 }}
                                            whileTap={{ scale: 0.95 }}
                                            aria-label={social.label}
                                        >
                                            <social.icon className="w-6 h-6 text-maroon-700" />
                                        </motion.a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
};

export default Contact;
