// types/dashboard.ts

export interface SidebarItem {
    id: string;
    icon: React.ElementType;
    label: string;
    path: string;
}

export interface UserData {
    name: string;
    email: string;
    avatar?: string;
    subscription: 'Free' | 'Pro' | 'Enterprise';
}

export interface DashboardStats {
    totalTrades: number;
    winRate: number;
    totalPnL: number;
    activePositions: number;
}

export interface Trade {
    id: string;
    ticket: number;
    symbol: string;
    type: 'BUY' | 'SELL';
    lot: number;
    openPrice: number;
    closePrice?: number;
    openTime: string;
    closeTime?: string;
    pnl: number;
    status: 'open' | 'closed';
    strategy?: string;
}

export interface FilterState {
    month: string;
    activity: 'all' | 'BUY' | 'SELL';
    result: 'all' | 'PROFIT' | 'LOSS';
    symbol: string;
}

export interface StatsCardProps {
    title: string;
    value: string;
    icon: React.ElementType;
    iconColor: string;
    bgColor: string;
    trend?: string;
}