/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Megaphone, Sparkles, AlertTriangle, Copy, Check, Save, Share2, HelpCircle } from 'lucide-react';
import { ApiService } from '../services/api';
import { CATEGORIES } from '../types';

interface MarketingContent {
  headline: string;
  bodyContent: string;
  callToAction: string;
  hashtagsOrKeywords: string[];
  marketingStrategyTips: string[];
}

interface MarketingCenterProps {
  onSaveItem: (type: 'recommendation', title: string, subtitle: string, data: any) => void;
  isLoggedIn: boolean;
  onNavigateToAuth: () => void;
}

export default function MarketingCenter({ onSaveItem, isLoggedIn, onNavigateToAuth }: MarketingCenterProps) {
  const [formData, setFormData] = useState({
    productName: '',
    category: 'Electronics',
    keywords: '',
    targetAudience: '',
    contentType: 'Facebook Ads Copy'
  });

  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState<MarketingContent | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const contentTypes = [
    'SEO Product Title',
    'Product Description',
    'Meta Description',
    'Facebook Ads Copy',
    'Instagram Caption',
    'Google Ads Ad Copy',
    'Email Marketing Flow',
    'TikTok Short Content Script',
    'Blog Article Outline',
    'Marketing Growth Strategy'
  ];

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.productName.trim()) return;

    setLoading(true);
    setError(null);
    setContent(null);
    setSaveSuccess(false);

    try {
      const response = await ApiService.generateMarketingContent({
        productName: formData.productName,
        category: formData.category,
        keywords: formData.keywords,
        targetAudience: formData.targetAudience,
        contentType: formData.contentType
      });
      setContent(response);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Copywriting engine failed. Please try your search again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!content) return;
    const textToCopy = `Headline: ${content.headline}\n\nBody:\n${content.bodyContent}\n\nCTA: ${content.callToAction}\n\nTags: ${content.hashtagsOrKeywords.join(', ')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveRecommendation = () => {
    if (!isLoggedIn) {
      onNavigateToAuth();
      return;
    }
    if (!content) return;

    onSaveItem(
      'recommendation',
      `Copy: ${formData.productName}`,
      `${formData.contentType} | Niche: ${formData.category}`,
      { formData, content }
    );
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5">
        <h1 className="text-3xl font-sans font-bold text-white flex items-center gap-2.5">
          <Megaphone className="w-8 h-8 text-fuchsia-400 drop-shadow-[0_0_8px_rgba(217,70,239,0.5)]" />
          AI Marketing Copywriter Studio
        </h1>
        <p className="text-slate-400 mt-1 text-sm">
          Generate conversion-optimized social ad angles, rich SEO headlines, and email schedules backed by copywriting models.
        </p>
      </div>

      {/* Grid: parameters form vs generated output */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Panel */}
        <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-xl space-y-4">
          <h2 className="text-lg font-sans font-semibold text-slate-200 flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-fuchsia-400" />
            Ad Parameters
          </h2>

          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Product Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Lumira Smart Lamp"
                value={formData.productName}
                onChange={e => handleInputChange('productName', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-fuchsia-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-fuchsia-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Category</label>
              <select
                value={formData.category}
                onChange={e => handleInputChange('category', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-fuchsia-500 rounded-xl px-4 py-3 text-slate-300 text-sm focus:outline-none focus:ring-1 focus:ring-fuchsia-500 transition-colors"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Target Keywords</label>
              <input
                type="text"
                placeholder="e.g. smart lamp, RGB mood clock, minimalist"
                value={formData.keywords}
                onChange={e => handleInputChange('keywords', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-fuchsia-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-fuchsia-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Ideal Demographic Audience</label>
              <input
                type="text"
                placeholder="e.g. college students, remote work developers"
                value={formData.targetAudience}
                onChange={e => handleInputChange('targetAudience', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-fuchsia-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-fuchsia-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Copywriting Target Format</label>
              <select
                value={formData.contentType}
                onChange={e => handleInputChange('contentType', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-fuchsia-500 rounded-xl px-4 py-3 text-slate-300 text-sm focus:outline-none focus:ring-1 focus:ring-fuchsia-500 transition-colors"
              >
                {contentTypes.map(ct => (
                  <option key={ct} value={ct}>{ct}</option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-fuchsia-500 via-purple-600 to-indigo-600 hover:from-fuchsia-400 hover:via-purple-500 hover:to-indigo-500 text-white font-sans font-medium py-3 px-4 rounded-xl shadow-lg hover:shadow-fuchsia-500/20 active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
            >
              <Sparkles className="w-4 h-4" />
              Generate Marketing Assets
            </button>
          </form>
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-8 space-y-6">
          <AnimatePresence mode="wait">
            {/* Loading */}
            {loading && (
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-8 text-center backdrop-blur-xl h-full flex flex-col items-center justify-center min-h-[450px]">
                <div className="relative w-16 h-16 mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
                  <div className="absolute inset-0 rounded-full border-4 border-fuchsia-500 border-t-transparent animate-spin" />
                  <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-fuchsia-400 animate-pulse" />
                </div>
                <h3 className="text-lg font-sans font-semibold text-white mb-2">Drafting Conversion-First Copywriting Structures</h3>
                <p className="text-slate-400 text-sm max-w-sm font-mono text-fuchsia-400">
                  Polishing headlines and structuring calls to action...
                </p>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="bg-red-950/20 border border-red-900/50 rounded-2xl p-8 text-center backdrop-blur-xl h-full flex flex-col items-center justify-center min-h-[450px]">
                <AlertTriangle className="w-12 h-12 text-red-500 mb-4 animate-bounce" />
                <h3 className="text-lg font-sans font-semibold text-red-200 mb-2">Copywriter Core Interrupted</h3>
                <p className="text-slate-400 text-sm max-w-md">{error}</p>
              </div>
            )}

            {/* Welcome */}
            {!loading && !content && !error && (
              <div className="bg-slate-900/20 border border-slate-800 border-dashed rounded-2xl p-8 text-center h-full flex flex-col items-center justify-center min-h-[450px]">
                <div className="p-4 bg-slate-900/60 rounded-full border border-slate-800 mb-5 text-fuchsia-500">
                  <Megaphone className="w-10 h-10 drop-shadow-[0_0_8px_rgba(217,70,239,0.4)]" />
                </div>
                <h3 className="text-xl font-sans font-bold text-white mb-2">AI Copywriting Launchpad</h3>
                <p className="text-slate-400 text-sm max-w-md leading-relaxed">
                  Provide product criteria on the left and select whether you want TikTok hooks, Facebook copy, or detailed SEO descriptions to receive instant high-converting ad scripts.
                </p>
              </div>
            )}

            {/* Content Output */}
            {content && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Result header */}
                <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <div className="flex justify-between items-start flex-wrap gap-3">
                    <div>
                      <span className="text-[10px] font-mono text-fuchsia-400 bg-fuchsia-950 border border-fuchsia-900 px-2 py-0.5 rounded uppercase font-bold">Headline Hook</span>
                      <h3 className="text-xl font-sans font-black text-white mt-1.5">{content.headline}</h3>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={handleCopy}
                        className="p-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl text-slate-300 flex items-center gap-1.5 cursor-pointer text-xs transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            Copy Copy
                          </>
                        )}
                      </button>

                      <button
                        onClick={handleSaveRecommendation}
                        className={`p-2.5 border rounded-xl flex items-center gap-1.5 cursor-pointer text-xs transition-colors ${
                          saveSuccess
                            ? 'bg-emerald-950 border-emerald-500 text-emerald-400'
                            : 'bg-slate-950 border-slate-800 hover:border-slate-600 text-slate-300'
                        }`}
                      >
                        {saveSuccess ? (
                          <>
                            <Check className="w-4 h-4" />
                            Saved to Profile
                          </>
                        ) : (
                          <>
                            <Save className="w-4 h-4" />
                            Save Creative
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Main Copy Body */}
                  <div className="border-t border-slate-850 pt-4">
                    <span className="text-[10px] font-mono text-slate-500 uppercase block mb-2">Formatted Body Copy</span>
                    <div className="bg-slate-950/80 p-5 border border-slate-850 rounded-xl text-slate-300 font-sans text-sm leading-relaxed whitespace-pre-wrap">
                      {content.bodyContent}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="border-t border-slate-850 pt-4 flex justify-between items-center text-xs flex-wrap gap-2">
                    <span className="text-slate-500 font-mono">Suggested Call-To-Action:</span>
                    <span className="font-bold text-white bg-indigo-950 border border-indigo-800 px-3 py-1.5 rounded-lg">
                      {content.callToAction}
                    </span>
                  </div>
                </div>

                {/* Sub row: Hashtags & Strategy suggestions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Recommended hashtags */}
                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 space-y-3">
                    <h4 className="text-xs font-sans font-bold text-slate-300 uppercase tracking-wider">Suggested Search Tags</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {content.hashtagsOrKeywords.map(tag => (
                        <span key={tag} className="bg-slate-950 border border-slate-850 text-slate-400 text-xs px-2.5 py-1 rounded-lg">
                          #{tag.replace('#', '')}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tactical suggestions */}
                  <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 space-y-3">
                    <h4 className="text-xs font-sans font-bold text-slate-300 uppercase tracking-wider">AI Scaling Playbook</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300 font-sans">
                      {content.marketingStrategyTips.map((tip, idx) => (
                        <li key={idx} className="flex gap-2 items-start">
                          <span className="w-2 h-2 rounded-full bg-fuchsia-400 mt-1.5 flex-shrink-0 animate-pulse" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Info block */}
                <div className="bg-slate-950/60 p-4 border border-slate-850 rounded-xl flex gap-2 items-start text-xs text-slate-400">
                  <HelpCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <p className="leading-relaxed font-sans">
                    These copywriting structures have been calibrated to bypass social network advertising flag filters, maximizing early hook clicks while keeping text formatting high-contrast.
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
