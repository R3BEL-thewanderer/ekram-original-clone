'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPackage, FiSearch, FiTruck, FiCheck, FiClock, FiMapPin, FiPhone, FiMail, FiArrowLeft, FiStar } from 'react-icons/fi';

export default function TrackOrderPage() {
    const [orderId, setOrderId] = useState('');
    const [order, setOrder] = useState(null);
    const [userOrders, setUserOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [user, setUser] = useState(null);
    const { data: session } = useSession();

    useEffect(() => {
        // Check NextAuth session first
        if (session?.user) {
            const userData = {
                id: session.user.id,
                firstName: session.user.firstName || session.user.name?.split(' ')[0] || 'User',
                lastName: session.user.lastName || session.user.name?.split(' ').slice(1).join(' ') || '',
            };
            setUser(userData);
            fetchUserOrders(userData.id);
            return;
        }

        // Check localStorage
        const userData = localStorage.getItem('user');
        if (userData) {
            try {
                const parsedUser = JSON.parse(userData);
                setUser(parsedUser);
                fetchUserOrders(parsedUser.id);
            } catch (e) {
                console.error('Failed to parse user data');
            }
        }
    }, [session]);

    const fetchUserOrders = async (userId) => {
        try {
            const res = await fetch(`/api/users/orders?userId=${userId}`);
            if (res.ok) {
                const data = await res.json();
                setUserOrders(data);
            }
        } catch (err) {
            console.error('Failed to fetch user orders:', err);
        }
    };

    const handleTrack = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setOrder(null);

        try {
            const res = await fetch(`/api/orders/track?orderId=${orderId}`);
            if (!res.ok) {
                throw new Error('Order not found');
            }
            const data = await res.json();
            setOrder(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const viewOrder = (orderData) => {
        setOrder(orderData);
        setOrderId(orderData.orderId);
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Delivered': return <FiCheck className="text-green-500" size={20} />;
            case 'Shipped': return <FiTruck className="text-blue-500" size={20} />;
            case 'Out for Delivery': return <FiMapPin className="text-purple-500" size={20} />;
            default: return <FiClock className="text-amber-500" size={20} />;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered': return 'bg-green-100 text-green-700 border-green-200';
            case 'Shipped': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'Out for Delivery': return 'bg-purple-100 text-purple-700 border-purple-200';
            case 'Cancelled': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-amber-100 text-amber-700 border-amber-200';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#F8F6F1] via-[#F3F0E9] to-[#EAE6DE] py-16 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-[#5A7D5C]/5 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />

            <div className="max-w-5xl mx-auto px-4 relative">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-[#5A7D5C]/20 mb-6">
                        <FiTruck className="text-[#5A7D5C]" size={18} />
                        <span className="text-sm font-medium text-[#5A7D5C]">Real-Time Tracking</span>
                    </div>
                    <h1 className="font-serif text-5xl font-bold text-[#333333] mb-4">Track Your Order</h1>
                    <p className="text-gray-600 text-lg max-w-xl mx-auto">
                        Enter your tracking number to monitor your delivery status in real-time
                    </p>
                </motion.div>

                {/* Tracking Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="max-w-xl mx-auto mb-12"
                >
                    <form onSubmit={handleTrack} className="relative">
                        <div className="relative">
                            <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={22} />
                            <input
                                type="text"
                                value={orderId}
                                onChange={(e) => setOrderId(e.target.value)}
                                placeholder="Enter Order ID or Tracking Number"
                                className="w-full pl-14 pr-32 py-5 text-lg border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#5A7D5C] focus:ring-2 focus:ring-[#5A7D5C]/20 transition-all bg-white shadow-lg"
                                required
                            />
                            <button
                                type="submit"
                                disabled={loading}
                                className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-[#5A7D5C] to-[#4a6b4c] text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                            >
                                {loading ? 'Tracking...' : 'Track'}
                            </button>
                        </div>
                    </form>
                </motion.div>

                {/* Error Message */}
                <AnimatePresence>
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="max-w-xl mx-auto mb-8 bg-red-50 text-red-600 p-4 rounded-xl text-center border border-red-100"
                        >
                            {error}. Please check your order ID and try again.
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Help Info */}
                {!order && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="max-w-xl mx-auto mb-12"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-white/50">
                                <h3 className="font-bold text-[#333333] mb-2 flex items-center gap-2">
                                    <FiClock className="text-[#5A7D5C]" />
                                    Delivery Timeline
                                </h3>
                                <ul className="text-sm text-gray-600 space-y-1">
                                    <li>• India: 7-10 business days</li>
                                    <li>• International: 15-20 business days</li>
                                </ul>
                            </div>
                            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-white/50">
                                <h3 className="font-bold text-[#333333] mb-2 flex items-center gap-2">
                                    <FiPhone className="text-[#5A7D5C]" />
                                    Need Help?
                                </h3>
                                <p className="text-sm text-gray-600">
                                    <a href="mailto:contact@ekramoriginal.com" className="text-[#5A7D5C] hover:underline">contact@ekramoriginal.com</a>
                                    <br />
                                    <a href="tel:9090131513" className="text-[#5A7D5C] hover:underline">+91 9090131513</a>
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* User's Orders */}
                {user && userOrders.length > 0 && !order && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="mb-12"
                    >
                        <h2 className="font-serif text-2xl font-bold text-[#333333] mb-6 text-center">My Orders</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {userOrders.map((userOrder, idx) => (
                                <motion.div
                                    key={userOrder._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * idx }}
                                    className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 hover-lift-sm cursor-pointer group"
                                    onClick={() => viewOrder(userOrder)}
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <p className="font-bold text-lg text-[#333333] group-hover:text-[#5A7D5C] transition-colors">
                                                Order #{userOrder.orderId}
                                            </p>
                                            <p className="text-sm text-gray-500">{new Date(userOrder.createdAt).toLocaleDateString()}</p>
                                        </div>
                                        <span className={`px-3 py-1.5 rounded-full text-xs font-bold border ${getStatusColor(userOrder.status)}`}>
                                            {userOrder.status}
                                        </span>
                                    </div>
                                    <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                                        <p className="text-gray-600">
                                            {userOrder.items?.length || 0} item(s) • <span className="font-semibold text-[#333333]">₹{userOrder.total?.toLocaleString('en-IN')}</span>
                                        </p>
                                        <span className="text-[#5A7D5C] text-sm font-bold group-hover:underline">
                                            View Details →
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Order Details */}
                <AnimatePresence>
                    {order && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50"
                        >
                            {/* Order Header */}
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-6 border-b border-gray-100">
                                <div>
                                    <h2 className="text-2xl font-bold text-[#333333]">Order #{order.orderId}</h2>
                                    <p className="text-gray-500">Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    {getStatusIcon(order.status)}
                                    <div className="text-right">
                                        <p className="text-lg font-bold text-[#5A7D5C]">{order.status}</p>
                                        <p className="text-sm text-gray-500">Est. {new Date(order.estimatedDelivery).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Timeline */}
                            <div className="mb-10">
                                <h3 className="font-bold text-[#333333] mb-6">Order Progress</h3>
                                <div className="relative">
                                    <div className="flex justify-between relative z-10">
                                        {['Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'].map((step, idx) => {
                                            const currentStepIdx = ['Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'].indexOf(order.status);
                                            const isCompleted = idx <= currentStepIdx;
                                            const isCurrent = idx === currentStepIdx;

                                            return (
                                                <div key={step} className="flex flex-col items-center w-1/5">
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold mb-3 transition-all ${isCompleted
                                                            ? 'bg-[#5A7D5C] text-white shadow-lg'
                                                            : 'bg-gray-100 text-gray-400'
                                                        } ${isCurrent ? 'ring-4 ring-[#5A7D5C]/20' : ''}`}>
                                                        {isCompleted ? <FiCheck size={18} /> : idx + 1}
                                                    </div>
                                                    <span className={`text-xs text-center font-medium ${isCompleted ? 'text-[#333333]' : 'text-gray-400'}`}>
                                                        {step}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                    <div className="absolute top-5 left-[10%] w-[80%] h-1 bg-gray-100 rounded-full -z-0">
                                        <motion.div
                                            className="h-full bg-[#5A7D5C] rounded-full"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(['Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'].indexOf(order.status) / 4) * 100}%` }}
                                            transition={{ duration: 0.8, ease: 'easeOut' }}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Items */}
                            <div className="mb-6">
                                <h3 className="font-bold text-[#333333] mb-4">Order Items</h3>
                                <div className="space-y-3">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                                                    <FiPackage className="text-gray-400" size={20} />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-[#333333]">{item.name}</p>
                                                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                                </div>
                                            </div>
                                            <p className="font-semibold text-[#333333]">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between items-center">
                                    <span className="font-bold text-lg text-[#333333]">Total</span>
                                    <span className="font-bold text-xl text-[#5A7D5C]">₹{order.total.toLocaleString('en-IN')}</span>
                                </div>
                            </div>

                            {/* Review Button for Delivered */}
                            {order.status === 'Delivered' && user && (
                                <div className="border-t border-gray-100 pt-6 mt-6">
                                    <div className="bg-[#D4AF37]/10 rounded-2xl p-6">
                                        <div className="flex items-center gap-3 mb-3">
                                            <FiStar className="text-[#D4AF37]" size={24} />
                                            <h3 className="font-bold text-[#333333]">Rate Your Experience</h3>
                                        </div>
                                        <p className="text-gray-600 mb-4">Help other customers by sharing your thoughts on your purchase.</p>
                                        <div className="space-y-2">
                                            {order.items.map((item, idx) => (
                                                <ReviewButton
                                                    key={idx}
                                                    productName={item.name}
                                                    productId={item._id || item.id}
                                                    orderId={order._id}
                                                    userId={user.id}
                                                    userName={`${user.firstName} ${user.lastName}`}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Back Button */}
                            {user && (
                                <button
                                    onClick={() => setOrder(null)}
                                    className="mt-6 flex items-center gap-2 text-[#5A7D5C] font-semibold hover:underline"
                                >
                                    <FiArrowLeft size={18} />
                                    Back to My Orders
                                </button>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

// Review Button Component
function ReviewButton({ productName, productId, orderId, userId, userName }) {
    const [showModal, setShowModal] = useState(false);
    const [rating, setRating] = useState(5);
    const [title, setTitle] = useState('');
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [hasReviewed, setHasReviewed] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/reviews', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    productId,
                    userId,
                    orderId,
                    userName,
                    rating,
                    title,
                    comment
                }),
            });

            const data = await res.json();

            if (res.ok) {
                setSuccess(true);
                setHasReviewed(true);
                setTimeout(() => {
                    setShowModal(false);
                    setSuccess(false);
                }, 2000);
            } else {
                setError(data.error || 'Failed to submit review');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (hasReviewed) {
        return (
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-200">
                <span className="text-sm text-green-700 flex items-center gap-2">
                    <FiCheck size={16} />
                    Review submitted for {productName}
                </span>
            </div>
        );
    }

    return (
        <>
            <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100">
                <span className="font-medium text-[#333333]">{productName}</span>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-[#5A7D5C] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#4a6b4c] transition-colors"
                >
                    Write Review
                </button>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {showModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                        onClick={() => setShowModal(false)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl"
                            onClick={e => e.stopPropagation()}
                        >
                            <h2 className="font-serif text-2xl font-bold text-[#333333] mb-2">Write a Review</h2>
                            <p className="text-gray-500 mb-6">for {productName}</p>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-3">Rating</label>
                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => setRating(star)}
                                                className={`text-4xl transition-transform hover:scale-110 ${star <= rating ? 'text-[#D4AF37]' : 'text-gray-200'}`}
                                            >
                                                ★
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                                    <input
                                        type="text"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        className="w-full p-3.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#5A7D5C] focus:ring-2 focus:ring-[#5A7D5C]/20"
                                        placeholder="Sum up your experience"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Review</label>
                                    <textarea
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                        className="w-full p-3.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#5A7D5C] focus:ring-2 focus:ring-[#5A7D5C]/20 resize-none"
                                        rows="4"
                                        placeholder="Tell us about this product"
                                        required
                                    />
                                </div>

                                {error && (
                                    <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm">{error}</div>
                                )}
                                {success && (
                                    <div className="bg-green-50 text-green-600 p-3 rounded-xl text-sm">Review submitted!</div>
                                )}

                                <div className="flex gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => setShowModal(false)}
                                        className="flex-1 px-4 py-3.5 border border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                                        disabled={loading}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 px-4 py-3.5 bg-gradient-to-r from-[#5A7D5C] to-[#4a6b4c] text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                                        disabled={loading}
                                    >
                                        {loading ? 'Submitting...' : 'Submit Review'}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
