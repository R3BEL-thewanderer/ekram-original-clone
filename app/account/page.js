'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiEye, FiEyeOff, FiUser, FiPackage, FiMapPin, FiLogOut, FiShoppingBag, FiMail, FiLock } from 'react-icons/fi';

export default function AccountPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [user, setUser] = useState(null);
    const [mounted, setMounted] = useState(false);
    const router = useRouter();
    const { data: session, status } = useSession();

    useEffect(() => {
        setMounted(true);

        if (session?.user) {
            setUser({
                id: session.user.id,
                email: session.user.email,
                firstName: session.user.firstName || session.user.name?.split(' ')[0] || 'User',
                lastName: session.user.lastName || session.user.name?.split(' ').slice(1).join(' ') || '',
                image: session.user.image,
                provider: 'google'
            });
            return;
        }

        const userData = localStorage.getItem('user');
        if (userData) {
            try {
                setUser(JSON.parse(userData));
            } catch (e) {
                console.error('Failed to parse user data');
            }
        }
    }, [session]);

    if (!mounted || status === 'loading') {
        return (
            <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-[#F8F6F1] to-[#EAE6DE]">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#5A7D5C]"></div>
            </div>
        );
    }

    if (user) {
        return <AccountDashboard user={user} isGoogleUser={user.provider === 'google'} />;
    }

    return (
        <div className="min-h-[85vh] flex items-center justify-center py-16 px-4 bg-gradient-to-br from-[#F8F6F1] via-[#F3F0E9] to-[#EAE6DE] relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-[#5A7D5C]/5 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 w-full max-w-md"
            >
                {/* Card */}
                <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/50">
                    {/* Header */}
                    <div className="p-8 pb-6 text-center">
                        <h1 className="font-serif text-3xl font-bold text-[#333333] mb-2">
                            {isLogin ? 'Welcome Back' : 'Create Account'}
                        </h1>
                        <p className="text-gray-500 text-sm">
                            {isLogin ? 'Sign in to access your account' : 'Join the EKRAM family today'}
                        </p>
                    </div>

                    {/* Tab Toggle */}
                    <div className="px-8">
                        <div className="flex bg-gray-100 rounded-xl p-1">
                            <button
                                onClick={() => setIsLogin(true)}
                                className={`flex-1 py-3 rounded-lg font-semibold text-sm transition-all duration-300 ${isLogin
                                        ? 'bg-white text-[#333333] shadow-md'
                                        : 'text-gray-500 hover:text-[#333333]'
                                    }`}
                            >
                                Sign In
                            </button>
                            <button
                                onClick={() => setIsLogin(false)}
                                className={`flex-1 py-3 rounded-lg font-semibold text-sm transition-all duration-300 ${!isLogin
                                        ? 'bg-white text-[#333333] shadow-md'
                                        : 'text-gray-500 hover:text-[#333333]'
                                    }`}
                            >
                                Sign Up
                            </button>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="p-8 pt-6">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={isLogin ? 'login' : 'signup'}
                                initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                {isLogin ? <LoginForm /> : <SignupForm />}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

function AccountDashboard({ user, isGoogleUser = false }) {
    const router = useRouter();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await fetch(`/api/users/orders?userId=${user.id}`);
            if (res.ok) {
                const data = await res.json();
                setOrders(data);
            }
        } catch (err) {
            console.error('Failed to fetch orders:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        if (isGoogleUser) {
            const { signOut } = await import('next-auth/react');
            await signOut({ redirect: false });
            window.location.href = '/';
        } else {
            localStorage.removeItem('user');
            localStorage.removeItem('isAdmin');
            window.dispatchEvent(new Event('storage'));
            router.push('/');
        }
    };

    return (
        <div className="min-h-[80vh] py-12 px-4 bg-gradient-to-br from-[#F8F6F1] to-[#EAE6DE]">
            <div className="max-w-6xl mx-auto">
                {/* Header Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl p-8 mb-8 border border-white/50"
                >
                    <div className="flex justify-between items-start">
                        <div className="flex items-center gap-4">
                            {user.image ? (
                                <img src={user.image} alt={user.firstName} className="w-16 h-16 rounded-full border-2 border-[#5A7D5C]" />
                            ) : (
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#5A7D5C] to-[#4a6b4c] flex items-center justify-center">
                                    <FiUser size={28} className="text-white" />
                                </div>
                            )}
                            <div>
                                <h1 className="font-serif text-3xl font-bold text-[#333333]">
                                    Welcome back, {user.firstName}!
                                </h1>
                                <p className="text-gray-500 mt-1">{user.email}</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors px-4 py-2 rounded-xl hover:bg-red-50"
                        >
                            <FiLogOut size={18} />
                            <span className="text-sm font-medium">Logout</span>
                        </button>
                    </div>
                </motion.div>

                {/* Orders Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl p-8 border border-white/50"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-[#5A7D5C]/10 flex items-center justify-center">
                            <FiPackage className="text-[#5A7D5C]" size={20} />
                        </div>
                        <h2 className="font-serif text-2xl font-bold text-[#333333]">Your Orders</h2>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-12">
                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#5A7D5C]"></div>
                        </div>
                    ) : orders.length > 0 ? (
                        <div className="space-y-4">
                            {orders.map((order) => (
                                <div key={order._id} className="border border-gray-100 rounded-2xl p-5 hover:shadow-lg transition-shadow bg-white">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-sm text-gray-500">Order #{order._id.slice(-8).toUpperCase()}</p>
                                            <p className="font-semibold text-[#333333] mt-1">₹{order.total?.toLocaleString()}</p>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                                                order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                                                    'bg-amber-100 text-amber-700'
                                            }`}>
                                            {order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <FiShoppingBag className="text-gray-400" size={32} />
                            </div>
                            <p className="text-gray-500 mb-6">No orders yet</p>
                            <Link
                                href="/collections/all"
                                className="inline-flex items-center gap-2 bg-[#5A7D5C] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#4a6b4c] transition-colors hover-lift-sm"
                            >
                                <FiShoppingBag size={18} />
                                Start Shopping
                            </Link>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}

function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const router = useRouter();

    const handleGoogleSignIn = async () => {
        setGoogleLoading(true);
        setError('');
        try {
            const { signIn } = await import('next-auth/react');
            await signIn('google', { callbackUrl: '/account' });
        } catch (err) {
            setError('Failed to sign in with Google. Please try again.');
            setGoogleLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (res.ok) {
                if (data.isAdmin) {
                    localStorage.setItem('isAdmin', 'true');
                    window.dispatchEvent(new Event('storage'));
                    router.push('/admin/orders');
                } else {
                    localStorage.setItem('user', JSON.stringify(data.user));
                    window.dispatchEvent(new Event('storage'));
                    window.location.reload();
                }
            } else {
                setError(data.error || 'Invalid email or password');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Email Address</label>
                <div className="relative">
                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all bg-gray-50/50"
                        placeholder="Enter your email"
                        required
                    />
                </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
                <div className="flex justify-between items-center">
                    <label className="block text-sm font-medium text-gray-700">Password</label>
                    <a href="#" className="text-xs text-[#5A7D5C] hover:text-[#D4AF37] transition-colors font-medium">Forgot Password?</a>
                </div>
                <div className="relative">
                    <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-11 pr-12 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all bg-gray-50/50"
                        placeholder="Enter your password"
                        required
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#5A7D5C] transition-colors"
                    >
                        {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                    </button>
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 text-red-600 text-sm p-4 rounded-xl text-center border border-red-100"
                >
                    {error}
                </motion.div>
            )}

            {/* Divider */}
            <div className="relative py-2">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                    <span className="px-4 bg-white text-gray-400 uppercase tracking-wider">or continue with</span>
                </div>
            </div>

            {/* Google Sign In Button - Now below form fields */}
            <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={googleLoading}
                className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-200 text-gray-700 py-3.5 px-4 rounded-xl font-medium hover:bg-gray-50 hover:border-gray-300 hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                {googleLoading ? 'Signing in...' : 'Continue with Google'}
            </button>

            {/* Submit Button */}
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#5A7D5C] to-[#4a6b4c] text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-[#5A7D5C]/25 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
                {loading ? 'Signing in...' : 'Sign In'}
            </button>
        </form>
    );
}

function SignupForm() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const router = useRouter();

    const handleGoogleSignIn = async () => {
        setGoogleLoading(true);
        setError('');
        try {
            const { signIn } = await import('next-auth/react');
            await signIn('google', { callbackUrl: '/account' });
        } catch (err) {
            setError('Failed to sign up with Google. Please try again.');
            setGoogleLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ firstName, lastName, email, password }),
            });

            const data = await res.json();

            if (res.ok) {
                setSuccess('Account created successfully! Redirecting...');
                setTimeout(() => {
                    window.location.reload();
                }, 1500);
            } else {
                setError(data.error || 'Registration failed. Please try again.');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Inputs */}
            <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">First Name</label>
                    <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all bg-gray-50/50"
                        placeholder="First"
                        required
                    />
                </div>
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Last Name</label>
                    <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all bg-gray-50/50"
                        placeholder="Last"
                        required
                    />
                </div>
            </div>

            {/* Email Input */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Email Address</label>
                <div className="relative">
                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all bg-gray-50/50"
                        placeholder="Enter your email"
                        required
                    />
                </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <div className="relative">
                    <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-11 pr-12 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all bg-gray-50/50"
                        placeholder="Create a password"
                        required
                        minLength={6}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#5A7D5C] transition-colors"
                    >
                        {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                    </button>
                </div>
                <p className="text-xs text-gray-400">Minimum 6 characters</p>
            </div>

            {/* Error/Success Messages */}
            {error && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 text-red-600 text-sm p-4 rounded-xl text-center border border-red-100"
                >
                    {error}
                </motion.div>
            )}
            {success && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 text-green-600 text-sm p-4 rounded-xl text-center border border-green-100"
                >
                    {success}
                </motion.div>
            )}

            {/* Divider */}
            <div className="relative py-1">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                    <span className="px-4 bg-white text-gray-400 uppercase tracking-wider">or continue with</span>
                </div>
            </div>

            {/* Google Sign Up Button - Now below form fields */}
            <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={googleLoading}
                className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-200 text-gray-700 py-3.5 px-4 rounded-xl font-medium hover:bg-gray-50 hover:border-gray-300 hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                {googleLoading ? 'Signing up...' : 'Continue with Google'}
            </button>

            {/* Submit Button */}
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#5A7D5C] to-[#4a6b4c] text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-[#5A7D5C]/25 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
                {loading ? 'Creating Account...' : 'Create Account'}
            </button>
        </form>
    );
}
