"use client";

import React, { useState } from 'react';
import { TrendingUp, Menu, X, BarChart3, Shield, Zap, Crown, Check } from 'lucide-react';

// --- INTERFACES ---

interface NavigationProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
}

interface PricingPlan {
  name: string;
  price: string;
  icon: React.ElementType;
  popular?: boolean;
  features: string[];
}

interface FeatureCardProps extends Feature { }
interface PricingCardProps extends PricingPlan { }


// --- COMPONENTS ---

// Navigation Component
const Navigation: React.FC<NavigationProps> = ({ mobileMenuOpen, setMobileMenuOpen }) => (
  <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-lg border-b border-slate-800 z-50">
    <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <TrendingUp className="w-8 h-8 text-emerald-400" />
        <span className="text-2xl font-bold text-white">PipsDiary</span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-8 items-center">
        <a href="#features" className="text-slate-300 hover:text-white transition">
          Features
        </a>
        <a href="#pricing" className="text-slate-300 hover:text-white transition">
          Pricing
        </a>
        <button className="px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition font-medium">
          Get Started
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-white"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>
    </div>

    {/* Mobile Menu */}
    {mobileMenuOpen && (
      <div className="md:hidden bg-slate-900 border-t border-slate-800">
        <div className="px-6 py-4 space-y-4">
          <a href="#features" className="block text-slate-300 hover:text-white transition" onClick={() => setMobileMenuOpen(false)}>
            Features
          </a>
          <a href="#pricing" className="block text-slate-300 hover:text-white transition" onClick={() => setMobileMenuOpen(false)}>
            Pricing
          </a>
          <button className="w-full px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition font-medium">
            Get Started
          </button>
        </div>
      </div>
    )}
  </nav>
);

// Hero Section Component
const HeroSection: React.FC = () => (
  <section className="pt-32 pb-20 px-6">
    <div className="max-w-7xl mx-auto text-center">
      <div className="inline-block mb-4 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
        <span className="text-emerald-400 text-sm font-medium">
          Professional Trading Journal
        </span>
      </div>

      <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
        Track Every Pip,<br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
          Master Every Trade
        </span>
      </h1>

      <p className="text-xl text-slate-400 mb-10 max-w-3xl mx-auto">
        Advanced trading journal designed for serious traders. Analyze your performance,
        refine your strategy, and achieve consistent profitability.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="px-8 py-4 bg-emerald-500 text-white rounded-lg text-lg font-semibold hover:bg-emerald-600 transition shadow-lg shadow-emerald-500/20">
          Start Free Trial
        </button>
        <button className="px-8 py-4 bg-slate-800 text-white rounded-lg text-lg font-semibold hover:bg-slate-700 transition">
          View Demo
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-20">
        <div className="text-center">
          <div className="text-4xl font-bold text-white mb-2">10k+</div>
          <div className="text-slate-400">Active Traders</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-white mb-2">1M+</div>
          <div className="text-slate-400">Trades Logged</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-white mb-2">99.9%</div>
          <div className="text-slate-400">Uptime</div>
        </div>
      </div>
    </div>
  </section>
);

// Feature Card Component
const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description }) => (
  <div className="p-8 bg-slate-800/50 border border-slate-700 rounded-2xl hover:border-emerald-500/50 transition group">
    <div className="w-14 h-14 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition">
      <Icon className="w-7 h-7 text-emerald-400" />
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{description}</p>
  </div>
);


