"use client";

import React, { useState } from 'react';
import {
    User,
    Mail,
    Phone,
    MapPin,
    Globe,
    Calendar,
    CreditCard,
    Crown,
    Zap,
    TrendingUp,
    Check,
    Upload,
    Camera,
    Save,
    Edit2,
    Shield,
    Clock,
    ChevronRight,
    BarChart3,
    Bell,
    Lock
} from 'lucide-react';

// Types
interface UserProfile {
    name: string;
    email: string;
    phone: string;
    country: string;
    timezone: string;
    accountNumber: string;
    avatar?: string;
    joinDate: string;
}

interface Subscription {
    plan: 'Free' | 'Pro' | 'Enterprise';
    status: 'active' | 'expired' | 'cancelled';
    nextBillingDate?: string;
    price: number;
    features: string[];
}

interface NotificationSettings {
    email: boolean;
    push: boolean;
    trading: boolean;
    weekly_report: boolean;
}

const AccountPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'profile' | 'subscription' | 'security' | 'notifications'>('profile');
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [savedNotification, setSavedNotification] = useState<boolean>(false);

    const [profile, setProfile] = useState<UserProfile>({
        name: 'John Trader',
        email: 'john@example.com',
        phone: '+62 812-3456-7890',
        country: 'Indonesia',
        timezone: 'Asia/Jakarta',
        accountNumber: 'MT5-892456',
        joinDate: '2024-01-15'
    });

    const [notifications, setNotifications] = useState<NotificationSettings>({
        email: true,
        push: true,
        trading: true,
        weekly_report: false
    });

    const subscription: Subscription = {
        plan: 'Pro',
        status: 'active',
        nextBillingDate: '2024-12-30',
        price: 29,
        features: [
            'Unlimited trades',
            'Advanced analytics',
            'Priority support',
            'Custom reports',
            'API access',
            'Multi-account support'
        ]
    };

    const timezones = [
        { value: 'Asia/Jakarta', label: 'Jakarta (GMT+7)' },
        { value: 'Asia/Singapore', label: 'Singapore (GMT+8)' },
        { value: 'Asia/Tokyo', label: 'Tokyo (GMT+9)' },
        { value: 'Europe/London', label: 'London (GMT+0)' },
        { value: 'America/New_York', label: 'New York (GMT-5)' },
        { value: 'America/Los_Angeles', label: 'Los Angeles (GMT-8)' },
        { value: 'Australia/Sydney', label: 'Sydney (GMT+11)' }
    ];

    const handleProfileChange = (key: keyof UserProfile, value: string) => {
        setProfile(prev => ({ ...prev, [key]: value }));
    };

    const handleSaveProfile = () => {
        console.log('Saving profile:', profile);
        setSavedNotification(true);
        setIsEditing(false);
        setTimeout(() => setSavedNotification(false), 3000);
    };

    const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfile(prev => ({ ...prev, avatar: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleNotificationToggle = (key: keyof NotificationSettings) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const getPlanIcon = (plan: string) => {
        switch (plan) {
            case 'Free': return Zap;
            case 'Pro': return TrendingUp;
            case 'Enterprise': return Crown;
            default: return Zap;
        }
    };

    const getPlanColor = (plan: string) => {
        switch (plan) {
            case 'Free': return 'text-slate-400';
            case 'Pro': return 'text-emerald-400';
            case 'Enterprise': return 'text-amber-400';
            default: return 'text-slate-400';
        }
    };

    const tabs = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'subscription', label: 'Subscription', icon: CreditCard },
        { id: 'security', label: 'Security', icon: Shield },
        { id: 'notifications', label: 'Notifications', icon: Bell }
    ];

    return (
        <div className="min-h-screen bg-slate-950">
            {/* Header */}
            <header className="bg-slate-900 border-b border-slate-800 px-6 py-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                            <User className="w-6 h-6 text-emerald-400" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white">Account Settings</h1>
                            <p className="text-slate-400">Manage your profile, subscription and preferences</p>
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
                        <span className="text-emerald-400 font-medium">Changes saved successfully!</span>
                    </div>
                )}

                <div className="grid lg:grid-cols-4 gap-6">
                    {/* Sidebar Tabs */}
                    <div className="lg:col-span-1">
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-2">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition mb-1 ${activeTab === tab.id
                                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                        }`}
                                >
                                    <tab.icon className="w-5 h-5" />
                                    <span className="font-medium">{tab.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="lg:col-span-3">
                        {/* Profile Tab */}
                        {activeTab === 'profile' && (
                            <div className="space-y-6">
                                {/* Avatar Section */}
                                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                                    <h2 className="text-lg font-bold text-white mb-6">Profile Picture</h2>
                                    <div className="flex items-center gap-6">
                                        <div className="relative">
                                            <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center overflow-hidden border-2 border-emerald-500/20">
                                                {profile.avatar ? (
                                                    <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover" />
                                                ) : (
                                                    <User className="w-12 h-12 text-emerald-400" />
                                                )}
                                            </div>
                                            <label className="absolute bottom-0 right-0 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-emerald-600 transition shadow-lg">
                                                <Camera className="w-4 h-4 text-white" />
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleAvatarUpload}
                                                    className="hidden"
                                                />
                                            </label>
                                        </div>
                                        <div>
                                            <p className="text-white font-medium mb-1">Upload your photo</p>
                                            <p className="text-sm text-slate-400 mb-3">JPG, PNG or GIF. Max 2MB.</p>
                                            <label className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 transition cursor-pointer text-sm">
                                                <Upload className="w-4 h-4" />
                                                Choose File
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleAvatarUpload}
                                                    className="hidden"
                                                />
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                {/* Personal Information */}
                                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-lg font-bold text-white">Personal Information</h2>
                                        <button
                                            onClick={() => setIsEditing(!isEditing)}
                                            className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 transition text-sm"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                            {isEditing ? 'Cancel' : 'Edit'}
                                        </button>
                                    </div>

                                    <div className="space-y-4">
                                        <ProfileField
                                            icon={User}
                                            label="Full Name"
                                            value={profile.name}
                                            isEditing={isEditing}
                                            onChange={(val) => handleProfileChange('name', val)}
                                        />
                                        <ProfileField
                                            icon={Mail}
                                            label="Email Address"
                                            value={profile.email}
                                            isEditing={isEditing}
                                            onChange={(val) => handleProfileChange('email', val)}
                                        />
                                        <ProfileField
                                            icon={Phone}
                                            label="Phone Number"
                                            value={profile.phone}
                                            isEditing={isEditing}
                                            onChange={(val) => handleProfileChange('phone', val)}
                                        />
                                        <ProfileField
                                            icon={MapPin}
                                            label="Country"
                                            value={profile.country}
                                            isEditing={isEditing}
                                            onChange={(val) => handleProfileChange('country', val)}
                                        />

                                        {/* Timezone Selector */}
                                        <div className="flex items-start gap-4">
                                            <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                                                <Clock className="w-5 h-5 text-slate-400" />
                                            </div>
                                            <div className="flex-1">
                                                <label className="block text-slate-400 text-sm mb-2">Timezone</label>
                                                {isEditing ? (
                                                    <select
                                                        value={profile.timezone}
                                                        onChange={(e) => handleProfileChange('timezone', e.target.value)}
                                                        className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition"
                                                    >
                                                        {timezones.map((tz) => (
                                                            <option key={tz.value} value={tz.value}>
                                                                {tz.label}
                                                            </option>
                                                        ))}
                                                    </select>
                                                ) : (
                                                    <p className="text-white">
                                                        {timezones.find(tz => tz.value === profile.timezone)?.label}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <ProfileField
                                            icon={TrendingUp}
                                            label="Account Number"
                                            value={profile.accountNumber}
                                            isEditing={false}
                                            readOnly
                                        />
                                        <ProfileField
                                            icon={Calendar}
                                            label="Member Since"
                                            value={new Date(profile.joinDate).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                            isEditing={false}
                                            readOnly
                                        />
                                    </div>

                                    {isEditing && (
                                        <div className="mt-6 pt-6 border-t border-slate-800">
                                            <button
                                                onClick={handleSaveProfile}
                                                className="px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition font-medium flex items-center gap-2"
                                            >
                                                <Save className="w-4 h-4" />
                                                Save Changes
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Subscription Tab */}
                        {activeTab === 'subscription' && (
                            <div className="space-y-6">
                                {/* Current Plan */}
                                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                                    <h2 className="text-lg font-bold text-white mb-6">Current Plan</h2>

                                    <div className="bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20 rounded-xl p-6 mb-6">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                {React.createElement(getPlanIcon(subscription.plan), {
                                                    className: `w-10 h-10 ${getPlanColor(subscription.plan)}`
                                                })}
                                                <div>
                                                    <h3 className="text-2xl font-bold text-white">{subscription.plan}</h3>
                                                    <p className="text-slate-400">Currently active</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-3xl font-bold text-white">${subscription.price}</p>
                                                <p className="text-slate-400 text-sm">per month</p>
                                            </div>
                                        </div>

                                        {subscription.nextBillingDate && (
                                            <div className="flex items-center gap-2 text-sm text-slate-300 mb-4">
                                                <Calendar className="w-4 h-4" />
                                                Next billing date: {new Date(subscription.nextBillingDate).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                })}
                                            </div>
                                        )}

                                        <div className="space-y-2">
                                            {subscription.features.map((feature, idx) => (
                                                <div key={idx} className="flex items-center gap-2 text-slate-300">
                                                    <Check className="w-4 h-4 text-emerald-400" />
                                                    <span className="text-sm">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <button className="w-full px-6 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition font-medium flex items-center justify-center gap-2">
                                        <Crown className="w-5 h-5" />
                                        Upgrade to Enterprise
                                    </button>
                                </div>

                                {/* Other Plans */}
                                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                                    <h2 className="text-lg font-bold text-white mb-6">Other Available Plans</h2>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <PlanCard
                                            name="Free"
                                            price={0}
                                            icon={Zap}
                                            features={['100 trades/month', 'Basic analytics', 'Email support']}
                                            current={subscription.plan === 'Free'}
                                        />
                                        <PlanCard
                                            name="Enterprise"
                                            price={99}
                                            icon={Crown}
                                            features={['Everything in Pro', 'Multi-account', 'API access', 'Dedicated support']}
                                            current={subscription.plan === 'Enterprise'}
                                        />
                                    </div>
                                </div>

                                {/* Billing History */}
                                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                                    <h2 className="text-lg font-bold text-white mb-6">Billing History</h2>

                                    <div className="space-y-3">
                                        {[
                                            { date: '2024-11-01', amount: 29, status: 'Paid' },
                                            { date: '2024-10-01', amount: 29, status: 'Paid' },
                                            { date: '2024-09-01', amount: 29, status: 'Paid' }
                                        ].map((invoice, idx) => (
                                            <div key={idx} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                                                <div className="flex items-center gap-3">
                                                    <CreditCard className="w-5 h-5 text-slate-400" />
                                                    <div>
                                                        <p className="text-white font-medium">Pro Plan - Monthly</p>
                                                        <p className="text-sm text-slate-400">{invoice.date}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-white font-semibold">${invoice.amount}</p>
                                                    <span className="text-xs text-emerald-400">{invoice.status}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Security Tab */}
                        {activeTab === 'security' && (
                            <div className="space-y-6">
                                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                                    <h2 className="text-lg font-bold text-white mb-6">Security Settings</h2>

                                    <div className="space-y-4">
                                        <SecurityOption
                                            icon={Lock}
                                            title="Change Password"
                                            description="Update your password regularly to keep your account secure"
                                            action="Change"
                                        />
                                        <SecurityOption
                                            icon={Shield}
                                            title="Two-Factor Authentication"
                                            description="Add an extra layer of security to your account"
                                            action="Enable"
                                            enabled
                                        />
                                        <SecurityOption
                                            icon={Globe}
                                            title="Active Sessions"
                                            description="Manage devices where you're currently logged in"
                                            action="Manage"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Notifications Tab */}
                        {activeTab === 'notifications' && (
                            <div className="space-y-6">
                                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                                    <h2 className="text-lg font-bold text-white mb-6">Notification Preferences</h2>

                                    <div className="space-y-4">
                                        <NotificationToggle
                                            icon={Mail}
                                            title="Email Notifications"
                                            description="Receive updates and alerts via email"
                                            checked={notifications.email}
                                            onChange={() => handleNotificationToggle('email')}
                                        />
                                        <NotificationToggle
                                            icon={Bell}
                                            title="Push Notifications"
                                            description="Get instant notifications on your device"
                                            checked={notifications.push}
                                            onChange={() => handleNotificationToggle('push')}
                                        />
                                        <NotificationToggle
                                            icon={TrendingUp}
                                            title="Trading Alerts"
                                            description="Notifications about your trades and positions"
                                            checked={notifications.trading}
                                            onChange={() => handleNotificationToggle('trading')}
                                        />
                                        <NotificationToggle
                                            icon={BarChart3}
                                            title="Weekly Reports"
                                            description="Receive weekly performance summaries"
                                            checked={notifications.weekly_report}
                                            onChange={() => handleNotificationToggle('weekly_report')}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

// Profile Field Component
interface ProfileFieldProps {
    icon: React.ElementType;
    label: string;
    value: string;
    isEditing: boolean;
    onChange?: (value: string) => void;
    readOnly?: boolean;
}

const ProfileField: React.FC<ProfileFieldProps> = ({
    icon: Icon,
    label,
    value,
    isEditing,
    onChange,
    readOnly
}) => (
    <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
            <Icon className="w-5 h-5 text-slate-400" />
        </div>
        <div className="flex-1">
            <label className="block text-slate-400 text-sm mb-2">{label}</label>
            {isEditing && !readOnly ? (
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange?.(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition"
                />
            ) : (
                <p className="text-white">{value}</p>
            )}
        </div>
    </div>
);

// Plan Card Component
interface PlanCardProps {
    name: string;
    price: number;
    icon: React.ElementType;
    features: string[];
    current: boolean;
}

const PlanCard: React.FC<PlanCardProps> = ({ name, price, icon: Icon, features, current }) => (
    <div className={`p-5 rounded-xl border ${current
            ? 'bg-emerald-500/5 border-emerald-500/20'
            : 'bg-slate-800/50 border-slate-700'
        }`}>
        <div className="flex items-center gap-3 mb-4">
            <Icon className="w-6 h-6 text-slate-400" />
            <div>
                <h3 className="text-lg font-bold text-white">{name}</h3>
                <p className="text-slate-400 text-sm">${price}/month</p>
            </div>
        </div>
        <ul className="space-y-2 mb-4">
            {features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-emerald-400" />
                    {feature}
                </li>
            ))}
        </ul>
        {!current && (
            <button className="w-full px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition text-sm">
                Switch Plan
            </button>
        )}
    </div>
);

// Security Option Component
interface SecurityOptionProps {
    icon: React.ElementType;
    title: string;
    description: string;
    action: string;
    enabled?: boolean;
}

const SecurityOption: React.FC<SecurityOptionProps> = ({
    icon: Icon,
    title,
    description,
    action,
    enabled
}) => (
    <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700">
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center">
                <Icon className="w-5 h-5 text-slate-400" />
            </div>
            <div>
                <p className="text-white font-medium">{title}</p>
                <p className="text-sm text-slate-400">{description}</p>
            </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition text-sm">
            {action}
            <ChevronRight className="w-4 h-4" />
        </button>
    </div>
);

// Notification Toggle Component
interface NotificationToggleProps {
    icon: React.ElementType;
    title: string;
    description: string;
    checked: boolean;
    onChange: () => void;
}

const NotificationToggle: React.FC<NotificationToggleProps> = ({
    icon: Icon,
    title,
    description,
    checked,
    onChange
}) => (
    <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700">
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center">
                <Icon className="w-5 h-5 text-slate-400" />
            </div>
            <div>
                <p className="text-white font-medium">{title}</p>
                <p className="text-sm text-slate-400">{description}</p>
            </div>
        </div>
        <button
            onClick={onChange}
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

export default AccountPage;