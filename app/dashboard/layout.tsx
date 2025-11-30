
"use client";
// app/dashboard/layout.tsx or pages/dashboard/index.tsx
import React, { useState } from 'react';
import { BarChart3, TrendingUp, Settings, User } from 'lucide-react';
import { DashboardStats, SidebarItem, Trade, UserData } from '@/lib/types/dashboard';
import MainContent from './page';
import Header from '@/lib/features/dashboard/components/Header';
import Sidebar from '@/lib/features/dashboard/components/Sidebar';

// Mock Data
const mockUserData: UserData = {
    name: 'John Trader',
    email: 'john@example.com',
    subscription: 'Pro'
};

const mockStats: DashboardStats = {
    totalTrades: 156,
    winRate: 68.5,
    totalPnL: 12450.75,
    activePositions: 3
};

const mockRecentTrades: Trade[] = [
    {
        id: '1',
        ticket: 12345,
        symbol: 'EURUSD',
        type: 'BUY',
        lot: 0.5,
        openPrice: 1.0850,
        closePrice: 1.0900,
        openTime: '2024-11-25T10:30:00Z',
        closeTime: '2024-11-25T14:20:00Z',
        pnl: 250.00,
        status: 'closed'
    },
    {
        id: '2',
        ticket: 12346,
        symbol: 'GBPUSD',
        type: 'SELL',
        lot: 0.3,
        openPrice: 1.2650,
        closePrice: 1.2600,
        openTime: '2024-11-26T09:15:00Z',
        closeTime: '2024-11-26T11:45:00Z',
        pnl: 150.00,
        status: 'closed'
    },
    {
        id: '3',
        ticket: 12347,
        symbol: 'USDJPY',
        type: 'BUY',
        lot: 0.7,
        openPrice: 149.50,
        openTime: '2024-11-27T13:00:00Z',
        pnl: -85.50,
        status: 'open'
    }
];

const DashboardLayout: React.FC = () => {
    const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
    const [currentPage, setCurrentPage] = useState<string>('dashboard');

    const sidebarItems: SidebarItem[] = [
        { id: 'dashboard', icon: BarChart3, label: 'Dashboard', path: '/dashboard' },
        { id: 'analytics', icon: TrendingUp, label: 'Analytics', path: '/analytics' },
        { id: 'configuration', icon: Settings, label: 'Configuration', path: '/configuration' },
        { id: 'account', icon: User, label: 'Account', path: '/account' }
    ];

    const handlePageChange = (pageId: string) => {
        setCurrentPage(pageId);
        // Only close sidebar on mobile after navigation
        if (window.innerWidth < 768) {
            setSidebarOpen(false);
        }
    };

    const renderContent = () => {
        switch (currentPage) {
            case 'dashboard':
                return <MainContent stats={mockStats} recentTrades={mockRecentTrades} />;
            case 'analytics':
                return (
                    <div className="p-10 text-white">
                        <h2 className="text-3xl font-bold">Trading Analytics</h2>
                        <p className="text-slate-400 mt-2">
                            Advanced performance metrics will be displayed here.
                        </p>
                    </div>
                );
            case 'configuration':
                return (
                    <div className="p-10 text-white">
                        <h2 className="text-3xl font-bold">System Configuration</h2>
                        <p className="text-slate-400 mt-2">
                            Manage API keys and notification settings.
                        </p>
                    </div>
                );
            case 'account':
                return (
                    <div className="p-10 text-white">
                        <h2 className="text-3xl font-bold">User Account</h2>
                        <p className="text-slate-400 mt-2">
                            Manage your profile and subscription.
                        </p>
                    </div>
                );
            default:
                return <MainContent stats={mockStats} recentTrades={mockRecentTrades} />;
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex font-sans">
            {/* Sidebar (Mobile/Desktop) */}
            <div
                className={`fixed md:static inset-y-0 left-0 h-full transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                    } md:translate-x-0 transition-transform duration-300 ease-in-out z-50`}
            >
                <Sidebar
                    sidebarItems={sidebarItems}
                    currentPage={currentPage}
                    handlePageChange={handlePageChange}
                    setSidebarOpen={setSidebarOpen}
                />
            </div>

            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/70 z-40 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-h-screen">
                <Header userData={mockUserData} setSidebarOpen={setSidebarOpen} />

                {/* Dynamically Rendered Page Content */}
                {renderContent()}
            </div>
        </div>
    );
};

export default DashboardLayout;