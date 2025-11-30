// components/dashboard/TradesTable.tsx
import { Trade } from '@/lib/types/dashboard';
import React from 'react';

interface TradesTableProps {
    trades: Trade[];
    onViewAll?: () => void;
}

const TradesTable: React.FC<TradesTableProps> = ({ trades, onViewAll }) => {
    // Helper function to format date
    const formatDate = (isoString: string | undefined): string => {
        if (!isoString) return '-';
        return new Date(isoString).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
    };

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white mb-2 sm:mb-0">
                    Recent Trade History
                </h2>
                <button
                    onClick={onViewAll}
                    className="px-4 py-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg hover:bg-emerald-500/20 transition text-sm font-medium shadow-md"
                >
                    View Full Journal
                </button>
            </div>

            <div className="overflow-x-auto rounded-xl">
                <table className="min-w-full">
                    <thead className="bg-slate-800/50">
                        <tr>
                            <th className="text-left py-3 px-4 text-xs font-medium text-slate-400 uppercase tracking-wider rounded-tl-xl">
                                Ticket
                            </th>
                            <th className="text-left py-3 px-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                                Symbol
                            </th>
                            <th className="text-left py-3 px-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                                Type
                            </th>
                            <th className="text-left py-3 px-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                                Lot
                            </th>
                            <th className="text-left py-3 px-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                                P&L
                            </th>
                            <th className="text-left py-3 px-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                                Time
                            </th>
                            <th className="text-left py-3 px-4 text-xs font-medium text-slate-400 uppercase tracking-wider rounded-tr-xl">
                                Status
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {trades.map((trade, index) => {
                            const isPositive = trade.pnl >= 0;
                            const pnlColorClass = isPositive ? 'text-emerald-400' : 'text-red-400';

                            return (
                                <tr
                                    key={trade.id}
                                    className={`border-b border-slate-800/70 ${index % 2 === 0 ? 'bg-slate-900' : 'bg-slate-900/50'
                                        } hover:bg-slate-800 transition duration-150`}
                                >
                                    <td className="py-4 px-4 text-sm text-white font-mono rounded-bl-xl">
                                        {trade.ticket}
                                    </td>
                                    <td className="py-4 px-4 text-sm text-white font-semibold">
                                        {trade.symbol}
                                    </td>
                                    <td className="py-4 px-4">
                                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${trade.type === 'BUY'
                                                ? 'bg-emerald-500/10 text-emerald-400'
                                                : 'bg-red-500/10 text-red-400'
                                            }`}>
                                            {trade.type}
                                        </span>
                                    </td>
                                    <td className="py-4 px-4 text-sm text-slate-300">
                                        {trade.lot}
                                    </td>
                                    <td className="py-4 px-4">
                                        <span className={`text-sm font-bold ${pnlColorClass}`}>
                                            {isPositive ? '+' : ''}{trade.pnl.toFixed(2)}
                                        </span>
                                    </td>
                                    <td className="py-4 px-4 text-sm text-slate-500">
                                        {formatDate(trade.openTime)}
                                    </td>
                                    <td className="py-4 px-4 rounded-br-xl">
                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${trade.status === 'open'
                                                ? 'bg-amber-500/10 text-amber-400'
                                                : 'bg-slate-700/50 text-slate-300'
                                            }`}>
                                            {trade.status}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TradesTable;