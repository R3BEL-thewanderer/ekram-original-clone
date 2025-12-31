# EKRAM ORIGINAL CODEBASE

Generated on: 2025-12-26T11:02:51.481Z

## File: .gitignore

```
# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage

# next.js
/.next/
/out/
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
pnpm-debug.log*

# local env files

.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts

```

---

## File: README.md

```md
# EKRAM ORIGINAL - Modern E-Commerce

A modernized, full-stack e-commerce website for EKRAM ORIGINAL.

> **DISCLAIMER:** This project is an **Ekram Original clone** created strictly for **study and educational purposes only**. It is not the official website and is not intended for commercial use.

## Tech Stack
- **Frontend:** Next.js 14 (App Router), React, Tailwind CSS, Framer Motion
- **Backend:** Next.js API Routes, MongoDB (Mongoose)
- **State Management:** Zustand
- **Authentication:** JWT (Basic structure ready)

## Getting Started

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Environment Variables:**
    Create a `.env.local` file in the root directory:
    ```env
    MONGODB_URI=mongodb://localhost:27017/ekram-original
    ```

3.  **Seed the Database:**
    After starting the server, visit the seed API route to populate products:
    [http://localhost:3000/api/seed](http://localhost:3000/api/seed)
    (This will clear existing products and add the default set).

4.  **Run the Development Server:**
    ```bash
    npm run dev
    ```

5.  **Open the App:**
    Visit [http://localhost:3000](http://localhost:3000)

## Features
- **Home Page:** Featured collections, best sellers, brand story.
- **Collections:** Filter by price, sort by various criteria.
- **Product Details:** Image zoom, color/size selection, related products.
- **Cart:** Fully functional cart with persistence.
- **Checkout:** Order creation and tracking.
- **Track Order:** Real-time order status tracking.
- **Responsive Design:** Mobile-first approach.

## Folder Structure
- `app/`: App Router pages and API routes.
- `components/`: Reusable UI components.
- `lib/`: Utilities (DB connection, store).
- `models/`: Mongoose models.

```

---

## File: app\account\page.js

```js
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiEye, FiEyeOff, FiUser, FiPackage, FiMapPin, FiLogOut, FiShoppingBag } from 'react-icons/fi';

export default function AccountPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [user, setUser] = useState(null);
    const [mounted, setMounted] = useState(false);
    const router = useRouter();

    useEffect(() => {
        setMounted(true);
        // Check if user is logged in
        const userData = localStorage.getItem('user');
        if (userData) {
            try {
                setUser(JSON.parse(userData));
            } catch (e) {
                console.error('Failed to parse user data');
            }
        }
    }, []);

    if (!mounted) return null;

    // If user is logged in, show dashboard
    if (user) {
        return <AccountDashboard user={user} />;
    }

    // Otherwise show login/signup
    return (
        <div className="min-h-[80vh] flex items-center justify-center py-20 px-4 bg-[#F8F6F1]">
            <div className="w-full max-w-md bg-white rounded-lg shadow-xl overflow-hidden border border-[#5A7D5C]/10">
                {/* Header Toggle */}
                <div className="flex border-b border-gray-100">
                    <button
                        onClick={() => setIsLogin(true)}
                        className={`flex-1 py-4 text-center font-serif font-bold text-lg transition-colors ${isLogin ? 'bg-[#5A7D5C] text-white' : 'text-gray-500 hover:text-[#5A7D5C] hover:bg-gray-50'}`}
                    >
                        LOGIN
                    </button>
                    <button
                        onClick={() => setIsLogin(false)}
                        className={`flex-1 py-4 text-center font-serif font-bold text-lg transition-colors ${!isLogin ? 'bg-[#5A7D5C] text-white' : 'text-gray-500 hover:text-[#5A7D5C] hover:bg-gray-50'}`}
                    >
                        SIGN UP
                    </button>
                </div>

                <div className="p-8">
                    <motion.div
                        key={isLogin ? 'login' : 'signup'}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {isLogin ? <LoginForm /> : <SignupForm />}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

function AccountDashboard({ user }) {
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

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('isAdmin');
        window.dispatchEvent(new Event('storage'));
        router.push('/');
    };

    return (
        <div className="min-h-[80vh] py-12 px-4 bg-[#F8F6F1]">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="font-serif text-3xl font-bold text-[#333333] mb-2">Welcome back, {user.firstName}!</h1>
                            <p className="text-gray-600">{user.email}</p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 text-red-500 border border-red-200 rounded hover:bg-red-50 transition-colors"
                        >
                            <FiLogOut size={18} />
                            Logout
                        </button>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <Link href="/pages/track-order" className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-[#5A7D5C]/10 rounded-full flex items-center justify-center">
                                <FiPackage size={24} className="text-[#5A7D5C]" />
                            </div>
                            <div>
                                <h3 className="font-bold text-[#333333]">My Orders</h3>
                                <p className="text-sm text-gray-500">{orders.length} order(s)</p>
                            </div>
                        </div>
                    </Link>

                    <Link href="/collections/all" className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center">
                                <FiShoppingBag size={24} className="text-[#D4AF37]" />
                            </div>
                            <div>
                                <h3 className="font-bold text-[#333333]">Shop Now</h3>
                                <p className="text-sm text-gray-500">Browse products</p>
                            </div>
                        </div>
                    </Link>

                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                                <FiUser size={24} className="text-gray-600" />
                            </div>
                            <div>
                                <h3 className="font-bold text-[#333333]">Account Info</h3>
                                <p className="text-sm text-gray-500">View details</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Orders */}
                <div className="bg-white rounded-lg shadow-sm p-8">
                    <h2 className="font-serif text-2xl font-bold text-[#333333] mb-6">Recent Orders</h2>
                    {loading ? (
                        <p className="text-gray-500 text-center py-8">Loading orders...</p>
                    ) : orders.length > 0 ? (
                        <div className="space-y-4">
                            {orders.slice(0, 5).map((order) => (
                                <div key={order._id} className="border border-gray-200 rounded-lg p-4 hover:border-[#5A7D5C] transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <p className="font-bold text-[#333333]">Order #{order.orderId}</p>
                                            <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                                                order.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                                                    'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <p className="text-sm text-gray-600">
                                            {order.items?.length || 0} item(s) • ₹{order.total?.toLocaleString('en-IN')}
                                        </p>
                                        <Link href="/pages/track-order" className="text-[#5A7D5C] text-sm font-bold hover:underline">
                                            Track Order →
                                        </Link>
                                    </div>
                                </div>
                            ))}
                            {orders.length > 5 && (
                                <Link href="/pages/track-order" className="block text-center text-[#5A7D5C] font-medium hover:underline mt-4">
                                    View All Orders →
                                </Link>
                            )}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <FiPackage size={48} className="mx-auto text-gray-300 mb-4" />
                            <p className="text-gray-500 mb-4">No orders yet</p>
                            <Link href="/collections/all" className="inline-block bg-[#333333] text-white px-6 py-3 rounded font-medium hover:bg-black transition-colors">
                                Start Shopping
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

// LoginForm and SignupForm remain the same...
function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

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
                // Check if admin
                if (data.isAdmin) {
                    localStorage.setItem('isAdmin', 'true');
                    window.dispatchEvent(new Event('storage'));
                    router.push('/admin/orders');
                } else {
                    // Regular user login
                    localStorage.setItem('user', JSON.stringify(data.user));
                    window.dispatchEvent(new Event('storage'));
                    window.location.reload(); // Reload to show dashboard
                }
            } else {
                setError(data.error || 'Invalid email or password');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
            console.error('Login error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#5A7D5C] focus:ring-1 focus:ring-[#5A7D5C]"
                    placeholder="Enter your email"
                    required
                />
            </div>
            <div>
                <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-gray-700">Password</label>
                    <a href="#" className="text-xs text-[#5A7D5C] hover:underline">Forgot Password?</a>
                </div>
                <div className="relative">
                    <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#5A7D5C] focus:ring-1 focus:ring-[#5A7D5C] pr-10"
                        placeholder="Enter your password"
                        required
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#5A7D5C]"
                    >
                        {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                    </button>
                </div>
            </div>
            {error && (
                <div className="bg-red-50 text-red-500 text-sm p-3 rounded text-center border border-red-100">
                    {error}
                </div>
            )}
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#333333] text-white py-4 rounded font-bold hover:bg-black transition-colors shadow-lg transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
                {loading ? 'SIGNING IN...' : 'SIGN IN'}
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
    const router = useRouter();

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
                setSuccess('Account created successfully! Redirecting to login...');
                setTimeout(() => {
                    window.location.reload(); // Reload to show login form
                }, 1500);
            } else {
                setError(data.error || 'Registration failed. Please try again.');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
            console.error('Registration error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#5A7D5C] focus:ring-1 focus:ring-[#5A7D5C]"
                        placeholder="First Name"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#5A7D5C] focus:ring-1 focus:ring-[#5A7D5C]"
                        placeholder="Last Name"
                        required
                    />
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#5A7D5C] focus:ring-1 focus:ring-[#5A7D5C]"
                    placeholder="Enter your email"
                    required
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <div className="relative">
                    <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#5A7D5C] focus:ring-1 focus:ring-[#5A7D5C] pr-10"
                        placeholder="Create a password"
                        required
                        minLength={6}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#5A7D5C]"
                    >
                        {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                    </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">Minimum 6 characters</p>
            </div>
            {error && (
                <div className="bg-red-50 text-red-500 text-sm p-3 rounded text-center border border-red-100">
                    {error}
                </div>
            )}
            {success && (
                <div className="bg-green-50 text-green-600 text-sm p-3 rounded text-center border border-green-100">
                    {success}
                </div>
            )}
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#333333] text-white py-4 rounded font-bold hover:bg-black transition-colors shadow-lg transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
                {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
            </button>
        </form>
    );
}

```

---

## File: app\admin\login\page.js

```js
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiEye, FiEyeOff } from 'react-icons/fi';

export default function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch('/api/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (res.ok) {
                // Set a local storage flag for the UI to know we are admin
                localStorage.setItem('isAdmin', 'true');
                // Dispatch a custom event so Navbar updates immediately
                window.dispatchEvent(new Event('storage'));
                router.push('/admin/orders');
            } else {
                setError(data.error || 'Invalid email or password');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
            console.error('Login error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[60vh] flex items-center justify-center bg-[#F8F6F1]">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md border border-gray-100">
                <h1 className="text-2xl font-serif font-bold text-[#333333] mb-6 text-center">Admin Login</h1>
                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter Admin Email"
                            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#5A7D5C]"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter Admin Password"
                                className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#5A7D5C] pr-10"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#5A7D5C]"
                            >
                                {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                            </button>
                        </div>
                    </div>
                    {error && (
                        <div className="bg-red-50 text-red-500 text-sm p-3 rounded text-center border border-red-100">
                            {error}
                        </div>
                    )}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#333333] text-white py-3 rounded font-medium hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'LOGGING IN...' : 'LOGIN'}
                    </button>
                </form>
            </div>
        </div>
    );
}

```

---

## File: app\admin\orders\page.js

```js
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        // Simple client-side check
        const isAdmin = localStorage.getItem('isAdmin');
        if (isAdmin !== 'true') {
            router.push('/admin/login');
            return;
        }
        fetchOrders();
    }, [router]);

    const fetchOrders = async () => {
        try {
            const res = await fetch('/api/admin/orders');
            const data = await res.json();
            setOrders(data);
        } catch (error) {
            console.error('Failed to fetch orders', error);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (orderId, newStatus) => {
        try {
            const res = await fetch('/api/admin/orders', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orderId, status: newStatus }),
            });

            if (res.ok) {
                // Refresh orders locally
                setOrders(orders.map(order =>
                    order.orderId === orderId ? { ...order, status: newStatus } : order
                ));
            }
        } catch (error) {
            console.error('Failed to update status', error);
        }
    };

    const statusOptions = ['Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'];

    if (loading) return <div className="p-12 text-center">Loading orders...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex justify-between items-center mb-8">
                <h1 className="font-serif text-3xl font-bold text-[#333333]">Order Management</h1>
                <button
                    onClick={() => {
                        localStorage.removeItem('isAdmin');
                        window.dispatchEvent(new Event('storage'));
                        router.push('/');
                    }}
                    className="text-red-500 hover:underline text-sm font-medium"
                >
                    Logout
                </button>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-700 uppercase font-bold border-b">
                            <tr>
                                <th className="px-6 py-4">Order ID</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Customer</th>
                                <th className="px-6 py-4">Total</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {orders.map((order) => (
                                <tr key={order._id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium">{order.orderId}</td>
                                    <td className="px-6 py-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                                    <td className="px-6 py-4">
                                        <div className="font-medium">{order.shippingAddress?.name}</div>
                                        <div className="text-xs text-gray-500">{order.shippingAddress?.email}</div>
                                    </td>
                                    <td className="px-6 py-4">₹{order.total?.toLocaleString('en-IN')}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold 
                                            ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                                                order.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                                                    'bg-yellow-100 text-yellow-800'}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <select
                                            value={order.status}
                                            onChange={(e) => updateStatus(order.orderId, e.target.value)}
                                            className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:border-[#5A7D5C]"
                                        >
                                            {statusOptions.map(status => (
                                                <option key={status} value={status}>{status}</option>
                                            ))}
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

```

---

## File: app\api\admin\login\route.js

```js
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(request) {
    try {
        const body = await request.json();
        const { email, password } = body;

        console.log('===== ADMIN LOGIN ATTEMPT =====');
        console.log('Received email:', email);
        console.log('Received password:', password);
        console.log('Email match:', email === 'admin123@gmail.com');
        console.log('Password match:', password === 'admin');
        console.log('==============================');

        // Simplified admin credentials for testing
        if (email === 'admin123@gmail.com' && password === 'admin') {
            console.log('✓ Login successful!');

            // Set a cookie to keep the user logged in
            cookies().set('admin_token', 'secure-admin-token', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                maxAge: 60 * 60 * 24 * 7, // 1 week
                path: '/',
            });

            return NextResponse.json({ success: true });
        }

        console.log('✗ Login failed - credentials do not match');
        return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    } catch (error) {
        console.error('Login API error:', error);
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}

```

---

## File: app\api\admin\orders\route.js

```js
import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import { NextResponse } from 'next/server';

// GET: Fetch all orders
export async function GET() {
    await dbConnect();
    try {
        const orders = await Order.find({}).sort({ createdAt: -1 }); // Newest first
        return NextResponse.json(orders);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
    }
}

// PATCH: Update order status
export async function PATCH(request) {
    await dbConnect();
    try {
        const body = await request.json();
        const { orderId, status } = body;

        const order = await Order.findOneAndUpdate(
            { orderId },
            { status },
            { new: true }
        );

        if (!order) {
            return NextResponse.json({ error: 'Order not found' }, { status: 404 });
        }

        return NextResponse.json(order);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
    }
}

```

---

## File: app\api\auth\login\route.js

```js
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(request) {
    try {
        await dbConnect();
        const { email, password } = await request.json();

        console.log('User login attempt:', { email });

        // Check if admin credentials
        if (email === 'admin123@gmail.com' && password === 'admin') {
            console.log('Admin login detected');
            cookies().set('admin_token', 'secure-admin-token', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                maxAge: 60 * 60 * 24 * 7,
                path: '/',
            });
            return NextResponse.json({
                success: true,
                isAdmin: true
            });
        }

        // Find user
        const user = await User.findOne({ email: email.toLowerCase() });

        if (!user) {
            return NextResponse.json(
                { error: 'Invalid email or password' },
                { status: 401 }
            );
        }

        // Check password (plain text comparison for now)
        if (user.password !== password) {
            return NextResponse.json(
                { error: 'Invalid email or password' },
                { status: 401 }
            );
        }

        console.log('User login successful:', user.email);

        // Set user session cookie
        cookies().set('user_token', user._id.toString(), {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24 * 7,
            path: '/',
        });

        return NextResponse.json({
            success: true,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json(
            { error: 'Login failed. Please try again.' },
            { status: 500 }
        );
    }
}

```

---

## File: app\api\auth\register\route.js

```js
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        await dbConnect();
        const { firstName, lastName, email, password } = await request.json();

        console.log('Registration attempt:', { firstName, lastName, email });

        // Validate required fields
        if (!firstName || !lastName || !email || !password) {
            return NextResponse.json(
                { error: 'All fields are required' },
                { status: 400 }
            );
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return NextResponse.json(
                { error: 'Email already registered' },
                { status: 400 }
            );
        }

        // Create new user (password stored as plain text for now - not recommended for production)
        const user = await User.create({
            firstName,
            lastName,
            email: email.toLowerCase(),
            password, // In production, use bcrypt to hash this
            role: 'customer'
        });

        console.log('User registered successfully:', user.email);

        return NextResponse.json({
            success: true,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role
            }
        }, { status: 201 });

    } catch (error) {
        console.error('Registration error:', error);
        return NextResponse.json(
            { error: 'Registration failed. Please try again.' },
            { status: 500 }
        );
    }
}

```

---

## File: app\api\orders\route.js

```js
import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import { NextResponse } from 'next/server';

export async function POST(request) {
    await dbConnect();
    const body = await request.json();

    const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);

    const order = await Order.create({
        ...body,
        orderId,
        user: body.userId || null, // Save user ID if provided
        status: 'Placed',
        estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
    });

    return NextResponse.json(order, { status: 201 });
}

```

---

## File: app\api\orders\track\route.js

```js
import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import { NextResponse } from 'next/server';

export async function GET(request) {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const orderId = searchParams.get('orderId');

    if (!orderId) {
        return NextResponse.json({ error: 'Order ID required' }, { status: 400 });
    }

    const order = await Order.findOne({ orderId });

    if (!order) {
        return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    return NextResponse.json(order);
}

```

---

## File: app\api\products\[slug]\route.js

```js
import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
    await dbConnect();
    const { slug } = params;
    const product = await Product.findOne({ slug });
    if (!product) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    return NextResponse.json(product);
}

```

---

## File: app\api\products\route.js

```js
import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import { NextResponse } from 'next/server';

export async function GET(request) {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const sort = searchParams.get('sort');
    const featured = searchParams.get('featured');
    const limit = searchParams.get('limit');

    const search = searchParams.get('search');

    let query = {};
    if (category && category !== 'all') {
        // Case insensitive search for category
        query.category = { $regex: new RegExp(category, 'i') };
    }
    if (featured === 'true') {
        query.isFeatured = true;
    }
    if (search) {
        query.$or = [
            { name: { $regex: new RegExp(search, 'i') } },
            { description: { $regex: new RegExp(search, 'i') } }
        ];
    }

    let productQuery = Product.find(query);

    if (sort === 'price_asc') {
        productQuery = productQuery.sort({ price: 1 });
    } else if (sort === 'price_desc') {
        productQuery = productQuery.sort({ price: -1 });
    } else if (sort === 'newest') {
        productQuery = productQuery.sort({ createdAt: -1 });
    }

    if (limit) {
        productQuery = productQuery.limit(parseInt(limit));
    }

    const result = await productQuery.exec();
    return NextResponse.json(result);
}

export async function POST(request) {
    await dbConnect();
    const body = await request.json();
    const product = await Product.create(body);
    return NextResponse.json(product, { status: 201 });
}

```

---

## File: app\api\reviews\route.js