// Features Section Component
const FeaturesSection: React.FC = () => {
  const features: Feature[] = [
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Deep insights into your trading performance with comprehensive statistics and visual analytics'
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Set and monitor risk parameters to protect your capital and ensure disciplined trading'
    },
    {
      icon: Zap,
      title: 'Real-time Sync',
      description: 'Automatic synchronization with your trading platform for effortless journal maintenance'
    },
    {
      icon: TrendingUp,
      title: 'Performance Tracking',
      description: 'Monitor your progress over time with detailed equity curves and performance metrics'
    },
    {
      icon: Crown,
      title: 'Strategy Analysis',
      description: 'Identify winning patterns and optimize your trading strategies based on historical data'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Bank-level encryption ensures your trading data remains confidential and secure'
    }
  ];

  return (
    <section id="features" className="py-20 px-6 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Everything You Need to Excel
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Powerful features designed to help you become a consistently profitable trader
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <FeatureCard key={idx} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Pricing Card Component
const PricingCard: React.FC<PricingCardProps> = ({ name, price, icon: Icon, popular, features }) => (
  <div className={`relative p-8 rounded-2xl border ${popular
    ? 'bg-gradient-to-b from-emerald-500/10 to-transparent border-emerald-500 shadow-xl shadow-emerald-500/10'
    : 'bg-slate-800/50 border-slate-700'
    }`}>
    {popular && (
      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
        <div className="px-4 py-1 bg-emerald-500 text-white text-sm font-medium rounded-full">
          Most Popular
        </div>
      </div>
    )}

    <div className="text-center mb-8">
      <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <Icon className="w-8 h-8 text-emerald-400" />
      </div>
      <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>
      <div className="mb-2">
        <span className="text-5xl font-bold text-white">${price}</span>
        <span className="text-slate-400 ml-2">/month</span>
      </div>
      {price === '0' && <p className="text-sm text-slate-400">Forever free</p>}
    </div>

    <ul className="space-y-4 mb-8">
      {features.map((feature, i) => (
        <li key={i} className="flex items-start gap-3">
          <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
          <span className="text-slate-300">{feature}</span>
        </li>
      ))}
    </ul>

    <button className={`w-full py-3 rounded-lg font-semibold transition ${popular
      ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/20'
      : 'bg-slate-700 text-white hover:bg-slate-600'
      }`}>
      Get Started
    </button>
  </div>
);


// Pricing Section Component
const PricingSection: React.FC = () => {
  const plans: PricingPlan[] = [
    {
      name: 'Free',
      price: '0',
      icon: Zap,
      features: [
        '100 trades per month',
        'Basic analytics',
        'Email support',
        'Mobile app access'
      ]
    },
    {
      name: 'Pro',
      price: '29',
      icon: TrendingUp,
      popular: true,
      features: [
        'Unlimited trades',
        'Advanced analytics',
        'Priority support',
        'Custom reports',
        'API access',
        'Multi-account support'
      ]
    },
    {
      name: 'Enterprise',
      price: '99',
      icon: Crown,
      features: [
        'Everything in Pro',
        'Team collaboration',
        'White-label options',
        'Dedicated support',
        'Custom integrations',
        'SLA guarantee'
      ]
    }
  ];

  return (
    <section id="pricing" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Choose the plan that fits your trading journey. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <PricingCard key={idx} {...plan} />
          ))}
        </div>

        {/* FAQ Teaser */}
        <div className="text-center mt-16">
          <p className="text-slate-400 mb-4">Have questions?</p>
          <a href="#faq" className="text-emerald-400 hover:text-emerald-300 font-medium">
            View our FAQ →
          </a>
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer: React.FC = () => (
  <footer className="py-12 px-6 border-t border-slate-800">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-6 h-6 text-emerald-400" />
            <span className="text-lg font-bold text-white">PipsDiary</span>
          </div>
          <p className="text-slate-400 text-sm">
            Professional trading journal for serious traders.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Product</h4>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li><a href="#features" className="hover:text-white transition">Features</a></li>
            <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
            <li><a href="#" className="hover:text-white transition">Demo</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Company</h4>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li><a href="#" className="hover:text-white transition">About</a></li>
            <li><a href="#" className="hover:text-white transition">Blog</a></li>
            <li><a href="#" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Legal</h4>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li><a href="#" className="hover:text-white transition">Privacy</a></li>
            <li><a href="#" className="hover:text-white transition">Terms</a></li>
            <li><a href="#" className="hover:text-white transition">Security</a></li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-slate-800 text-center text-slate-400 text-sm">
        <p>&copy; 2024 PipsDiary. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen font-inter bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <Navigation
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <FeaturesSection />

      {/* Pricing Section */}
      <PricingSection />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;