// components/dashboard/Header.tsx
import React, { useState } from 'react';
import {
    Menu,
    Bell,
    Search,
    User,
    ChevronDown,
    LogOut,
    DollarSign
} from 'lucide-react';
import { UserData } from '@/lib/types/dashboard';

interface HeaderProps {
    userData: UserData;
    setSidebarOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ userData, setSidebarOpen }) => {
    const [userMenuOpen, setUserMenuOpen] = useState<boolean>(false);

    const handleLogout = () => {
        console.log('Logging out from menu...');
        // Add your logout logic here
    };

    return (
        <header className="bg-slate-900 border-b border-slate-800 px-4 md:px-8 py-4 sticky top-0 z-30 shadow-xl">
            <div className="flex items-center justify-between">
                {/* Left Section */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="md:hidden text-slate-400 hover:text-white p-2 rounded-full transition"
                    >
                        <Menu className="w-6 h-6" />
                    </button>

                    <div>
                        <h1 className="text-2xl font-extrabold text-white">Dashboard</h1>
                        <p className="text-sm text-slate-400">
                            Welcome back, <span className="text-emerald-300">{userData.name.split(' ')[0]}</span>
                        </p>
                    </div>
                </div>

                {/* Right Section */}
                <div className="flex items-center gap-4">
                    {/* Search Bar */}
                    <div className="hidden lg:flex items-center gap-3 bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 transition focus-within:border-emerald-500">
                        <Search className="w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search trades, symbols, or settings..."
                            className="bg-transparent border-none outline-none text-white placeholder-slate-500 w-64 text-sm"
                        />
                    </div>

                    {/* Notifications */}
                    <button className="relative p-2 text-slate-400 hover:text-emerald-400 transition rounded-full hover:bg-slate-800">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-slate-900"></span>
                    </button>

                    {/* User Menu */}
                    <div className="relative">
                        <button
                            onClick={() => setUserMenuOpen(!userMenuOpen)}
                            className="flex items-center gap-3 px-3 py-2 bg-slate-800 rounded-xl border border-slate-700 hover:border-emerald-500 transition"
                        >
                            <div className="w-8 h-8 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-400/50">
                                <User className="w-4 h-4 text-emerald-400" />
                            </div>
                            <div className="hidden sm:block text-left">
                                <p className="text-sm font-medium text-white">{userData.name}</p>
                                <p className="text-xs text-slate-400">{userData.subscription} Plan</p>
                            </div>
                            <ChevronDown
                                className={`w-4 h-4 text-slate-400 transition-transform ${userMenuOpen ? 'rotate-180' : 'rotate-0'
                                    }`}
                            />
                        </button>

                        {userMenuOpen && (
                            <div className="absolute right-0 mt-3 w-56 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-40 animate-in fade-in slide-in-from-top-1">
                                <div className="px-4 py-3 border-b border-slate-700">
                                    <p className="text-sm font-bold text-white truncate">
                                        {userData.name}
                                    </p>
                                    <p className="text-xs text-emerald-400">
                                        {userData.email}
                                    </p>
                                </div>
                                <button className="w-full px-4 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 transition flex items-center gap-2">
                                    <User className="w-4 h-4" /> Profile Settings
                                </button>
                                <button className="w-full px-4 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 transition flex items-center gap-2">
                                    <DollarSign className="w-4 h-4" /> Billing & Subscription
                                </button>
                                <div className="border-t border-slate-700 mt-2 pt-2">
                                    <button
                                        onClick={handleLogout}
                                        className="w-full px-4 py-2 text-left text-sm text-red-400 hover:bg-red-500/10 transition flex items-center gap-2"
                                    >
                                        <LogOut className="w-4 h-4" /> Logout
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;