```js
import dbConnect from '@/lib/db';
import Review from '@/models/Review';
import Product from '@/models/Product';
import Order from '@/models/Order';
import { NextResponse } from 'next/server';

// POST: Submit a review
export async function POST(request) {
    try {
        await dbConnect();
        const { productId, userId, orderId, userName, rating, title, comment } = await request.json();

        // Verify the order is delivered
        const order = await Order.findById(orderId);
        if (!order || order.status !== 'Delivered') {
            return NextResponse.json(
                { error: 'Can only review delivered orders' },
                { status: 400 }
            );
        }

        // Check if user already reviewed this product
        const existingReview = await Review.findOne({ product: productId, user: userId });
        if (existingReview) {
            return NextResponse.json(
                { error: 'You have already reviewed this product' },
                { status: 400 }
            );
        }

        // Create review
        const review = await Review.create({
            product: productId,
            user: userId,
            order: orderId,
            userName,
            rating,
            title,
            comment,
            verified: true
        });

        return NextResponse.json(review, { status: 201 });
    } catch (error) {
        console.error('Error creating review:', error);
        return NextResponse.json(
            { error: 'Failed to submit review' },
            { status: 500 }
        );
    }
}

// GET: Get reviews for a product
export async function GET(request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(request.url);
        const productId = searchParams.get('productId');

        if (!productId) {
            return NextResponse.json({ error: 'Product ID required' }, { status: 400 });
        }

        const reviews = await Review.find({ product: productId })
            .sort({ createdAt: -1 })
            .lean();

        // Calculate average rating
        const avgRating = reviews.length > 0
            ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
            : 0;

        return NextResponse.json({
            reviews,
            count: reviews.length,
            averageRating: Math.round(avgRating * 10) / 10
        });
    } catch (error) {
        console.error('Error fetching reviews:', error);
        return NextResponse.json(
            { error: 'Failed to fetch reviews' },
            { status: 500 }
        );
    }
}

```

---

## File: app\api\seed\route.js

```js
import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import { NextResponse } from 'next/server';

const products = [
    // KURTI/TOPS (11 products)
    {
        name: "Laavanya",
        slug: "laavanya",
        category: "Kurti/Tops",
        description: "Step into the spotlight with LAVAANYA our Stylish & Double Bow Back Kurti, a chic and playful addition to your wardrobe. Crafted from breathable fabric, this kurti features a flattering silhouette that pairs effortlessly with pants, jeans or shorts. Slip on our handmade matching Fabric earrings and it's perfect for the trendsetter Girl. Product Highlights: ✔ Double bow back kurti with a chic, playful design ✔ Crafted from breathable fabric for all-day comfort ✔ Flattering silhouette that pairs effortlessly with pants, jeans, or shorts ✔ Comes with handmade matching fabric earrings ✔ Perfect for the trendsetter looking to make a statement ✔ Designed for style, ease, and versatile everyday wear",
        price: 1270,
        images: [
            "/images/products/laavanya/black-and-blue-1.webp", "/images/products/laavanya/black-and-blue-2.webp", "/images/products/laavanya/black-and-blue-3.webp",
            "/images/products/laavanya/black-and-red-1.webp", "/images/products/laavanya/black-and-red-2.webp",
            "/images/products/laavanya/black-and-white-dragon-print-1.webp", "/images/products/laavanya/black-and-white-dragon-print-2.webp", "/images/products/laavanya/black-and-white-dragon-print-3.webp",
            "/images/products/laavanya/peach-1.webp", "/images/products/laavanya/peach-2.webp", "/images/products/laavanya/peach-3.webp",
            "/images/products/laavanya/pink-1.webp", "/images/products/laavanya/pink-2.webp", "/images/products/laavanya/pink-3.webp", "/images/products/laavanya/pink-4.webp"
        ],
        colors: [
            { name: "Black & Blue", hex: "#000000", image: "/images/products/laavanya/black-and-blue-1.webp" },
            { name: "Black & Red", hex: "#800000", image: "/images/products/laavanya/black-and-red-1.webp" },
            { name: "Black & White Dragon Print", hex: "#333333", image: "/images/products/laavanya/black-and-white-dragon-print-1.webp" },
            { name: "Peach", hex: "#FFDAB9", image: "/images/products/laavanya/peach-1.webp" },
            { name: "Pink", hex: "#FFC0CB", image: "/images/products/laavanya/pink-1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Cotton",
        includesEarrings: true,
        stock: 100,
        isFeatured: true
    },
    {
        name: "Shayla",
        slug: "shayla",
        category: "Kurti/Tops",
        description: "Turn heads with SHAYLA, our strapless bandeau top paired with a sleek stole. Designed for the modern, confident girl, it features side slits that create a graceful and flattering silhouette. Perfect for a date night, evening outing, or party, SHAYLA can be effortlessly paired with skirts, pants, or shorts, making it versatile enough for both casual and festive occasions. Bold, trendy, and figure-flattering, this top is a must-have addition to your wardrobe. Product Highlights: ✔ Strapless bandeau top with a matching stole ✔ Side slits for a flattering, graceful silhouette ✔ Versatile styling with skirts, pants, or shorts ✔ Perfect for date nights, parties, or casual outings ✔ Designed to be bold, trendy, and figure-enhancing ✔ A wardrobe essential for effortless style",
        price: 1220,
        images: [
            "/images/products/shayla/floral-print-1.webp", "/images/products/shayla/floral-print-2.webp", "/images/products/shayla/floral-print-3.webp",
            "/images/products/shayla/retro-bollywood-1.webp", "/images/products/shayla/retro-bollywood-2.webp", "/images/products/shayla/retro-bollywood-3.webp", "/images/products/shayla/retro-bollywood-4.webp", "/images/products/shayla/retro-bollywood-5.webp"
        ],
        colors: [
            { name: "Floral Print", hex: "#5A7D5C", image: "/images/products/shayla/floral-print-1.webp" },
            { name: "Retro Bollywood", hex: "#FF0000", image: "/images/products/shayla/retro-bollywood-1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Chiffon",
        includesEarrings: true,
        stock: 100,
        isFeatured: true
    },
    {
        name: "Kavach",
        slug: "kavach",
        category: "Kurti/Tops",
        description: "Elevate your style with KAVACH our overlay Power drape Kurti with a side dori tie-up – a perfect fusion of traditional elegance and modern flair. The flowing design offers a graceful breezy silhouette, while the side two string tie-up adds a unique, customizable fit that enhances your figure. Paired with matching handmade fabric earrings, you are sure to be under the Spot Light at every event. Product Highlights: ✔ Overlay power drape kurti with a side dori tie-up for a customizable fit ✔ Flowing, breezy silhouette blending traditional elegance with modern style ✔ Perfect for parties, events, and special occasions ✔ Comes with handmade matching fabric earrings ✔ Enhanced figure with adjustable tie-up design",
        price: 950,
        images: [
            "/images/products/kavach/mocha-1.webp", "/images/products/kavach/mocha-2.webp", "/images/products/kavach/mocha-3.webp",
            "/images/products/kavach/peach-1.webp", "/images/products/kavach/peach-2.webp",
            "/images/products/kavach/red-1.webp", "/images/products/kavach/red-2.webp", "/images/products/kavach/red-3.webp", "/images/products/kavach/red-4.webp"
        ],
        colors: [
            { name: "Mocha", hex: "#964B00", image: "/images/products/kavach/mocha-1.webp" },
            { name: "Peach", hex: "#FFDAB9", image: "/images/products/kavach/peach-1.webp" },
            { name: "Red", hex: "#FF0000", image: "/images/products/kavach/red-1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Cotton",
        includesEarrings: true,
        stock: 100,
        isFeatured: true
    },
    {
        name: "Mohini",
        slug: "mohini",
        category: "Kurti/Tops",
        description: "Elevate Your Everyday with MOHINI our long kurti—a perfect blend of timeless style and supreme comfort. Whether you pair it with jeans, leggings, or tailored pants, MOHINI transforms your look into something stylish yet relaxed. Its versatile silhouette adapts seamlessly to casual outings or relaxed get-togethers. A broad neckline and a discreet rear zipper deliver a flattering, tailored fit—easy to slip into yet polished in form. Paired with our complimentary fabric earrings uniquely made to complete your look. Product Highlights: ✔ Long kurti with a versatile silhouette for effortless style ✔ Broad neckline and discreet rear zipper for a flattering, tailored fit ✔ Can be paired with jeans, leggings, or tailored pants ✔ Perfect for casual outings or relaxed get-togethers ✔ Comes with complimentary fabric earrings ✔ Designed for timeless style and supreme comfort",
        price: 910,
        images: [
            "/images/products/mohini/black-1.webp", "/images/products/mohini/black-2.webp", "/images/products/mohini/black-3.webp", "/images/products/mohini/black-4.webp",
            "/images/products/mohini/dark-green-1.webp", "/images/products/mohini/dark-green-2.webp", "/images/products/mohini/dark-green-3.webp", "/images/products/mohini/dark-green-4.webp"
        ],
        colors: [
            { name: "Black", hex: "#000000", image: "/images/products/mohini/black-1.webp" },
            { name: "Dark Green", hex: "#006400", image: "/images/products/mohini/dark-green-1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Cotton",
        includesEarrings: true,
        stock: 100,
        isFeatured: true
    },
    {
        name: "Swastiga",
        slug: "swastiga",
        category: "Kurti/Tops",
        description: "Elevate your everyday style with SWASTIGAA – Featuring our signature corset-back with broad straps for superior support and double lining for a flawless fall, these kurtis are perfect for effortless everyday wear. The vibrant leheriya print brings a touch of tradition with a chic, contemporary vibe—making them ideal for office, college, or casual outings. To complete your look, each piece comes with a pair of adorable matching fabric earrings.",
        price: 770,
        images: [
            "/images/products/swastiga/dark-pink-1.webp", "/images/products/swastiga/dark-pink-2.webp",
            "/images/products/swastiga/green-1.webp", "/images/products/swastiga/green-2.webp",
            "/images/products/swastiga/yellow-1.webp", "/images/products/swastiga/yellow-2.webp"
        ],
        colors: [
            { name: "Dark Pink", hex: "#C71585", image: "/images/products/swastiga/dark-pink-1.webp" },
            { name: "Green", hex: "#008000", image: "/images/products/swastiga/green-1.webp" },
            { name: "Yellow", hex: "#FFFF00", image: "/images/products/swastiga/yellow-1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Cotton",
        includesEarrings: true,
        stock: 100,
        isFeatured: false
    },
    {
        name: "Amolki",
        slug: "amolki",
        category: "Kurti/Tops",
        description: "Elevate your style with AMOLKI – a traditional kurti designed to offer a flattering fit and chic modern look, a playful blend of style and comfort. Featuring a lace-up detail at the back that creates a customizable fit and adds an edgy yet feminine touch. Paired with a pair of matching handmade fabric earrings and you're ready for a casual outing or a semi-formal event, making it a must-have in your wardrobe for a fashionable tailored experience.",
        price: 950,
        images: [
            "/images/products/amolki/navy-blue-1.webp", "/images/products/amolki/navy-blue-2.webp",
            "/images/products/amolki/pink-1.webp", "/images/products/amolki/pink-2.webp",
            "/images/products/amolki/teal-blue-1.webp", "/images/products/amolki/teal-blue-2.webp"
        ],
        colors: [
            { name: "Navy Blue", hex: "#000080", image: "/images/products/amolki/navy-blue-1.webp" },
            { name: "Pink", hex: "#FFC0CB", image: "/images/products/amolki/pink-1.webp" },
            { name: "Teal Blue", hex: "#008080", image: "/images/products/amolki/teal-blue-1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Cotton with Lining",
        includesEarrings: true,
        stock: 100,
        isFeatured: false
    },
    {
        name: "Vrutra",
        slug: "vrutra",
        category: "Kurti/Tops",
        description: "Meet VRUTRA, our chic and versatile vest top designed for the modern trendsetter. Crafted for a snug yet comfortable fit, it features a smart buttoned front that adds both style and ease. The playful, colorful buttons bring a unique pop of detail, making this piece stand out effortlessly. Paired with our signature matching earrings and it's perfect for any occasion. VRUTRA pairs beautifully with pants, shorts, skirts, or even layered over dresses—giving you endless styling possibilities. Whether you're heading to brunch, college, work, or a night out, this vest top ensures you look effortlessly fashionable. Product Highlights: ✔ Snug and comfortable fit ✔ Buttoned front with colorful details ✔ Pairs with pants, shorts, skirts, or dresses ✔ Versatile for any occasion ✔ Adds a trendsetting pop of color",
        price: 770,
        images: [
            "/images/products/vrutra/black-1.webp", "/images/products/vrutra/black-2.webp", "/images/products/vrutra/black-3.webp", "/images/products/vrutra/black-4.webp",
            "/images/products/vrutra/floral-print-1.webp", "/images/products/vrutra/floral-print-2.webp", "/images/products/vrutra/floral-print-3.webp", "/images/products/vrutra/floral-print-4.webp",
            "/images/products/vrutra/white-1.webp", "/images/products/vrutra/white-2.webp", "/images/products/vrutra/white-3.webp", "/images/products/vrutra/white-4.webp"
        ],
        colors: [
            { name: "Black", hex: "#000000", image: "/images/products/vrutra/black-1.webp" },
            { name: "Floral Print", hex: "#FFC0CB", image: "/images/products/vrutra/floral-print-1.webp" },
            { name: "White", hex: "#FFFFFF", image: "/images/products/vrutra/white-1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Stretchable",
        includesEarrings: true,
        stock: 100,
        isFeatured: false
    },
    {
        name: "Swasti",
        slug: "swasti",
        category: "Kurti/Tops",
        description: "Elevate your style with SWASTI our halter neck top with a twist of handmade charm. Crafted for confidence and comfort, this top brings sleek lines and effortlessly flattering fit. A real showstopper! The lightweight fabric making it a wardrobe must-have matched with a pair of handcrafted fabric earrings made of the same fabric—a thoughtful detail that completes your look with a unique artisanal touch.",
        price: 730,
        images: [
            "/images/products/swasti/swasti-1.webp", "/images/products/swasti/swasti-2.webp", "/images/products/swasti/swasti-3.webp"
        ],
        colors: [
            { name: "Default", hex: "#F5F5DC", image: "/images/products/swasti/swasti-1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Georgette Crepe",
        includesEarrings: true,
        stock: 100,
        isFeatured: false
    },
    {
        name: "Suksheyma",
        slug: "suksheyma",
        category: "Kurti/Tops",
        description: "Elevate your style with SUKSHEYMA our Bustier & Shirt combo style set. Crafted from light mulmul cotton in beautiful colours, the shirt drapes with ease while the hand painted fitted bustier adds a bold, sculptured contrast. Layered together, they create a look that's both relaxed and refined. Finished with matching handmade fabric earrings, this set is a harmonious blend of comfort and style, designed for those who appreciate artisanal craftsmanship and contemporary elegance.",
        price: 1450,
        images: [
            "/images/products/suksheyma/black-and-white-1.webp", "/images/products/suksheyma/black-and-white-2.webp",
            "/images/products/suksheyma/blue-and-white-1.webp", "/images/products/suksheyma/blue-and-white-2.webp",
            "/images/products/suksheyma/pink-and-black-1.webp", "/images/products/suksheyma/pink-and-black-2.webp", "/images/products/suksheyma/pink-and-black-3.webp"
        ],
        colors: [
            { name: "Black & White", hex: "#000000", image: "/images/products/suksheyma/black-and-white-1.webp" },
            { name: "Blue & White", hex: "#0000FF", image: "/images/products/suksheyma/blue-and-white-1.webp" },
            { name: "Pink & Black", hex: "#FFC0CB", image: "/images/products/suksheyma/pink-and-black-1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Cotton Mulmul + Stretchable Bustier",
        includesEarrings: true,
        stock: 100,
        isFeatured: false
    },
    {
        name: "Bhoomaya",
        slug: "bhoomaya",
        category: "Kurti/Tops",
        description: "Elevate your style with BHOOMAYA our noodle strap corset-back Top – a handcrafted statement in every stitch. Made from hand-painted jute fabric and lined with soft silk for that luxe feel against the skin, this top blends traditional craft with contemporary design. The delicate noodle strap and structured corset back offer flattering, adjustable fit that excludes elegance and strength.",
        price: 1450,
        images: [
            "/images/products/bhoomaya/ash-grey-1.webp", "/images/products/bhoomaya/ash-grey-2.webp",
            "/images/products/bhoomaya/black-1.webp", "/images/products/bhoomaya/black-2.webp",
            "/images/products/bhoomaya/blue-1.webp", "/images/products/bhoomaya/blue-2.webp", "/images/products/bhoomaya/blue-3.webp",
            "/images/products/bhoomaya/blush-pink-1.webp", "/images/products/bhoomaya/blush-pink-2.webp", "/images/products/bhoomaya/blush-pink-3.webp",
            "/images/products/bhoomaya/brown-1.webp", "/images/products/bhoomaya/brown-2.webp",
            "/images/products/bhoomaya/teal-blue-1.webp", "/images/products/bhoomaya/teal-blue-2.webp", "/images/products/bhoomaya/teal-blue-3.webp"
        ],
        colors: [
            { name: "Ash Grey", hex: "#B2BEB5", image: "/images/products/bhoomaya/ash-grey-1.webp" },
            { name: "Black", hex: "#000000", image: "/images/products/bhoomaya/black-1.webp" },
            { name: "Blue", hex: "#0000FF", image: "/images/products/bhoomaya/blue-1.webp" },
            { name: "Blush Pink", hex: "#FFB6C1", image: "/images/products/bhoomaya/blush-pink-1.webp" },
            { name: "Brown", hex: "#A52A2A", image: "/images/products/bhoomaya/brown-1.webp" },
            { name: "Teal Blue", hex: "#008080", image: "/images/products/bhoomaya/teal-blue-1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Jute / Hand Painted",
        includesEarrings: true,
        stock: 100,
        isFeatured: false
    },
    {
        name: "Indrani",
        slug: "indrani",
        category: "Kurti/Tops",
        description: "Elevate Your Style with INDRANI our shirt style long kurta made for modern days and timeless style. With a Tailored shirt collar, buttoned down front and a graceful long silhouette, this Kurta brings a smart, structured look to ethnic wear. Can be styled as a shirt dress or paired with straight-cut pants for a sleek, no-fuss finish, offering all day comfort without compromising on style. Complete with coordinating handmade fabric earrings, this set is your go-to for work hours, casual gatherings or a graceful stroll in the evening.",
        price: 1450,
        images: [
            "/images/products/indrani/blue-1.webp", "/images/products/indrani/blue-2.webp", "/images/products/indrani/blue-3.webp", "/images/products/indrani/blue-4.webp",
            "/images/products/indrani/grey-and-white-1.webp", "/images/products/indrani/grey-and-white-2.webp", "/images/products/indrani/grey-and-white-3.webp",
            "/images/products/indrani/lilac-1.webp", "/images/products/indrani/lilac-2.webp", "/images/products/indrani/lilac-3.webp", "/images/products/indrani/lilac-4.webp",
            "/images/products/indrani/multicolour-1.webp", "/images/products/indrani/multicolour-2.webp", "/images/products/indrani/multicolour-3.webp",
            "/images/products/indrani/white-and-black-1.webp", "/images/products/indrani/white-and-black-2.webp", "/images/products/indrani/white-and-black-3.webp"
        ],
        colors: [
            { name: "Blue", hex: "#0000FF", image: "/images/products/indrani/blue-1.webp" },
            { name: "Grey & White", hex: "#808080", image: "/images/products/indrani/grey-and-white-1.webp" },
            { name: "Lilac", hex: "#C8A2C8", image: "/images/products/indrani/lilac-1.webp" },
            { name: "Multicolour", hex: "#FF00FF", image: "/images/products/indrani/multicolour-1.webp" },
            { name: "White & Black", hex: "#FFFFFF", image: "/images/products/indrani/white-and-black-1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Chiffon",
        includesEarrings: true,
        stock: 100,
        isFeatured: false
    },

    // CO-ORD SETS (6 products)
    {
        name: "Vardhana",
        slug: "vardhana",
        category: "Co-Ord Sets",
        description: "Elevate your style with KAVACH our overlay Power drape Kurti with a side dori tie-up a perfect fusion of traditional elegance and modern flair. The flowing design offers a graceful breezy silhouette, while the side two string tie-up adds a unique, customizable fit that enhances your figure. Paired with matching handmade fabric earrings you are sure to be under the Spot Light at every event.",
        price: 1450,
        images: [
            "/images/CO-ORD SETS/VARDHANA/VARDHANA (BROWN)1.webp", "/images/CO-ORD SETS/VARDHANA/VARDHANA (BROWN)2.webp", "/images/CO-ORD SETS/VARDHANA/VARDHANA (BROWN)3.webp", "/images/CO-ORD SETS/VARDHANA/VARDHANA (BROWN)4.webp",
            "/images/CO-ORD SETS/VARDHANA/VARDHANA (TURQUOISE BLUE)1.webp", "/images/CO-ORD SETS/VARDHANA/VARDHANA (TURQUOISE BLUE)2.webp", "/images/CO-ORD SETS/VARDHANA/VARDHANA (TURQUOISE BLUE)3.webp"
        ],
        colors: [
            { name: "Brown", hex: "#A52A2A", image: "/images/CO-ORD SETS/VARDHANA/VARDHANA (BROWN)1.webp" },
            { name: "Turquoise Blue", hex: "#40E0D0", image: "/images/CO-ORD SETS/VARDHANA/VARDHANA (TURQUOISE BLUE)1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Cotton",
        includesEarrings: true,
        stock: 100,
        isFeatured: true
    },
    {
        name: "Jivida",
        slug: "jivida",
        category: "Co-Ord Sets",
        description: "Elevate your style with JIVIDA our chic corset-back Kurti. Paired with easy, breathable lowers that blend comfort with clean lines. This set screams modern ethnic wear. The look is tied together with perfectly matched handmade fabric earrings, giving you that effortless style boost.",
        price: 1270,
        images: [
            "/images/CO-ORD SETS/JIVIDHA/JIVIDA (BUBLEGUM-PINK)1.webp", "/images/CO-ORD SETS/JIVIDHA/JIVIDA (BUBLEGUM-PINK)2.webp",
            "/images/CO-ORD SETS/JIVIDHA/JIVIDA (NEON LIME GREEN)1.webp", "/images/CO-ORD SETS/JIVIDHA/JIVIDA (NEON LIME GREEN)2.webp", "/images/CO-ORD SETS/JIVIDHA/JIVIDA (NEON LIME GREEN)3.webp",
            "/images/CO-ORD SETS/JIVIDHA/JIVIDA (SKY BLUE)1.webp", "/images/CO-ORD SETS/JIVIDHA/JIVIDA (SKY BLUE)2.webp"
        ],
        colors: [
            { name: "Bubblegum Pink", hex: "#FF69B4", image: "/images/CO-ORD SETS/JIVIDHA/JIVIDA (BUBLEGUM-PINK)1.webp" },
            { name: "Neon Lime Green", hex: "#32CD32", image: "/images/CO-ORD SETS/JIVIDHA/JIVIDA (NEON LIME GREEN)1.webp" },
            { name: "Sky Blue", hex: "#87CEEB", image: "/images/CO-ORD SETS/JIVIDHA/JIVIDA (SKY BLUE)1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Cotton",
        includesEarrings: true,
        stock: 100,
        isFeatured: true
    },
    {
        name: "Samragani",
        slug: "samragani",
        category: "Co-Ord Sets",
        description: "Elevate Your Style with INDRANI our shirt style long kurta made for modern days and timeless style. With a Tailored shirt collar, buttoned down front and a graceful long silhouette, this Kurta brings a smart, structured look to ethnic wear. Can be styled as a shirt dress or paired with straight-cut pants for a sleek, no-fuss finish, offering all day comfort without compromising on style. Complete with coordinating handmade fabric earrings, this set is your go-to for work hours, casual gatherings or a graceful stroll in the evening.",
        price: 1270,
        images: [
            "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (GREEN TIE & DYE)1.webp", "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (GREEN TIE & DYE)2.webp", "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (GREEN TIE & DYE)3.webp",
            "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (GREY DIGITAL PRINT)1.webp", "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (GREY DIGITAL PRINT)2.webp", "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (GREY DIGITAL PRINT)3.webp",
            "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (ORANGE DIGITAL PRINT)1.webp", "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (ORANGE DIGITAL PRINT)2.webp", "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (ORANGE DIGITAL PRINT)3.webp",
            "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (PINK)1.webp", "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (PINK)2.webp", "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (PINK)3.webp",
            "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (WHITE AND BLACK)1.webp", "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (WHITE AND BLACK)2.webp", "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (WHITE AND BLACK)3.webp",
            "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (WHITE AND BLUE)1.webp", "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (WHITE AND BLUE)2.webp", "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (WHITE AND BLUE)3.webp"
        ],
        colors: [
            { name: "Green Tie & Dye", hex: "#008000", image: "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (GREEN TIE & DYE)1.webp" },
            { name: "Grey Digital Print", hex: "#808080", image: "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (GREY DIGITAL PRINT)1.webp" },
            { name: "Orange Digital Print", hex: "#FFA500", image: "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (ORANGE DIGITAL PRINT)1.webp" },
            { name: "Pink", hex: "#FFC0CB", image: "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (PINK)1.webp" },
            { name: "White & Black", hex: "#FFFFFF", image: "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (WHITE AND BLACK)1.webp" },
            { name: "White & Blue", hex: "#0000FF", image: "/images/CO-ORD SETS/SAMRAGANI/SAMRAGANI (WHITE AND BLUE)1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Cotton Rayon",
        includesEarrings: true,
        stock: 100,
        isFeatured: true
    },
    {
        name: "Raagini",
        slug: "raagini",
        category: "Co-Ord Sets",
        description: "Elevate Your Style with INDRANI our shirt style long kurta made for modern days and timeless style. With a Tailored shirt collar, buttoned down front and a graceful long silhouette, this Kurta brings a smart, structured look to ethnic wear. Can be styled as a shirt dress or paired with straight-cut pants for a sleek, no-fuss finish, offering all day comfort without compromising on style. Complete with coordinating handmade fabric earrings, this set is your go-to for work hours, casual gatherings or a graceful stroll in the evening.",
        price: 1395,
        images: [
            "/images/CO-ORD SETS/RAAGINI/RAAGINI (DARK RED)1.webp", "/images/CO-ORD SETS/RAAGINI/RAAGINI (DARK RED)2.webp", "/images/CO-ORD SETS/RAAGINI/RAAGINI (DARK RED)3.webp",
            "/images/CO-ORD SETS/RAAGINI/RAAGINI (SKY BLUE)1.webp", "/images/CO-ORD SETS/RAAGINI/RAAGINI (SKY BLUE)2.webp", "/images/CO-ORD SETS/RAAGINI/RAAGINI (SKY BLUE)3.webp"
        ],
        colors: [
            { name: "Dark Red", hex: "#8B0000", image: "/images/CO-ORD SETS/RAAGINI/RAAGINI (DARK RED)1.webp" },
            { name: "Sky Blue", hex: "#87CEEB", image: "/images/CO-ORD SETS/RAAGINI/RAAGINI (SKY BLUE)1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Cotton",
        includesEarrings: true,
        stock: 100,
        isFeatured: true
    },
    {
        name: "Sadhakaa",
        slug: "sadhakaa",
        category: "Co-Ord Sets",
        description: "Celebrate bold femininity with SAADHAKA, our chic printed co-ord set designed for women who embrace style with confidence. The kurti features a deep neckline, elegant elbow-length sleeves, and an adjustable dori at the back for a perfectly tailored fit. Paired with matching printed palazzo pants, this ensemble blends sophistication with comfort in every detail. Completing the look, SAADHAKA comes with a handcrafted statement necklace and coordinated fabric earrings, giving you a ready-to-wear set that turns heads wherever you go. Designed for the modern trendsetter, SAADHAKA is more than a co-ord—it's a statement of effortless power and poise.",
        price: 1395,
        images: [
            "/images/CO-ORD SETS/SADHAKAA/SADHAKAA 1.webp", "/images/CO-ORD SETS/SADHAKAA/SADHAKAA 2.webp", "/images/CO-ORD SETS/SADHAKAA/SADHAKAA 3.webp", "/images/CO-ORD SETS/SADHAKAA/SADHAKAA 4.webp"
        ],
        colors: [
            { name: "Default", hex: "#808080", image: "/images/CO-ORD SETS/SADHAKAA/SADHAKAA 1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Cotton",
        includesEarrings: true,
        stock: 100,
        isFeatured: false
    },
    {
        name: "Narmada",
        slug: "narmada",
        category: "Co-Ord Sets",
        description: "Discover the beauty of simplicity with NARMADAA, our sleeveless kurti paired with comfortable palazzo pants. Designed for the woman who values comfort without compromising on style, this set is airy, elegant, and perfect for everyday wear. Lightweight and versatile, NARMADAA transitions seamlessly from casual outings to relaxed evenings. To complete the look, it comes with our statement matching fabric earrings, giving you a coordinated and chic appearance with ease. An everyday essential that feels as good as it looks—NARMADAA is comfort, styled beautifully.",
        price: 1310,
        images: [
            "/images/CO-ORD SETS/NARMADA/NARMADA (BEIGE)1.webp", "/images/CO-ORD SETS/NARMADA/NARMADA (BEIGE)2.webp", "/images/CO-ORD SETS/NARMADA/NARMADA (BEIGE)3.webp",
            "/images/CO-ORD SETS/NARMADA/NARMADA (BLACK)1.webp", "/images/CO-ORD SETS/NARMADA/NARMADA (BLACK)2.webp", "/images/CO-ORD SETS/NARMADA/NARMADA (BLACK)3.webp", "/images/CO-ORD SETS/NARMADA/NARMADA (BLACK)4.webp"
        ],
        colors: [
            { name: "Beige", hex: "#F5F5DC", image: "/images/CO-ORD SETS/NARMADA/NARMADA (BEIGE)1.webp" },
            { name: "Black", hex: "#000000", image: "/images/CO-ORD SETS/NARMADA/NARMADA (BLACK)1.webp" }
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
        fabric: "Cotton",
        includesEarrings: true,
        stock: 100,
        isFeatured: false
    },

    // BOHO PANTS (3 products)
    {
        name: "Vikroti - Blue",
        slug: "boho-pants-vikroti",
        category: "Boho Pants",
        description: "Step into effortless style with VIKROTI our free-spirited boho pants designed for comfort and versatility. Made with a unique mix of two fabrics, these pants create a striking look that blends flowy ease with chic detail. Perfect for everyday wear, they're soft, breathable, and easy to move in. Pair them with a casual top for a relaxed vibe or jazz them up with accessories for parties, evenings out, or festive gatherings. With VIKROTI, you don't just wear pants – you wear freedom. Highlights: ✔ Free-spirited boho pants with unique two-fabric mix ✔ Flowy, relaxed fit ✔ Soft and breathable ✔ Comes with matching fabric earrings ✔ Free size fits waist 24\"–40\"",
        price: 1395,
        images: [
            "/images/BOHO-PANTS/VIKROTI- BLUE 1.webp", "/images/BOHO-PANTS/VIKROTI- BLUE 2.webp", "/images/BOHO-PANTS/VIKROTI- BLUE 3.webp", "/images/BOHO-PANTS/VIKROTI- BLUE 4.webp"
        ],
        colors: [{ name: "Blue", hex: "#000080", image: "/images/BOHO-PANTS/VIKROTI- BLUE 1.webp" }],
        sizes: ["FITS WAIST SIZE 24 - 40 INCHES"],
        fabric: "Cotton",
        includesEarrings: true,
        stock: 100,
        isFeatured: true
    },
    {
        name: "Vikroti - Black",
        slug: "boho-pants-vikroti-black",
        category: "Boho Pants",
        description: "Step into effortless style with VIKROTI our free-spirited boho pants designed for comfort and versatility. Made with a unique mix of two fabrics, these pants create a striking look that blends flowy ease with chic detail. Perfect for everyday wear, they're soft, breathable, and easy to move in. Pair them with a casual top for a relaxed vibe or jazz them up with accessories for parties, evenings out, or festive gatherings. With VIKROTI, you don't just wear pants – you wear freedom. Highlights: ✔ Free-spirited boho pants with unique two-fabric mix ✔ Flowy, relaxed fit ✔ Soft and breathable ✔ Comes with matching fabric earrings ✔ Free size fits waist 24\"–40\"",
        price: 1395,
        images: [
            "/images/BOHO-PANTS/VIKROTI- BLACK 1.webp", "/images/BOHO-PANTS/VIKROTI- BLACK 2.webp", "/images/BOHO-PANTS/VIKROTI- BLACK 3.webp"
        ],
        colors: [{ name: "Black", hex: "#000000", image: "/images/BOHO-PANTS/VIKROTI- BLACK 1.webp" }],
        sizes: ["FITS WAIST SIZE 24 - 40 INCHES"],
        fabric: "Black Cotton + Printed Kalamkari",
        includesEarrings: true,
        stock: 100,
        isFeatured: true
    },
    {
        name: "Vikroti - Navy Blue",
        slug: "boho-pants-vikroti-navy-blue",
        category: "Boho Pants",
        description: "Step into effortless style with VIKROTI our free-spirited boho pants designed for comfort and versatility. Made with a unique mix of two fabrics, these pants create a striking look that blends flowy ease with chic detail. Perfect for everyday wear, they're soft, breathable, and easy to move in. Pair them with a casual top for a relaxed vibe or jazz them up with accessories for parties, evenings out, or festive gatherings. With VIKROTI, you don't just wear pants – you wear freedom. Highlights: ✔ Free-spirited boho pants with unique two-fabric mix ✔ Flowy, relaxed fit ✔ Soft and breathable ✔ Comes with matching fabric earrings ✔ Free size fits waist 24\"–40\"",
        price: 1395,
        images: [
            "/images/BOHO-PANTS/VIKROTI- NAVY BLUE 1.webp", "/images/BOHO-PANTS/VIKROTI- NAVY BLUE 2.webp", "/images/BOHO-PANTS/VIKROTI- NAVY BLUE 3.webp", "/images/BOHO-PANTS/VIKROTI- NAVY BLUE 4.webp"
        ],
        colors: [{ name: "Navy Blue", hex: "#000080", image: "/images/BOHO-PANTS/VIKROTI- NAVY BLUE 1.webp" }],
        sizes: ["FITS WAIST SIZE 24 - 40 INCHES"],
        fabric: "Navy Cotton",
        includesEarrings: true,
        stock: 100,
        isFeatured: true
    }
];

export async function POST() {
    await dbConnect();
    await Product.deleteMany({});
    await Product.insertMany(products);
    return NextResponse.json({ message: 'Database seeded successfully' });
}

```

