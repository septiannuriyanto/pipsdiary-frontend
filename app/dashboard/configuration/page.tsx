"use client";


import React, { useState } from 'react';
import {
    TrendingUp,
    Settings,
    Save,
    RotateCcw,
    Shield,
    Layers,
    DollarSign,
    Percent,
    AlertCircle,
    Info,
    Check,
    X
} from 'lucide-react';

// Types
interface TradingConfig {
    max_layer: number;
    max_lot_per_position: number;
    risk_per_trade: number;
    max_daily_loss: number;
    max_weekly_loss: number;
    max_spread: number;
    auto_close_profit: number;
    auto_close_loss: number;
    trading_hours_start: string;
    trading_hours_end: string;
    enable_weekend_trading: boolean;
    enable_news_filter: boolean;
}

interface ConfigSection {
    id: string;
    title: string;
    description: string;
    icon: React.ElementType;
}

const ConfigurationPage: React.FC = () => {
    const [config, setConfig] = useState<TradingConfig>({
        max_layer: 6,
        max_lot_per_position: 1.0,
        risk_per_trade: 0.02,
        max_daily_loss: 500,
        max_weekly_loss: 2000,
        max_spread: 3,
        auto_close_profit: 1000,
        auto_close_loss: 500,
        trading_hours_start: '08:00',
        trading_hours_end: '22:00',
        enable_weekend_trading: false,
        enable_news_filter: true
    });

    const [hasChanges, setHasChanges] = useState<boolean>(false);
    const [savedNotification, setSavedNotification] = useState<boolean>(false);

    const sections: ConfigSection[] = [
        {
            id: 'risk',
            title: 'Risk Management',
            description: 'Configure your risk parameters and position sizing',
            icon: Shield
        },
        {
            id: 'trading',
            title: 'Trading Rules',
            description: 'Set your trading hours and execution rules',
            icon: Settings
        },
        {
            id: 'automation',
            title: 'Automation',
            description: 'Configure auto-close and automation features',
            icon: Layers
        }
    ];

    const handleConfigChange = (key: keyof TradingConfig, value: number | string | boolean) => {
        setConfig(prev => ({ ...prev, [key]: value }));
        setHasChanges(true);
    };

    const handleSave = () => {
        console.log('Saving configuration:', config);
        // Here you would save to your backend/Supabase
        setSavedNotification(true);
        setHasChanges(false);
        setTimeout(() => setSavedNotification(false), 3000);
    };

    const handleReset = () => {
        if (window.confirm('Are you sure you want to reset to default settings?')) {
            setConfig({
                max_layer: 6,
                max_lot_per_position: 1.0,
                risk_per_trade: 0.02,
                max_daily_loss: 500,
                max_weekly_loss: 2000,
                max_spread: 3,
                auto_close_profit: 1000,
                auto_close_loss: 500,
                trading_hours_start: '08:00',
                trading_hours_end: '22:00',
                enable_weekend_trading: false,
                enable_news_filter: true
            });
            setHasChanges(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950">
            {/* Header */}
            <header className="bg-slate-900 border-b border-slate-800 px-6 py-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                            <Settings className="w-6 h-6 text-emerald-400" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white">Configuration</h1>
                            <p className="text-slate-400">Manage your trading constraints and risk parameters</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-8">
                {/* Save Notification */}
                {savedNotification && (
                    <div className="mb-6 bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-4 flex items-center gap-3">
                        <Check className="w-5 h-5 text-emerald-400" />
                        <span className="text-emerald-400 font-medium">Configuration saved successfully!</span>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        {hasChanges && (
                            <div className="flex items-center gap-2 text-amber-400 text-sm">
                                <AlertCircle className="w-4 h-4" />
                                <span>You have unsaved changes</span>
                            </div>
                        )}
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={handleReset}
                            className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg border border-slate-700 hover:bg-slate-700 transition flex items-center gap-2"
                        >
                            <RotateCcw className="w-4 h-4" />
                            Reset to Default
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={!hasChanges}
                            className={`px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition ${hasChanges
                                    ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/20'
                                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                                }`}
                        >
                            <Save className="w-4 h-4" />
                            Save Changes
                        </button>
                    </div>
                </div>

                {/* Configuration Sections */}
                <div className="space-y-6">
                    {/* Risk Management Section */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                        <div className="p-6 border-b border-slate-800 bg-slate-800/50">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center">
                                    <Shield className="w-5 h-5 text-emerald-400" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-white">Risk Management</h2>
                                    <p className="text-sm text-slate-400">Configure your risk parameters and position sizing</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Max Layer */}
                            <ConfigInput
                                label="Maximum Layers"
                                description="Maximum number of positions you can open simultaneously"
                                icon={Layers}
                                value={config.max_layer}
                                onChange={(val) => handleConfigChange('max_layer', val)}
                                type="number"
                                min={1}
                                max={20}
                                step={1}
                            />

                            {/* Max Lot Per Position */}
                            <ConfigInput
                                label="Maximum Lot Per Position"
                                description="Maximum lot size allowed for a single position"
                                icon={DollarSign}
                                value={config.max_lot_per_position}
                                onChange={(val) => handleConfigChange('max_lot_per_position', val)}
                                type="number"
                                min={0.01}
                                max={100}
                                step={0.01}
                            />

                            {/* Risk Per Trade */}
                            <ConfigInput
                                label="Risk Per Trade (%)"
                                description="Percentage of account equity to risk per trade"
                                icon={Percent}
                                value={config.risk_per_trade * 100}
                                onChange={(val) => handleConfigChange('risk_per_trade', val / 100)}
                                type="number"
                                min={0.1}
                                max={10}
                                step={0.1}
                                suffix="%"
                            />

                            {/* Max Daily Loss */}
                            <ConfigInput
                                label="Maximum Daily Loss ($)"
                                description="Stop trading when daily loss reaches this amount"
                                icon={AlertCircle}
                                value={config.max_daily_loss}
                                onChange={(val) => handleConfigChange('max_daily_loss', val)}
                                type="number"
                                min={0}
                                max={10000}
                                step={50}
                                prefix="$"
                            />

                            {/* Max Weekly Loss */}
                            <ConfigInput
                                label="Maximum Weekly Loss ($)"
                                description="Stop trading when weekly loss reaches this amount"
                                icon={AlertCircle}
                                value={config.max_weekly_loss}
                                onChange={(val) => handleConfigChange('max_weekly_loss', val)}
                                type="number"
                                min={0}
                                max={50000}
                                step={100}
                                prefix="$"
                            />
                        </div>
                    </div>

                    {/* Trading Rules Section */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                        <div className="p-6 border-b border-slate-800 bg-slate-800/50">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                                    <Settings className="w-5 h-5 text-blue-400" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-white">Trading Rules</h2>
                                    <p className="text-sm text-slate-400">Set your trading hours and execution rules</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Max Spread */}
                            <ConfigInput
                                label="Maximum Spread (pips)"
                                description="Don't open trades when spread exceeds this value"
                                icon={TrendingUp}
                                value={config.max_spread}
                                onChange={(val) => handleConfigChange('max_spread', val)}
                                type="number"
                                min={0}
                                max={50}
                                step={0.1}
                            />

                            {/* Trading Hours */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <ConfigInput
                                    label="Trading Hours Start"
                                    description="Start time for trading"
                                    icon={Info}
                                    value={config.trading_hours_start}
                                    onChange={(val) => handleConfigChange('trading_hours_start', val)}
                                    type="time"
                                />

                                <ConfigInput
                                    label="Trading Hours End"
                                    description="End time for trading"
                                    icon={Info}
                                    value={config.trading_hours_end}
                                    onChange={(val) => handleConfigChange('trading_hours_end', val)}
                                    type="time"
                                />
                            </div>

                            {/* Toggle Options */}
                            <ConfigToggle
                                label="Enable Weekend Trading"
                                description="Allow trading on Saturdays and Sundays"
                                checked={config.enable_weekend_trading}
                                onChange={(val) => handleConfigChange('enable_weekend_trading', val)}
                            />

                            <ConfigToggle
                                label="Enable News Filter"
                                description="Avoid trading during high-impact news events"
                                checked={config.enable_news_filter}
                                onChange={(val) => handleConfigChange('enable_news_filter', val)}
                            />
                        </div>
                    </div>

                    {/* Automation Section */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                        <div className="p-6 border-b border-slate-800 bg-slate-800/50">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center">
                                    <Layers className="w-5 h-5 text-purple-400" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-white">Automation</h2>
                                    <p className="text-sm text-slate-400">Configure auto-close and automation features</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Auto Close Profit */}
                            <ConfigInput
                                label="Auto-Close at Profit ($)"
                                description="Automatically close all positions when total profit reaches this amount"
                                icon={Check}
                                value={config.auto_close_profit}
                                onChange={(val) => handleConfigChange('auto_close_profit', val)}
                                type="number"
                                min={0}
                                max={10000}
                                step={50}
                                prefix="$"
                            />

                            {/* Auto Close Loss */}
                            <ConfigInput
                                label="Auto-Close at Loss ($)"
                                description="Automatically close all positions when total loss reaches this amount"
                                icon={X}
                                value={config.auto_close_loss}
                                onChange={(val) => handleConfigChange('auto_close_loss', val)}
                                type="number"
                                min={0}
                                max={10000}
                                step={50}
                                prefix="$"
                            />
                        </div>
                    </div>
                </div>

                {/* Info Box */}
                <div className="mt-8 bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex gap-3">
                    <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-300">
                        <p className="font-medium mb-1">Configuration Tips</p>
                        <ul className="space-y-1 text-blue-300/80">
                            <li>• Lower risk per trade for more conservative trading</li>
                            <li>• Set daily loss limits to protect your account</li>
                            <li>• Enable news filter to avoid volatile market conditions</li>
                            <li>• Review and adjust your settings regularly based on performance</li>
                        </ul>
                    </div>
                </div>
            </main>
        </div>
    );
};

// Config Input Component
interface ConfigInputProps {
    label: string;
    description: string;
    icon: React.ElementType;
    value: number | string;
    onChange: (value: any) => void;
    type: 'number' | 'time';
    min?: number;
    max?: number;
    step?: number;
    prefix?: string;
    suffix?: string;
}

const ConfigInput: React.FC<ConfigInputProps> = ({
    label,
    description,
    icon: Icon,
    value,
    onChange,
    type,
    min,
    max,
    step,
    prefix,
    suffix
}) => (
    <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon className="w-5 h-5 text-slate-400" />
        </div>
        <div className="flex-1">
            <label className="block text-white font-medium mb-1">{label}</label>
            <p className="text-sm text-slate-400 mb-3">{description}</p>
            <div className="relative max-w-xs">
                {prefix && (
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                        {prefix}
                    </span>
                )}
                <input
                    type={type}
                    value={value}
                    onChange={(e) => onChange(type === 'number' ? parseFloat(e.target.value) : e.target.value)}
                    min={min}
                    max={max}
                    step={step}
                    className={`w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition ${prefix ? 'pl-8' : ''
                        } ${suffix ? 'pr-12' : ''}`}
                />
                {suffix && (
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                        {suffix}
                    </span>
                )}
            </div>
        </div>
    </div>
);

// Config Toggle Component
interface ConfigToggleProps {
    label: string;
    description: string;
    checked: boolean;
    onChange: (value: boolean) => void;
}

const ConfigToggle: React.FC<ConfigToggleProps> = ({
    label,
    description,
    checked,
    onChange
}) => (
    <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700">
        <div>
            <p className="text-white font-medium mb-1">{label}</p>
            <p className="text-sm text-slate-400">{description}</p>
        </div>
        <button
            onClick={() => onChange(!checked)}
            className={`relative w-14 h-7 rounded-full transition-colors ${checked ? 'bg-emerald-500' : 'bg-slate-700'
                }`}
        >
            <div
                className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${checked ? 'translate-x-7' : 'translate-x-0'
                    }`}
            />
        </button>
    </div>
);

export default ConfigurationPage;