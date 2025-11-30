"use client";
// components/dashboard/MainContent.tsx
import React from 'react';
import { Activity, TrendingUp, DollarSign, Users } from 'lucide-react';
import { DashboardStats, Trade } from '@/lib/types/dashboard';
import StatsCard from '@/lib/features/dashboard/components/Statscard';
import TradesTable from '@/lib/features/dashboard/components/TradesTable';


interface MainContentProps {
    stats: DashboardStats;
    recentTrades: Trade[];
}

const MainContent: React.FC<MainContentProps> = ({ stats, recentTrades }) => {
    return (
        <main className="flex-1 p-4 md:p-6 lg:p-10 overflow-y-auto">
            <h2 className="text-3xl font-bold text-white mb-6">Overview</h2>

            {/* Stats Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <StatsCard
                    title="Total Trades"
                    value={stats.totalTrades.toString()}
                    icon={Activity}
                    iconColor="text-blue-400"
                    bgColor="bg-blue-500/10"
                />
                <StatsCard
                    title="Win Rate"
                    value={`${stats.winRate.toFixed(1)}%`}
                    icon={TrendingUp}
                    iconColor="text-emerald-400"
                    bgColor="bg-emerald-500/10"
                />
                <StatsCard
                    title="Total P&L"
                    value={`$${stats.totalPnL.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })}`}
                    icon={DollarSign}
                    iconColor="text-emerald-400"
                    bgColor="bg-emerald-500/10"
                    trend="+12.5%"
                />
                <StatsCard
                    title="Active Positions"
                    value={stats.activePositions.toString()}
                    icon={Users}
                    iconColor="text-amber-400"
                    bgColor="bg-amber-500/10"
                />
            </div>

            {/* Recent Trades Table */}
            <TradesTable
                trades={recentTrades}
                onViewAll={() => console.log('View all trades')}
            />
        </main>
    );
};

export default MainContent;