---

## File: app\api\users\orders\route.js

```js
import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import { NextResponse } from 'next/server';

export async function GET(request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');

        if (!userId) {
            return NextResponse.json({ error: 'User ID required' }, { status: 400 });
        }

        // Find all orders for this user
        const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });

        return NextResponse.json(orders);
    } catch (error) {
        console.error('Error fetching user orders:', error);
        return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
    }
}

```

---

## File: app\cart\page.js

```js
'use client';

import { useCartStore, useCurrencyStore } from '@/lib/store';
import Link from 'next/link';
import Image from 'next/image';
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import { useState, useEffect } from 'react';

export default function CartPage() {
    const { items, removeItem, updateQuantity, getCartTotal } = useCartStore();
    const { symbol, rate } = useCurrencyStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    if (items.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
                <h1 className="font-serif text-3xl font-bold text-[#333333]">Your Cart is Empty</h1>
                <Link href="/collections/all" className="text-[#5A7D5C] font-medium hover:text-[#D4AF37] underline">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="font-serif text-4xl font-bold text-[#333333] mb-8">Shopping Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-8">
                    {items.map((item) => (
                        <div key={`${item.slug}-${item.color}-${item.size}`} className="flex gap-6 border-b border-gray-200 pb-6">
                            <div className="relative w-24 h-32 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
                                <Image src={item.images[0]} alt={item.name} fill className="object-cover" />
                            </div>

                            <div className="flex-1 flex flex-col justify-between">
                                <div>
                                    <div className="flex justify-between">
                                        <h3 className="font-medium text-lg text-[#333333]">{item.name}</h3>
                                        <p className="font-medium text-[#333333]">{symbol}{(item.price * item.quantity * rate).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
                                    </div>
                                    <p className="text-sm text-gray-500 mt-1">{item.category}</p>
                                    <div className="mt-2 text-sm text-gray-600">
                                        <p>Color: {item.color}</p>
                                        <p>Size: {item.size}</p>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center mt-4">
                                    <div className="flex items-center border border-gray-300 rounded-md">
                                        <button
                                            onClick={() => updateQuantity(item.slug, item.color, item.size, Math.max(1, item.quantity - 1))}
                                            className="p-2 hover:text-[#5A7D5C]"
                                        >
                                            <FiMinus size={14} />
                                        </button>
                                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.slug, item.color, item.size, item.quantity + 1)}
                                            className="p-2 hover:text-[#5A7D5C]"
                                        >
                                            <FiPlus size={14} />
                                        </button>
                                    </div>

                                    <button
                                        onClick={() => removeItem(item.slug, item.color, item.size)}
                                        className="text-red-500 hover:text-red-700 transition-colors"
                                    >
                                        <FiTrash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-[#F8F6F1] p-6 rounded-lg border border-[#5A7D5C]/20 sticky top-24">
                        <h2 className="font-serif text-xl font-bold text-[#333333] mb-6">Order Summary</h2>
                        <div className="space-y-4 text-sm text-gray-600">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>{symbol}{(getCartTotal() * rate).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span className="text-[#5A7D5C] font-medium">Free</span>
                            </div>
                            <div className="border-t border-gray-300 pt-4 flex justify-between font-bold text-lg text-[#333333]">
                                <span>Total</span>
                                <span>{symbol}{(getCartTotal() * rate).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                            </div>
                        </div>

                        <Link
                            href="/checkout"
                            className="block w-full bg-[#333333] text-white text-center py-4 rounded-md font-medium mt-8 hover:bg-black transition-colors shadow-lg"
                        >
                            PROCEED TO CHECKOUT
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

```

---

## File: app\checkout\page.js

