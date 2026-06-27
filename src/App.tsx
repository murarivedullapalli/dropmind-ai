/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  Sparkles,
  Package,
  Ship,
  Percent,
  Megaphone,
  ShieldCheck,
  PackageOpen,
  Landmark,
  TrendingUp,
  Bot,
  User,
  HelpCircle,
  Menu,
  X,
  Bell,
  LogOut,
  ChevronRight,
  ShieldAlert,
  CheckCircle,
  Lock,
  Mail,
  UserCheck,
  Key
} from 'lucide-react';

// Import Pages
import MarketAnalytics from './pages/MarketAnalytics';
import ProductDiscovery from './pages/ProductDiscovery';
import ProductDatabase from './pages/ProductDatabase';
import SupplierCenter from './pages/SupplierCenter';
import PricingOptimizer from './pages/PricingOptimizer';
import MarketingCenter from './pages/MarketingCenter';
import CompetitorAnalyzer from './pages/CompetitorAnalyzer';
import InventoryIntelligence from './pages/InventoryIntelligence';
import ProfitAnalytics from './pages/ProfitAnalytics';
import TrendCenter from './pages/TrendCenter';
import BusinessAssistant from './pages/BusinessAssistant';
import AccountSystem from './pages/AccountSystem';
import AdditionalPages from './pages/AdditionalPages';

import { SavedItem, User as UserType } from './types';
import { ApiService } from './services/api';

