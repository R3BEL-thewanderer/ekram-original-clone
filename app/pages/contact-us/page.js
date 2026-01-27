'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend, FiUser, FiMessageSquare } from 'react-icons/fi';

export default function ContactUsPage() {
    const { register, handleSubmit, reset } = useForm();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const onSubmit = async (data) => {
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setSuccess(true);
        setLoading(false);
        setTimeout(() => {
            reset();
            setSuccess(false);
        }, 3000);
    };

    const contactInfo = [
        { icon: FiMail, title: 'Email', value: 'support@ekramoriginal.com', href: 'mailto:support@ekramoriginal.com' },
        { icon: FiPhone, title: 'Phone', value: '+91 9090131513', href: 'tel:9090131513' },
        { icon: FiMapPin, title: 'Address', value: 'G-1 104/105 Bhoomi Park Phase 2, Malad (West), Mumbai 400095', href: '#' },
        { icon: FiClock, title: 'Availability', value: '24/7 - We respond within 24-48 hours', href: '#' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#F8F6F1] via-[#F3F0E9] to-[#EAE6DE] py-20 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-[#5A7D5C]/5 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-[#D4AF37] font-medium tracking-wider uppercase text-sm">Get in Touch</span>
                    <h1 className="font-serif text-5xl md:text-6xl font-bold text-[#333333] mt-4 mb-6">
                        Contact Us
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Have questions about our products or your order? We&apos;d love to hear from you!
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 md:p-10 shadow-2xl border border-white/50">
                            <h2 className="font-serif text-2xl font-bold text-[#333333] mb-6">Send us a Message</h2>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Your Name</label>
                                        <div className="relative">
                                            <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <input
                                                {...register('name', { required: true })}
                                                className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all bg-gray-50/50"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Email Address</label>
                                        <div className="relative">
                                            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <input
                                                {...register('email', { required: true })}
                                                type="email"
                                                className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all bg-gray-50/50"
                                                placeholder="you@example.com"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Subject</label>
                                    <input
                                        {...register('subject', { required: true })}
                                        className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all bg-gray-50/50"
                                        placeholder="How can we help you?"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Message</label>
                                    <div className="relative">
                                        <FiMessageSquare className="absolute left-4 top-4 text-gray-400" size={18} />
                                        <textarea
                                            {...register('message', { required: true })}
                                            rows={5}
                                            className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all bg-gray-50/50 resize-none"
                                            placeholder="Tell us more about your inquiry..."
                                        />
                                    </div>
                                </div>

                                {success && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="bg-green-50 text-green-600 p-4 rounded-xl text-center border border-green-100"
                                    >
                                        ✓ Message sent successfully! We&apos;ll get back to you soon.
                                    </motion.div>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-gradient-to-r from-[#5A7D5C] to-[#4a6b4c] text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-[#5A7D5C]/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-50 disabled:transform-none"
                                >
                                    {loading ? (
                                        <span>Sending...</span>
                                    ) : (
                                        <>
                                            <FiSend size={18} />
                                            <span>Send Message</span>
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </motion.div>

                    {/* Contact Info Cards */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="space-y-6"
                    >
                        {contactInfo.map((info, idx) => (
                            <motion.a
                                key={idx}
                                href={info.href}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.4 + idx * 0.1 }}
                                className="flex items-start gap-5 bg-white/80 backdrop-blur-sm rounded-2xl p-6 hover-lift-sm border border-white/50 group"
                            >
                                <div className="w-14 h-14 bg-[#5A7D5C]/10 rounded-xl flex items-center justify-center group-hover:bg-[#5A7D5C] transition-colors">
                                    <info.icon className="text-[#5A7D5C] group-hover:text-white transition-colors" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#333333] mb-1">{info.title}</h3>
                                    <p className="text-gray-600">{info.value}</p>
                                </div>
                            </motion.a>
                        ))}

                        {/* Quick Links */}
                        <div className="bg-gradient-to-br from-[#5A7D5C] to-[#4a6b4c] rounded-2xl p-6 text-white">
                            <h3 className="font-bold text-lg mb-3">Quick Links</h3>
                            <ul className="space-y-2 text-white/90">
                                <li>
                                    <a href="/pages/track-order" className="hover:text-white hover:underline transition-colors">
                                        → Track your order
                                    </a>
                                </li>
                                <li>
                                    <a href="/pages/shipping-returns" className="hover:text-white hover:underline transition-colors">
                                        → Shipping & Returns
                                    </a>
                                </li>
                                <li>
                                    <a href="/collections/all" className="hover:text-white hover:underline transition-colors">
                                        → Browse collections
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