```js
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useCartStore } from '@/lib/store';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
    const [step, setStep] = useState(1);
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { items, getCartTotal, clearCart } = useCartStore();
    const router = useRouter();
    const [orderId, setOrderId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    if (items.length === 0 && step !== 3) {
        return <div className="p-12 text-center">Your cart is empty.</div>;
    }

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            // Get logged-in user
            const userData = localStorage.getItem('user');
            let userId = null;
            if (userData) {
                try {
                    const user = JSON.parse(userData);
                    userId = user.id;
                } catch (e) {
                    console.error('Failed to parse user data');
                }
            }

            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId, // Include user ID if logged in
                    items,
                    shippingAddress: data,
                    subtotal: getCartTotal(),
                    tax: 0,
                    total: getCartTotal(),
                }),
            });

            if (res.ok) {
                const order = await res.json();
                setOrderId(order.orderId);
                clearCart();
                setStep(3);
            } else {
                alert('Failed to place order');
            }
        } catch (error) {
            console.error(error);
            alert('Error placing order');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <div className="mb-8 flex justify-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-[#5A7D5C] text-white' : 'bg-gray-200'}`}>1</div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-[#5A7D5C] text-white' : 'bg-gray-200'}`}>2</div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-[#5A7D5C] text-white' : 'bg-gray-200'}`}>3</div>
            </div>

            {step === 1 && (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <h2 className="text-2xl font-serif font-bold">Shipping Address</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input {...register('name', { required: true })} placeholder="Full Name" className="p-3 border rounded w-full" />
                        <input {...register('email', { required: true })} placeholder="Email" type="email" className="p-3 border rounded w-full" />
                        <input {...register('phone', { required: true })} placeholder="Phone" className="p-3 border rounded w-full" />
                        <input {...register('address', { required: true })} placeholder="Address" className="p-3 border rounded w-full md:col-span-2" />
                        <input {...register('city', { required: true })} placeholder="City" className="p-3 border rounded w-full" />
                        <input {...register('postalCode', { required: true })} placeholder="Postal Code" className="p-3 border rounded w-full" />
                    </div>

                    <div className="mt-8">
                        <h2 className="text-2xl font-serif font-bold mb-4">Order Review</h2>
                        <div className="space-y-2 mb-4">
                            {items.map(item => (
                                <div key={`${item.slug}-${item.color}-${item.size}`} className="flex justify-between text-sm">
                                    <span>{item.name} ({item.size}, {item.color}) x {item.quantity}</span>
                                    <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                                </div>
                            ))}
                            <div className="border-t pt-2 font-bold flex justify-between">
                                <span>Total</span>
                                <span>₹{getCartTotal().toLocaleString('en-IN')}</span>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#333333] text-white py-4 rounded font-medium hover:bg-black transition-colors"
                        >
                            {loading ? 'Processing...' : 'PLACE ORDER'}
                        </button>
                    </div>
                </form>
            )}

            {step === 3 && (
                <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <h2 className="text-3xl font-serif font-bold text-[#333333]">Order Confirmed!</h2>
                    <p className="text-gray-600">Thank you for your purchase. Your order ID is:</p>
                    <div className="bg-gray-100 p-4 rounded text-xl font-mono font-bold select-all">
                        {orderId}
                    </div>
                    <p className="text-sm text-gray-500">Use this ID to track your order.</p>
                    <button onClick={() => router.push('/')} className="text-[#5A7D5C] font-medium underline">
                        Return to Home
                    </button>
                </div>
            )}
        </div>
    );
}

```

---

## File: app\collections\[category]\CollectionClient.jsx

```jsx
'use client';

import { useState, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';
import { FiChevronRight, FiFilter } from 'react-icons/fi';

export default function CollectionClient({ initialProducts }) {
    const [products, setProducts] = useState(initialProducts);
    const [sort, setSort] = useState('featured');
    const [priceRange, setPriceRange] = useState([0, 10000]);
    const [sidebarExpanded, setSidebarExpanded] = useState(false);

    // Filter and Sort logic
    useEffect(() => {
        let filtered = [...initialProducts];

        // Filter by price
        filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

        // Sort
        if (sort === 'price_asc') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sort === 'price_desc') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (sort === 'newest') {
            filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }
        // 'featured' is default, assume initial order or specific field

        setProducts(filtered);
    }, [sort, priceRange, initialProducts]);

    return (
        <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar Filters - Hover to Expand */}
            <div
                className={`hidden md:block transition-all duration-300 ${sidebarExpanded ? 'w-64' : 'w-16'}`}
                onMouseEnter={() => setSidebarExpanded(true)}
                onMouseLeave={() => setSidebarExpanded(false)}
            >
                <div className="sticky top-4 space-y-4">
                    {/* Collapsed State - Icon Only */}
                    {!sidebarExpanded && (
                        <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                            <div className="flex flex-col items-center gap-4">
                                <FiFilter size={24} className="text-[#5A7D5C]" />
                                <div className="writing-mode-vertical text-sm font-medium text-gray-600">
                                    Filters
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Expanded State */}
                    {sidebarExpanded && (
                        <>
                            <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                                <h3 className="font-serif text-lg font-bold text-[#333333] mb-4 border-b pb-2">Sort By</h3>
                                <div className="space-y-2">
                                    {[
                                        { label: 'Featured', value: 'featured' },
                                        { label: 'Price: Low to High', value: 'price_asc' },
                                        { label: 'Price: High to Low', value: 'price_desc' },
                                        { label: 'Newest Arrivals', value: 'newest' }
                                    ].map((option) => (
                                        <button
                                            key={option.value}
                                            onClick={() => setSort(option.value)}
                                            className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${sort === option.value
                                                ? 'bg-[#5A7D5C] text-white font-medium'
                                                : 'text-gray-600 hover:bg-gray-50 hover:text-[#5A7D5C]'
                                                }`}
                                        >
                                            {option.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                                <h3 className="font-serif text-lg font-bold text-[#333333] mb-4 border-b pb-2">Price Range</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2">
                                        <div className="relative flex-1">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">₹</span>
                                            <input
                                                type="number"
                                                value={priceRange[0]}
                                                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                                                className="w-full pl-6 pr-2 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#5A7D5C]"
                                                placeholder="Min"
                                            />
                                        </div>
                                        <span className="text-gray-400">-</span>
                                        <div className="relative flex-1">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">₹</span>
                                            <input
                                                type="number"
                                                value={priceRange[1]}
                                                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                                                className="w-full pl-6 pr-2 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#5A7D5C]"
                                                placeholder="Max"
                                            />
                                        </div>
                                    </div>
                                    <div className="pt-2">
                                        <input
                                            type="range"
                                            min="0"
                                            max="10000"
                                            value={priceRange[1]}
                                            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#5A7D5C]"
                                        />
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Mobile Filters - Always Visible */}
            <div className="md:hidden w-full space-y-4">
                <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                    <h3 className="font-serif text-lg font-bold text-[#333333] mb-4 border-b pb-2">Sort By</h3>
                    <div className="space-y-2">
                        {[
                            { label: 'Featured', value: 'featured' },
                            { label: 'Price: Low to High', value: 'price_asc' },
                            { label: 'Price: High to Low', value: 'price_desc' },
                            { label: 'Newest Arrivals', value: 'newest' }
                        ].map((option) => (
                            <button
                                key={option.value}
                                onClick={() => setSort(option.value)}
                                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${sort === option.value
                                    ? 'bg-[#5A7D5C] text-white font-medium'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-[#5A7D5C]'
                                    }`}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                    <h3 className="font-serif text-lg font-bold text-[#333333] mb-4 border-b pb-2">Price Range</h3>
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="relative flex-1">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">₹</span>
                                <input
                                    type="number"
                                    value={priceRange[0]}
                                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                                    className="w-full pl-6 pr-2 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#5A7D5C]"
                                    placeholder="Min"
                                />
                            </div>
                            <span className="text-gray-400">-</span>
                            <div className="relative flex-1">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">₹</span>
                                <input
                                    type="number"
                                    value={priceRange[1]}
                                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                                    className="w-full pl-6 pr-2 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#5A7D5C]"
                                    placeholder="Max"
                                />
                            </div>
                        </div>
                        <div className="pt-2">
                            <input
                                type="range"
                                min="0"
                                max="10000"
                                value={priceRange[1]}
                                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#5A7D5C]"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <div className="flex-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
                {products.length === 0 && (
                    <p className="text-center text-gray-500 mt-12">No products found matching your filters.</p>
                )}
            </div>
        </div>
    );
}

```

---

## File: app\collections\[category]\page.js

```js
import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import CollectionClient from './CollectionClient';

export default async function CollectionPage({ params, searchParams }) {
    await dbConnect();
    const { category } = params;
    const { search } = searchParams;

    let query = {};
    if (category !== 'all') {
        const categoryMap = {
            'kurti-tops': 'Kurti/Tops',
            'co-ord-sets': 'Co-Ord Sets',
            'boho-pants': 'Boho Pants'
        };

        const dbCategory = categoryMap[category] || category;
        if (dbCategory) {
            // Case insensitive regex for category matching
            query.category = { $regex: new RegExp(dbCategory, 'i') };
        }
    }

    if (search) {
        query.$or = [
            { name: { $regex: new RegExp(search, 'i') } },
            { description: { $regex: new RegExp(search, 'i') } },
            { slug: { $regex: new RegExp(search, 'i') } }
        ];
    }

    const products = await Product.find(query).lean();
    const serializedProducts = JSON.parse(JSON.stringify(products));

    const descriptions = {
        'kurti-tops': "Discover our exclusive range of kurtis and tops, designed to blend tradition with contemporary style. Each piece comes with a complementary matching fabric earring.",
        'co-ord-sets': "Experience the perfect coordination with our co-ord sets – matching tops and bottoms designed to elevate your wardrobe. Complete your look with the complimentary fabric earring that matches your outfit.",
        'boho-pants': "Embrace comfort and style with our bohemian pants collection. Perfect for casual outings, beach days, and relaxed gatherings. Each pair is a statement of effortless elegance."
    };

    const description = descriptions[category] || "";

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
                <h1 className="font-serif text-4xl font-bold text-[#333333] mb-4 uppercase">
                    {category === 'all' ? 'All Products' : category.replace(/-/g, ' ')} COLLECTION
                </h1>
                {description && (
                    <p className="text-gray-600 max-w-3xl text-lg leading-relaxed mb-4">
                        {description}
                    </p>
                )}
                <p className="font-bold text-[#333333]">
                    {serializedProducts.length} Products Available
                </p>
            </div>
            <CollectionClient initialProducts={serializedProducts} />
        </div>
    );
}

```

---

## File: app\globals.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  background-color: #F8F6F1;
  color: #333333;
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}

```

---

## File: app\layout.js

```js
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import ChatWidget from "@/components/ChatWidget";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata = {
    title: "EKRAM ORIGINAL",
    description: "Heritage meets modern fashion.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${playfair.variable} font-sans bg-[#F8F6F1] text-[#333333]`}>
                <Navbar />
                <main className="min-h-screen">
                    {children}
                </main>
                <Footer />
                <ChatWidget />
            </body>
        </html>
    );
}

```

---

## File: app\page.js

```js
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import dbConnect from '@/lib/db';
import Product from '@/models/Product';

import CollectionCard from '@/components/CollectionCard';

async function getFeaturedProducts() {
    await dbConnect();
    // In a real app, we'd fetch from API or DB directly. Since this is a server component, we can use DB directly.
    // We use lean() to get plain JS objects.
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
        <div className="space-y-20 pb-20">
            {/* Hero Section */}
            <section className="relative h-[80vh] w-full bg-[#EAE6DE] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="w-full h-full bg-gradient-to-r from-[#EAE6DE] to-[#F8F6F1]" />
                </div>

                <div className="relative z-10 text-center space-y-6 max-w-3xl px-4">
                    <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#333333] leading-tight">
                        Heritage Woven in <span className="text-[#5A7D5C]">Style</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                        Discover the timeless bond of family and fashion. Handcrafted ethnic wear for the modern woman.
                    </p>
                    <Link
                        href="/collections/all"
                        className="inline-block bg-[#5A7D5C] text-white px-8 py-4 rounded-md font-medium text-lg hover:bg-[#4a6b4c] transition-all transform hover:scale-105 shadow-lg"
                    >
                        EXPLORE COLLECTION
                    </Link>
                </div>
            </section>


            {/* Featured Collections */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12 text-[#333333]">Curated Collections</h2>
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
                <div className="flex justify-between items-end mb-12">
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#333333]">Best Sellers</h2>
                    <Link href="/collections/all" className="text-[#5A7D5C] font-medium hover:text-[#D4AF37] transition-colors border-b border-[#5A7D5C] pb-1">
                        View All
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuredProducts.length > 0 ? featuredProducts.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    )) : (
                        <p className="col-span-4 text-center text-gray-500">No products found. Please seed the database.</p>
                    )}
                </div>
            </section>

            {/* Brand Story Snippet */}
            <section className="bg-[#F3F0E9] py-20">
                <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#333333]">Our Legacy</h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        &quot;EKRAMORIGINAL is more than just a clothing brand; it&apos;s a heartfelt legacy woven by three generations of women...&quot;
                    </p>
                    <Link href="/pages/about-us" className="inline-block text-[#5A7D5C] font-bold hover:text-[#D4AF37] transition-colors mt-4">
                        READ OUR STORY &rarr;
                    </Link>
                </div>
            </section>
        </div>
    );
}

```

---

## File: app\pages\about-us\page.js

```js
import Image from 'next/image';

export default function AboutUsPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div className="relative h-[600px] w-full rounded-lg overflow-hidden shadow-xl">
                    <Image
                        src="https://placehold.co/600x800/5A7D5C/FFF?text=Founders"
                        alt="EKRAM Founders"
                        fill
                        className="object-cover"
                    />
                </div>

                <div className="space-y-8">
                    <h1 className="font-serif text-5xl font-bold text-[#333333]">About Us</h1>
                    <div className="prose prose-lg text-gray-600 leading-relaxed space-y-6">
                        <p>
                            <strong>EKRAM ORIGINAL</strong> is more than just a clothing brand; it&apos;s a heartfelt legacy woven by three generations of women—a grandmother, mother, and granddaughter—each bringing their unique flair to the tapestry of fashion.
                        </p>
                        <p>
                            Rooted in tradition yet embracing modernity, our brand celebrates the timeless bond of family and the artistry passed down through generations. Our signature offering—matching fabric earrings with every outfit—embodies our commitment to detail, ensuring that every ensemble tells a cohesive and captivating story. By integrating accessories seamlessly with attire, we provide our customers with a distinctive style statement that resonates with individuality and elegance.
                        </p>
                        <h3 className="font-serif text-2xl font-bold text-[#333333] pt-4">Our Mission and Vision</h3>
                        <p>
                            At <strong>EKRAM ORIGINAL</strong>, our mission is to democratize fashion by offering good-quality, affordable clothing that doesn&apos;t compromise on uniqueness or style. We envision a world where every woman, regardless of her background, can express herself confidently through thoughtfully designed outfits that reflect both heritage and contemporary trends.
                        </p>
                        <p>
                            Our dedication to craftsmanship ensures that each piece is not only aesthetically pleasing but also durable and comfortable. By fostering a community that values authenticity and creativity, we aim to inspire women to embrace their individuality and carry forward the legacy of empowered femininity.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

```

---

## File: app\pages\contact-us\page.js

```js
'use client';

import { useForm } from 'react-hook-form';

export default function ContactUsPage() {
    const { register, handleSubmit, reset } = useForm();

    const onSubmit = (data) => {
        alert('Message sent! We will get back to you soon.');
        reset();
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="max-w-3xl mx-auto">
                <h1 className="font-serif text-4xl font-bold text-[#333333] mb-8 text-center">Contact Us</h1>
                <p className="text-center text-gray-600 mb-12">
                    We’d love to hear from you! Whether you have a question about our products, your order, or anything else, our team is here to help.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white p-8 rounded-lg shadow-sm border border-gray-100">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Name</label>
                            <input {...register('name', { required: true })} className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#5A7D5C]" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Email</label>
                            <input {...register('email', { required: true })} type="email" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#5A7D5C]" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Subject</label>
                        <input {...register('subject', { required: true })} className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#5A7D5C]" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Message</label>
                        <textarea {...register('message', { required: true })} rows={6} className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#5A7D5C]" />
                    </div>

                    <button type="submit" className="w-full bg-[#333333] text-white py-4 rounded font-medium hover:bg-black transition-colors">
                        SEND MESSAGE
                    </button>
                </form>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 text-center">
                    <div>
                        <h3 className="font-bold text-[#333333] mb-2">Email</h3>
                        <p className="text-gray-600">support@ekramoriginal.com</p>
                    </div>
                    <div>
                        <h3 className="font-bold text-[#333333] mb-2">Phone</h3>
                        <p className="text-gray-600">9090131513</p>
                    </div>
                    <div>
                        <h3 className="font-bold text-[#333333] mb-2">Website</h3>
                        <p className="text-gray-600">www.ekramoriginal.com</p>
                    </div>
                    <div>
                        <h3 className="font-bold text-[#333333] mb-2">Address</h3>
                        <p className="text-gray-600">G-1 104/105 Bhoomi Park Phase 2, Malad (West), Mumbai 400095</p>
                    </div>
                </div>
                <div className="mt-8 text-center">
                    <h3 className="font-bold text-[#333333] mb-2">Availability</h3>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        We are available 24/7 — we’re just a message away, any day, any time. We do our best to respond to all inquiries within 24–48 hours.
                    </p>
                </div>
            </div>
        </div>
    );
}

```

---

## File: app\pages\track-order\page.js

```js
'use client';

import { useState, useEffect } from 'react';

