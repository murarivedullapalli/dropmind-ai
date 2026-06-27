/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Percent, Sparkles, AlertTriangle, DollarSign, ArrowUpRight, HelpCircle, Save, CheckCircle } from 'lucide-react';
import { ApiService } from '../services/api';
import CustomChart from '../components/CustomChart';

interface PricingReport {
  recommendedSellingPrice: number;
  maxProfitMargin: number;
  breakevenPrice: number;
  profitPerUnit: number;
  roi: number;
  discountSuggestions: {
    scenario: string;
    suggestedDiscount: string;
    impactOnMargin: number;
    psychologicalHook: string;
  }[];
  competitorPriceComparison: {
    channel: string;
    averagePrice: number;
    pricingModel: string;
  }[];
  sensitivityAnalysis: {
    priceRanges: { price: number; conversionProbability: number }[];
    customerDemandRating: string;
    optimumConversionRate: string;
  };
}

interface PricingOptimizerProps {
  onSaveItem: (type: 'report', title: string, subtitle: string, data: any) => void;
  isLoggedIn: boolean;
  onNavigateToAuth: () => void;
}

export default function PricingOptimizer({ onSaveItem, isLoggedIn, onNavigateToAuth }: PricingOptimizerProps) {
  const [inputs, setInputs] = useState({
    cost: 14.50,
    shipping: 5.50,
    marketing: 12.00,
    targetProfit: 15.00
  });

  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<PricingReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleInputChange = (field: keyof typeof inputs, value: string) => {
    const num = parseFloat(value);
    setInputs(prev => ({ ...prev, [field]: isNaN(num) ? 0 : num }));
  };

  const handleOptimize = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setReport(null);
    setSaveSuccess(false);

    try {
      const response = await ApiService.optimizePricing({
        cost: inputs.cost,
        shipping: inputs.shipping,
        marketing: inputs.marketing,
        targetProfit: inputs.targetProfit
      });
      setReport(response);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'AI pricing simulation failed. Please verify your connection.');
    } finally {
      setLoading(false);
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
      `Pricing Optimizer Report: $${inputs.cost} Cost`,
      `Rec Price: $${report.recommendedSellingPrice} | ROI: ${report.roi}%`,
      { inputs, report }
    );
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5">
        <h1 className="text-3xl font-sans font-bold text-white flex items-center gap-2.5">
          <Percent className="w-8 h-8 text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
          AI Pricing Optimizer
        </h1>
        <p className="text-slate-400 mt-1 text-sm">
          Formulate bulletproof retail pricing by simulating acquisition costs, ad spend tolerances, and conversion elasticity.
        </p>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Inputs */}
        <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-xl space-y-5">
          <h2 className="text-lg font-sans font-semibold text-slate-200 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-purple-400" />
            Pricing Telemetry
          </h2>

          <form onSubmit={handleOptimize} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                Wholesale Product Cost ($)
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={inputs.cost}
                onChange={e => handleInputChange('cost', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                Wholesale Shipping Cost ($)
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={inputs.shipping}
                onChange={e => handleInputChange('shipping', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                Target Marketing CPA ($)
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={inputs.marketing}
                onChange={e => handleInputChange('marketing', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
              />
              <p className="text-[10px] text-slate-500 font-mono mt-1">Average Facebook/TikTok conversion cost</p>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                Target Profit Margin per Unit ($)
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={inputs.targetProfit}
                onChange={e => handleInputChange('targetProfit', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-500 via-fuchsia-600 to-pink-600 hover:from-purple-400 hover:via-fuchsia-500 hover:to-pink-500 text-white font-sans font-medium py-3 px-4 rounded-xl shadow-lg hover:shadow-purple-500/20 active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
            >
              <Sparkles className="w-4 h-4" />
              Optimize Retail Pricing
            </button>
          </form>
        </div>

        {/* AI Results Output */}
        <div className="lg:col-span-8 space-y-6">
          <AnimatePresence mode="wait">
            {/* Loading skeletons */}
            {loading && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-slate-900/40 border border-slate-800 rounded-2xl p-8 text-center backdrop-blur-xl h-full flex flex-col items-center justify-center min-h-[450px]"
              >
                <div className="relative w-16 h-16 mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
                  <div className="absolute inset-0 rounded-full border-4 border-purple-500 border-t-transparent animate-spin" />
                  <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-purple-400 animate-pulse" />
                </div>
                <h3 className="text-lg font-sans font-semibold text-white mb-2">Simulating Price Elasticity Modeling</h3>
                <p className="text-slate-400 text-sm max-w-sm font-mono text-purple-400">
                  Calculating target margin ROI limits...
                </p>
              </motion.div>
            )}

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-red-950/20 border border-red-900/50 rounded-2xl p-8 text-center backdrop-blur-xl h-full flex flex-col items-center justify-center min-h-[450px]"
              >
                <AlertTriangle className="w-12 h-12 text-red-500 mb-4 animate-bounce" />
                <h3 className="text-lg font-sans font-semibold text-red-200 mb-2">Simulation Aborted</h3>
                <p className="text-slate-400 text-sm max-w-md">{error}</p>
              </motion.div>
            )}

            {/* Initial Welcome */}
            {!loading && !report && !error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-900/20 border border-slate-800 border-dashed rounded-2xl p-8 text-center h-full flex flex-col items-center justify-center min-h-[450px]"
              >
                <div className="p-4 bg-slate-900/60 rounded-full border border-slate-800 mb-5 text-purple-500">
                  <Percent className="w-10 h-10 drop-shadow-[0_0_8px_rgba(168,85,247,0.4)]" />
                </div>
                <h3 className="text-xl font-sans font-bold text-white mb-2">Configure Your Product Cost Matrix</h3>
                <p className="text-slate-400 text-sm max-w-md leading-relaxed">
                  Provide your product cost, supplier shipping fee, and targeted customer acquisition cost on the left to compute the mathematically optimal retail markup price with Gemini.
                </p>
              </motion.div>
            )}

            {/* Complete Report */}
            {report && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Visual Banner */}
                <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-purple-950/40 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono font-bold text-purple-400 bg-purple-950/60 border border-purple-800 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      Pricing Strategy Generated
                    </span>
                    <h3 className="text-2xl font-sans font-bold text-white mt-2.5">
                      Recommended Retail: <span className="text-purple-400">${report.recommendedSellingPrice}</span>
                    </h3>
                    <p className="text-slate-400 text-sm mt-1">Break-even target limit: <span className="text-amber-400 font-bold">${report.breakevenPrice}</span></p>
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
                          <CheckCircle className="w-4 h-4" />
                          Saved to Account
                        </>
                      ) : (
                        <>
                          <Save className="w-4 h-4" />
                          Save Pricing Plan
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Score Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
                    <div className="text-slate-500 text-[10px] font-mono uppercase tracking-wider">Net Profit Margin</div>
                    <div className="text-2xl font-sans font-bold text-emerald-400 mt-1">{report.maxProfitMargin}%</div>
                  </div>

                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
                    <div className="text-slate-500 text-[10px] font-mono uppercase tracking-wider">Markup ROI</div>
                    <div className="text-2xl font-sans font-bold text-cyan-400 mt-1">{report.roi}%</div>
                  </div>

                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
                    <div className="text-slate-500 text-[10px] font-mono uppercase tracking-wider">Profit per unit</div>
                    <div className="text-2xl font-sans font-bold text-purple-400 mt-1">${report.profitPerUnit}</div>
                  </div>

                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
                    <div className="text-slate-500 text-[10px] font-mono uppercase tracking-wider">Demand Elasticity</div>
                    <div className="text-sm font-sans font-bold text-white mt-2 uppercase">{report.sensitivityAnalysis.customerDemandRating}</div>
                  </div>
                </div>

                {/* Dual Column: Sensitivity Chart vs Competitor Check */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Price sensitivity analysis chart */}
                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
                    <h4 className="text-xs font-sans font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider mb-4">
                      Conversion Likelihood by Price Point
                    </h4>
                    <div className="h-44">
                      <CustomChart
                        type="area"
                        data={report.sensitivityAnalysis.priceRanges.map(pr => ({ period: `$${pr.price}`, value: pr.conversionProbability }))}
                        dataKeys={['value']}
                        colors={['#c084fc']}
                      />
                    </div>
                    <div className="mt-3 text-[10px] text-slate-500 font-mono text-center">
                      Optimum simulated conversion: <span className="text-purple-400 font-bold">{report.sensitivityAnalysis.optimumConversionRate}</span>
                    </div>
                  </div>

                  {/* Competitor Price Comparison */}
                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 space-y-4">
                    <h4 className="text-xs font-sans font-bold text-slate-300 uppercase tracking-wider">
                      Market Competitor price ranges
                    </h4>
                    <div className="space-y-3">
                      {report.competitorPriceComparison.map((comp, idx) => (
                        <div key={idx} className="bg-slate-950/60 p-3 border border-slate-850 rounded-xl flex items-center justify-between text-xs">
                          <div>
                            <p className="font-sans font-bold text-white">{comp.channel}</p>
                            <span className="text-[10px] text-slate-500 mt-0.5 font-mono">{comp.pricingModel}</span>
                          </div>
                          <span className="font-mono text-cyan-400 font-bold">${comp.averagePrice}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Discount Suggestions block */}
                <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-5 space-y-4">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">Dynamic Discounting Rules</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {report.discountSuggestions.map((ds, idx) => (
                      <div key={idx} className="bg-slate-950/50 p-4 border border-slate-850 rounded-xl space-y-2 flex flex-col justify-between">
                        <div>
                          <span className="text-[9px] font-mono text-purple-400 bg-purple-950/50 px-2 py-0.5 rounded border border-purple-900/50 uppercase font-bold">{ds.suggestedDiscount} OFF</span>
                          <h5 className="font-sans font-bold text-white text-xs mt-2">{ds.scenario}</h5>
                          <p className="text-[10px] text-slate-400 mt-1 leading-relaxed font-sans italic">&quot;{ds.psychologicalHook}&quot;</p>
                        </div>
                        <div className="border-t border-slate-900 pt-2 text-[10px] text-slate-500 font-mono text-right flex items-center justify-between">
                          <span>Margin impact:</span>
                          <span className="text-emerald-400 font-bold">{ds.impactOnMargin}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Warning callout */}
                <div className="bg-slate-950/60 p-4 border border-slate-850 rounded-xl flex gap-2 items-start text-xs text-slate-400">
                  <HelpCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <p className="leading-relaxed font-sans">
                    These metrics are optimized for Facebook/TikTok ad scaling targets. If your CPM or Cost-Per-Click averages rise above $1.50, you must consider raising your selling price or requesting a bulk rate package discount from your manufacturer.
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
