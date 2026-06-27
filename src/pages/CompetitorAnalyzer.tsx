/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Sparkles, AlertTriangle, Search, Scale, HelpCircle } from 'lucide-react';
import { ApiService } from '../services/api';

interface Competitor {
  storeName: string;
  price: number;
  rating: number;
  reviewsCount: number;
  estimatedSales: number;
  storePerformance: string; // 'Excellent' | 'Good' | 'Average' | 'Poor'
  pricingStrategy: string;
  customerFeedback: string;
}

interface CompetitorAnalysis {
  competitors: Competitor[];
  aiRecommendations: string[];
}

export default function CompetitorAnalyzer() {
  const [formData, setFormData] = useState({
    productName: '',
    competitorUrl: '',
    competitorPrice: ''
  });

  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<CompetitorAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.productName.trim()) return;

    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const priceVal = formData.competitorPrice ? parseFloat(formData.competitorPrice) : undefined;
      const response = await ApiService.analyzeCompetitors({
        productName: formData.productName,
        competitorUrl: formData.competitorUrl,
        competitorPrice: isNaN(priceVal as any) ? undefined : priceVal
      });
      setAnalysis(response);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Competitor intelligence scanner aborted. Verify your API settings.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5">
        <h1 className="text-3xl font-sans font-bold text-white flex items-center gap-2.5">
          <ShieldCheck className="w-8 h-8 text-indigo-400 drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]" />
          AI Competitor Intelligence Scanner
        </h1>
        <p className="text-slate-400 mt-1 text-sm">
          Deconstruct competitor listings, pricing models, estimated sales volumes, and customer review trends with Gemini.
        </p>
      </div>

      {/* Main layout grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Inputs */}
        <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-xl space-y-4">
          <h2 className="text-lg font-sans font-semibold text-slate-200 flex items-center gap-2">
            <Search className="w-5 h-5 text-indigo-400" />
            Scan Parameters
          </h2>

          <form onSubmit={handleScan} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Target Product Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Lumira Ambient Lamp"
                value={formData.productName}
                onChange={e => handleInputChange('productName', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Competitor Store URL (Optional)</label>
              <input
                type="url"
                placeholder="e.g. https://competitorshop.com"
                value={formData.competitorUrl}
                onChange={e => handleInputChange('competitorUrl', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Competitor Retail Price (Optional, $)</label>
              <input
                type="number"
                step="0.01"
                placeholder="e.g. 49.99"
                value={formData.competitorPrice}
                onChange={e => handleInputChange('competitorPrice', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-500 via-blue-600 to-cyan-600 hover:from-indigo-400 hover:via-blue-500 hover:to-cyan-500 text-white font-sans font-medium py-3 px-4 rounded-xl shadow-lg hover:shadow-indigo-500/20 active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
            >
              <Sparkles className="w-4 h-4" />
              Scan Competitors
            </button>
          </form>
        </div>

        {/* Output panel */}
        <div className="lg:col-span-8 space-y-6">
          <AnimatePresence mode="wait">
            {/* Loading */}
            {loading && (
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-8 text-center backdrop-blur-xl h-full flex flex-col items-center justify-center min-h-[450px]">
                <div className="relative w-16 h-16 mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
                  <div className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin" />
                  <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-indigo-400 animate-pulse" />
                </div>
                <h3 className="text-lg font-sans font-semibold text-white mb-2">Querying Niche Competitor Records</h3>
                <p className="text-slate-400 text-sm max-w-sm font-mono text-indigo-400">
                  Scoping pricing models and estimated monthly sales...
                </p>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="bg-red-950/20 border border-red-900/50 rounded-2xl p-8 text-center backdrop-blur-xl h-full flex flex-col items-center justify-center min-h-[450px]">
                <AlertTriangle className="w-12 h-12 text-red-500 mb-4 animate-bounce" />
                <h3 className="text-lg font-sans font-semibold text-red-200 mb-2">Scanner Fault</h3>
                <p className="text-slate-400 text-sm max-w-md">{error}</p>
              </div>
            )}

            {/* Initial Welcome */}
            {!loading && !analysis && !error && (
              <div className="bg-slate-900/20 border border-slate-800 border-dashed rounded-2xl p-8 text-center h-full flex flex-col items-center justify-center min-h-[450px]">
                <div className="p-4 bg-slate-900/60 rounded-full border border-slate-800 mb-5 text-indigo-500">
                  <Scale className="w-10 h-10 drop-shadow-[0_0_8px_rgba(129,140,248,0.4)]" />
                </div>
                <h3 className="text-xl font-sans font-bold text-white mb-2">Initiate Market Listing Scans</h3>
                <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
                  Provide a target product name and optionally a competitor shop URL to trigger a deep scan of competitor strategies, review densities, and sales volumes.
                </p>
              </div>
            )}

            {/* Complete Report */}
            {analysis && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Competitors list */}
                <div className="space-y-4">
                  <h3 className="text-sm font-sans font-bold text-slate-200">Simulated Competitor List</h3>
                  <div className="space-y-4">
                    {analysis.competitors.map((comp, idx) => (
                      <div key={idx} className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 space-y-4">
                        <div className="flex justify-between items-start flex-wrap gap-2">
                          <div>
                            <span className="text-[9px] font-mono text-indigo-400 bg-indigo-950 border border-indigo-900 px-2.5 py-0.5 rounded uppercase font-bold">STORE COMP #{idx + 1}</span>
                            <h4 className="font-sans font-bold text-white text-base mt-1">{comp.storeName}</h4>
                          </div>
                          <span className={`px-2.5 py-1 rounded-full text-[9px] font-mono uppercase font-bold tracking-wider ${
                            comp.storePerformance === 'Excellent' ? 'bg-emerald-950 text-emerald-400 border border-emerald-900/50' : 'bg-slate-850 text-slate-400 border border-slate-800'
                          }`}>
                            Performance: {comp.storePerformance}
                          </span>
                        </div>

                        {/* Detail KPIs */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-950/60 p-4 border border-slate-850 rounded-xl text-xs font-mono">
                          <div>
                            <span className="text-slate-500">Retail Price</span>
                            <p className="text-cyan-400 font-bold text-sm mt-0.5">${comp.price}</p>
                          </div>
                          <div>
                            <span className="text-slate-500">Avg. Rating</span>
                            <p className="text-amber-400 font-bold text-sm mt-0.5">{comp.rating}★ ({comp.reviewsCount} reviews)</p>
                          </div>
                          <div>
                            <span className="text-slate-500">Est. Sales Volume</span>
                            <p className="text-slate-300 font-bold text-sm mt-0.5">{comp.estimatedSales} units/mo</p>
                          </div>
                          <div>
                            <span className="text-slate-500">Pricing Strategy</span>
                            <p className="text-slate-300 text-sm mt-0.5">{comp.pricingStrategy}</p>
                          </div>
                        </div>

                        {/* Customer feedback feedback */}
                        <div className="text-xs text-slate-400 font-sans leading-relaxed pt-1 border-t border-slate-900">
                          <strong className="text-slate-300">Customer Feedback Trend:</strong> {comp.customerFeedback}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI outperforming recommendations */}
                <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 space-y-4">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">AI Strategic Takeovers</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {analysis.aiRecommendations.map((rec, idx) => (
                      <div key={idx} className="bg-slate-950/40 p-4 border border-slate-850 rounded-xl flex gap-3 items-start">
                        <div className="w-6 h-6 rounded-full bg-indigo-950 text-indigo-400 border border-indigo-850 flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 mt-0.5">
                          {idx + 1}
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">{rec}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Info block */}
                <div className="bg-slate-950/60 p-4 border border-slate-850 rounded-xl flex gap-2 items-start text-xs text-slate-400">
                  <HelpCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <p className="leading-relaxed font-sans">
                    These metrics are compiled by crawling public metadata indices. Actual sales can vary depending on active ad channel shifts and influencer promotions.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
