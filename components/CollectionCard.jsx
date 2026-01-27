'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function CollectionCard({ collection }) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % collection.images.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [collection.images.length]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <Link
                href={collection.link}
                className="group relative h-[520px] overflow-hidden rounded-2xl block shadow-lg hover:shadow-2xl transition-shadow duration-500"
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentImageIndex}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.2 }}
                        className="absolute inset-0"
                    >
                        <Image
                            src={collection.images[currentImageIndex]}
                            alt={collection.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                    </motion.div>
                </AnimatePresence>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-all duration-500 z-10" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                    <div className="transform group-hover:-translate-y-2 transition-transform duration-300">
                        <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-3">
                            {collection.name}
                        </h3>
                        <div className="flex items-center gap-2 text-white/90 font-medium">
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                Explore Collection
                            </span>
                            <svg
                                className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Image indicators */}
                <div className="absolute bottom-4 right-4 flex gap-1.5 z-20">
                    {collection.images.map((_, idx) => (
                        <div
                            key={idx}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentImageIndex
                                    ? 'bg-white w-6'
                                    : 'bg-white/50'
                                }`}
                        />
                    ))}
                </div>
            </Link>
        </motion.div>
    );
}
