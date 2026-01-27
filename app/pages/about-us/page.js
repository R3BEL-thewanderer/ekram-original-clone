'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiHeart, FiStar, FiUsers, FiAward } from 'react-icons/fi';

export default function AboutUsPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-[#F8F6F1] to-[#EAE6DE]">
            {/* Hero Section */}
            <section className="relative py-20 overflow-hidden">
                <div className="absolute top-10 right-10 w-72 h-72 bg-[#5A7D5C]/5 rounded-full blur-3xl" />
                <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <span className="text-[#D4AF37] font-medium tracking-wider uppercase text-sm">Our Story</span>
                        <h1 className="font-serif text-5xl md:text-6xl font-bold text-[#333333] mt-4 mb-6">
                            About EKRAM Original
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Three generations of women weaving heritage into every stitch
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Image */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="relative h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl">
                                <Image
                                    src="https://placehold.co/600x800/5A7D5C/FFF?text=Founders"
                                    alt="EKRAM Founders"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {/* Floating badge */}
                            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center">
                                        <FiHeart className="text-[#D4AF37]" size={24} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-[#333333]">3 Generations</p>
                                        <p className="text-sm text-gray-500">of craftsmanship</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="space-y-8"
                        >
                            <div className="prose prose-lg text-gray-600 leading-relaxed space-y-6">
                                <p className="text-xl">
                                    <strong className="text-[#5A7D5C]">EKRAM ORIGINAL</strong> is more than just a clothing brand; it&apos;s a heartfelt legacy woven by three generations of women—a grandmother, mother, and granddaughter—each bringing their unique flair to the tapestry of fashion.
                                </p>
                                <p>
                                    Rooted in tradition yet embracing modernity, our brand celebrates the timeless bond of family and the artistry passed down through generations. Our signature offering—matching fabric earrings with every outfit—embodies our commitment to detail, ensuring that every ensemble tells a cohesive and captivating story.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { icon: FiUsers, value: '10K+', label: 'Happy Customers' },
                            { icon: FiStar, value: '4.9', label: 'Average Rating' },
                            { icon: FiHeart, value: '500+', label: 'Unique Designs' },
                            { icon: FiAward, value: '3', label: 'Generations' },
                        ].map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: idx * 0.1 }}
                                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center hover-lift-sm border border-white/50"
                            >
                                <stat.icon className="mx-auto text-[#5A7D5C] mb-3" size={28} />
                                <p className="text-3xl font-bold text-[#333333]">{stat.value}</p>
                                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-20 relative">
                <div className="absolute inset-0 bg-[#5A7D5C]/5" />
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center space-y-8"
                    >
                        <span className="text-[#D4AF37] font-medium tracking-wider uppercase text-sm">Our Purpose</span>
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#333333]">
                            Mission & Vision
                        </h2>

                        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-white/50 space-y-6 text-left">
                            <p className="text-lg text-gray-600 leading-relaxed">
                                At <strong className="text-[#5A7D5C]">EKRAM ORIGINAL</strong>, our mission is to democratize fashion by offering good-quality, affordable clothing that doesn&apos;t compromise on uniqueness or style.
                            </p>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                We envision a world where every woman, regardless of her background, can express herself confidently through thoughtfully designed outfits that reflect both heritage and contemporary trends.
                            </p>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                Our dedication to craftsmanship ensures that each piece is not only aesthetically pleasing but also durable and comfortable. By fostering a community that values authenticity and creativity, we aim to inspire women to embrace their individuality and carry forward the legacy of empowered femininity.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-[#D4AF37] font-medium tracking-wider uppercase text-sm">What We Stand For</span>
                        <h2 className="font-serif text-4xl font-bold text-[#333333] mt-4">Our Values</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Heritage',
                                desc: 'Every piece carries the wisdom and artistry of three generations',
                                icon: '🧵'
                            },
                            {
                                title: 'Quality',
                                desc: 'Premium fabrics and meticulous craftsmanship in every stitch',
                                icon: '✨'
                            },
                            {
                                title: 'Accessibility',
                                desc: 'Luxury fashion that doesn\'t compromise on affordability',
                                icon: '💎'
                            },
                        ].map((value, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: idx * 0.1 }}
                                className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 text-center hover-lift border border-white/50"
                            >
                                <span className="text-5xl block mb-4">{value.icon}</span>
                                <h3 className="font-serif text-2xl font-bold text-[#333333] mb-3">{value.title}</h3>
                                <p className="text-gray-600">{value.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
