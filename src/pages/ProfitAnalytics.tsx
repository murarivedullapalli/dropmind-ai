/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Landmark, TrendingUp, Sparkles, DollarSign, PieChart, ShieldAlert, CheckCircle } from 'lucide-react';

export default function ProfitAnalytics() {
  const [inputs, setInputs] = useState({
    volume: 1200,
    aov: 45.00,
    cogs: 12.50,
    shipping: 5.50,
    adspend: 14000,
    overheads: 1500
  });

  const handleInputChange = (field: keyof typeof inputs, value: string) => {
    const num = parseFloat(value);
    setInputs(prev => ({ ...prev, [field]: isNaN(num) ? 0 : num }));
  };

  // Profit Computations
  const grossMonthlyRevenue = inputs.volume * inputs.aov;
  const totalCogsAndShipping = inputs.volume * (inputs.cogs + inputs.shipping);
  const totalExpenses = totalCogsAndShipping + inputs.adspend + inputs.overheads;
  const netProfit = grossMonthlyRevenue - totalExpenses;
  const netMarginPercent = grossMonthlyRevenue > 0 ? (netProfit / grossMonthlyRevenue) * 100 : 0;
  const roas = inputs.adspend > 0 ? grossMonthlyRevenue / inputs.adspend : 0;

  // Annual Projections
  const annualizedRevenue = grossMonthlyRevenue * 12;
  const annualizedProfit = netProfit * 12;

  // Budget weights percentages
  const cogsPercent = grossMonthlyRevenue > 0 ? (totalCogsAndShipping / grossMonthlyRevenue) * 100 : 0;
  const marketingPercent = grossMonthlyRevenue > 0 ? (inputs.adspend / grossMonthlyRevenue) * 100 : 0;
  const overheadsPercent = grossMonthlyRevenue > 0 ? (inputs.overheads / grossMonthlyRevenue) * 100 : 0;
  const marginPercent = Math.max(0, netMarginPercent);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5">
        <h1 className="text-3xl font-sans font-bold text-white flex items-center gap-2.5">
          <Landmark className="w-8 h-8 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
          Profit & Margin Analytics
        </h1>
        <p className="text-slate-400 mt-1 text-sm">
          Simulate full-scale income statements, project annualized runways, and verify return-on-ad-spend (RoAS) health ratios.
        </p>
      </div>

      {/* Main Grid: Parameters vs Statements */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Parameters Form Column */}
        <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-xl space-y-4">
          <h2 className="text-lg font-sans font-semibold text-slate-200 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-emerald-400" />
            Financial Inputs
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Monthly Sales Volume (units)</label>
              <input
                type="number"
                required
                value={inputs.volume}
                onChange={e => handleInputChange('volume', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Average Order Value ($)</label>
              <input
                type="number"
                step="0.01"
                required
                value={inputs.aov}
                onChange={e => handleInputChange('aov', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Wholesale Product Cost ($/unit)</label>
              <input
                type="number"
                step="0.01"
                required
                value={inputs.cogs}
                onChange={e => handleInputChange('cogs', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Wholesale Shipping Fee ($/unit)</label>
              <input
                type="number"
                step="0.01"
                required
                value={inputs.shipping}
                onChange={e => handleInputChange('shipping', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Monthly Ads Ad Spend ($)</label>
              <input
                type="number"
                required
                value={inputs.adspend}
                onChange={e => handleInputChange('adspend', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Other Monthly Overheads ($)</label>
              <input
                type="number"
                required
                value={inputs.overheads}
                onChange={e => handleInputChange('overheads', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Financial Statement Report */}
        <div className="lg:col-span-8 space-y-6">
          {/* Main Statement Banner */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-emerald-950/40 border border-slate-800 rounded-2xl p-6">
            <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-2.5 py-1 rounded-full uppercase tracking-wider">
              E-commerce Statement Summary
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
              <div>
                <span className="text-xs font-sans text-slate-500">Gross Monthly Sales</span>
                <h3 className="text-3xl font-sans font-black text-white mt-1">${grossMonthlyRevenue.toLocaleString()}</h3>
              </div>
              <div>
                <span className="text-xs font-sans text-slate-500">Net Profit Margin</span>
                <h3 className={`text-3xl font-sans font-black mt-1 ${netProfit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  ${Math.round(netProfit).toLocaleString()} ({netMarginPercent.toFixed(1)}%)
                </h3>
              </div>
            </div>
          </div>

          {/* Detailed Scorecards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
              <span className="text-slate-500 text-[10px] font-mono uppercase">Cost of Goods (COGS)</span>
              <p className="text-xl font-sans font-bold text-slate-200 mt-1">${totalCogsAndShipping.toLocaleString()}</p>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
              <span className="text-slate-500 text-[10px] font-mono uppercase">Total Ads Budget</span>
              <p className="text-xl font-sans font-bold text-slate-200 mt-1">${inputs.adspend.toLocaleString()}</p>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
              <span className="text-slate-500 text-[10px] font-mono uppercase">Fulfillment RoAS</span>
              <p className="text-xl font-sans font-bold text-cyan-400 mt-1">{roas.toFixed(2)}x</p>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
              <span className="text-slate-500 text-[10px] font-mono uppercase">Total Overhead Fees</span>
              <p className="text-xl font-sans font-bold text-slate-200 mt-1">${inputs.overheads.toLocaleString()}</p>
            </div>
          </div>

          {/* Capital Allocation weights */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">Suggested Capital Allocation Weights (%)</h4>
            <div className="space-y-3">
              {/* COGS weight bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-sans">
                  <span className="text-slate-400">Inventory Supply & Logistics</span>
                  <span className="font-mono text-slate-200">{cogsPercent.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                  <div className="bg-cyan-500 h-full rounded-full" style={{ width: `${cogsPercent}%` }} />
                </div>
              </div>

              {/* Marketing weight bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-sans">
                  <span className="text-slate-400">Advertising Traffic Acquisition</span>
                  <span className="font-mono text-slate-200">{marketingPercent.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full rounded-full" style={{ width: `${marketingPercent}%` }} />
                </div>
              </div>

              {/* Overheads weight bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-sans">
                  <span className="text-slate-400">Accessory SaaS Overheads</span>
                  <span className="font-mono text-slate-200">{overheadsPercent.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: `${overheadsPercent}%` }} />
                </div>
              </div>

              {/* Margin weight bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-sans">
                  <span className="text-slate-400 font-bold text-emerald-400">Net Profit Retention</span>
                  <span className="font-mono text-emerald-400 font-bold">{marginPercent.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${marginPercent}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Annualized Runways row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-5">
              <span className="text-[10px] font-mono uppercase text-slate-500">Projected Annual Gross Revenue</span>
              <h4 className="text-2xl font-sans font-black text-white mt-2">${annualizedRevenue.toLocaleString()}</h4>
              <p className="text-[10px] font-mono text-slate-500 mt-1">Calculated at current monthly volume multiplier</p>
            </div>

            <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-5">
              <span className="text-[10px] font-mono uppercase text-slate-500">Projected Annual Net Profit</span>
              <h4 className={`text-2xl font-sans font-black mt-2 ${annualizedProfit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                ${Math.round(annualizedProfit).toLocaleString()}
              </h4>
              <p className="text-[10px] font-mono text-slate-500 mt-1">Calculated at current monthly margin multiplier</p>
            </div>
          </div>

          {/* Margin recommendations triggers warning */}
          {netMarginPercent < 20 && (
            <div className="bg-amber-950/30 border border-amber-800/40 p-4 rounded-xl flex gap-3 text-xs text-amber-300 font-sans leading-relaxed">
              <ShieldAlert className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <p>
                Your net profit margin is currently <strong>{netMarginPercent.toFixed(1)}%</strong>, which is below the safe Dropshipping threshold of 25%. We recommend renegotiating with suppliers or reducing ad-spend CPC keywords to avoid scaling issues.
              </p>
            </div>
          )}

          {netMarginPercent >= 20 && (
            <div className="bg-emerald-950/30 border border-emerald-800/40 p-4 rounded-xl flex gap-3 text-xs text-emerald-300 font-sans leading-relaxed">
              <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <p>
                Excellent profit structure! A net margin of <strong>{netMarginPercent.toFixed(1)}%</strong> allows for aggressive testing of additional social ad channels like Pinterest or YouTube Shorts.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
