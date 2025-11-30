// components/dashboard/StatsCard.tsx
import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { StatsCardProps } from '@/lib/types/dashboard';

const StatsCard: React.FC<StatsCardProps> = ({
    title,
    value,
    icon: Icon,
    iconColor,
    bgColor,
    trend
}) => {
    // Determine trend color (green for positive, red for negative)
    const trendIsPositive = trend && (trend.startsWith('+') || trend.includes('up'));
    const trendColorClass = trendIsPositive ? 'text-emerald-400' : 'text-red-400';
    const TrendIcon = trendIsPositive ? TrendingUp : TrendingDown;

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg hover:border-slate-700 transition duration-200">
            <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${bgColor} rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${iconColor}`} />
                </div>
                {trend && (
                    <span className={`text-xs font-medium flex items-center gap-1 p-1 rounded-full ${trendColorClass}`}>
                        <TrendIcon className="w-3 h-3" />
                        {trend}
                    </span>
                )}
            </div>
            <div>
                <p className="text-slate-400 text-sm mb-1 uppercase tracking-wider">
                    {title}
                </p>
                <p className="text-3xl font-extrabold text-white">
                    {value}
                </p>
            </div>
        </div>
    );
};

export default StatsCard;