export default function TrackOrderPage() {
    const [orderId, setOrderId] = useState('');
    const [order, setOrder] = useState(null);
    const [userOrders, setUserOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Get logged-in user
        const userData = localStorage.getItem('user');
        if (userData) {
            try {
                const parsedUser = JSON.parse(userData);
                setUser(parsedUser);
                // Fetch user's orders
                fetchUserOrders(parsedUser.id);
            } catch (e) {
                console.error('Failed to parse user data');
            }
        }
    }, []);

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

    return (
        <div className="max-w-6xl mx-auto px-4 py-12 min-h-[60vh]">
            <h1 className="font-serif text-4xl font-bold text-[#333333] mb-2 text-center">Track Order</h1>
            <h3 className="font-serif text-xl font-medium text-[#333333] mb-6 text-center">Real-Time Order Tracking</h3>

            {/* Manual Order Tracking */}
            <div className="max-w-md mx-auto mb-12">
                <p className="text-center text-gray-600 mb-8">
                    Enter your tracking number to monitor your delivery in real-time and stay updated on your package status.
                </p>

                <form onSubmit={handleTrack} className="mb-8">
                    <div className="mb-4">
                        <label className="block text-sm font-bold text-gray-700 mb-2">Your Tracking Number:</label>
                        <input
                            type="text"
                            value={orderId}
                            onChange={(e) => setOrderId(e.target.value)}
                            placeholder="Enter Order ID"
                            className="w-full p-4 border border-gray-300 rounded focus:outline-none focus:border-[#5A7D5C]"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#333333] text-white px-8 py-4 rounded font-medium hover:bg-black transition-colors"
                    >
                        {loading ? 'TRACKING...' : 'TRACK'}
                    </button>
                </form>

                <div className="text-center space-y-6">
                    <div className="bg-gray-50 p-6 rounded-lg">
                        <p className="font-bold text-[#333333] mb-2">Need help?</p>
                        <p className="text-gray-600">
                            Contact us at <a href="mailto:contact@ekramoriginal.com" className="text-[#5A7D5C] hover:underline">contact@ekramoriginal.com</a> or call <a href="tel:9090131513" className="text-[#5A7D5C] hover:underline">9090131513</a>
                        </p>
                    </div>

                    <div className="text-left">
                        <p className="font-bold text-[#333333] mb-2">Typical Delivery Timeline:</p>
                        <ul className="list-disc pl-5 text-gray-600 space-y-1">
                            <li>India: 7-10 business days</li>
                            <li>International: 15-20 business days</li>
                        </ul>
                    </div>
                </div>
            </div>

            {error && (
                <div className="max-w-md mx-auto mb-8 bg-red-100 text-red-700 p-4 rounded text-center">
                    {error}
                </div>
            )}

            {/* User's Orders - Show if logged in */}
            {user && userOrders.length > 0 && !order && (
                <div className="mb-12">
                    <h2 className="font-serif text-2xl font-bold text-[#333333] mb-6 text-center">My Orders</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {userOrders.map((userOrder) => (
                            <div key={userOrder._id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="font-bold text-lg text-[#333333]">Order #{userOrder.orderId}</p>
                                        <p className="text-sm text-gray-500">{new Date(userOrder.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${userOrder.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                                        userOrder.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                                            'bg-yellow-100 text-yellow-800'
                                        }`}>
                                        {userOrder.status}
                                    </span>
                                </div>
                                <div className="border-t pt-4">
                                    <p className="text-sm text-gray-600 mb-2">
                                        {userOrder.items?.length || 0} item(s) • ₹{userOrder.total?.toLocaleString('en-IN')}
                                    </p>
                                    <button
                                        onClick={() => viewOrder(userOrder)}
                                        className="text-[#5A7D5C] text-sm font-bold hover:underline"
                                    >
                                        View Details →
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Order Details - Show when order is selected */}
            {order && (
                <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h2 className="text-2xl font-bold text-[#333333]">Order #{order.orderId}</h2>
                            <p className="text-gray-500">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-lg font-bold text-[#5A7D5C]">{order.status}</p>
                            <p className="text-sm text-gray-500">Est. Delivery: {new Date(order.estimatedDelivery).toLocaleDateString()}</p>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="relative flex justify-between mb-12">
                        {['Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'].map((step, idx) => {
                            const currentStepIdx = ['Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'].indexOf(order.status);
                            const isCompleted = idx <= currentStepIdx;

                            return (
                                <div key={step} className="flex flex-col items-center relative z-10 w-1/5">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-2 ${isCompleted ? 'bg-[#5A7D5C] text-white' : 'bg-gray-200 text-gray-500'}`}>
                                        {idx + 1}
                                    </div>
                                    <span className={`text-xs text-center ${isCompleted ? 'text-[#333333] font-medium' : 'text-gray-400'}`}>{step}</span>
                                </div>
                            );
                        })}
                        <div className="absolute top-4 left-0 w-full h-0.5 bg-gray-200 -z-0">
                            <div
                                className="h-full bg-[#5A7D5C] transition-all duration-500"
                                style={{ width: `${(['Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'].indexOf(order.status) / 4) * 100}%` }}
                            />
                        </div>
                    </div>

                    <div className="border-t pt-6">
                        <h3 className="font-bold mb-4">Items</h3>
                        <div className="space-y-4">
                            {order.items.map((item, idx) => (
                                <div key={idx} className="flex justify-between text-sm">
                                    <span>{item.name} x {item.quantity}</span>
                                    <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t mt-4 pt-4 flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>₹{order.total.toLocaleString('en-IN')}</span>
                        </div>
                    </div>

                    {/* Add Review Button for Delivered Orders */}
                    {order.status === 'Delivered' && user && (
                        <div className="border-t mt-6 pt-6">
                            <h3 className="font-bold mb-4">Received your order?</h3>
                            <p className="text-sm text-gray-600 mb-4">Share your experience and help other customers make informed decisions.</p>
                            <div className="space-y-3">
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
                    )}

                    {user && (
                        <button
                            onClick={() => setOrder(null)}
                            className="mt-6 text-[#5A7D5C] font-medium hover:underline"
                        >
                            ← Back to My Orders
                        </button>
                    )}
                </div>
            )}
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
            <div className="flex items-center justify-between p-3 bg-green-50 rounded border border-green-200">
                <span className="text-sm text-green-700">✓ Review submitted for {productName}</span>
            </div>
        );
    }

    return (
        <>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="text-sm font-medium">{productName}</span>
                <button
                    onClick={() => setShowModal(true)}
                    className="text-[#5A7D5C] text-sm font-bold hover:underline"
                >
                    Write a Review
                </button>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-md w-full p-6">
                        <h2 className="font-serif text-2xl font-bold text-[#333333] mb-4">Write a Review</h2>
                        <p className="text-sm text-gray-600 mb-4">for {productName}</p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                                <div className="flex gap-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setRating(star)}
                                            className={`text-3xl ${star <= rating ? 'text-[#D4AF37]' : 'text-gray-300'}`}
                                        >
                                            ★
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Review Title</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#5A7D5C]"
                                    placeholder="Sum up your experience"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Your Review</label>
                                <textarea
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#5A7D5C]"
                                    rows="4"
                                    placeholder="Tell us about your experience with this product"
                                    required
                                />
                            </div>

                            {error && (
                                <div className="bg-red-50 text-red-500 text-sm p-3 rounded">
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="bg-green-50 text-green-600 text-sm p-3 rounded">
                                    Review submitted successfully!
                                </div>
                            )}

                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 px-4 py-3 border border-gray-300 rounded font-medium hover:bg-gray-50"
                                    disabled={loading}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-3 bg-[#333333] text-white rounded font-medium hover:bg-black disabled:opacity-50"
                                    disabled={loading}
                                >
                                    {loading ? 'Submitting...' : 'Submit Review'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

```

---

## File: app\policies\[policy]\page.js

```js
export default function PolicyPage({ params }) {
    const { policy } = params;

    const policies = {
        'returns': <ReturnPolicy />,
        'shipping': <ShippingPolicy />,
        'cancellation': <CancellationPolicy />,
        'terms': <TermsConditions />,
        'disclaimer': <Disclaimer />,
        'privacy': <PrivacyPolicy />
    };

    const content = policies[policy];

    if (!content) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-20 text-center">
                <h1 className="font-serif text-4xl font-bold text-[#333333] mb-4">Policy Not Found</h1>
                <p className="text-gray-600">The policy you are looking for does not exist.</p>
                <p className="text-sm text-gray-400 mt-4">Requested: {policy}</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-20">
            {content}
        </div>
    );
}

function ReturnPolicy() {
    return (
        <div className="prose prose-lg max-w-none text-gray-600">
            <h1 className="font-serif text-4xl font-bold text-[#333333] mb-8">Return & Refund Policy</h1>
            <p className="font-bold">Effective Date: September 10, 2025</p>
            <p>At Ekram Original, customer satisfaction is our priority. Please read our Return & Refund Policy carefully before making a purchase.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">1. Eligibility for Returns</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>Returns are accepted only for <strong>defective, damaged, or incorrect items</strong>.</li>
                <li>Customized, altered, or made-to-order items are <strong>not eligible</strong> for return.</li>
                <li>Returns are only accepted when the complimentary matching fabric earrings are included with the product.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">2. Return Window</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>You must raise a return request within <strong>3 days</strong> of receiving your order.</li>
                <li>Requests made after this period will not be accepted.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">3. Return Process</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>Contact our customer service with your order details and photos of the item.</li>
                <li>Once approved, you will receive return instructions.</li>
                <li>The item must be unused, with original packaging and tags intact.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">4. Refunds</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>Once we receive and inspect the returned item, we will notify you of the refund approval.</li>
                <li>Approved refunds will be processed to your original method of payment within <strong>7–10 business days</strong>.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">5. Exchanges</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>We offer exchanges only for the same item in a different size or color (subject to availability).</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">6. Shipping for Returns</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>Customers are responsible for return shipping costs unless the item was damaged or incorrect.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">7. Non-Returnable Items</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>Gift cards, accessories, and clearance items are not eligible for return.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">8. Contact Us</h3>
            <p>For assistance with returns or refunds, please contact:</p>
            <p className="mt-2">
                <strong>📧 Email:</strong> contact@ekramoriginal.com<br />
                <strong>📞 Phone:</strong> 9090131513
            </p>
        </div>
    );
}

function ShippingPolicy() {
    return (
        <div className="prose prose-lg max-w-none text-gray-600">
            <h1 className="font-serif text-4xl font-bold text-[#333333] mb-8">Shipping Policy</h1>
            <p className="font-bold">Effective Date: September 10, 2025</p>
            <p>Thank you for shopping with Ekram Original. This Shipping Policy outlines the terms and conditions related to the delivery of products purchased through our website.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">1. Shipping Locations</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>We currently ship across India and offer limited international shipping.</li>
                <li>For international orders, delivery times and shipping rates may vary.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">2. Shipping Timeframe</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li><strong>Order Processing:</strong> 1-3 business days.</li>
                <li><strong>India Delivery:</strong> Estimated 7-10 business days.</li>
                <li><strong>International Delivery:</strong> Estimated 15-20 business days depending on location.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">3. Shipping Charges</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>For International orders, shipping charges are calculated at checkout based on weight, size, and destination.</li>
                <li>Free shipping may be offered on select orders or during promotional periods.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">4. Tracking Orders</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>Once your order is shipped, you will receive a tracking number via email or SMS.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">5. Delays and Exceptions</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>Delivery times are estimated and not guaranteed. Delays may occur due to weather, holidays, or courier service disruptions.</li>
                <li>Ekram Original is not responsible for delays once the product is handed over to the courier.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">6. Address Accuracy</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>Please ensure all shipping details are correct. We are not responsible for orders shipped to incorrect addresses.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">7. Lost or Damaged Packages</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>If your package is lost or arrives damaged, please contact us within <strong>48 hours</strong> of delivery.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">8. Contact Us</h3>
            <p>For any shipping-related inquiries, please contact:</p>
            <p className="mt-2">
                <strong>📧 Email:</strong> contact@ekramoriginal.com<br />
                <strong>📞 Phone:</strong> 9090131513
            </p>
        </div>
    );
}

function CancellationPolicy() {
    return (
        <div className="prose prose-lg max-w-none text-gray-600">
            <h1 className="font-serif text-4xl font-bold text-[#333333] mb-8">Cancellation Policy</h1>
            <p className="font-bold">Effective Date: September 10, 2025</p>
            <p>At Ekram Original, we understand that sometimes plans change. Our cancellation policy is designed to be fair to both our customers and our business operations.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">1. Order Cancellation by Customer</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>You may request to cancel your order <strong>within 12 hours</strong> of placing it.</li>
                <li>Cancellations can only be made <strong>before</strong> the order has been processed or shipped.</li>
                <li>Once the order is packed or dispatched, it <strong>cannot be cancelled</strong>.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">2. How to Cancel</h3>
            <p>To cancel your order, please contact our customer support team immediately with your order number via:</p>
            <ul className="list-disc pl-5 space-y-2 mt-2">
                <li><strong>📧 Email:</strong> contact@ekramoriginal.com</li>
                <li><strong>📞 Phone:</strong> 9090131513</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">3. Refund for Cancelled Orders</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>If the cancellation is approved, the full amount will be refunded to your original payment method within <strong>7–10 business days</strong>.</li>
                <li>Refund timelines may vary depending on your payment provider.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">4. Order Cancellation by Ekram Original</h3>
            <p>We reserve the right to cancel orders due to:</p>
            <ul className="list-disc pl-5 space-y-2 mt-2">
                <li>Unavailability of stock</li>
                <li>Payment failure or incomplete payment</li>
                <li>Incorrect pricing or product information</li>
                <li>Suspected fraud or abuse</li>
            </ul>
            <p className="mt-4">If we cancel your order, you will be notified and refunded in full.</p>
        </div>
    );
}

function TermsConditions() {
    return (
        <div className="prose prose-lg max-w-none text-gray-600">
            <h1 className="font-serif text-4xl font-bold text-[#333333] mb-8">Terms & Conditions</h1>
            <p className="font-bold">Effective Date: September 10, 2025</p>
            <p>Welcome to Ekram Original. By accessing and using our website (www.ekramoriginal.com), you agree to comply with and be bound by the following Terms and Conditions. Please read them carefully before using our site or placing an order.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">1. Company Information</h3>
            <p>Ekram Original is an Indian-based ecommerce platform that offers premium quality fabrics and exclusive women&apos;s dresses. Throughout the site, the terms “we,” “us,” and “our” refer to Ekram Original.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">2. Use of Website</h3>
            <p>You agree to:</p>
            <ul className="list-disc pl-5 space-y-2">
                <li>Use our website only for lawful purposes.</li>
                <li>Not reproduce, duplicate, copy, sell, resell, or exploit any portion of the website without express written permission by us.</li>
                <li>Not engage in any activity that interferes with the performance of the website.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">3. Products and Services</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>We offer curated collections of fine fabrics and women&apos;s apparel.</li>
                <li>All products are subject to availability.</li>
                <li>We reserve the right to limit quantities and discontinue any product at any time.</li>
                <li>Descriptions and images of products are for reference only. Colors may vary slightly due to screen resolution or lighting.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">4. Pricing and Payment</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>All prices are listed in INR and include applicable taxes.</li>
                <li>We reserve the right to modify prices without prior notice.</li>
                <li>Payments can be made via secure online payment gateways. By placing an order, you authorize us to charge your selected payment method.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">5. Shipping and Delivery</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>We offer domestic and international shipping options.</li>
                <li>Estimated delivery times are provided during checkout but may vary due to external factors.</li>
                <li>Ekram Original is not liable for delays caused by courier services or unforeseen circumstances.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">6. Return and Exchange Policy</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>We accept returns only for damaged or defective items.</li>
                <li>Customers must raise a return request within <strong>3 days</strong> of receiving the product.</li>
                <li>Customized or altered items are not eligible for return or exchange.</li>
                <li>For full details, please refer to our Returns & Refund Policy.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">7. Intellectual Property</h3>
            <p>All content on this site—including images, text, graphics, logos, and product designs—is the property of Ekram Original and is protected by intellectual property laws. Unauthorized use is strictly prohibited.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">8. User Accounts</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
                <li>We reserve the right to terminate accounts or cancel orders at our sole discretion.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">9. Limitation of Liability</h3>
            <p>Ekram Original shall not be held liable for any indirect, incidental, or consequential damages arising from your use of the site or purchase of products.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">10. Governing Law</h3>
            <p>These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes will be subject to the exclusive jurisdiction of the courts of Mumbai, Maharashtra.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">11. Changes to Terms</h3>
            <p>We reserve the right to update, change, or replace any part of these Terms and Conditions at any time. It is your responsibility to check this page periodically.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">12. Contact Information</h3>
            <p>If you have any questions about these Terms, please contact us at:</p>
            <ul className="list-disc pl-5 space-y-2 mt-2">
                <li><strong>📧 Email:</strong> contact@ekramoriginal.com</li>
                <li><strong>📞 Phone:</strong> 9090131513</li>
                <li><strong>🌐 Website:</strong> www.ekramoriginal.com</li>
            </ul>
        </div>
    );
}

function Disclaimer() {
    return (
        <div className="prose prose-lg max-w-none text-gray-600">
            <h1 className="font-serif text-4xl font-bold text-[#333333] mb-8">Disclaimer</h1>
            <p className="font-bold">Effective Date: September 10, 2025</p>
            <p>The information provided by <strong>Ekram Original</strong> (“we,” “our,” or “us”) on this website is for general informational purposes only. By using our website, you agree to the terms outlined in this disclaimer.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">1. Product Information</h3>
            <p>We strive to display our products as accurately as possible, including colors, textures, and descriptions. However, due to variations in screen settings and lighting, actual colors may slightly differ from what appears on your device. Fabric texture and finish may also vary slightly due to the nature of materials used.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">2. Handmade & Custom Elements</h3>
            <p>Some products may be handcrafted or custom-made, and slight variations are expected and add to the uniqueness of each item. These are not considered defects.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">3. Pricing & Availability</h3>
            <p>Prices are subject to change without notice. While we do our best to maintain accurate stock levels, availability is not guaranteed until the order is confirmed.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">4. Website Content</h3>
            <p>All content, images, product descriptions, and text on this site are the property of Ekram Original. Unauthorized use or reproduction of our material is prohibited.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">5. Limitation of Liability</h3>
            <p>We do not accept liability for any direct, indirect, incidental, or consequential damages that result from the use of our products or website. All purchases and interactions are at your own discretion and risk.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">6. External Links</h3>
            <p>Our website may contain links to third-party websites for your convenience. We do not endorse and are not responsible for the content, accuracy, or practices of these external sites.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">7. Contact Us</h3>
            <p>For any questions regarding this disclaimer, please contact us at:</p>
            <p className="mt-2">
                <strong>📧 Email:</strong> contact@ekramoriginal.com<br />
                <strong>📞 Phone:</strong> 9090131513
            </p>
        </div>
    );
}

function PrivacyPolicy() {
    return (
        <div className="prose prose-lg max-w-none text-gray-600">
            <h1 className="font-serif text-4xl font-bold text-[#333333] mb-8">Privacy Policy</h1>
            <p className="font-bold">Effective Date: September 10, 2025</p>
            <p>Ekram Original values your privacy and is committed to protecting your personal information. This Privacy Policy outlines how we collect, use, and safeguard your data when you visit our website or make a purchase.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">1. Information We Collect</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li><strong>Personal details:</strong> Name, email address, shipping address, and phone number.</li>
                <li><strong>Payment information:</strong> Processed through secure payment gateways.</li>
                <li><strong>Browsing data:</strong> IP address and cookies for analytics and user experience.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">2. How We Use Your Information</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>To process your orders and provide customer service.</li>
                <li>To personalize your shopping experience.</li>
                <li>To send promotional offers and updates (if you opt-in).</li>
                <li>To improve our website and services.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">3. Sharing Your Information</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>We do not sell, trade, or rent your personal information.</li>
                <li>Your data may be shared with trusted third-party service providers (e.g., couriers, payment processors) only for order fulfillment.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">4. Cookies</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>Our site uses cookies to enhance your browsing experience.</li>
                <li>You can choose to disable cookies through your browser settings.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">5. Data Security</h3>
            <p>We implement security measures to protect your information. However, no method of transmission over the Internet is 100% secure.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">6. Your Rights</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>You may request access to, correction, or deletion of your personal data.</li>
                <li>You may opt-out of marketing emails at any time.</li>
            </ul>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">7. Third-Party Links</h3>
            <p>Our site may contain links to other websites. We are not responsible for their privacy practices.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">8. Policy Updates</h3>
            <p>We reserve the right to update this Privacy Policy. Changes will be posted on this page.</p>

            <h3 className="font-serif text-2xl font-bold text-[#333333] mt-8 mb-4">9. Contact Us</h3>
            <p>If you have questions regarding this Privacy Policy, contact us at:</p>
            <p className="mt-2">
                <strong>📧 Email:</strong> contact@ekramoriginal.com<br />
                <strong>📞 Phone:</strong> 9090131513
            </p>
        </div>
    );
}

```

---

## File: app\products\[slug]\ProductDetailClient.jsx

```jsx
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiMinus, FiPlus, FiShare2, FiStar } from 'react-icons/fi';
import { useCartStore, useCurrencyStore } from '@/lib/store';
import ProductCard from '@/components/ProductCard';

export default function ProductDetailClient({ product, relatedProducts }) {
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || null);
    const [selectedSize, setSelectedSize] = useState(product.sizes.length === 1 ? product.sizes[0] : null);
    const [quantity, setQuantity] = useState(1);
    const [showSizeChart, setShowSizeChart] = useState(false);
    const [reviews, setReviews] = useState([]);
    const [reviewsData, setReviewsData] = useState(null);
    const addItem = useCartStore((state) => state.addItem);
    const { symbol, rate } = useCurrencyStore();

    // Fetch reviews
    useEffect(() => {
        fetchReviews();
    }, [product._id]);

    const fetchReviews = async () => {
        try {
            const res = await fetch(`/api/reviews?productId=${product._id}`);
            if (res.ok) {
                const data = await res.json();
                setReviewsData(data);
                setReviews(data.reviews || []);
            }
        } catch (err) {
            console.error('Failed to fetch reviews:', err);
        }
    };

    // Filter images based on selected color
    const filteredImages = product.images.filter(img => {
        if (!selectedColor) return true;
        const colorSlug = selectedColor.toLowerCase()
            .replace(/ & /g, '-and-')
            .replace(/\s+/g, '-');
        return img.toLowerCase().includes(colorSlug);
    });

    const displayImages = filteredImages.length > 0 ? filteredImages : product.images;

    const handleColorSelect = (colorName) => {
        setSelectedColor(colorName);
        setSelectedImage(0);
    };

    const handleAddToCart = () => {
        if (!selectedSize) {
            alert('Please select a size');
            return;
        }
        addItem(product, quantity, selectedColor, selectedSize);
        alert('Added to cart!');
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Image Gallery */}
                <div className="space-y-4">
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gray-100 group">
                        <Image
                            src={displayImages[selectedImage] || 'https://placehold.co/600x800'}
                            alt={product.name}
                            fill
                            className="object-cover object-center group-hover:scale-150 transition-transform duration-500 cursor-zoom-in"
                        />
                    </div>
                    <div className="flex space-x-4 overflow-x-auto pb-2">
                        {displayImages.map((img, idx) => (
                            <button
                                key={idx}
                                onClick={() => setSelectedImage(idx)}
                                className={`relative w-20 h-24 flex-shrink-0 rounded-md overflow-hidden border-2 ${selectedImage === idx ? 'border-[#5A7D5C]' : 'border-transparent'}`}
                            >
                                <Image src={img} alt="" fill className="object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div className="space-y-8">
                    <div>
                        <h1 className="font-serif text-4xl font-bold text-[#333333]">{product.name}</h1>
                        <p className="text-2xl font-medium text-[#5A7D5C] mt-2">{symbol}{(product.price * rate).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
                        <p className="text-sm text-gray-500 mt-1">Tax included.</p>
                    </div>

                    <div className="border-t border-b border-gray-200 py-6 space-y-6">
                        {/* Color Selector */}
                        {product.colors && product.colors.length > 0 && (
                            <div>
                                <h3 className="font-medium text-[#333333] mb-3">Color: <span className="text-gray-600">{selectedColor}</span></h3>
                                <div className="flex space-x-3">
                                    {product.colors.map((color) => (
                                        <button
                                            key={color.name}
                                            onClick={() => handleColorSelect(color.name)}
                                            className={`w-10 h-10 rounded-full border-2 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:scale-110 ${selectedColor === color.name ? 'border-[#5A7D5C] ring-2 ring-[#5A7D5C] ring-offset-2' : 'border-gray-200'}`}
                                            style={{
                                                backgroundColor: color.hex,
                                                backgroundImage: color.image ? `url(${color.image})` : 'none',
                                                backgroundSize: 'cover',
                                                backgroundPosition: 'center'
                                            }}
                                            title={color.name}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Size Selector */}
                        <div>
                            <div className="flex justify-between items-center mb-3">
                                <h3 className="font-medium text-[#333333]">Size</h3>
                                <button
                                    onClick={() => setShowSizeChart(true)}
                                    className="text-sm text-[#5A7D5C] underline flex items-center gap-1"
                                >
                                    Size Chart ✏️
                                </button>
                            </div>
                            <div className={`grid gap-3 ${product.sizes[0].length > 5 ? 'grid-cols-1' : 'grid-cols-4'}`}>
                                {product.sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`py-3 px-4 border rounded-md text-sm font-medium transition-colors ${selectedSize === size ? 'bg-[#5A7D5C] text-white border-[#5A7D5C]' : 'border-gray-300 text-[#333333] hover:border-[#5A7D5C]'}`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity */}
                        <div>
                            <h3 className="font-medium text-[#333333] mb-3">Quantity</h3>
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center border border-gray-300 rounded-md">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:text-[#5A7D5C]"><FiMinus /></button>
                                    <span className="w-12 text-center font-medium">{quantity}</span>
                                    <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:text-[#5A7D5C]"><FiPlus /></button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="space-y-4">
                        <button
                            onClick={handleAddToCart}
                            className="w-full bg-[#E8B4B8] text-[#333333] py-4 rounded-md font-bold hover:bg-[#d8a4a4] transition-colors shadow-lg transform hover:-translate-y-1"
                        >
                            ADD TO CART
                        </button>
                        <button className="w-full bg-[#D4AF37] text-white py-4 rounded-md font-bold hover:bg-[#c4a030] transition-colors shadow-lg transform hover:-translate-y-1">
                            BUY IT NOW
                        </button>
                    </div>

                    {/* Details */}
                    <div className="space-y-4 pt-6">
                        {product.includesEarrings && (
                            <div className="bg-[#F8F6F1] p-4 rounded-md border border-[#5A7D5C]/20">
                                <p className="text-[#5A7D5C] font-medium flex items-center gap-2">
                                    ✨ Includes Matching Fabric Earrings
                                </p>
                            </div>
                        )}
                        <div className="prose prose-sm text-gray-600">
                            <p><strong>Fabric:</strong> {product.fabric}</p>
                        </div>
                    </div>

                    {/* Expandable Sections */}
                    <div className="border-t border-gray-200 pt-6 space-y-4">
                        <details className="group border-b border-gray-100 pb-4 last:border-0" open>
                            <summary className="flex justify-between items-center font-medium cursor-pointer list-none text-[#333333] hover:text-[#5A7D5C] transition-colors">
                                <span>Description</span>
                                <span className="transition-transform duration-300 group-open:rotate-180"><FiPlus /></span>
                            </summary>
                            <div className="text-gray-600 mt-3 group-open:animate-fadeIn text-sm leading-relaxed whitespace-pre-line">
                                {product.description}
                            </div>
                        </details>

                        <details className="group border-b border-gray-100 pb-4 last:border-0">
                            <summary className="flex justify-between items-center font-medium cursor-pointer list-none text-[#333333] hover:text-[#5A7D5C] transition-colors">
                                <span>Wash Care</span>
                                <span className="transition-transform duration-300 group-open:rotate-180"><FiPlus /></span>
                            </summary>
                            <div className="text-gray-600 mt-3 group-open:animate-fadeIn text-sm leading-relaxed">
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>Machine wash with like colors</li>
                                    <li>Do not bleach</li>
                                    <li>Tumble dry medium</li>
                                    <li>Iron low</li>
                                    <li>Dry clean</li>
                                </ul>
                            </div>
                        </details>

                        <details className="group border-b border-gray-100 pb-4 last:border-0">
                            <summary className="flex justify-between items-center font-medium cursor-pointer list-none text-[#333333] hover:text-[#5A7D5C] transition-colors">
                                <span>Shipping & Taxes</span>
                                <span className="transition-transform duration-300 group-open:rotate-180"><FiPlus /></span>
                            </summary>
                            <div className="text-gray-600 mt-3 group-open:animate-fadeIn text-sm leading-relaxed">
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>Orders are processed within 1-3 business days</li>
                                    <li>Estimated delivery within India: 7-10 business days</li>
                                    <li>International orders: 15-20 business days depending on location</li>
                                    <li>Shipping charges are calculated at checkout based on weight, size, and destination</li>
                                    <li>Free shipping may be offered on select orders or during promotional periods</li>
                                    <li>Taxes included (as indicated on product pages)</li>
                                </ul>
                            </div>
                        </details>

                        <details className="group border-b border-gray-100 pb-4 last:border-0">
                            <summary className="flex justify-between items-center font-medium cursor-pointer list-none text-[#333333] hover:text-[#5A7D5C] transition-colors">
                                <span>Customer Care</span>
                                <span className="transition-transform duration-300 group-open:rotate-180"><FiPlus /></span>
                            </summary>
                            <div className="text-gray-600 mt-3 group-open:animate-fadeIn text-sm leading-relaxed">
                                <p className="mb-2"><strong>Email:</strong> ekramoriginal09@gmail.com</p>
                                <p className="mb-2"><strong>Phone:</strong> 9090131513</p>
                                <p className="mb-2"><strong>Address:</strong> G-1 104/105 Bhoomi Park Phase 2, Malad [west] Mumbai 400095</p>
                                <p className="mb-2">Available 24/7 – we're just a message away, any day, any time</p>
                                <p>We do our best to respond to all inquiries within 24–48 hours</p>
                            </div>
                        </details>

                        <details className="group border-b border-gray-100 pb-4 last:border-0">
                            <summary className="flex justify-between items-center font-medium cursor-pointer list-none text-[#333333] hover:text-[#5A7D5C] transition-colors">
                                <span>Returns & Exchange</span>
                                <span className="transition-transform duration-300 group-open:rotate-180"><FiPlus /></span>
                            </summary>
                            <div className="text-gray-600 mt-3 group-open:animate-fadeIn text-sm leading-relaxed">
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>Returns are accepted only for defective, damaged, or incorrect items</li>
                                    <li>Return Window: Must raise request within 3 days of receiving order</li>
                                    <li>Item must be unused, with original packaging and tags intact</li>
                                    <li>Returns are only accepted when the complimentary matching fabric earrings are included</li>
                                    <li>Size issues can be returned or exchanged</li>
                                    <li>Customized, altered, or made-to-order items are NOT eligible for return</li>
                                    <li>Gift cards, accessories, and clearance items are not eligible for return</li>
                                    <li>Requests made after 3 days will not be accepted</li>
                                    <li><strong>Return Process:</strong> Contact customer service with order details and photos → Once approved, receive return instructions → Item must be unused with original packaging</li>
                                    <li><strong>Return Shipping:</strong> Customers are responsible for return shipping costs unless item was damaged or incorrect</li>
                                    <li><strong>Exchanges:</strong> Only for same item in different size or color (subject to availability)</li>
                                </ul>
                            </div>
                        </details>

                        <details className="group border-b border-gray-100 pb-4 last:border-0">
                            <summary className="flex justify-between items-center font-medium cursor-pointer list-none text-[#333333] hover:text-[#5A7D5C] transition-colors">
                                <span>Refund Policy</span>
                                <span className="transition-transform duration-300 group-open:rotate-180"><FiPlus /></span>
                            </summary>
                            <div className="text-gray-600 mt-3 group-open:animate-fadeIn text-sm leading-relaxed">
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>Once we receive and inspect the returned item, we will notify you of the refund approval</li>
                                    <li>Approved refunds will be processed to your original method of payment within 7–10 business days</li>
                                    <li><strong>Return Shipping Costs:</strong> Customers responsible unless item was damaged or incorrect</li>
                                    <li><strong>Non-Refundable Items:</strong> Gift cards, accessories, and clearance items</li>
                                </ul>
                            </div>
                        </details>
                    </div>
                </div>
            </div>

            {/* Size Chart Modal */}
            {showSizeChart && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowSizeChart(false)}>
                    <div className="bg-white rounded-lg p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold font-serif">Size Chart</h2>
                            <button onClick={() => setShowSizeChart(false)} className="text-gray-500 hover:text-black">✕</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-50 text-gray-700 font-bold uppercase">
                                    <tr>
                                        <th className="px-6 py-3">Size</th>
                                        <th className="px-6 py-3">Bust (INCHES)</th>
                                        <th className="px-6 py-3">Waist (INCHES)</th>
                                        <th className="px-6 py-3">Hip (INCHES)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {[
                                        { size: 'XS', bust: '32"', waist: '28"', hip: '34"' },
                                        { size: 'S', bust: '34"', waist: '30"', hip: '36"' },
                                        { size: 'M', bust: '36"', waist: '32"', hip: '38"' },
                                        { size: 'L', bust: '38"', waist: '34"', hip: '40"' },
                                        { size: 'XL', bust: '40"', waist: '36"', hip: '42"' },
                                        { size: '2XL', bust: '42"', waist: '38"', hip: '44"' },
                                        { size: '3XL', bust: '44"', waist: '40"', hip: '48"' },
                                    ].map((row) => (
                                        <tr key={row.size} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 font-medium">{row.size}</td>
                                            <td className="px-6 py-4">{row.bust}</td>
                                            <td className="px-6 py-4">{row.waist}</td>
                                            <td className="px-6 py-4">{row.hip}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="mt-6 text-right">
                            <p className="text-xs text-gray-500">Powered by Kiwi Sizing</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Reviews Section - Only show if there are reviews */}
            {reviewsData && reviewsData.count > 0 && (
                <div className="mt-20">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="font-serif text-3xl font-bold text-[#333333]">Customer Reviews</h2>
                        <div className="flex items-center gap-2">
                            <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                    <FiStar
                                        key={i}
                                        className={`w-5 h-5 ${i < Math.round(reviewsData.averageRating) ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-gray-300'}`}
                                    />
                                ))}
                            </div>
                            <span className="text-sm text-gray-600">
                                {reviewsData.averageRating} out of 5 ({reviewsData.count} {reviewsData.count === 1 ? 'review' : 'reviews'})
                            </span>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {reviews.map((review) => (
                            <div key={review._id} className="border border-gray-200 rounded-lg p-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <p className="font-bold text-[#333333]">{review.userName}</p>
                                            {review.verified && (
                                                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Verified Purchase</span>
                                            )}
                                        </div>
                                        <p className="text-sm text-gray-500">{new Date(review.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                            <FiStar
                                                key={i}
                                                className={`w-4 h-4 ${i < review.rating ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-gray-300'}`}
                                            />
                                        ))}
                                    </div>
                                </div>
                                <h4 className="font-bold text-[#333333] mb-2">{review.title}</h4>
                                <p className="text-gray-700">{review.comment}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Related Products */}
            <div className="mt-20">
                <h2 className="font-serif text-3xl font-bold text-[#333333] mb-8">You May Also Like</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {relatedProducts.map((p) => (
                        <ProductCard key={p._id} product={p} />
                    ))}
                </div>
            </div>
        </div>
    );
}

```

---

## File: app\products\[slug]\page.js

```js
import dbConnect from '@/lib/db';
import Product from '@/models/Product';
import ProductDetailClient from './ProductDetailClient';

export default async function ProductPage({ params }) {
    await dbConnect();
    const { slug } = params;
    const product = await Product.findOne({ slug }).lean();

    if (!product) {
        return <div>Product not found</div>;
    }

    const serializedProduct = JSON.parse(JSON.stringify(product));

    // Fetch related products
    const relatedProducts = await Product.find({
        category: product.category,
        _id: { $ne: product._id }
    }).limit(4).lean();
    const serializedRelated = JSON.parse(JSON.stringify(relatedProducts));

    return (
        <ProductDetailClient product={serializedProduct} relatedProducts={serializedRelated} />
    );
}

```

---

## File: check_coord_sets.js

```js
const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/ekram-original';

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true }, // 'Kurti/Tops', 'Co-Ord Sets', 'Boho Pants'
    description: { type: String, required: true },
    price: { type: Number, required: true },
    images: [{ type: String }],
    colors: [{
        name: { type: String },
        hex: { type: String },
    }],
    sizes: [{ type: String }],
    fabric: { type: String },
    includesEarrings: { type: Boolean, default: true },
    stock: { type: Number, default: 100 },
    isFeatured: { type: Boolean, default: false },
    tags: [{ type: String }],
}, { timestamps: true });

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

async function checkCoordSets() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        const products = await Product.find({ category: 'Co-Ord Sets' });

        console.log(`Found ${products.length} Co-Ord Sets products`);

        const fs = require('fs');
        const output = products.map(p => ({
            name: p.name,
            slug: p.slug,
            images: p.images,
            colors: p.colors
        }));
        fs.writeFileSync('coord_sets_dump.json', JSON.stringify(output, null, 2));
        console.log('Dumped to coord_sets_dump.json');

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected');
    }
}

checkCoordSets();

```

---

## File: check_laavanya.js

```js
const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/ekram-original';

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    images: [{ type: String }],
}, { timestamps: true });

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

async function checkLaavanya() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        const product = await Product.findOne({ slug: 'laavanya' });

        if (product) {
            console.log(`Product: ${product.name} (${product.slug})`);
            console.log('Images:', product.images);
        } else {
            console.log('Product Laavanya not found');
        }

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected');
    }
}

checkLaavanya();

```

---

## File: components\ChatWidget.jsx

```jsx
'use client';

import { useState } from 'react';
import { FiMessageSquare, FiX, FiSend } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');

    const handleSend = () => {
        if (!message.trim()) return;

        // Format the message for WhatsApp
        const phoneNumber = '919090131513'; // Using the number from the footer
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');

        // Clear input and close (optional)
        setMessage('');
        setIsOpen(false);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="mb-4 w-80 bg-white rounded-lg shadow-2xl overflow-hidden border border-gray-100"
                    >
                        {/* Header */}
                        <div className="bg-[#5A7D5C] p-4 flex justify-between items-center">
                            <div>
                                <h3 className="text-white font-bold font-serif">Ekram Original</h3>
                                <p className="text-white/80 text-xs">Typically replies within an hour</p>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-white/80 hover:text-white transition-colors"
                            >
                                <FiX size={20} />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-4 bg-[#F8F6F1] h-64 overflow-y-auto flex flex-col gap-3">
                            <div className="bg-white p-3 rounded-tr-lg rounded-br-lg rounded-bl-lg shadow-sm self-start max-w-[85%]">
                                <p className="text-sm text-gray-700">
                                    Hello! 👋 <br />
                                    Welcome to Ekram Original. How can we help you with your order or styling today?
                                </p>
                                <span className="text-[10px] text-gray-400 mt-1 block">Just now</span>
                            </div>
                        </div>

                        {/* Footer / Input */}
                        <div className="p-3 bg-white border-t border-gray-100">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Type your message..."
                                    className="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-[#5A7D5C] focus:bg-white transition-colors"
                                />
                                <button
                                    onClick={handleSend}
                                    className="bg-[#5A7D5C] text-white p-2 rounded-full hover:bg-[#4a6b4c] transition-colors shadow-md flex-shrink-0"
                                >
                                    <FiSend size={18} className="ml-0.5" />
                                </button>
                            </div>
                            <p className="text-[10px] text-center text-gray-400 mt-2">
                                We'll continue this chat on WhatsApp
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="bg-[#5A7D5C] text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center"
            >
                {isOpen ? <FiX size={24} /> : <FiMessageSquare size={24} />}
            </motion.button>
        </div>
    );
}

```

---

## File: components\CollectionCard.jsx

```jsx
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
        }, 3000); // Change image every 3 seconds

        return () => clearInterval(interval);
    }, [collection.images.length]);

    return (
        <Link href={collection.link} className="group relative h-[500px] overflow-hidden rounded-lg block">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentImageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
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

            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10" />

            <div className="absolute bottom-8 left-8 z-20">
                <h3 className="text-2xl font-serif font-bold text-white mb-2">{collection.name}</h3>
                <span className="text-white border-b border-white pb-1 opacity-0 group-hover:opacity-100 transition-opacity">View Collection</span>
            </div>
        </Link>
    );
}

