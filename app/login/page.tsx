"use client";

import React, { useState } from 'react';
import { TrendingUp, Mail, Phone, ArrowLeft, Eye, EyeOff } from 'lucide-react';

// Types
interface LoginMethod {
    id: 'email' | 'phone' | 'google';
    label: string;
    icon: React.ReactNode;
}

interface LoginFormData {
    email: string;
    phone: string;
    password: string;
}

const LoginPage: React.FC = () => {
    const [loginMethod, setLoginMethod] = useState<'email' | 'phone' | 'google'>('email');
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [isSignUp, setIsSignUp] = useState<boolean>(false);
    const [formData, setFormData] = useState<LoginFormData>({
        email: '',
        phone: '',
        password: ''
    });

    const loginMethods: LoginMethod[] = [
        { id: 'email', label: 'Email', icon: <Mail className="w-5 h-5" /> },
        { id: 'phone', label: 'Phone', icon: <Phone className="w-5 h-5" /> }
    ];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // Handle login logic here
    };

    const handleGoogleLogin = () => {
        console.log('Google login clicked');
        // Handle Google OAuth here
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                {/* Back to Home */}
                <button
                    onClick={() => window.history.back()}
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition mb-8 group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span>Back to home</span>
                </button>

                {/* Logo & Header */}
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <TrendingUp className="w-10 h-10 text-emerald-400" />
                        <span className="text-3xl font-bold text-white">PipsDiary</span>
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-2">
                        {isSignUp ? 'Create Your Account' : 'Welcome Back'}
                    </h1>
                    <p className="text-slate-400">
                        {isSignUp
                            ? 'Start tracking your trades today'
                            : 'Sign in to continue your trading journey'}
                    </p>
                </div>

                {/* Login Card */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm">
                    {/* Google Login Button */}
                    <button
                        onClick={handleGoogleLogin}
                        className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white text-slate-900 rounded-lg font-medium hover:bg-slate-100 transition mb-6"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path
                                fill="currentColor"
                                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            />
                            <path
                                fill="#34A853"
                                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            />
                            <path
                                fill="#FBBC05"
                                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                            />
                            <path
                                fill="#EA4335"
                                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            />
                        </svg>
                        Continue with Google
                    </button>

                    {/* Divider */}
                    <div className="relative mb-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-700"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-slate-800/50 text-slate-400">Or continue with</span>
                        </div>
                    </div>

                    {/* Login Method Tabs */}
                    <div className="flex gap-2 mb-6">
                        {loginMethods.map((method) => (
                            <button
                                key={method.id}
                                onClick={() => setLoginMethod(method.id)}
                                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition ${loginMethod === method.id
                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                    : 'bg-slate-900 text-slate-400 border border-slate-700 hover:border-slate-600'
                                    }`}
                            >
                                {method.icon}
                                <span>{method.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Email Input */}
                        {loginMethod === 'email' && (
                            <div>
                                <label htmlFor="email" className="block text-slate-300 mb-2 font-medium text-sm">
                                    Email Address
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>
                        )}

                        {/* Phone Input */}
                        {loginMethod === 'phone' && (
                            <div>
                                <label htmlFor="phone" className="block text-slate-300 mb-2 font-medium text-sm">
                                    Phone Number
                                </label>
                                <div className="flex gap-2">
                                    <select className="px-3 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition">
                                        <option value="+62">🇮🇩 +62</option>
                                        <option value="+1">🇺🇸 +1</option>
                                        <option value="+44">🇬🇧 +44</option>
                                        <option value="+65">🇸🇬 +65</option>
                                    </select>
                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="flex-1 px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
                                        placeholder="812-3456-7890"
                                        required
                                    />
                                </div>
                            </div>
                        )}

                        {/* Password Input */}
                        <div>
                            <label htmlFor="password" className="block text-slate-300 mb-2 font-medium text-sm">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition pr-12"
                                    placeholder="••••••••"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition"
                                >
                                    {showPassword ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Remember & Forgot */}
                        {!isSignUp && (
                            <div className="flex items-center justify-between">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-0"
                                    />
                                    <span className="text-sm text-slate-400">Remember me</span>
                                </label>
                                <a href="#" className="text-sm text-emerald-400 hover:text-emerald-300 transition">
                                    Forgot password?
                                </a>
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full py-3 bg-emerald-500 text-white rounded-lg font-semibold hover:bg-emerald-600 transition shadow-lg shadow-emerald-500/20"
                        >
                            {isSignUp ? 'Create Account' : 'Sign In'}
                        </button>
                    </form>

                    {/* Terms for Sign Up */}
                    {isSignUp && (
                        <p className="text-xs text-slate-400 text-center mt-4">
                            By signing up, you agree to our{' '}
                            <a href="#" className="text-emerald-400 hover:text-emerald-300">
                                Terms of Service
                            </a>{' '}
                            and{' '}
                            <a href="#" className="text-emerald-400 hover:text-emerald-300">
                                Privacy Policy
                            </a>
                        </p>
                    )}
                </div>

                {/* Toggle Sign Up / Sign In */}
                <div className="text-center mt-6">
                    <p className="text-slate-400">
                        {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                        <button
                            onClick={() => setIsSignUp(!isSignUp)}
                            className="text-emerald-400 hover:text-emerald-300 font-medium transition"
                        >
                            {isSignUp ? 'Sign in' : 'Sign up'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;