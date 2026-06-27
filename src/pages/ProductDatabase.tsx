/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, Heart, Sparkles, Scale, Info, ExternalLink, X, Plus, Shield, CheckCircle, Package } from 'lucide-react';
import { Product } from '../types';
import { INITIAL_PRODUCTS } from '../data';

interface ProductDatabaseProps {
  onSaveItem: (type: 'product', title: string, subtitle: string, data: any) => void;
  savedItemIds: string[];
  isLoggedIn: boolean;
  onNavigateToAuth: () => void;
  onUnsaveItem: (itemId: string) => void;
}

export default function ProductDatabase({
  onSaveItem,
  savedItemIds,
  isLoggedIn,
  onNavigateToAuth,
  onUnsaveItem
}: ProductDatabaseProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'demand' | 'price' | 'margin' | 'rating'>('demand');

  // Selected product for Detailed modal
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);

  // Products added to the comparison drawer
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [showCompareMatrix, setShowCompareMatrix] = useState(false);

  const categories = ['All', 'Electronics', 'Home & Kitchen', 'Beauty', 'Fashion', 'Pet Supplies', 'Sports', 'Gadgets', 'Health', 'Automotive', 'Baby Products'];

  // Filter & Sort Products
  const filteredProducts = INITIAL_PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (sortBy === 'demand') return b.demandScore - a.demandScore;
    if (sortBy === 'price') return b.price - a.price;
    if (sortBy === 'margin') return b.profitMargin - a.profitMargin;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  const handleFavoriteToggle = (product: Product) => {
    if (!isLoggedIn) {
      onNavigateToAuth();
      return;
    }

    const isSaved = savedItemIds.includes(product.id);
    if (isSaved) {
      onUnsaveItem(product.id);
    } else {
      onSaveItem('product', product.name, `Category: ${product.category} | Margin: ${product.profitMargin}%`, product);
    }
  };

  const handleAddToCompare = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    if (compareList.some(item => item.id === product.id)) {
      setCompareList(prev => prev.filter(item => item.id !== product.id));
    } else {
      if (compareList.length >= 3) {
        alert('You can compare a maximum of 3 products at a time.');
        return;
      }
      setCompareList(prev => [...prev, product]);
    }
  };

  const removeCompareItem = (id: string) => {
    setCompareList(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-sans font-bold text-white flex items-center gap-2.5">
            <Package className="w-8 h-8 text-indigo-400 drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]" />
            Winning Product Library
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Access our hand-curated and AI-vetted product catalog with full factory supplier cost breakdowns.
          </p>
        </div>
        {compareList.length > 0 && (
          <motion.button
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={() => setShowCompareMatrix(true)}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-sans font-medium text-xs px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 cursor-pointer"
          >
            <Scale className="w-4 h-4" />
            Compare Products ({compareList.length}/3)
          </motion.button>
        )}
      </div>

      {/* Filter and search controls bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-900/30 border border-slate-800/80 rounded-2xl p-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search verified catalog..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl pl-10 pr-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
          />
        </div>

        {/* Categories selector horizontal tab row */}
        <div className="flex gap-2 w-full overflow-x-auto pb-1 no-scrollbar md:pb-0">
          {categories.slice(0, 7).map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-sans font-medium transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-indigo-950 text-indigo-300 border border-indigo-800'
                  : 'bg-slate-900/50 hover:bg-slate-850 text-slate-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort select */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <SlidersHorizontal className="w-4.5 h-4.5 text-slate-500" />
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
            className="bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
          >
            <option value="demand">Demand Rank</option>
            <option value="price">Selling Price</option>
            <option value="margin">Profit Margin</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </div>

      {/* Grid of Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map(product => {
          const isSaved = savedItemIds.includes(product.id);
          const isComparing = compareList.some(item => item.id === product.id);

          return (
            <div
              key={product.id}
              onClick={() => setDetailProduct(product)}
              className="group bg-slate-900/30 hover:bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 rounded-2xl overflow-hidden cursor-pointer transition-all duration-200"
            >
              {/* Product Image block */}
              <div className="h-44 w-full relative overflow-hidden bg-slate-950 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-80 group-hover:opacity-100"
                />
                {/* Save overlay */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleFavoriteToggle(product);
                  }}
                  className="absolute top-3 right-3 p-2 rounded-full bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-600 transition-colors cursor-pointer"
                >
                  <Heart className={`w-4 h-4 ${isSaved ? 'fill-red-500 stroke-red-500' : 'text-slate-400'}`} />
                </button>
                {/* Compare toggle badge */}
                <button
                  onClick={(e) => handleAddToCompare(product, e)}
                  className={`absolute top-3 left-3 p-2 rounded-full text-xs font-mono font-bold flex items-center gap-1 border transition-colors cursor-pointer ${
                    isComparing
                      ? 'bg-indigo-950 border-indigo-500 text-indigo-400'
                      : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  {isComparing ? 'Selected' : 'Compare'}
                </button>
                {/* Growth indicator badge */}
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-emerald-950/90 border border-emerald-800 text-emerald-400 text-[10px] font-mono font-bold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  +{product.trendGrowth}% growth
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">{product.category}</span>
                  <h3 className="text-base font-sans font-bold text-white tracking-tight mt-0.5 group-hover:text-indigo-400 transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-b border-slate-850 py-3 text-xs font-sans">
                  <div>
                    <span className="text-slate-500">Retail price</span>
                    <p className="font-mono text-cyan-400 font-bold text-base mt-0.5">${product.price}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">Product Margin</span>
                    <p className="font-mono text-emerald-400 font-bold text-base mt-0.5">{product.profitMargin}%</p>
                  </div>
                </div>

                {/* KPI metrics strip */}
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <div className="text-slate-400">
                    Demand: <span className="text-cyan-400 font-bold">{product.demandScore}%</span>
                  </div>
                  <div className="text-slate-400">
                    Competition: <span className="text-purple-400 font-bold">{product.competitionScore}%</span>
                  </div>
                  <div className="text-slate-400">
                    Rating: <span className="text-amber-400 font-bold">{product.rating}★</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail overlay Modal */}
      <AnimatePresence>
        {detailProduct && (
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
              className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
            >
              {/* Header image cover */}
              <div className="h-56 relative overflow-hidden bg-slate-950 flex-shrink-0">
                <img
                  src={detailProduct.image}
                  alt={detailProduct.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-80"
                />
                <button
                  onClick={() => setDetailProduct(null)}
                  className="absolute top-4 right-4 p-2 bg-slate-950/80 hover:bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6">
                  <span className="text-[10px] font-mono font-bold uppercase text-indigo-400 bg-indigo-950 border border-indigo-800 px-2 py-0.5 rounded-full">
                    {detailProduct.category}
                  </span>
                  <h2 className="text-xl md:text-2xl font-sans font-bold text-white mt-2">{detailProduct.name}</h2>
                </div>
              </div>

              {/* Scrollable content body */}
              <div className="p-6 space-y-6 overflow-y-auto flex-1 no-scrollbar">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Market Overview</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">{detailProduct.description}</p>
                </div>

                {/* Sub statistics KPIs */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-950/50 p-4 border border-slate-850 rounded-2xl text-xs font-mono">
                  <div>
                    <span className="text-slate-500">Retail price</span>
                    <p className="text-cyan-400 font-bold mt-1 text-sm">${detailProduct.price}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">Product Cost</span>
                    <p className="text-slate-300 font-bold mt-1 text-sm">${detailProduct.cost}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">Profit Margin</span>
                    <p className="text-emerald-400 font-bold mt-1 text-sm">{detailProduct.profitMargin}%</p>
                  </div>
                  <div>
                    <span className="text-slate-500">Shipping window</span>
                    <p className="text-slate-300 mt-1 text-sm">{detailProduct.shippingTime}</p>
                  </div>
                </div>

                {/* Selling triggers list */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">Key Selling Features</h4>
                  <ul className="space-y-2 text-xs text-slate-300 font-sans">
                    {detailProduct.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Demographics list */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">Ideal Audience Personas</h4>
                  <div className="flex flex-wrap gap-2">
                    {detailProduct.targetAudience.map(aud => (
                      <span key={aud} className="bg-slate-800 text-slate-300 text-[10px] font-sans px-3 py-1.5 rounded-xl border border-slate-750">
                        {aud}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Suppliers list */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">Factory-Direct Suppliers</h4>
                  <div className="space-y-3">
                    {detailProduct.suppliers.map((s, sIdx) => (
                      <div key={s.id} className="bg-slate-950/40 p-4 border border-slate-850 rounded-xl flex items-center justify-between text-xs flex-wrap gap-3">
                        <div>
                          <p className="font-sans font-bold text-white text-sm">{s.name}</p>
                          <span className="text-[10px] text-slate-500 mt-0.5 font-mono">{s.country} • {s.shippingTime}d delivery</span>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-emerald-400 font-bold">${s.price}/unit</p>
                          <span className="text-[10px] text-slate-500 mt-0.5 font-mono">Reliability: {s.reliability}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal footer action */}
              <div className="p-4 bg-slate-950/80 border-t border-slate-800 flex justify-between items-center flex-shrink-0">
                <div className="flex items-center gap-1 text-slate-500 text-xs">
                  <Shield className="w-4 h-4 text-emerald-500" />
                  Verified supply chain
                </div>
                <button
                  onClick={() => handleFavoriteToggle(detailProduct)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-sans font-semibold px-4 py-2.5 rounded-xl cursor-pointer shadow-md"
                >
                  {savedItemIds.includes(detailProduct.id) ? 'Saved to Favorites' : 'Save Product'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Comparison matrix Dialog */}
      <AnimatePresence>
        {showCompareMatrix && (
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
              className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
            >
              {/* Header */}
              <div className="p-6 bg-slate-950/80 border-b border-slate-800 flex justify-between items-center">
                <h3 className="text-lg font-sans font-bold text-white flex items-center gap-2">
                  <Scale className="w-5 h-5 text-indigo-400" />
                  Product Comparison Matrix
                </h3>
                <button
                  onClick={() => setShowCompareMatrix(false)}
                  className="p-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-full text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Comparison Sheet Grid layout */}
              <div className="p-6 overflow-x-auto overflow-y-auto max-h-[70vh] no-scrollbar flex-1">
                <table className="w-full text-left text-sm text-slate-300 font-sans border-collapse">
                  <thead>
                    <tr className="border-b border-slate-850">
                      <th className="py-4 text-xs font-mono text-slate-500 uppercase font-semibold">Specification</th>
                      {compareList.map(item => (
                        <th key={item.id} className="py-4 px-4 min-w-[200px]">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="w-12 h-12 object-cover rounded-lg border border-slate-800"
                            />
                            <div>
                              <p className="font-bold text-white text-xs line-clamp-2">{item.name}</p>
                              <span className="text-[9px] font-mono text-indigo-400">{item.category}</span>
                            </div>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850/60 text-xs font-sans">
                    <tr>
                      <td className="py-3 text-slate-500 font-mono">Retail Selling Price</td>
                      {compareList.map(item => (
                        <td key={item.id} className="py-3 px-4 text-cyan-400 font-bold text-sm">${item.price}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 text-slate-500 font-mono">Product Cost</td>
                      {compareList.map(item => (
                        <td key={item.id} className="py-3 px-4 text-slate-200 font-bold">${item.cost}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 text-slate-500 font-mono">Markup Profit Margin</td>
                      {compareList.map(item => (
                        <td key={item.id} className="py-3 px-4 text-emerald-400 font-bold text-sm">{item.profitMargin}%</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 text-slate-500 font-mono">Transit Shipping Time</td>
                      {compareList.map(item => (
                        <td key={item.id} className="py-3 px-4 text-slate-300">{item.shippingTime}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 text-slate-500 font-mono">Demand Index Score</td>
                      {compareList.map(item => (
                        <td key={item.id} className="py-3 px-4 font-bold text-cyan-400">{item.demandScore}%</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 text-slate-500 font-mono">Competitor Level</td>
                      {compareList.map(item => (
                        <td key={item.id} className="py-3 px-4 font-bold text-purple-400">{item.competitionScore}%</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 text-slate-500 font-mono">Risk Assessment</td>
                      {compareList.map(item => (
                        <td key={item.id} className="py-3 px-4 uppercase font-bold text-slate-400">
                          <span className={`px-2.5 py-0.5 rounded-full text-[9px] ${
                            item.riskLevel === 'low' ? 'bg-emerald-950 text-emerald-400' : item.riskLevel === 'medium' ? 'bg-amber-950 text-amber-400' : 'bg-red-950 text-red-400'
                          }`}>
                            {item.riskLevel}
                          </span>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 text-slate-500 font-mono">Product Rating</td>
                      {compareList.map(item => (
                        <td key={item.id} className="py-3 px-4 font-mono text-amber-400 font-bold">{item.rating}★ ({item.reviewsCount} reviews)</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 text-slate-500 font-mono">Active Suppliers</td>
                      {compareList.map(item => (
                        <td key={item.id} className="py-3 px-4 text-slate-400">{item.suppliers.length} factories verified</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 text-slate-500 font-mono">Action</td>
                      {compareList.map(item => (
                        <td key={item.id} className="py-3 px-4">
                          <button
                            onClick={() => removeCompareItem(item.id)}
                            className="text-red-400 hover:text-red-300 font-semibold cursor-pointer"
                          >
                            Remove
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