```

---

## File: components\Footer.jsx

```jsx
import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterest } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-[#5A7D5C] text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand Info */}
                    <div className="space-y-4">
                        <h3 className="font-serif text-2xl font-bold text-[#D4AF37]">EKRAM ORIGINAL</h3>
                        <p className="text-gray-200 text-sm leading-relaxed">
                            Heritage meets modern fashion. A legacy woven by three generations of women.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="text-white hover:text-[#D4AF37] transition-colors"><FaFacebookF /></a>
                            <a href="#" className="text-white hover:text-[#D4AF37] transition-colors"><FaInstagram /></a>
                            <a href="#" className="text-white hover:text-[#D4AF37] transition-colors"><FaTwitter /></a>
                            <a href="#" className="text-white hover:text-[#D4AF37] transition-colors"><FaPinterest /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-serif text-lg font-semibold mb-6 text-[#D4AF37]">Quick Links</h4>
                        <ul className="space-y-3 text-sm text-gray-200">
                            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                            <li><Link href="/collections/all" className="hover:text-white transition-colors">Shop All</Link></li>
                            <li><Link href="/pages/about-us" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/pages/contact-us" className="hover:text-white transition-colors">Contact Us</Link></li>
                            <li><Link href="/pages/track-order" className="hover:text-white transition-colors">Track Order</Link></li>
                        </ul>
                    </div>

                    {/* Policies */}
                    <div>
                        <h4 className="font-serif text-lg font-semibold mb-6 text-[#D4AF37]">Policies</h4>
                        <ul className="space-y-3 text-sm text-gray-200">
                            <li><Link href="/policies/shipping" className="hover:text-white transition-colors">Shipping Policy</Link></li>
                            <li><Link href="/policies/returns" className="hover:text-white transition-colors">Returns & Exchange</Link></li>
                            <li><Link href="/policies/cancellation" className="hover:text-white transition-colors">Cancellation Policy</Link></li>
                            <li><Link href="/policies/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
                            <li><Link href="/policies/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-serif text-lg font-semibold mb-6 text-[#D4AF37]">Newsletter</h4>
                        <p className="text-sm text-gray-200 mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
                        <form className="flex flex-col space-y-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="px-4 py-2 bg-[#4a6b4c] border border-[#6b8c6d] rounded focus:outline-none focus:border-[#D4AF37] text-white placeholder-gray-300"
                            />
                            <button className="px-4 py-2 bg-[#D4AF37] text-white font-medium rounded hover:bg-[#c4a030] transition-colors">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-[#6b8c6d] mt-12 pt-8 text-center text-sm text-gray-300">
                    <p>&copy; {new Date().getFullYear()} EKRAM ORIGINAL. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

```

---

## File: components\Navbar.jsx

```jsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore, useCurrencyStore } from '@/lib/store';
import { FiSearch, FiUser, FiShoppingBag, FiMenu, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const cartItems = useCartStore((state) => state.items);
    const [mounted, setMounted] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [user, setUser] = useState(null);
    const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);
    const { currency, setCurrency, symbol, rate } = useCurrencyStore();
    const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);

    useEffect(() => {
        setMounted(true);
        setIsAdmin(localStorage.getItem('isAdmin') === 'true');

        // Get user data from localStorage
        const userData = localStorage.getItem('user');
        if (userData) {
            try {
                setUser(JSON.parse(userData));
            } catch (e) {
                console.error('Failed to parse user data');
            }
        }

        // Listen for storage events to update admin status immediately
        const handleStorageChange = () => {
            setIsAdmin(localStorage.getItem('isAdmin') === 'true');
            const userData = localStorage.getItem('user');
            if (userData) {
                try {
                    setUser(JSON.parse(userData));
                } catch (e) {
                    setUser(null);
                }
            } else {
                setUser(null);
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const handleSearch = () => {
        if (searchQuery.trim()) {
            router.push(`/collections/all?search=${encodeURIComponent(searchQuery.trim())}`);
            setIsSearchOpen(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <>
            <nav className="sticky top-0 z-50 bg-[#F8F6F1]/90 backdrop-blur-md border-b border-[#5A7D5C]/10 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Mobile Menu Button - Hover to open */}
                        <div
                            className="md:hidden flex items-center"
                            onMouseEnter={() => setIsOpen(true)}
                        >
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="text-[#333333] hover:text-[#5A7D5C] transition-colors p-2"
                            >
                                {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                            </button>
                        </div>

                        {/* Logo */}
                        <div className={`flex-shrink-0 flex items-center justify-center flex-1 md:flex-none md:justify-start transition-all duration-300 ${isSearchOpen ? 'w-12' : ''}`}>
                            <Link href="/" className="flex items-center gap-2">
                                <div className="relative w-12 h-12">
                                    <Image src="/logo.png" alt="EKRAM ORIGINAL" fill className="object-contain" />
                                </div>
                                <span className={`font-serif text-2xl font-bold text-[#5A7D5C] tracking-wider hidden md:block transition-all duration-300 ${isSearchOpen ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}`}>
                                    EKRAM ORIGINAL
                                </span>
                            </Link>
                        </div>

                        {/* Desktop Menu - Shrinks when search is open */}
                        <div className={`hidden md:flex items-center transition-all duration-300 ${isSearchOpen ? 'space-x-4 text-sm' : 'space-x-8'}`}>
                            <Link href="/" className="text-[#333333] hover:text-[#5A7D5C] transition-colors font-medium">Home</Link>
                            <div
                                className="relative h-full flex items-center"
                                onMouseEnter={() => setIsCollectionsOpen(true)}
                                onMouseLeave={() => setIsCollectionsOpen(false)}
                            >
                                <button
                                    className="text-[#333333] hover:text-[#5A7D5C] transition-colors font-medium flex items-center gap-1 h-full"
                                    onClick={() => setIsCollectionsOpen(!isCollectionsOpen)}
                                >
                                    Collections
                                    <svg
                                        className={`w-4 h-4 transition-transform duration-200 ${isCollectionsOpen ? 'rotate-180' : ''}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {/* Transparent bridge to prevent closing when moving mouse to dropdown */}
                                <div className="absolute top-full left-0 w-full h-2 bg-transparent"></div>

                                <div
                                    className={`absolute top-[calc(100%+0.5rem)] left-0 w-48 bg-white shadow-xl rounded-lg py-2 border border-gray-100 z-50 transition-all duration-200 origin-top-left
                                    ${isCollectionsOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}
                                >
                                    <Link href="/collections/kurti-tops" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#F8F6F1] hover:text-[#5A7D5C] transition-colors">Kurti/Tops</Link>
                                    <Link href="/collections/co-ord-sets" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#F8F6F1] hover:text-[#5A7D5C] transition-colors">Co-Ord Sets</Link>
                                    <Link href="/collections/boho-pants" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#F8F6F1] hover:text-[#5A7D5C] transition-colors">Boho Pants</Link>
                                    <Link href="/collections/all" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#F8F6F1] hover:text-[#5A7D5C] transition-colors">All Products</Link>
                                </div>
                            </div>
                            <Link href="/pages/about-us" className="text-[#333333] hover:text-[#5A7D5C] transition-colors font-medium">About Us</Link>
                            <Link href="/pages/contact-us" className="text-[#333333] hover:text-[#5A7D5C] transition-colors font-medium">Contact</Link>
                            <Link href="/pages/track-order" className="text-[#333333] hover:text-[#5A7D5C] transition-colors font-medium">Track Order</Link>
                            {mounted && isAdmin && (
                                <Link href="/admin/orders" className="text-[#D4AF37] hover:text-[#5A7D5C] transition-colors font-bold">New Orders</Link>
                            )}
                        </div>

                        {/* Icons & Search Bar */}
                        <div className="flex items-center space-x-6 relative">
                            {/* Currency Selector */}
                            <div className="relative">
                                <button
                                    onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
                                    className="text-[#333333] hover:text-[#5A7D5C] transition-colors font-medium text-sm flex items-center gap-1"
                                >
                                    {currency}
                                    <svg
                                        className={`w-3 h-3 transition-transform duration-200 ${isCurrencyOpen ? 'rotate-180' : ''}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                {isCurrencyOpen && (
                                    <div className="absolute top-full right-0 mt-2 w-24 bg-white shadow-lg rounded-md py-1 z-50 border border-gray-100">
                                        {['INR', 'USD', 'GBP', 'EUR'].map((curr) => (
                                            <button
                                                key={curr}
                                                onClick={() => {
                                                    setCurrency(curr);
                                                    setIsCurrencyOpen(false);
                                                }}
                                                className={`block w-full text-left px-4 py-2 text-sm hover:bg-[#F8F6F1] hover:text-[#5A7D5C] transition-colors ${currency === curr ? 'font-bold text-[#5A7D5C]' : 'text-gray-700'}`}
                                            >
                                                {curr}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                            {/* Expandable Search Bar */}
                            <div
                                className="flex items-center"
                                onMouseEnter={() => setIsSearchOpen(true)}
                                onMouseLeave={() => {
                                    if (!searchQuery) setIsSearchOpen(false);
                                }}
                            >
                                <motion.div
                                    initial={{ width: 0, opacity: 0 }}
                                    animate={{ width: isSearchOpen ? 300 : 0, opacity: isSearchOpen ? 1 : 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-visible mr-2 relative"
                                >
                                    <input
                                        type="text"
                                        placeholder="Search products..."
                                        value={searchQuery}
                                        onChange={(e) => {
                                            setSearchQuery(e.target.value);
                                            if (e.target.value.length > 1) {
                                                fetch(`/api/products?search=${e.target.value}&limit=5`)
                                                    .then(res => res.json())
                                                    .then(data => setSuggestions(data));
                                            } else {
                                                setSuggestions([]);
                                            }
                                        }}
                                        onKeyDown={handleKeyDown}
                                        className="w-full py-2 px-4 border border-gray-300 rounded-full focus:outline-none focus:border-[#5A7D5C] text-sm"
                                    />
                                    {/* Search Suggestions Dropdown */}
                                    {suggestions.length > 0 && isSearchOpen && (
                                        <>
                                            <div className="absolute top-full left-0 w-full h-2 bg-transparent"></div>
                                            <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-md mt-2 py-2 z-50 border border-gray-100">
                                                <div className="px-4 py-2 text-xs font-bold text-gray-500 uppercase tracking-wider">Products</div>
                                                {suggestions.map((product) => (
                                                    <Link
                                                        key={product._id}
                                                        href={`/products/${product.slug}`}
                                                        className="flex items-center px-4 py-2 hover:bg-gray-50 transition-colors"
                                                        onClick={() => {
                                                            setIsSearchOpen(false);
                                                            setSuggestions([]);
                                                        }}
                                                    >
                                                        <div className="relative w-10 h-12 flex-shrink-0 bg-gray-100 rounded overflow-hidden mr-3">
                                                            <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-medium text-[#333333]">{product.name}</p>
                                                            <p className="text-xs text-[#5A7D5C]">{symbol}{(product.price * rate).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
                                                        </div>
                                                    </Link>
                                                ))}
                                                <button
                                                    onClick={handleSearch}
                                                    className="w-full text-left px-4 py-2 text-xs text-[#5A7D5C] font-bold border-t border-gray-100 hover:bg-gray-50"
                                                >
                                                    Search for &quot;{searchQuery}&quot; &rarr;
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </motion.div>
                                <button
                                    onClick={handleSearch}
                                    className="text-[#333333] hover:text-[#5A7D5C] transition-colors"
                                >
                                    <FiSearch size={20} />
                                </button>
                            </div>


                            {/* User Account with Dropdown */}
                            <div className="relative group">
                                <Link href="/account" className="text-[#333333] hover:text-[#5A7D5C] transition-colors">
                                    <FiUser size={20} />
                                </Link>

                                {/* User Dropdown */}
                                {mounted && user && (
                                    <div className="absolute top-full right-0 w-56 bg-white shadow-xl rounded-lg p-4 hidden group-hover:block transition-all duration-200 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 z-50 border border-gray-100">
                                        <div className="border-b pb-3 mb-3">
                                            <p className="text-sm font-bold text-[#333333]">Hi, {user.firstName}!</p>
                                            <p className="text-xs text-gray-500 truncate">{user.email}</p>
                                        </div>
                                        <Link href="/pages/track-order" className="block px-3 py-2 text-sm text-gray-700 hover:bg-[#F8F6F1] hover:text-[#5A7D5C] rounded transition-colors">
                                            My Orders
                                        </Link>
                                        <Link href="/account" className="block px-3 py-2 text-sm text-gray-700 hover:bg-[#F8F6F1] hover:text-[#5A7D5C] rounded transition-colors">
                                            Account Settings
                                        </Link>
                                        <button
                                            onClick={() => {
                                                localStorage.removeItem('user');
                                                localStorage.removeItem('isAdmin');
                                                window.dispatchEvent(new Event('storage'));
                                                window.location.href = '/';
                                            }}
                                            className="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded transition-colors mt-2 border-t pt-3"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>


                            {/* Cart with Hover Preview */}
                            <div className="relative group">
                                <Link href="/cart" className="text-[#333333] hover:text-[#5A7D5C] transition-colors relative block">
                                    <FiShoppingBag size={20} />
                                    {mounted && cartItems.length > 0 && (
                                        <span className="absolute -top-2 -right-2 bg-[#D4AF37] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                            {cartItems.length}
                                        </span>
                                    )}
                                </Link>

                                {/* Cart Hover Preview Dropdown */}
                                <div className="absolute top-full right-0 w-72 bg-white shadow-xl rounded-lg p-4 hidden group-hover:block transition-all duration-200 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 z-50 border border-gray-100">
                                    <h3 className="font-serif font-bold text-[#333333] mb-3 border-b pb-2">Cart Preview</h3>
                                    {mounted && cartItems.length > 0 ? (
                                        <div className="space-y-4">
                                            {cartItems.slice(-2).reverse().map((item, idx) => (
                                                <div key={`${item.slug}-${idx}`} className="flex gap-3">
                                                    <div className="relative w-16 h-16 flex-shrink-0 rounded overflow-hidden bg-gray-100">
                                                        <Image src={item.images[0]} alt={item.name} fill className="object-cover" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-medium text-[#333333] truncate">{item.name}</p>
                                                        <p className="text-xs text-gray-500">{item.size} | {item.color}</p>
                                                        <p className="text-sm font-bold text-[#5A7D5C]">{symbol}{(item.price * rate).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
                                                    </div>
                                                </div>
                                            ))}
                                            {cartItems.length > 2 && (
                                                <p className="text-xs text-center text-gray-500 pt-2">and {cartItems.length - 2} more items...</p>
                                            )}
                                            <Link href="/cart" className="block w-full bg-[#333333] text-white text-center py-2 rounded text-sm font-bold hover:bg-black transition-colors mt-3">
                                                VIEW CART
                                            </Link>
                                        </div>
                                    ) : (
                                        <p className="text-sm text-gray-500 text-center py-4">Your cart is empty.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Sidebar & Backdrop - Moved outside nav to avoid backdrop-filter issues */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black z-[60] md:hidden"
                        />

                        {/* Sidebar */}
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'tween', duration: 0.3 }}
                            className="fixed top-0 left-0 h-full w-72 bg-white shadow-2xl z-[70] md:hidden overflow-y-auto"
                            onMouseLeave={() => setIsOpen(false)}
                        >
                            {/* Sidebar Header */}
                            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-[#F8F6F1]">
                                <span className="font-serif text-xl font-bold text-[#5A7D5C]">MENU</span>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                                >
                                    <FiX size={24} />
                                </button>
                            </div>

                            <div className="py-4">
                                <Link href="/" onClick={() => setIsOpen(false)} className="block px-6 py-3 text-base font-medium text-[#333333] hover:bg-[#F8F6F1] hover:text-[#5A7D5C] border-l-4 border-transparent hover:border-[#5A7D5C] transition-all">
                                    Home
                                </Link>

                                {/* Mobile Collections Dropdown */}
                                <div className="px-6 py-3">
                                    <div className="text-base font-medium text-[#333333] mb-2">Collections</div>
                                    <div className="pl-4 space-y-1 border-l-2 border-[#5A7D5C]/20">
                                        <Link href="/collections/kurti-tops" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-sm text-gray-600 hover:text-[#5A7D5C] hover:bg-[#F8F6F1] rounded-md transition-colors">Kurti/Tops</Link>
                                        <Link href="/collections/co-ord-sets" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-sm text-gray-600 hover:text-[#5A7D5C] hover:bg-[#F8F6F1] rounded-md transition-colors">Co-Ord Sets</Link>
                                        <Link href="/collections/boho-pants" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-sm text-gray-600 hover:text-[#5A7D5C] hover:bg-[#F8F6F1] rounded-md transition-colors">Boho Pants</Link>
                                        <Link href="/collections/all" onClick={() => setIsOpen(false)} className="block px-4 py-2 text-sm text-gray-600 hover:text-[#5A7D5C] hover:bg-[#F8F6F1] rounded-md transition-colors">All Products</Link>
                                    </div>
                                </div>

                                <Link href="/pages/about-us" onClick={() => setIsOpen(false)} className="block px-6 py-3 text-base font-medium text-[#333333] hover:bg-[#F8F6F1] hover:text-[#5A7D5C] border-l-4 border-transparent hover:border-[#5A7D5C] transition-all">
                                    About Us
                                </Link>
                                <Link href="/pages/contact-us" onClick={() => setIsOpen(false)} className="block px-6 py-3 text-base font-medium text-[#333333] hover:bg-[#F8F6F1] hover:text-[#5A7D5C] border-l-4 border-transparent hover:border-[#5A7D5C] transition-all">
                                    Contact
                                </Link>
                                <Link href="/pages/track-order" onClick={() => setIsOpen(false)} className="block px-6 py-3 text-base font-medium text-[#333333] hover:bg-[#F8F6F1] hover:text-[#5A7D5C] border-l-4 border-transparent hover:border-[#5A7D5C] transition-all">
                                    Track Order
                                </Link>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}

```

---

## File: components\ProductCard.jsx

```jsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiEye } from 'react-icons/fi';
import { useCurrencyStore } from '@/lib/store';

export default function ProductCard({ product }) {
    const { symbol, rate } = useCurrencyStore();
    return (
        <motion.div
            className="group relative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
        >
            <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-gray-200 relative">
                <Link href={`/products/${product.slug}`}>
                    <Image
                        src={product.images[0] || 'https://placehold.co/600x800'}
                        alt={product.name}
                        fill
                        className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-in-out"
                    />
                </Link>

                {/* Quick Actions */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                    <button className="bg-white p-3 rounded-full shadow-lg hover:bg-[#D4AF37] hover:text-white transition-colors">
                        <FiShoppingBag size={20} />
                    </button>
                    <Link href={`/products/${product.slug}`} className="bg-white p-3 rounded-full shadow-lg hover:bg-[#D4AF37] hover:text-white transition-colors">
                        <FiEye size={20} />
                    </Link>
                </div>

                {/* Badges */}
                {product.isFeatured && (
                    <span className="absolute top-2 left-2 bg-[#D4AF37] text-white text-xs px-2 py-1 rounded">
                        Featured
                    </span>
                )}
            </div>

            <div className="mt-4 flex justify-between">
                <div>
                    <h3 className="text-lg font-medium text-[#333333]">
                        <Link href={`/products/${product.slug}`}>
                            <span aria-hidden="true" className="absolute inset-0" />
                            {product.name}
                        </Link>
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">{product.category}</p>
                </div>
                <p className="text-lg font-medium text-[#5A7D5C]">{symbol}{(product.price * rate).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
            </div>

            {/* Color Swatches */}
            {product.colors && product.colors.length > 0 && (
                <div className="mt-2 flex space-x-1">
                    {product.colors.map((color, index) => (
                        <div
                            key={index}
                            className="w-4 h-4 rounded-full border border-gray-300"
                            style={{ backgroundColor: color.hex }}
                            title={color.name}
                        />
                    ))}
                </div>
            )}
        </motion.div>
    );
}

```

---

## File: coord_sets_dump.json

```json
[
  {
    "name": "Vardhana",
    "slug": "vardhana",
    "images": [
      "https://placehold.co/600x800/333/FFF?text=Vardhana"
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#0000FF",
        "_id": "692b5a9cfe6021797f103970"
      },
      {
        "name": "Black",
        "hex": "#000000",
        "_id": "692b5a9cfe6021797f103971"
      }
    ]
  },
  {
    "name": "Jivida",
    "slug": "jivida",
    "images": [
      "https://placehold.co/600x800/5A7D5C/FFF?text=Jivida"
    ],
    "colors": [
      {
        "name": "Pink",
        "hex": "#FFC0CB",
        "_id": "692b5a9cfe6021797f103973"
      },
      {
        "name": "Peach",
        "hex": "#FFDAB9",
        "_id": "692b5a9cfe6021797f103974"
      },
      {
        "name": "Coral",
        "hex": "#FF7F50",
        "_id": "692b5a9cfe6021797f103975"
      }
    ]
  },
  {
    "name": "Samragani",
    "slug": "samragani",
    "images": [
      "https://placehold.co/600x800/D4AF37/FFF?text=Samragani"
    ],
    "colors": [
      {
        "name": "Red",
        "hex": "#FF0000",
        "_id": "692b5a9cfe6021797f103977"
      },
      {
        "name": "Maroon",
        "hex": "#800000",
        "_id": "692b5a9cfe6021797f103978"
      },
      {
        "name": "Gold",
        "hex": "#FFD700",
        "_id": "692b5a9cfe6021797f103979"
      },
      {
        "name": "Silver",
        "hex": "#C0C0C0",
        "_id": "692b5a9cfe6021797f10397a"
      },
      {
        "name": "Black",
        "hex": "#000000",
        "_id": "692b5a9cfe6021797f10397b"
      },
      {
        "name": "White",
        "hex": "#FFFFFF",
        "_id": "692b5a9cfe6021797f10397c"
      }
    ]
  },
  {
    "name": "Raagini",
    "slug": "raagini",
    "images": [
      "https://placehold.co/600x800/333/FFF?text=Raagini"
    ],
    "colors": [
      {
        "name": "Multicolor",
        "hex": "#FF00FF",
        "_id": "692b5a9cfe6021797f10397e"
      },
      {
        "name": "Blue Mix",
        "hex": "#0000FF",
        "_id": "692b5a9cfe6021797f10397f"
      }
    ]
  },
  {
    "name": "Sadhakaa",
    "slug": "sadhakaa",
    "images": [
      "https://placehold.co/600x800/5A7D5C/FFF?text=Sadhakaa"
    ],
    "colors": [
      {
        "name": "Grey",
        "hex": "#808080",
        "_id": "692b5a9cfe6021797f103981"
      }
    ]
  },
  {
    "name": "Narmada",
    "slug": "narmada",
    "images": [
      "https://placehold.co/600x800/D4AF37/FFF?text=Narmada"
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#0000FF",
        "_id": "692b5a9cfe6021797f103983"
      },
      {
        "name": "Teal",
        "hex": "#008080",
        "_id": "692b5a9cfe6021797f103984"
      }
    ]
  }
]
```

---

## File: jsconfig.json

```json
{
    "compilerOptions": {
        "paths": {
            "@/*": [
                "./*"
            ]
        }
    }
}
```

---

## File: lib\db.js

```js
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ekram-original';

console.log('Connecting to MongoDB with URI:', MONGODB_URI);

if (!MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
        };

        cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
            return mongoose;
        });
    }
    cached.conn = await cached.promise;
    return cached.conn;
}

export default dbConnect;

```

---

## File: lib\store.js

```js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
    persist(
        (set, get) => ({
            items: [],
            addItem: (product, quantity = 1, color, size) => {
                const currentItems = get().items;
                const existingItem = currentItems.find(
                    (item) => item.slug === product.slug && item.color === color && item.size === size
                );

                if (existingItem) {
                    set({
                        items: currentItems.map((item) =>
                            item.slug === product.slug && item.color === color && item.size === size
                                ? { ...item, quantity: item.quantity + quantity }
                                : item
                        ),
                    });
                } else {
                    set({ items: [...currentItems, { ...product, quantity, color, size }] });
                }
            },
            removeItem: (slug, color, size) => {
                set({
                    items: get().items.filter(
                        (item) => !(item.slug === slug && item.color === color && item.size === size)
                    ),
                });
            },
            updateQuantity: (slug, color, size, quantity) => {
                set({
                    items: get().items.map((item) =>
                        item.slug === slug && item.color === color && item.size === size
                            ? { ...item, quantity }
                            : item
                    ),
                });
            },
            clearCart: () => set({ items: [] }),
            getCartTotal: () => {
                return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
            },
        }),
        {
            name: 'cart-storage',
        }
    )
);

export const useCurrencyStore = create(
    persist(
        (set) => ({
            currency: 'INR',
            symbol: '₹',
            rate: 1,
            setCurrency: (currency) => {
                const rates = {
                    INR: { symbol: '₹', rate: 1 },
                    USD: { symbol: '$', rate: 0.012 },
                    GBP: { symbol: '£', rate: 0.0095 },
                    EUR: { symbol: '€', rate: 0.011 },
                };
                set({ currency, symbol: rates[currency].symbol, rate: rates[currency].rate });
            },
        }),
        {
            name: 'currency-storage',
        }
    )
);

```

---

## File: list_products.js

```js
const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/ekram-original';

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    images: [{ type: String }],
}, { timestamps: true });

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

async function listAllProducts() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        const products = await Product.find({}, 'name slug category');

        console.log('All Products:');
        products.forEach(p => {
            console.log(`${p.name} (${p.slug}) - ${p.category}`);
        });

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected');
    }
}

listAllProducts();

```

---

## File: models\Order.js

```js
import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema({
    orderId: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    items: [{
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        name: { type: String },
        quantity: { type: Number },
        price: { type: Number },
        color: { type: String },
        size: { type: String },
        image: { type: String }
    }],
    shippingAddress: {
        name: { type: String },
        address: { type: String },
        city: { type: String },
        postalCode: { type: String },
        country: { type: String },
        phone: { type: String },
        email: { type: String }
    },
    subtotal: { type: Number },
    tax: { type: Number },
    total: { type: Number },
    status: { type: String, default: 'Placed', enum: ['Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'] },
    estimatedDelivery: { type: Date },
}, { timestamps: true });

export default mongoose.models.Order || mongoose.model('Order', OrderSchema);

```

---

## File: models\Product.js

```js
import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true }, // 'Kurti/Tops', 'Co-Ord Sets', 'Boho Pants'
    description: { type: String, required: true },
    price: { type: Number, required: true },
    images: [{ type: String }],
    colors: [{
        name: { type: String },
        hex: { type: String },
    }],
    sizes: [{ type: String }], // XS, S, M, L, XL, XXL, 3XL
    fabric: { type: String },
    includesEarrings: { type: Boolean, default: true },
    stock: { type: Number, default: 100 },
    isFeatured: { type: Boolean, default: false },
    tags: [{ type: String }],
}, { timestamps: true });

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);

```

---

## File: models\Review.js

```js
import mongoose from 'mongoose';

const ReviewSchema = new mongoose.Schema({
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
    userName: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String, required: true },
    comment: { type: String, required: true },
    verified: { type: Boolean, default: true }, // Verified purchase
}, { timestamps: true });

// Ensure one review per user per product
ReviewSchema.index({ product: 1, user: 1 }, { unique: true });

export default mongoose.models.Review || mongoose.model('Review', ReviewSchema);

```

---

## File: models\User.js

```js
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, default: 'customer', enum: ['customer', 'admin'] },
    orders: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }],
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);

```

---

## File: next.config.js

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

module.exports = nextConfig;

```

---

## File: package.json

```json
{
  "name": "ekram-original",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -H 192.168.0.104",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "bcryptjs": "^2.4.3",
    "clsx": "^2.1.0",
    "framer-motion": "^11.0.0",
    "jsonwebtoken": "^9.0.2",
    "mongoose": "^8.2.0",
    "next": "14.1.0",
    "react": "^18",
    "react-dom": "^18",
    "react-hook-form": "^7.50.1",
    "react-icons": "^5.0.1",
    "tailwind-merge": "^2.2.1",
    "zod": "^3.22.4",
    "zustand": "^4.5.0"
  },
  "devDependencies": {
    "autoprefixer": "^10.0.1",
    "eslint": "^8",
    "eslint-config-next": "14.1.0",
    "postcss": "^8",
    "tailwindcss": "^3.3.0"
  }
}
```

---

## File: postcss.config.js

```js
module.exports = {
    plugins: {
        tailwindcss: {},
        autoprefixer: {},
    },
};

```

---

## File: tailwind.config.js

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#5A7D5C", // Deep green
                accent: "#D4AF37", // Gold
                cream: "#F8F6F1", // Cream background
                charcoal: "#333333", // Charcoal text
            },
            fontFamily: {
                serif: ['var(--font-playfair)', 'serif'],
                sans: ['var(--font-inter)', 'sans-serif'],
            },
        },
    },
    plugins: [],
};

```

---

## File: update_coord_sets.js

```js
const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/ekram-original';

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    images: [{ type: String }],
    colors: [{
        name: { type: String },
        hex: { type: String },
    }],
}, { timestamps: true });

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

async function updateCoordSets() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        // 1. Vardhana
        await Product.updateOne(
            { slug: 'vardhana' },
            {
                $set: {
                    images: [
                        '/images/CO-ORD%20SETS/VARDHANA/VARDHANA%20(TURQUOISE%20BLUE)1.webp',
                        '/images/CO-ORD%20SETS/VARDHANA/VARDHANA%20(TURQUOISE%20BLUE)2.webp',
                        '/images/CO-ORD%20SETS/VARDHANA/VARDHANA%20(TURQUOISE%20BLUE)3.webp',
                        '/images/CO-ORD%20SETS/VARDHANA/VARDHANA%20(BROWN)1.webp',
                        '/images/CO-ORD%20SETS/VARDHANA/VARDHANA%20(BROWN)2.webp',
                        '/images/CO-ORD%20SETS/VARDHANA/VARDHANA%20(BROWN)3.webp',
                        '/images/CO-ORD%20SETS/VARDHANA/VARDHANA%20(BROWN)4.webp'
                    ],
                    colors: [
                        { name: 'Turquoise Blue', hex: '#00CED1' },
                        { name: 'Brown', hex: '#A52A2A' }
                    ]
                }
            }
        );
        console.log('Updated Vardhana');

        // 2. Jivida
        await Product.updateOne(
            { slug: 'jivida' },
            {
                $set: {
                    images: [
                        '/images/CO-ORD%20SETS/JIVIDHA/JIVIDA%20(BUBLEGUM-PINK)1.webp',
                        '/images/CO-ORD%20SETS/JIVIDHA/JIVIDA%20(BUBLEGUM-PINK)2.webp',
                        '/images/CO-ORD%20SETS/JIVIDHA/JIVIDA%20(NEON%20LIME%20GREEN)1.webp',
                        '/images/CO-ORD%20SETS/JIVIDHA/JIVIDA%20(NEON%20LIME%20GREEN)2.webp',
                        '/images/CO-ORD%20SETS/JIVIDHA/JIVIDA%20(NEON%20LIME%20GREEN)3.webp',
                        '/images/CO-ORD%20SETS/JIVIDHA/JIVIDA%20(SKY%20BLUE)1.webp',
                        '/images/CO-ORD%20SETS/JIVIDHA/JIVIDA%20(SKY%20BLUE)2.webp'
                    ],
                    colors: [
                        { name: 'Bublegum Pink', hex: '#FF69B4' },
                        { name: 'Neon Lime Green', hex: '#32CD32' },
                        { name: 'Sky Blue', hex: '#87CEEB' }
                    ]
                }
            }
        );
        console.log('Updated Jivida');

        // 3. Samragani
        await Product.updateOne(
            { slug: 'samragani' },
            {
                $set: {
                    images: [
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(WHITE%20AND%20BLUE)1.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(WHITE%20AND%20BLUE)2.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(WHITE%20AND%20BLUE)3.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(WHITE%20AND%20BLUE)4.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(WHITE%20AND%20BLUE)5.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(WHITE%20AND%20BLUE)6.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(WHITE%20AND%20BLACK)1.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(WHITE%20AND%20BLACK)2.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(WHITE%20AND%20BLACK)3.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(PINK)1.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(PINK)2.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(PINK)3.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(ORANGE%20DIGITAL%20PRINT)1.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(ORANGE%20DIGITAL%20PRINT)2.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(ORANGE%20DIGITAL%20PRINT)3.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(ORANGE%20DIGITAL%20PRINT)4.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(ORANGE%20DIGITAL%20PRINT)5.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(ORANGE%20DIGITAL%20PRINT)6.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(ORANGE%20DIGITAL%20PRINT)7.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(GREY%20DIGITAL%20PRINT)1.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(GREY%20DIGITAL%20PRINT)2.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(GREY%20DIGITAL%20PRINT)3.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(GREY%20DIGITAL%20PRINT)4.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(GREY%20DIGITAL%20PRINT)5.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(GREEN%20TIE%20&%20DYE)1.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(GREEN%20TIE%20&%20DYE)2.webp',
                        '/images/CO-ORD%20SETS/SAMRAGANI/SAMRAGANI%20(GREEN%20TIE%20&%20DYE)3.webp'
                    ],
                    colors: [
                        { name: 'White & Blue', hex: '#0000FF' },
                        { name: 'White & Black', hex: '#000000' },
                        { name: 'Pink', hex: '#FFC0CB' },
                        { name: 'Orange Digital Print', hex: '#FFA500' },
                        { name: 'Grey Digital Print', hex: '#808080' },
                        { name: 'Green Tie & Dye', hex: '#008000' }
                    ]
                }
            }
        );
        console.log('Updated Samragani');

        // 4. Raagini
        await Product.updateOne(
            { slug: 'raagini' },
            {
                $set: {
                    images: [
                        '/images/CO-ORD%20SETS/RAAGINI/RAAGINI%20(DARK%20RED)1.webp',
                        '/images/CO-ORD%20SETS/RAAGINI/RAAGINI%20(DARK%20RED)2.webp',
                        '/images/CO-ORD%20SETS/RAAGINI/RAAGINI%20(DARK%20RED)3.webp',
                        '/images/CO-ORD%20SETS/RAAGINI/RAAGINI%20(SKY%20BLUE)1.webp',
                        '/images/CO-ORD%20SETS/RAAGINI/RAAGINI%20(SKY%20BLUE)2.webp',
                        '/images/CO-ORD%20SETS/RAAGINI/RAAGINI%20(SKY%20BLUE)3.webp'
                    ],
                    colors: [
                        { name: 'Dark Red', hex: '#8B0000' },
                        { name: 'Sky Blue', hex: '#87CEEB' }
                    ]
                }
            }
        );
        console.log('Updated Raagini');

        // 5. Sadhakaa
        await Product.updateOne(
            { slug: 'sadhakaa' },
            {
                $set: {
                    images: [
                        '/images/CO-ORD%20SETS/SADHAKAA/SADHAKAA%201.webp',
                        '/images/CO-ORD%20SETS/SADHAKAA/SADHAKAA%202.webp',
                        '/images/CO-ORD%20SETS/SADHAKAA/SADHAKAA%203.webp',
                        '/images/CO-ORD%20SETS/SADHAKAA/SADHAKAA%204.webp'
                    ],
                    colors: [
                        { name: 'Standard', hex: '#5A7D5C' }
                    ]
                }
            }
        );
        console.log('Updated Sadhakaa');

        // 6. Narmada
        await Product.updateOne(
            { slug: 'narmada' },
            {
                $set: {
                    images: [
                        '/images/CO-ORD%20SETS/NARMADA/NARMADA%20(BEIGE)1.webp',
                        '/images/CO-ORD%20SETS/NARMADA/NARMADA%20(BEIGE)2.webp',
                        '/images/CO-ORD%20SETS/NARMADA/NARMADA%20(BEIGE)3.webp',
                        '/images/CO-ORD%20SETS/NARMADA/NARMADA%20(BLACK)1.webp',
                        '/images/CO-ORD%20SETS/NARMADA/NARMADA%20(BLACK)2.webp',
                        '/images/CO-ORD%20SETS/NARMADA/NARMADA%20(BLACK)3.webp',
                        '/images/CO-ORD%20SETS/NARMADA/NARMADA%20(BLACK)4.webp'
                    ],
                    colors: [
                        { name: 'Beige', hex: '#F5F5DC' },
                        { name: 'Black', hex: '#000000' }
                    ]
                }
            }
        );
        console.log('Updated Narmada');

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected');
    }
}

