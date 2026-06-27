/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Key, Save, AlertTriangle, Check, Shield, Trash2, Sliders, ExternalLink, RefreshCw, Layers } from 'lucide-react';
import { SavedItem } from '../types';

interface AccountSystemProps {
  user: any;
  savedItems: SavedItem[];
  isLoggedIn: boolean;
  onNavigateToAuth: () => void;
  onUnsaveItem: (itemId: string) => void;
  onLogout: () => void;
}

export default function AccountSystem({
  user,
  savedItems,
  isLoggedIn,
  onNavigateToAuth,
  onUnsaveItem,
  onLogout
}: AccountSystemProps) {
  const [profile, setProfile] = useState({
    name: user?.name || 'Jane Doe',
    email: user?.email || 'jane@example.com',
    storeUrl: 'https://myshopifystore.myshopify.com',
    preferredCurrency: 'USD'
  });

  const [activeTab, setActiveTab] = useState<'profile' | 'saved' | 'subscription'>('profile');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [inspectingItem, setInspectingItem] = useState<SavedItem | null>(null);

  // Integrations status state
  const [shopifyConnected, setShopifyConnected] = useState(false);
  const [wooConnected, setWooConnected] = useState(false);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleUpgradePlan = (plan: string) => {
    alert(`Initiating checkout process for ${plan} Premium Tier. Access to elite, real-time product indexes will unlock instantly on transaction authorization.`);
  };

  if (!isLoggedIn) {
    return (
      <div className="bg-slate-900/30 border border-slate-800 border-dashed rounded-3xl p-12 text-center max-w-xl mx-auto space-y-6">
        <div className="p-4 bg-slate-900 rounded-full border border-slate-800 w-max mx-auto text-indigo-500">
          <User className="w-12 h-12" />
        </div>
        <h3 className="text-xl font-sans font-black text-white">Access Your Dropshipping Workspace</h3>
        <p className="text-slate-400 text-sm leading-relaxed">
          Log in or create a complimentary account to integrate Shopify logs, save winning items, generate copywriting scripts, and unlock unlimited custom AI research runs.
        </p>
        <button
          onClick={onNavigateToAuth}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-sans font-semibold text-xs px-6 py-3 rounded-xl cursor-pointer shadow-lg transition-transform hover:scale-[1.02]"
        >
          Access consulting dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-sans font-bold text-white flex items-center gap-2.5">
            <User className="w-8 h-8 text-indigo-400 drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]" />
            Account Workspace
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Control your seller metadata, integrated stores, active subscription tiers, and saved AI items.
          </p>
        </div>
        <button
          onClick={onLogout}
          className="bg-slate-950 border border-slate-850 hover:border-red-900/30 text-slate-400 hover:text-red-400 font-sans font-semibold text-xs px-4 py-2 rounded-xl transition-all cursor-pointer"
        >
          Logout Session
        </button>
      </div>

      {/* Workspace Subtabs */}
      <div className="flex border-b border-slate-800 gap-6">
        {(['profile', 'saved', 'subscription'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 font-sans text-xs font-semibold uppercase tracking-wider relative cursor-pointer transition-colors ${
              activeTab === tab ? 'text-indigo-400' : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            {tab === 'profile' ? 'Profile & Integrations' : tab === 'saved' ? `Saved Assets (${savedItems.length})` : 'Upgrade Plan'}
            {activeTab === tab && (
              <motion.div
                layoutId="activeAccountTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]"
              />
            )}
          </button>
        ))}
      </div>

      {/* Main Panel Content */}
      <div className="bg-slate-900/20 border border-slate-800 rounded-2xl p-6 min-h-[350px]">
        {/* Profile & integrations tab */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Form */}
            <form onSubmit={handleProfileSave} className="md:col-span-7 space-y-4">
              <h3 className="text-sm font-sans font-bold text-slate-200">Merchant Settings</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Merchant Name</label>
                  <input
                    type="text"
                    required
                    value={profile.name}
                    onChange={e => setProfile(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={profile.email}
                    onChange={e => setProfile(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Primary Store URL (Shopify / WooCommerce)</label>
                <input
                  type="url"
                  value={profile.storeUrl}
                  onChange={e => setProfile(prev => ({ ...prev, storeUrl: e.target.value }))}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                />
              </div>

              <div className="flex justify-between items-center pt-2">
                <div className="text-[11px] font-mono text-slate-500 flex items-center gap-1">
                  <Shield className="w-4 h-4 text-emerald-500" />
                  Secured workspace encryption
                </div>

                <button
                  type="submit"
                  className={`px-4 py-2 rounded-xl text-xs font-sans font-semibold flex items-center gap-2 cursor-pointer transition-colors ${
                    saveSuccess ? 'bg-emerald-950 border border-emerald-500 text-emerald-400' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow'
                  }`}
                >
                  {saveSuccess ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                  {saveSuccess ? 'Saved' : 'Save Changes'}
                </button>
              </div>
            </form>

            {/* Integrations */}
            <div className="md:col-span-5 space-y-5 border-t md:border-t-0 md:border-l border-slate-850 pt-6 md:pt-0 md:pl-8">
              <h3 className="text-sm font-sans font-bold text-slate-200">Integrated Store Channels</h3>

              <div className="space-y-4">
                {/* Shopify */}
                <div className="bg-slate-950/40 border border-slate-850 rounded-xl p-4 flex justify-between items-center">
                  <div>
                    <h4 className="font-sans font-bold text-white text-xs">Shopify Store API</h4>
                    <span className="text-[9px] font-mono text-slate-500 mt-1 block">Fulfillments, Orders & stock</span>
                  </div>
                  <button
                    onClick={() => setShopifyConnected(prev => !prev)}
                    className={`px-3 py-1 rounded-lg text-[10px] font-mono font-bold uppercase border cursor-pointer transition-colors ${
                      shopifyConnected
                        ? 'bg-emerald-950 border-emerald-500 text-emerald-400'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {shopifyConnected ? 'Connected' : 'Connect'}
                  </button>
                </div>

                {/* WooCommerce */}
                <div className="bg-slate-950/40 border border-slate-850 rounded-xl p-4 flex justify-between items-center">
                  <div>
                    <h4 className="font-sans font-bold text-white text-xs">WooCommerce API</h4>
                    <span className="text-[9px] font-mono text-slate-500 mt-1 block">Fulfillments, Orders & stock</span>
                  </div>
                  <button
                    onClick={() => setWooConnected(prev => !prev)}
                    className={`px-3 py-1 rounded-lg text-[10px] font-mono font-bold uppercase border cursor-pointer transition-colors ${
                      wooConnected
                        ? 'bg-emerald-950 border-emerald-500 text-emerald-400'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {wooConnected ? 'Connected' : 'Connect'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Saved Items */}
        {activeTab === 'saved' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-sans font-bold text-slate-200">Favorited Assets & AI Blueprints</h3>
              <span className="text-[10px] font-mono text-slate-500">Stored locally & securely</span>
            </div>

            {savedItems.length === 0 ? (
              <div className="bg-slate-950/40 border border-slate-850 border-dashed rounded-xl p-8 text-center text-slate-500 text-xs leading-relaxed max-w-sm mx-auto">
                No items saved yet. Favorite catalog items, or hit &quot;Save Report&quot; on our pricing or copywriting studios to compile them here.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedItems.map(item => (
                  <div key={item.id} className="bg-slate-950/50 border border-slate-850 rounded-xl p-4 flex justify-between items-start gap-4">
                    <div className="space-y-1 text-left flex-1 min-w-0">
                      <span className="text-[8px] font-mono uppercase tracking-widest text-indigo-400 bg-indigo-950/50 px-2 py-0.5 rounded border border-indigo-900/50 font-bold">
                        {item.type}
                      </span>
                      <h4 className="font-sans font-bold text-white text-xs mt-2 truncate">{item.title}</h4>
                      <p className="text-[10px] text-slate-400 truncate">{item.subtitle}</p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setInspectingItem(item)}
                        className="p-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 rounded-lg cursor-pointer"
                        title="Inspect full parameters"
                      >
                        <Layers className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onUnsaveItem(item.id)}
                        className="p-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-red-900/50 text-red-400 rounded-lg cursor-pointer"
                        title="Remove saved item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Subscription tiers */}
        {activeTab === 'subscription' && (
          <div className="space-y-6">
            <h3 className="text-sm font-sans font-bold text-slate-200 text-center">Accelerate Your Sourcing Speed</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Starter */}
              <div className="bg-slate-950/60 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between h-full space-y-6">
                <div>
                  <span className="text-[9px] font-mono uppercase text-slate-500">Free Starter</span>
                  <h4 className="text-xl font-sans font-black text-white mt-1">Complimentary</h4>
                  <ul className="text-xs text-slate-400 space-y-2 mt-4 font-sans">
                    <li>• standard searchable winning library</li>
                    <li>• up to 5 custom AI searches/day</li>
                    <li>• standard shipping center charts</li>
                  </ul>
                </div>
                <button className="w-full bg-slate-900 border border-slate-800 text-slate-400 rounded-xl py-2 text-xs font-sans font-bold cursor-default">
                  Active Free Plan
                </button>
              </div>

              {/* Professional */}
              <div className="bg-gradient-to-b from-indigo-950/40 to-slate-950 border border-indigo-500/30 rounded-2xl p-5 flex flex-col justify-between h-full space-y-6 relative overflow-hidden">
                <div className="absolute top-3 right-3 text-[9px] font-mono text-indigo-400 bg-indigo-950 border border-indigo-900 px-2 py-0.5 rounded font-bold uppercase">Popular</div>
                <div>
                  <span className="text-[9px] font-mono uppercase text-indigo-400">Professional Seller</span>
                  <h4 className="text-xl font-sans font-black text-white mt-1">$29/month</h4>
                  <ul className="text-xs text-slate-300 space-y-2 mt-4 font-sans">
                    <li>• unlimited AI Pricing Optimizer runs</li>
                    <li>• advanced copywriting creative studios</li>
                    <li>• unlimited competitor intelligence scans</li>
                    <li>• Shopify and WooCommerce direct syncs</li>
                  </ul>
                </div>
                <button
                  onClick={() => handleUpgradePlan('Professional')}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl py-2 text-xs font-sans font-bold cursor-pointer transition-colors shadow"
                >
                  Upgrade to Pro
                </button>
              </div>

              {/* Enterprise */}
              <div className="bg-slate-950/60 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between h-full space-y-6">
                <div>
                  <span className="text-[9px] font-mono uppercase text-slate-500">Enterprise Agency</span>
                  <h4 className="text-xl font-sans font-black text-white mt-1">$99/month</h4>
                  <ul className="text-xs text-slate-400 space-y-2 mt-4 font-sans">
                    <li>• unlimited multi-store connections</li>
                    <li>• premium viral video ad script models</li>
                    <li>• priority factory manufacturer outreach</li>
                    <li>• dedicated account specialist channels</li>
                  </ul>
                </div>
                <button
                  onClick={() => handleUpgradePlan('Enterprise')}
                  className="w-full bg-slate-900 hover:bg-slate-800 hover:border-slate-700 text-slate-300 rounded-xl py-2 text-xs font-sans font-bold cursor-pointer transition-colors"
                >
                  Upgrade to Enterprise
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Item inspection modal drawer */}
      <AnimatePresence>
        {inspectingItem && (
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
              className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl relative max-h-[85vh] flex flex-col"
            >
              <div className="p-5 bg-slate-950/80 border-b border-slate-800 flex justify-between items-center">
                <div>
                  <span className="text-[9px] font-mono uppercase text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded border border-indigo-900/40 font-bold">{inspectingItem.type}</span>
                  <h3 className="text-base font-sans font-bold text-white mt-1.5">{inspectingItem.title}</h3>
                </div>
                <button
                  onClick={() => setInspectingItem(null)}
                  className="p-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-full text-slate-400 hover:text-white cursor-pointer"
                >
                  Close
                </button>
              </div>

              <div className="p-6 overflow-y-auto no-scrollbar flex-1 text-xs text-slate-300 space-y-4">
                <p className="italic font-sans text-slate-400">&quot;{inspectingItem.subtitle}&quot;</p>

                <div className="bg-slate-950/80 p-4 border border-slate-850 rounded-xl font-mono text-[11px] leading-relaxed whitespace-pre-wrap overflow-x-auto max-h-[40vh]">
                  {JSON.stringify(inspectingItem.data, null, 2)}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
