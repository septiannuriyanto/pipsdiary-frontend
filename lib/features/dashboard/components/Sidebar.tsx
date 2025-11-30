// components/dashboard/Sidebar.tsx
import React from 'react';
import { TrendingUp, X, LogOut } from 'lucide-react';
import { SidebarItem } from '@/lib/types/dashboard';

interface SidebarProps {
    sidebarItems: SidebarItem[];
    currentPage: string;
    handlePageChange: (id: string) => void;
    setSidebarOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
    sidebarItems,
    currentPage,
    handlePageChange,
    setSidebarOpen
}) => {
    const handleLogout = () => {
        console.log('Logging out...');
        // Add your logout logic here
    };

    return (
        <aside className="w-64 flex flex-col justify-between bg-slate-900 border-r border-slate-800 h-full">
            {/* Logo and Close Button */}
            <div className="p-6 border-b border-slate-800">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <TrendingUp className="w-8 h-8 text-emerald-400" />
                        <span className="text-xl font-extrabold text-white">PipsDiary</span>
                    </div>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="md:hidden text-slate-400 hover:text-white p-2 rounded-full transition"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Navigation */}
            <nav className="p-4 flex-1 overflow-y-auto">
                <div className="space-y-2">
                    {sidebarItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => handlePageChange(item.id)}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 shadow-md ${currentPage === item.id
                                    ? 'bg-emerald-600 text-white font-semibold shadow-emerald-600/30'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }`}
                        >
                            <item.icon className="w-5 h-5" />
                            <span className="font-medium">{item.label}</span>
                        </button>
                    ))}
                </div>
            </nav>

            {/* Logout Section */}
            <div className="p-4 border-t border-slate-800">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-4 px-4 py-3 text-red-400 hover:bg-slate-800 rounded-xl transition"
                >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;