updateCoordSets();

```

---

## File: update_laavanya.js

```js
const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/ekram-original';

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    images: [{ type: String }],
}, { timestamps: true });

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

async function updateLaavanya() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        const product = await Product.findOne({ slug: 'laavanya' });

        if (product) {
            console.log(`Updating images for: ${product.name}`);

            // Map the old paths to the new correct paths
            const newImages = product.images.map(img => {
                // Example: /images/products/laavanya/black-and-blue-1.webp -> /images/KURTI/LAAVANYA/LAAVANYA%20(BLACK%20AND%20BLUE)1.webp
                // This mapping is tricky because filenames changed completely.
                // Let's manually construct the correct array based on the file listing we saw earlier.
                return img;
            });

            // Hardcoding the correct paths based on the file listing of public/images/KURTI/LAAVANYA
            const correctImages = [
                '/images/KURTI/LAAVANYA/LAAVANYA%20(BLACK%20AND%20BLUE)1.webp',
                '/images/KURTI/LAAVANYA/LAAVANYA%20(BLACK%20AND%20BLUE)2.webp',
                '/images/KURTI/LAAVANYA/LAAVANYA%20(BLACK%20AND%20BLUE)3.webp',
                '/images/KURTI/LAAVANYA/LAAVANYA%20(BLACK%20AND%20RED)1.webp',
                '/images/KURTI/LAAVANYA/LAAVANYA%20(BLACK%20AND%20RED)2.webp',
                '/images/KURTI/LAAVANYA/LAAVANYA%20(BLACK%20AND%20WHITE%20DRAGON%20PRINT)1.webp',
                '/images/KURTI/LAAVANYA/LAAVANYA%20(BLACK%20AND%20WHITE%20DRAGON%20PRINT)2.webp',
                '/images/KURTI/LAAVANYA/LAAVANYA%20(BLACK%20AND%20WHITE%20DRAGON%20PRINT)3.webp',
                '/images/KURTI/LAAVANYA/LAAVANYA%20(PEACH)1.webp',
                '/images/KURTI/LAAVANYA/LAAVANYA%20(PEACH)2.webp',
                '/images/KURTI/LAAVANYA/LAAVANYA%20(PEACH)3.webp',
                '/images/KURTI/LAAVANYA/LAAVANYA%20(PINK)1.webp',
                '/images/KURTI/LAAVANYA/LAAVANYA%20(PINK)2.webp',
                '/images/KURTI/LAAVANYA/LAAVANYA%20(PINK)3.webp',
                '/images/KURTI/LAAVANYA/LAAVANYA%20(PINK)4.webp'
            ];

            product.images = correctImages;
            await product.save();
            console.log('Updated Laavanya images successfully');
            console.log('New Images:', product.images);
        } else {
            console.log('Product Laavanya not found');
        }

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected');
    }
}

updateLaavanya();

```

---