type TabType =
  | 'dashboard'
  | 'scout'
  | 'library'
  | 'suppliers'
  | 'optimizer'
  | 'marketing'
  | 'competitors'
  | 'inventory'
  | 'profits'
  | 'trends'
  | 'chat'
  | 'account'
  | 'faq';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<UserType | null>(null);
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  // Auth Inputs
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  // Toast notifications state
  const [toasts, setToasts] = useState<{ id: string; type: 'success' | 'info'; text: string }[]>([]);

  const addToast = (text: string, type: 'success' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, type, text }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Check auth and fetch saved items on mount
  useEffect(() => {
    const checkAuth = async () => {
      if (ApiService.isLoggedIn()) {
        try {
          const profile = await ApiService.getMe();
          if (profile) {
            setUser(profile.user);
            setIsLoggedIn(true);
            await loadSavedItems();
          } else {
            setIsLoggedIn(false);
          }
        } catch (err) {
          console.error('Auto login failed', err);
        }
      }
    };
    checkAuth();
  }, []);

  const loadSavedItems = async () => {
    try {
      const items = await ApiService.getSavedItems();
      setSavedItems(items);
    } catch (err) {
      console.error('Failed to load saved items', err);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      const response = await ApiService.login({ email: authEmail, password: authPassword });
      setUser(response.user);
      setIsLoggedIn(true);
      setShowAuthModal(false);
      addToast(`Logged in successfully as ${response.user.name}`);
      await loadSavedItems();
    } catch (err: any) {
      setAuthError(err.message || 'Login failed. Verify your credentials.');
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      const response = await ApiService.register({ name: authName, email: authEmail, password: authPassword });
      setUser(response.user);
      setIsLoggedIn(true);
      setShowAuthModal(false);
      addToast(`Account created successfully for ${response.user.name}!`);
      await loadSavedItems();
    } catch (err: any) {
      setAuthError(err.message || 'Registration failed.');
    }
  };

  const handleLogout = () => {
    ApiService.logout();
    setUser(null);
    setIsLoggedIn(false);
    setSavedItems([]);
    addToast('Logged out of workspace session', 'info');
  };

  const handleSaveItem = async (type: string, title: string, subtitle: string, data: any) => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }

    try {
      const newItem = await ApiService.saveItem({ type, title, subtitle, itemData: data });
      setSavedItems(prev => [...prev, newItem]);
      addToast(`Blueprint "${title}" saved to account!`);
    } catch (err: any) {
      addToast(err.message || 'Failed to save item', 'info');
    }
  };

  const handleUnsaveItem = async (itemId: string) => {
    try {
      await ApiService.unsaveItem(itemId);
      setSavedItems(prev => prev.filter(item => item.id !== itemId));
      addToast('Saved asset removed successfully', 'info');
    } catch (err) {
      console.error('Failed to remove saved item', err);
    }
  };

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard Cockpit', icon: LayoutDashboard },
    { id: 'scout', label: 'AI Product Scout', icon: Sparkles },
    { id: 'library', label: 'Winning Library', icon: Package },
    { id: 'suppliers', label: 'AI Supplier Center', icon: Ship },
    { id: 'optimizer', label: 'AI Price Optimizer', icon: Percent },
    { id: 'marketing', label: 'Copywriting Studio', icon: Megaphone },
    { id: 'competitors', label: 'Competitor Intel', icon: ShieldCheck },
    { id: 'inventory', label: 'Stock Intelligence', icon: PackageOpen },
    { id: 'profits', label: 'Capital Statements', icon: Landmark },
    { id: 'trends', label: 'Trend Intelligence', icon: TrendingUp },
    { id: 'chat', label: 'AI Consultant', icon: Bot },
    { id: 'account', label: 'Account Workspace', icon: User },
    { id: 'faq', label: 'Guides & FAQs', icon: HelpCircle }
  ] as const;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Toast Alert Drawer */}
      <div className="fixed bottom-6 right-6 z-50 space-y-2">
        <AnimatePresence>
          {toasts.map(t => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`p-4 border rounded-xl flex items-center gap-3 shadow-2xl backdrop-blur-xl ${
                t.type === 'success'
                  ? 'bg-emerald-950/80 border-emerald-500/30 text-emerald-300'
                  : 'bg-slate-900/80 border-slate-800 text-slate-300'
              }`}
            >
              <CheckCircle className="w-5 h-5 flex-shrink-0 text-emerald-400" />
              <span className="text-xs font-sans font-semibold">{t.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Top Header Navigation */}
      <header className="sticky top-0 z-30 h-16 border-b border-slate-900 bg-slate-950/80 backdrop-blur-md flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(prev => !prev)}
            className="md:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-tr from-indigo-500 to-cyan-400 rounded-lg flex items-center justify-center font-bold text-slate-950 text-sm shadow-[0_0_12px_rgba(129,140,248,0.4)]">
              D
            </div>
            <span className="font-sans font-black tracking-tight text-white text-base">
              DropMind <span className="text-cyan-400 font-medium">AI</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Quick Notification Bell */}
          <button
            onClick={() => addToast('System logs: Sourcing feeds refreshed successfully.', 'info')}
            className="p-2.5 bg-slate-900/50 hover:bg-slate-900 border border-slate-800 hover:border-slate-750 rounded-xl text-slate-400 hover:text-slate-200 transition-all relative cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          </button>

          {/* User Auth Info Panel */}
          {isLoggedIn && user ? (
            <div className="flex items-center gap-2.5 bg-slate-900/50 border border-slate-850 rounded-xl px-3 py-1.5 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-slate-300 font-medium">{user.name}</span>
            </div>
          ) : (
            <button
              onClick={() => {
                setIsRegistering(false);
                setShowAuthModal(true);
              }}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-sans font-semibold text-xs px-4 py-2 rounded-xl shadow-md transition-all cursor-pointer hover:scale-[1.02]"
            >
              Sign In
            </button>
          )}
        </div>
      </header>

      {/* Main Panel Content Body */}
      <div className="flex flex-1 relative">
        {/* Responsive Left Navigation Sidebar */}
        <aside
          className={`fixed md:sticky top-16 z-20 w-64 border-r border-slate-900 bg-slate-950/90 md:bg-slate-950 h-[calc(100vh-4rem)] overflow-y-auto no-scrollbar transition-transform duration-300 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
          }`}
        >
          <div className="p-4 space-y-1.5">
            {navigationItems.map(item => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-left text-xs font-sans font-semibold tracking-wide cursor-pointer transition-all ${
                    isActive
                      ? 'bg-indigo-600/10 text-indigo-300 border border-indigo-500/20 shadow-[0_0_12px_rgba(129,140,248,0.05)]'
                      : 'text-slate-400 hover:bg-slate-900/50 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <IconComp className={`w-4.5 h-4.5 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Dynamic page main content block */}
        <main className="flex-1 p-6 md:p-8 max-w-6xl mx-auto overflow-x-hidden min-h-[calc(100vh-4rem)] space-y-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              {activeTab === 'dashboard' && <MarketAnalytics />}
              {activeTab === 'scout' && (
                <ProductDiscovery
                  onSaveItem={handleSaveItem}
                  isLoggedIn={isLoggedIn}
                  onNavigateToAuth={() => {
                    setIsRegistering(false);
                    setShowAuthModal(true);
                  }}
                />
              )}
              {activeTab === 'library' && (
                <ProductDatabase
                  onSaveItem={handleSaveItem}
                  savedItemIds={savedItems.map(item => item.data?.id || item.id)}
                  isLoggedIn={isLoggedIn}
                  onNavigateToAuth={() => {
                    setIsRegistering(false);
                    setShowAuthModal(true);
                  }}
                  onUnsaveItem={async (productId) => {
                    // Match productId to the saved item ID
                    const found = savedItems.find(item => item.data?.id === productId || item.id === productId);
                    if (found) {
                      await handleUnsaveItem(found.id);
                    }
                  }}
                />
              )}
              {activeTab === 'suppliers' && <SupplierCenter />}
              {activeTab === 'optimizer' && (
                <PricingOptimizer
                  onSaveItem={handleSaveItem}
                  isLoggedIn={isLoggedIn}
                  onNavigateToAuth={() => {
                    setIsRegistering(false);
                    setShowAuthModal(true);
                  }}
                />
              )}
              {activeTab === 'marketing' && (
                <MarketingCenter
                  onSaveItem={handleSaveItem}
                  isLoggedIn={isLoggedIn}
                  onNavigateToAuth={() => {
                    setIsRegistering(false);
                    setShowAuthModal(true);
                  }}
                />
              )}
              {activeTab === 'competitors' && <CompetitorAnalyzer />}
              {activeTab === 'inventory' && <InventoryIntelligence />}
              {activeTab === 'profits' && <ProfitAnalytics />}
              {activeTab === 'trends' && <TrendCenter />}
              {activeTab === 'chat' && <BusinessAssistant />}
              {activeTab === 'account' && (
                <AccountSystem
                  user={user}
                  savedItems={savedItems}
                  isLoggedIn={isLoggedIn}
                  onNavigateToAuth={() => {
                    setIsRegistering(false);
                    setShowAuthModal(true);
                  }}
                  onUnsaveItem={handleUnsaveItem}
                  onLogout={handleLogout}
                />
              )}
              {activeTab === 'faq' && <AdditionalPages />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Authentication Modal Popup */}
      <AnimatePresence>
        {showAuthModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl relative"
            >
              <button
                onClick={() => setShowAuthModal(false)}
                className="absolute top-4 right-4 p-2 bg-slate-950/85 hover:bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-full text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-8 space-y-6">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-950 border border-indigo-800 text-indigo-400 flex items-center justify-center mx-auto shadow-md">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-sans font-black text-white">
                    {isRegistering ? 'Create Seller Account' : 'Welcome Back Seller'}
                  </h3>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto">
                    Configure your workspace variables and synchronize factory pipelines.
                  </p>
                </div>

                {authError && (
                  <div className="bg-red-950/30 border border-red-900/40 p-3.5 rounded-xl flex gap-2.5 text-xs text-red-300 font-sans items-start">
                    <ShieldAlert className="w-4.5 h-4.5 text-red-500 flex-shrink-0 mt-0.5" />
                    <p>{authError}</p>
                  </div>
                )}

                <form onSubmit={isRegistering ? handleRegisterSubmit : handleLoginSubmit} className="space-y-4">
                  {isRegistering && (
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Merchant Name</label>
                      <div className="relative">
                        <UserCheck className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. Jane Doe"
                          value={authName}
                          onChange={e => setAuthName(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl pl-10 pr-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                      <input
                        type="email"
                        required
                        placeholder="jane@shop.com"
                        value={authEmail}
                        onChange={e => setAuthEmail(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl pl-10 pr-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Account Password</label>
                    <div className="relative">
                      <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={authPassword}
                        onChange={e => setAuthPassword(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl pl-10 pr-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-sans font-bold py-3 px-4 rounded-xl shadow-lg hover:shadow-indigo-500/20 cursor-pointer active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    {isRegistering ? 'Register Account' : 'Unlock Dashboard'}
                  </button>
                </form>

                <div className="text-center pt-2">
                  <button
                    onClick={() => {
                      setAuthError(null);
                      setIsRegistering(prev => !prev);
                    }}
                    className="text-xs text-indigo-400 hover:text-indigo-300 font-sans font-semibold cursor-pointer"
                  >
                    {isRegistering ? 'Already have an account? Sign In' : 'Need an enterprise account? Register'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
