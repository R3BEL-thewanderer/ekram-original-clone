import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import dbConnect from '@/lib/db';
import Product from '@/models/Product';

import CollectionCard from '@/components/CollectionCard';

async function getFeaturedProducts() {
    await dbConnect();
    try {
        const products = await Product.find({ isFeatured: true }).limit(8).lean();
        return JSON.parse(JSON.stringify(products));
    } catch (error) {
        console.error("Failed to fetch products:", error);
        return [];
    }
}

export default async function Home() {
    const featuredProducts = await getFeaturedProducts();

    return (
        <div className="space-y-24 pb-24">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] w-full bg-gradient-to-br from-[#EAE6DE] via-[#F3F0E9] to-[#F8F6F1] flex items-center justify-center overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-[#5A7D5C]/5 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />

                {/* Animated pattern overlay */}
                <div className="absolute inset-0 opacity-[0.03]" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23333333' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }} />

                <div className="relative z-10 text-center space-y-8 max-w-4xl px-6">
                    {/* Badge */}
                    <div className="fade-in inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-[#5A7D5C]/20">
                        <span className="w-2 h-2 bg-[#5A7D5C] rounded-full animate-pulse" />
                        <span className="text-sm font-medium text-[#5A7D5C]">Handcrafted with Love</span>
                    </div>

                    <h1 className="fade-in-delay-1 font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-[#333333] leading-[1.1] tracking-tight">
                        Heritage Woven in<br />
                        <span className="text-[#5A7D5C] relative">
                            Style
                            <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#D4AF37]/40" viewBox="0 0 200 10" preserveAspectRatio="none">
                                <path d="M0,5 Q50,0 100,5 T200,5" fill="none" stroke="currentColor" strokeWidth="3" />
                            </svg>
                        </span>
                    </h1>

                    <p className="fade-in-delay-2 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Discover the timeless bond of family and fashion. Handcrafted ethnic wear that celebrates the modern woman&apos;s grace.
                    </p>

                    <div className="fade-in-delay-3 flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                        <Link
                            href="/collections/all"
                            className="group relative inline-flex items-center gap-2 bg-[#5A7D5C] text-white px-8 py-4 rounded-full font-semibold text-lg overflow-hidden shadow-lg hover:shadow-xl hover-lift"
                        >
                            <span className="relative z-10">EXPLORE COLLECTION</span>
                            <svg className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                            <div className="absolute inset-0 bg-[#4a6b4c] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                        </Link>

                        <Link
                            href="/pages/about-us"
                            className="group inline-flex items-center gap-2 text-[#333333] font-medium hover:text-[#5A7D5C] transition-colors"
                        >
                            <span>Our Story</span>
                            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400">
                    <span className="text-xs uppercase tracking-widest">Scroll</span>
                    <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center pt-2">
                        <div className="w-1.5 h-3 bg-gray-400 rounded-full animate-bounce" />
                    </div>
                </div>
            </section>

            {/* Featured Collections */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 space-y-4">
                    <span className="text-[#D4AF37] font-medium tracking-wider uppercase text-sm">Curated for You</span>
                    <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#333333]">
                        Our Collections
                    </h2>
                    <p className="text-gray-500 max-w-xl mx-auto">
                        Explore our carefully curated collections, each piece telling a story of tradition and modern elegance.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            name: 'Kurti & Tops',
                            images: [
                                '/images/KURTI/INDRANI/INDRANI%20(BLUE)1.webp',
                                '/images/KURTI/INDRANI/INDRANI%20(LILAC)1.webp',
                                '/images/KURTI/INDRANI/INDRANI%20(MULTICOLOUR)1.webp'
                            ],
                            link: '/collections/kurti-tops'
                        },
                        {
                            name: 'Co-Ord Sets',
                            images: [
                                '/images/CO-ORD%20SETS/VARDHANA/VARDHANA%20(TURQUOISE%20BLUE)1.webp',
                                '/images/CO-ORD%20SETS/VARDHANA/VARDHANA%20(BROWN)1.webp',
                                '/images/CO-ORD%20SETS/JIVIDHA/JIVIDA%20(BUBLEGUM-PINK)1.webp'
                            ],
                            link: '/collections/co-ord-sets'
                        },
                        {
                            name: 'Boho Pants',
                            images: [
                                '/images/BOHO-PANTS/VIKROTI-%20BLACK%201.webp',
                                '/images/BOHO-PANTS/VIKROTI-%20BLUE%201.webp',
                                '/images/BOHO-PANTS/VIKROTI-%20NAVY%20BLUE%201.webp'
                            ],
                            link: '/collections/boho-pants'
                        },
                    ].map((collection, idx) => (
                        <CollectionCard key={idx} collection={collection} />
                    ))}
                </div>
            </section>

            {/* Best Sellers */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-12">
                    <div>
                        <span className="text-[#D4AF37] font-medium tracking-wider uppercase text-sm">Most Loved</span>
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#333333] mt-2">Best Sellers</h2>
                    </div>
                    <Link
                        href="/collections/all"
                        className="group inline-flex items-center gap-2 text-[#5A7D5C] font-semibold hover:text-[#D4AF37] transition-colors"
                    >
                        <span>View All Products</span>
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuredProducts.length > 0 ? featuredProducts.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    )) : (
                        <p className="col-span-4 text-center text-gray-500 py-12">No products found. Please seed the database.</p>
                    )}
                </div>
            </section>

            {/* Brand Story */}
            <section className="relative py-24 overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#F8F6F1] via-[#F3F0E9] to-[#F8F6F1]" />
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/3 h-96 bg-[#5A7D5C]/5 rounded-r-full blur-3xl" />
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-96 bg-[#D4AF37]/5 rounded-l-full blur-3xl" />

                <div className="relative max-w-4xl mx-auto px-6 text-center space-y-8">
                    <span className="text-[#D4AF37] font-medium tracking-wider uppercase text-sm">About Us</span>
                    <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#333333]">Our Legacy</h2>

                    <blockquote className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light italic">
                        &ldquo;EKRAM ORIGINAL is more than just a clothing brand; it&apos;s a heartfelt legacy woven by three generations of women who believe that fashion is an expression of love, culture, and timeless elegance.&rdquo;
                    </blockquote>

                    <Link
                        href="/pages/about-us"
                        className="group inline-flex items-center gap-3 bg-white px-8 py-4 rounded-full font-semibold text-[#333333] shadow-lg hover:shadow-xl hover-lift border border-[#5A7D5C]/10"
                    >
                        <span>DISCOVER OUR STORY</span>
                        <svg className="w-5 h-5 text-[#5A7D5C] group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </section>

            {/* Features/Trust Badges */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { icon: '🧵', title: 'Handcrafted', desc: 'Made with love' },
                        { icon: '🚚', title: 'Free Shipping', desc: 'On orders above ₹999' },
                        { icon: '↩️', title: 'Easy Returns', desc: '7-day return policy' },
                        { icon: '💯', title: 'Quality Assured', desc: 'Premium fabrics' },
                    ].map((feature, idx) => (
                        <div key={idx} className="group bg-white rounded-2xl p-6 text-center hover-lift-sm border border-gray-100">
                            <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">{feature.icon}</span>
                            <h3 className="font-semibold text-[#333333] mb-1">{feature.title}</h3>
                            <p className="text-sm text-gray-500">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
