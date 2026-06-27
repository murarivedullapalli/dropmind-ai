/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Sparkles, Flame, Eye, Globe, Compass, ArrowUpRight, Plus, Check } from 'lucide-react';
import { INITIAL_TRENDS } from '../data';

export default function TrendCenter() {
  const [activeSegment, setActiveSegment] = useState<'categories' | 'viral' | 'opportunities'>('categories');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5">
        <h1 className="text-3xl font-sans font-bold text-white flex items-center gap-2.5">
          <TrendingUp className="w-8 h-8 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
          Trend Intelligence Center
        </h1>
        <p className="text-slate-400 mt-1 text-sm">
          Scout incoming product surges, viral social hooks, and under-exploited geo-regional demand pockets.
        </p>
      </div>

      {/* Visual Navigation Tabs */}
      <div className="flex border-b border-slate-800 gap-6">
        {(['categories', 'viral', 'opportunities'] as const).map(segment => (
          <button
            key={segment}
            onClick={() => setActiveSegment(segment)}
            className={`pb-3 font-sans text-xs font-semibold uppercase tracking-wider relative cursor-pointer transition-colors ${
              activeSegment === segment ? 'text-cyan-400' : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            {segment === 'categories' ? 'Emerging Categories' : segment === 'viral' ? 'Viral Telemetry (TikTok/Reels)' : 'Market Opportunities'}
            {activeSegment === segment && (
              <motion.div
                layoutId="activeTrendSegment"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
              />
            )}
          </button>
        ))}
      </div>

      {/* Content panel */}
      <div className="bg-slate-900/20 border border-slate-800 rounded-2xl p-6 min-h-[350px]">
        {activeSegment === 'categories' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-sans font-bold text-slate-200">High Growth Niche Sectors</h3>
              <span className="text-[10px] font-mono text-slate-500">Updated hourly</span>
            </div>

            <div className="space-y-4">
              {INITIAL_TRENDS.trendingCategories.map((cat, idx) => (
                <div key={idx} className="bg-slate-950/60 border border-slate-850 p-4 rounded-xl flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-cyan-400 font-mono font-bold text-xs">
                      #{idx + 1}
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-white text-sm">{cat.name}</h4>
                      <span className="text-[10px] text-slate-500 mt-0.5 font-mono">Interest Rank Index: {cat.score}/100</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <span className="text-[10px] text-slate-500 font-mono uppercase">90-Day Surge</span>
                      <p className="text-emerald-400 font-mono font-black text-sm">{cat.growth}</p>
                    </div>

                    <span className={`px-2.5 py-1 rounded-full text-[9px] font-mono uppercase font-bold tracking-wider ${
                      cat.status === 'viral'
                        ? 'bg-red-950 text-red-400 border border-red-900/40'
                        : cat.status === 'rising'
                          ? 'bg-cyan-950 text-cyan-400 border border-cyan-900/40'
                          : 'bg-slate-850 text-slate-400 border border-slate-800'
                    }`}>
                      {cat.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSegment === 'viral' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-sans font-bold text-slate-200">Short-Form Content Hooks</h3>
              <span className="text-[10px] font-mono text-slate-500">TikTok Shop / Instagram Reels Scrapers</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {INITIAL_TRENDS.viralProducts.map((prod, idx) => (
                <div key={idx} className="bg-slate-950/60 border border-slate-850 rounded-xl p-5 space-y-4 relative overflow-hidden">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950 border border-cyan-900/50 px-2 py-0.5 rounded uppercase font-bold">{prod.platform}</span>
                      <h4 className="font-sans font-bold text-white text-sm mt-2">{prod.name}</h4>
                    </div>
                    <div className="flex items-center gap-1 font-mono text-xs text-slate-400 bg-slate-900 px-2 py-1 rounded-lg border border-slate-800">
                      <Eye className="w-3.5 h-3.5 text-slate-500" />
                      {prod.views}
                    </div>
                  </div>

                  <div className="border-t border-slate-900 pt-3 text-xs font-sans text-slate-400 space-y-1">
                    <p><strong className="text-slate-300">Virality Trigger:</strong> {prod.reason}</p>
                    <div className="flex justify-between items-center text-[10px] font-mono pt-1 text-slate-500">
                      <span>Conversion index:</span>
                      <span className="text-emerald-400 font-bold">{prod.potentialScore}% Profit Potential</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSegment === 'opportunities' && (
          <div className="space-y-6">
            <h3 className="text-sm font-sans font-bold text-slate-200">Local Supply-Demand Discrepancies</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {INITIAL_TRENDS.marketOpportunities.map((op, idx) => (
                <div key={idx} className="bg-slate-950/60 border border-slate-850 rounded-xl p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-400">
                      <Globe className="w-4 h-4" />
                      {op.market}
                    </div>
                    <h4 className="font-sans font-black text-white text-sm">{op.category}</h4>
                    <p className="text-xs text-slate-400 font-sans leading-relaxed">{op.unmetDemand}</p>
                  </div>

                  <div className="border-t border-slate-900 pt-3 flex justify-between items-center text-[11px] font-mono">
                    <span className="text-slate-500">ROI Potential index:</span>
                    <span className="text-emerald-400 font-bold">{op.profitIndex}/10.0</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
