'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Send } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import Button from './Button';

const RecommendationForm: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        relationship: '',
        recommendation: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
            setFormData({ name: '', email: '', relationship: '', recommendation: '' });

            setTimeout(() => {
                setSubmitStatus('idle');
            }, 3000);
        }, 1500);
    };

    return (
        <section id="recommendations" className="py-32 px-6 bg-gradient-to-b from-transparent via-maroon-950/10 to-transparent">
            <div className="container mx-auto max-w-4xl">
                <AnimatedSection animation="fadeIn">
                    <motion.div
                        className="text-center mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex justify-center mb-6">
                            <div className="p-4 bg-maroon-900/20 rounded-full">
                                <Star className="w-12 h-12 text-maroon-700" />
                            </div>
                        </div>
                        <h2 className="text-5xl md:text-6xl font-bold mb-6">
                            Leave a <span className="text-maroon-700">Recommendation</span>
                        </h2>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            Worked with me? I&apos;d love to hear your feedback and showcase our collaboration!
                        </p>
                    </motion.div>
                </AnimatedSection>

                <AnimatedSection animation="fadeInScale">
                    <motion.div
                        className="glass rounded-2xl p-8 md:p-12"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="rec-name" className="block text-sm font-semibold mb-2 text-gray-300">
                                        Your Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="rec-name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:outline-none focus:border-maroon-700 transition-colors text-white"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="rec-email" className="block text-sm font-semibold mb-2 text-gray-300">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        id="rec-email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:outline-none focus:border-maroon-700 transition-colors text-white"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="relationship" className="block text-sm font-semibold mb-2 text-gray-300">
                                    Professional Relationship *
                                </label>
                                <select
                                    id="relationship"
                                    name="relationship"
                                    value={formData.relationship}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:outline-none focus:border-maroon-700 transition-colors text-white"
                                >
                                    <option value="">Select relationship</option>
                                    <option value="colleague">Colleague</option>
                                    <option value="manager">Manager</option>
                                    <option value="client">Client</option>
                                    <option value="mentor">Mentor</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="recommendation" className="block text-sm font-semibold mb-2 text-gray-300">
                                    Your Recommendation *
                                </label>
                                <textarea
                                    id="recommendation"
                                    name="recommendation"
                                    value={formData.recommendation}
                                    onChange={handleChange}
                                    required
                                    rows={8}
                                    className="w-full px-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:outline-none focus:border-maroon-700 transition-colors text-white resize-none"
                                    placeholder="Share your experience working with me..."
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
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-5 h-5" />
                                        Submit Recommendation
                                    </>
                                )}
                            </Button>

                            {submitStatus === 'success' && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-4 bg-green-900/20 border border-green-700 rounded-lg text-green-400 text-center"
                                >
                                    Thank you for your recommendation! I truly appreciate your feedback.
                                </motion.div>
                            )}
                        </form>
                    </motion.div>
                </AnimatedSection>
            </div>
        </section>
    );
};

export default RecommendationForm;
