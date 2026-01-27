'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiEye, FiHeart } from 'react-icons/fi';
import { useCurrencyStore } from '@/lib/store';

export default function ProductCard({ product }) {
    const { symbol, rate } = useCurrencyStore();

    return (
        <motion.div
            className="group relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
        >
            <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl bg-gray-100 relative shadow-md group-hover:shadow-xl transition-shadow duration-500">
                <Link href={`/products/${product.slug}`}>
                    <Image
                        src={product.images[0] || 'https://placehold.co/600x800'}
                        alt={product.name}
                        fill
                        className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                </Link>

                {/* Wishlist button */}
                <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#D4AF37] hover:text-white">
                    <FiHeart size={18} />
                </button>

                {/* Quick Actions */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                    <button className="flex-1 bg-white/95 backdrop-blur-sm py-3 px-4 rounded-xl shadow-lg font-medium text-sm text-[#333333] hover:bg-[#5A7D5C] hover:text-white transition-colors flex items-center justify-center gap-2">
                        <FiShoppingBag size={16} />
                        <span>Add to Cart</span>
                    </button>
                    <Link
                        href={`/products/${product.slug}`}
                        className="bg-white/95 backdrop-blur-sm py-3 px-4 rounded-xl shadow-lg hover:bg-[#D4AF37] hover:text-white transition-colors"
                    >
                        <FiEye size={18} />
                    </Link>
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isFeatured && (
                        <span className="bg-[#D4AF37] text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-md">
                            Featured
                        </span>
                    )}
                    {product.isNew && (
                        <span className="bg-[#5A7D5C] text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-md">
                            New
                        </span>
                    )}
                </div>
            </div>

            {/* Product info */}
            <div className="mt-5 space-y-2">
                <div className="flex justify-between items-start gap-2">
                    <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-[#333333] truncate group-hover:text-[#5A7D5C] transition-colors">
                            <Link href={`/products/${product.slug}`}>
                                {product.name}
                            </Link>
                        </h3>
                        <p className="text-sm text-gray-500 mt-0.5">{product.category}</p>
                    </div>
                    <p className="text-lg font-bold text-[#5A7D5C]">
                        {symbol}{(product.price * rate).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                    </p>
                </div>

                {/* Color Swatches */}
                {product.colors && product.colors.length > 0 && (
                    <div className="flex items-center gap-1.5 pt-1">
                        {product.colors.slice(0, 5).map((color, index) => (
                            <div
                                key={index}
                                className="w-5 h-5 rounded-full border-2 border-white shadow-md hover:scale-110 transition-transform cursor-pointer"
                                style={{ backgroundColor: color.hex }}
                                title={color.name}
                            />
                        ))}
                        {product.colors.length > 5 && (
                            <span className="text-xs text-gray-500 ml-1">
                                +{product.colors.length - 5}
                            </span>
                        )}
                    </div>
                )}
            </div>
        </motion.div>
    );
}
