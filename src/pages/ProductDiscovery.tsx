/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Globe, Shield, AlertTriangle, TrendingUp, Search, DollarSign, ShoppingBag, Plus, Save, ChevronRight, UserCheck } from 'lucide-react';
import { ApiService } from '../services/api';
import { CATEGORIES, COUNTRIES, MARKETPLACES } from '../types';
import CustomChart from '../components/CustomChart';

interface DiscoveryReport {
  demandScore: number;
  competitionScore: number;
  profitabilityScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  trendGrowth: number;
  searchVolume: number;
  marketSaturation: number;
  expectedSales: number;
  recommendedPrice: number;
  description: string;
  keyFeatures: string[];
  targetAudience: string[];
  suppliers: any[];
  charts: {
    trendHistory: any[];
    demandGrowth: any[];
    profitForecast: any[];
    competitionTrend: any[];
  };
}

interface ProductDiscoveryProps {
  onSaveItem: (type: 'product' | 'report', title: string, subtitle: string, data: any) => void;
  isLoggedIn: boolean;
  onNavigateToAuth: () => void;
}

export default function ProductDiscovery({ onSaveItem, isLoggedIn, onNavigateToAuth }: ProductDiscoveryProps) {
  const [formData, setFormData] = useState({
    productName: '',
    category: 'Electronics',
    targetCountry: 'US',
    budget: 'Medium ($500 - $2000)',
    marketplace: 'Shopify',
    shipping: 'Fast (5-10 days)'
  });

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [report, setReport] = useState<DiscoveryReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'suppliers' | 'audience'>('overview');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const loadingMessages = [
    'Initializing DropMind intelligence core...',
    'Analyzing search volume trends & Google indexes...',
    'Evaluating wholesale supplier price points...',
    'Simulating competitor market saturation levels...',
    'Formatting interactive charts & profit metrics...'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.productName.trim()) return;

    setLoading(true);
    setError(null);
    setReport(null);
    setSaveSuccess(false);

    // Simulate stepping through loader messages
    const stepInterval = setInterval(() => {
      setLoadingStep(prev => (prev < loadingMessages.length - 1 ? prev + 1 : prev));
    }, 1200);

    try {
      const response = await ApiService.analyzeProduct({
        productName: formData.productName,
        category: formData.category,
        targetCountry: formData.targetCountry,
        budget: formData.budget,
        marketplace: formData.marketplace,
        shipping: formData.shipping
      });

      setReport(response);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'AI Core failed to complete product research. Please verify your API setup.');
    } finally {
      clearInterval(stepInterval);
      setLoading(false);
      setLoadingStep(0);
    }
  };

  const handleSaveReport = () => {
    if (!isLoggedIn) {
      onNavigateToAuth();
      return;
    }
    if (!report) return;

    onSaveItem(
      'report',
      `Analysis: ${formData.productName}`,
      `Category: ${formData.category} | Country: ${formData.targetCountry}`,
      { formData, report }
    );
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-8">
      {/* Header Block */}
      <div className="border-b border-slate-800 pb-5">
        <h1 className="text-3xl font-sans font-bold text-white flex items-center gap-2.5">
          <Sparkles className="w-8 h-8 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
          AI Product Discovery
        </h1>
        <p className="text-slate-400 mt-1 text-sm">
          Run deep real-time social telemetry analysis and profit forecast on any dropshipping product idea.
        </p>
      </div>

      {/* Main Grid: Inputs vs Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Parameters Form Panel */}
        <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl">
          <h2 className="text-lg font-sans font-semibold text-slate-200 mb-5 flex items-center gap-2">
            <Search className="w-5 h-5 text-cyan-400" />
            Research Parameters
          </h2>

          <form onSubmit={handleAnalyze} className="space-y-5">
            {/* Product Name */}
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Product Concept / Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Smart Bedside Ambient Clock"
                value={formData.productName}
                onChange={e => handleInputChange('productName', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-colors"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Primary Category</label>
              <select
                value={formData.category}
                onChange={e => handleInputChange('category', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-3 text-slate-300 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-colors"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Target Country */}
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Target Market Country</label>
              <select
                value={formData.targetCountry}
                onChange={e => handleInputChange('targetCountry', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-3 text-slate-300 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-colors"
              >
                {COUNTRIES.map(c => (
                  <option key={c.code} value={c.code}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Advertising Budget Cap</label>
              <select
                value={formData.budget}
                onChange={e => handleInputChange('budget', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-3 text-slate-300 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-colors"
              >
                <option>Low ($0 - $500)</option>
                <option>Medium ($500 - $2000)</option>
                <option>High ($2000 - $10000)</option>
                <option>Enterprise ($10000+)</option>
              </select>
            </div>

            {/* Preferred Marketplace */}
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Preferred Marketplace Store</label>
              <select
                value={formData.marketplace}
                onChange={e => handleInputChange('marketplace', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-3 text-slate-300 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-colors"
              >
                {MARKETPLACES.map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            {/* Shipping Preference */}
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Shipping Threshold</label>
              <select
                value={formData.shipping}
                onChange={e => handleInputChange('shipping', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-3 text-slate-300 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-colors"
              >
                <option>Fastest Shipping (3-7 days)</option>
                <option>Standard Express (7-14 days)</option>
                <option>No Preference (Cheapest)</option>
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:via-blue-500 hover:to-indigo-500 text-white font-sans font-medium py-3 px-4 rounded-xl shadow-lg hover:shadow-cyan-500/20 active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              Analyze Product with AI
            </button>
          </form>
        </div>

        {/* Results Analysis Panel */}
        <div className="lg:col-span-8 space-y-8">
          <AnimatePresence mode="wait">
            {/* Loading Skeletons */}
            {loading && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-8 text-center backdrop-blur-xl h-full flex flex-col items-center justify-center min-h-[500px]"
              >
                <div className="relative w-16 h-16 mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
                  <div className="absolute inset-0 rounded-full border-4 border-cyan-500 border-t-transparent animate-spin" />
                  <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-cyan-400 animate-pulse" />
                </div>
                <h3 className="text-lg font-sans font-semibold text-white mb-2">Analyzing Product Market Feasibility</h3>
                <p className="text-slate-400 text-sm max-w-sm font-mono text-cyan-400 h-6">
                  {loadingMessages[loadingStep]}
                </p>
                <div className="w-48 bg-slate-850 h-1.5 rounded-full mt-6 overflow-hidden">
                  <motion.div
                    className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full"
                    animate={{ width: [`${(loadingStep) * 20}%`, `${(loadingStep + 1) * 20}%`] }}
                    transition={{ duration: 1.2, ease: 'easeInOut' }}
                  />
                </div>
              </motion.div>
            )}

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-red-950/20 border border-red-900/50 rounded-2xl p-8 text-center backdrop-blur-xl h-full flex flex-col items-center justify-center min-h-[500px]"
              >
                <AlertTriangle className="w-12 h-12 text-red-500 mb-4 animate-bounce" />
                <h3 className="text-lg font-sans font-semibold text-red-200 mb-2">AI Execution Interrupted</h3>
                <p className="text-slate-400 text-sm max-w-md">
                  {error}
                </p>
              </motion.div>
            )}

            {/* Initial Welcome Screen */}
            {!loading && !report && !error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-900/20 border border-slate-800 border-dashed rounded-2xl p-8 text-center h-full flex flex-col items-center justify-center min-h-[500px]"
              >
                <div className="p-4 bg-slate-900/60 rounded-full border border-slate-800 mb-5 text-cyan-500">
                  <Sparkles className="w-10 h-10 drop-shadow-[0_0_8px_rgba(6,182,212,0.4)]" />
                </div>
                <h3 className="text-xl font-sans font-bold text-white mb-2">Let AI Find Your Next Winner</h3>
                <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
                  Type a product concept on the left panel (e.g. &quot;Smart LED Bedside Lamp&quot;) and we will query Google Search trends, Amazon indexes, and wholesale factories to generate full analytical metrics.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3 max-w-lg">
                  {['Sunset Projection Lamp', 'Silicone Pet Grooming Brush', 'Ergonomic Wooden Footrest'].map(item => (
                    <button
                      key={item}
                      onClick={() => handleInputChange('productName', item)}
                      className="text-xs bg-slate-900/60 hover:bg-slate-850 hover:text-white border border-slate-800 text-slate-400 px-3 py-2 rounded-xl transition-all cursor-pointer"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Full Report View */}
            {report && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Visual Banner card */}
                <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-blue-950 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl" />
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950/60 border border-cyan-800 px-2.5 py-1 rounded-full uppercase tracking-wider">
                        AI Discovery Report
                      </span>
                      <h3 className="text-2xl font-sans font-bold text-white mt-2.5">{formData.productName}</h3>
                      <p className="text-slate-400 text-sm mt-1 max-w-xl">{report.description}</p>
                    </div>
                    <div>
                      <button
                        onClick={handleSaveReport}
                        className={`px-5 py-2.5 rounded-xl border font-sans text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
                          saveSuccess
                            ? 'bg-emerald-950 border-emerald-500 text-emerald-400'
                            : 'bg-slate-900/80 border-slate-700 hover:border-slate-500 text-slate-200'
                        }`}
                      >
                        {saveSuccess ? (
                          <>
                            <UserCheck className="w-4 h-4" />
                            Saved to Profile
                          </>
                        ) : (
                          <>
                            <Save className="w-4 h-4" />
                            Save Analysis
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Score Cards Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {/* Demand Score */}
                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 relative">
                    <div className="text-slate-500 text-[10px] font-mono uppercase tracking-wider">Demand Score</div>
                    <div className="text-3xl font-sans font-bold text-cyan-400 mt-1">{report.demandScore}%</div>
                    <div className="w-full bg-slate-850 h-1.5 rounded-full mt-3 overflow-hidden">
                      <div className="bg-cyan-400 h-full" style={{ width: `${report.demandScore}%` }} />
                    </div>
                  </div>

                  {/* Competition Score */}
                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
                    <div className="text-slate-500 text-[10px] font-mono uppercase tracking-wider">Competition Stance</div>
                    <div className="text-3xl font-sans font-bold text-purple-400 mt-1">{report.competitionScore}%</div>
                    <div className="w-full bg-slate-850 h-1.5 rounded-full mt-3 overflow-hidden">
                      <div className="bg-purple-400 h-full" style={{ width: `${report.competitionScore}%` }} />
                    </div>
                  </div>

                  {/* Profitability Score */}
                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
                    <div className="text-slate-500 text-[10px] font-mono uppercase tracking-wider">Profitability Score</div>
                    <div className="text-3xl font-sans font-bold text-emerald-400 mt-1">{report.profitabilityScore}%</div>
                    <div className="w-full bg-slate-850 h-1.5 rounded-full mt-3 overflow-hidden">
                      <div className="bg-emerald-400 h-full" style={{ width: `${report.profitabilityScore}%` }} />
                    </div>
                  </div>

                  {/* Risk factor */}
                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
                    <div className="text-slate-500 text-[10px] font-mono uppercase tracking-wider">Risk Level</div>
                    <div className={`text-xl font-sans font-bold mt-2.5 flex items-center gap-1.5 uppercase ${
                      report.riskLevel === 'low' ? 'text-emerald-400' : report.riskLevel === 'medium' ? 'text-amber-400' : 'text-red-400'
                    }`}>
                      {report.riskLevel === 'low' && <Shield className="w-5 h-5" />}
                      {report.riskLevel !== 'low' && <AlertTriangle className="w-5 h-5" />}
                      {report.riskLevel}
                    </div>
                    <p className="text-[10px] text-slate-500 font-mono mt-2">Elasticity based on pricing</p>
                  </div>
                </div>

                {/* Sub KPI Stats Strip */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 bg-slate-950/60 border border-slate-800 p-4 rounded-2xl">
                  <div>
                    <span className="text-[9px] font-mono uppercase text-slate-500">Trend Growth</span>
                    <p className="text-sm font-sans font-semibold text-emerald-400 mt-0.5">+{report.trendGrowth}%</p>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase text-slate-500">Search Volume</span>
                    <p className="text-sm font-sans font-semibold text-white mt-0.5">{report.searchVolume.toLocaleString()}/mo</p>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase text-slate-500">Saturation Index</span>
                    <p className="text-sm font-sans font-semibold text-white mt-0.5">{report.marketSaturation}%</p>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase text-slate-500">Expected Sales</span>
                    <p className="text-sm font-sans font-semibold text-white mt-0.5">{report.expectedSales} units/mo</p>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase text-slate-500">Rec. Price</span>
                    <p className="text-sm font-sans font-semibold text-cyan-400 mt-0.5">${report.recommendedPrice}</p>
                  </div>
                </div>

                {/* Navigation Tabs */}
                <div className="border-b border-slate-800 flex gap-6">
                  {(['overview', 'suppliers', 'audience'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`pb-3 font-sans text-xs font-semibold uppercase tracking-wider relative cursor-pointer transition-colors ${
                        activeTab === tab ? 'text-cyan-400' : 'text-slate-400 hover:text-slate-300'
                      }`}
                    >
                      {tab}
                      {activeTab === tab && (
                        <motion.div
                          layoutId="activeDiscoveryTab"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                        />
                      )}
                    </button>
                  ))}
                </div>

                {/* Tab Contents */}
                <div className="bg-slate-900/20 border border-slate-800 rounded-2xl p-6 min-h-[350px]">
                  {activeTab === 'overview' && (
                    <div className="space-y-6">
                      {/* Dual Grid: Charts */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Trend Growth Analysis */}
                        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
                          <h4 className="text-xs font-sans font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider mb-4">
                            <TrendingUp className="w-4 h-4 text-cyan-400" />
                            Trend Analysis (Interest Index)
                          </h4>
                          <div className="h-44">
                            <CustomChart type="area" data={report.charts?.trendHistory || []} dataKeys={['value']} colors={['#22d3ee']} />
                          </div>
                        </div>

                        {/* Forecast Margin Output */}
                        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4">
                          <h4 className="text-xs font-sans font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider mb-4">
                            <DollarSign className="w-4 h-4 text-emerald-400" />
                            6-Month Sales & Profit Forecast ($)
                          </h4>
                          <div className="h-44">
                            <CustomChart
                              type="bar"
                              data={report.charts?.profitForecast || []}
                              dataKeys={['revenue', 'profit']}
                              colors={['#38bdf8', '#34d399']}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Selling Strategy Bullet List */}
                      <div>
                        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 font-bold">Recommended Copywriting Angles</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {report.keyFeatures.map((feat, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 bg-slate-950/60 p-3 rounded-xl border border-slate-850">
                              <span className="font-mono text-cyan-400 font-bold">#{idx + 1}</span>
                              <p>{feat}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'suppliers' && (
                    <div className="space-y-6">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="text-sm font-sans font-bold text-slate-200">Factory-Direct Wholesalers</h4>
                        <span className="text-[10px] font-mono text-slate-500">Auto-filtered by shipping threshold</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {report.suppliers.map((supplier, idx) => (
                          <div key={idx} className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 relative overflow-hidden flex flex-col justify-between">
                            {idx === 0 && (
                              <div className="absolute top-0 right-0 bg-cyan-500/20 text-cyan-300 text-[8px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-bl-xl border-l border-b border-cyan-800/60">
                                Best Value Choice
                              </div>
                            )}
                            <div>
                              <div className="text-xs font-mono text-slate-400">SUPPLIER #{idx + 1}</div>
                              <h5 className="font-sans font-bold text-white text-base mt-1">{supplier.name}</h5>
                              <div className="grid grid-cols-2 gap-3 mt-4 text-xs font-sans">
                                <div>
                                  <span className="text-slate-500">Unit Cost</span>
                                  <p className="font-mono text-emerald-400 font-bold">${supplier.price}</p>
                                </div>
                                <div>
                                  <span className="text-slate-500">Transit Duration</span>
                                  <p className="text-slate-300 font-semibold">{supplier.shippingTime} Days ({supplier.country})</p>
                                </div>
                                <div>
                                  <span className="text-slate-500">Reliability Score</span>
                                  <p className="text-slate-300 font-mono font-bold text-cyan-400">{supplier.reliability}%</p>
                                </div>
                                <div>
                                  <span className="text-slate-500">Dispatch Dispatch</span>
                                  <p className="text-slate-300">{supplier.processingTime} Days</p>
                                </div>
                              </div>
                            </div>
                            <div className="border-t border-slate-900 mt-5 pt-3 flex justify-between items-center">
                              <span className="text-[10px] text-slate-500">{supplier.returnPolicy}</span>
                              <div className="flex items-center gap-1">
                                <span className="text-amber-400 font-mono text-xs font-bold">{supplier.rating}★</span>
                                <span className="text-[10px] text-slate-500">quality: {supplier.quality}/5</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'audience' && (
                    <div className="space-y-6">
                      <h4 className="text-sm font-sans font-bold text-slate-200">Recommended Marketing Persona Profiles</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {report.targetAudience.map((audience, idx) => (
                          <div key={idx} className="bg-slate-950/60 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
                            <div className="p-2.5 bg-slate-900 rounded-full border border-slate-800 text-cyan-400 font-mono font-bold text-xs">
                              0{idx + 1}
                            </div>
                            <div>
                              <p className="text-xs text-slate-300 font-sans font-medium">{audience}</p>
                              <span className="text-[10px] text-slate-500 font-mono">Conversion probability: High</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="bg-cyan-950/20 border border-cyan-800/40 rounded-xl p-5 mt-6">
                        <h5 className="text-xs font-sans font-bold text-cyan-300 flex items-center gap-1.5 uppercase tracking-wider mb-2">
                          <Globe className="w-4 h-4" />
                          Ad Strategy Optimization Tips
                        </h5>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          For this audience, target key interest hashtags on social media. Launch with a high-fidelity video hook in the first 3 seconds showcasing the product in use, followed by a direct pricing discount to incentivize prompt purchase conversions.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
