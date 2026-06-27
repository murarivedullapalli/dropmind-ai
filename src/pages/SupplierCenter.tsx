/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Ship, Award, CheckCircle, RefreshCw, Star, MapPin, Truck, HelpCircle } from 'lucide-react';
import { INITIAL_PRODUCTS } from '../data';
import { Supplier } from '../types';

export default function SupplierCenter() {
  const [selectedProductIdx, setSelectedProductIdx] = useState(0);
  const currentProduct = INITIAL_PRODUCTS[selectedProductIdx];

  // Derive ranked suppliers list
  const rankedSuppliers = [...currentProduct.suppliers].sort((a, b) => {
    // Score based on reliability (40%), quality (35%), price (25% inverse)
    const scoreA = a.reliability * 0.4 + (a.quality / 5 * 100) * 0.35 + (20 / a.price * 100) * 0.25;
    const scoreB = b.reliability * 0.4 + (b.quality / 5 * 100) * 0.35 + (20 / b.price * 100) * 0.25;
    return scoreB - scoreA;
  });

  const bestSupplier = rankedSuppliers[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5">
        <h1 className="text-3xl font-sans font-bold text-white flex items-center gap-2.5">
          <Ship className="w-8 h-8 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
          AI Supplier Center
        </h1>
        <p className="text-slate-400 mt-1 text-sm">
          Optimize your global supply chain by comparing wholesale dispatch prices, reliability ratings, and transit speeds.
        </p>
      </div>

      {/* Product Selector strip */}
      <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl p-4 flex items-center justify-between flex-wrap gap-4">
        <span className="text-xs font-mono uppercase text-slate-400 font-bold">Select Catalog Product:</span>
        <div className="flex gap-2 overflow-x-auto no-scrollbar w-full sm:w-auto">
          {INITIAL_PRODUCTS.map((prod, idx) => (
            <button
              key={prod.id}
              onClick={() => setSelectedProductIdx(idx)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-sans font-medium transition-all whitespace-nowrap cursor-pointer ${
                selectedProductIdx === idx
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                  : 'bg-slate-900/50 hover:bg-slate-850 text-slate-400'
              }`}
            >
              {prod.name.split(' ').slice(0, 3).join(' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Recommended supplier + Shipping comparisons */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Recommended Supplier Callout */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/60 border border-emerald-500/30 rounded-2xl p-6 relative overflow-hidden shadow-xl">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl" />
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase tracking-wider font-bold mb-4">
              <Award className="w-5 h-5 drop-shadow-[0_0_6px_rgba(52,211,153,0.5)] animate-pulse" />
              AI Recommended Manufacturer
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-sans font-bold text-white">{bestSupplier.name}</h3>
                <p className="text-slate-400 text-xs mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  Origin: {bestSupplier.country}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-slate-950/80 p-4 border border-slate-850 rounded-xl text-xs font-mono">
                <div>
                  <span className="text-slate-500">Unit wholesale price</span>
                  <p className="text-emerald-400 font-bold text-base mt-0.5">${bestSupplier.price}</p>
                </div>
                <div>
                  <span className="text-slate-500">Transit Speed</span>
                  <p className="text-slate-200 font-bold text-base mt-0.5">{bestSupplier.shippingTime} Days</p>
                </div>
              </div>

              {/* Sub features indicators list */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between items-center text-xs text-slate-300 font-sans">
                  <span>Factory quality rating:</span>
                  <span className="font-mono font-bold text-amber-400 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {bestSupplier.quality}/5.0
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-300 font-sans">
                  <span>Order Processing Speed:</span>
                  <span className="font-mono font-bold text-slate-200">{bestSupplier.processingTime} Days</span>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-300 font-sans">
                  <span>Supply fulfillment reliability:</span>
                  <span className="font-mono font-bold text-cyan-400">{bestSupplier.reliability}%</span>
                </div>
              </div>

              <div className="bg-emerald-950/30 border border-emerald-800/40 p-3 rounded-xl flex gap-2 items-start text-xs text-emerald-300">
                <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <p className="leading-relaxed font-sans">
                  Best balance of unit margin, prompt shipping dispatch, and active <strong>{bestSupplier.returnPolicy}</strong> support coverage.
                </p>
              </div>
            </div>
          </div>

          {/* Core Reliability Index chart summary */}
          <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-5 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">Fulfillment Reliability Comparison</h4>
            <div className="space-y-3">
              {rankedSuppliers.map((s) => (
                <div key={s.id} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-sans">
                    <span className="text-slate-300 font-medium">{s.name}</span>
                    <span className="font-mono text-cyan-400 font-bold">{s.reliability}%</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-full rounded-full" style={{ width: `${s.reliability}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Shipping Delay Visual Bar Overlays */}
        <div className="lg:col-span-7 bg-slate-900/30 border border-slate-800/80 rounded-2xl p-6 space-y-6">
          <h2 className="text-lg font-sans font-semibold text-slate-200 flex items-center gap-2">
            <Truck className="w-5 h-5 text-emerald-400" />
            Logistic Delivery Speed Comparison
          </h2>

          <div className="space-y-5">
            {rankedSuppliers.map((supplier, index) => {
              // Calculate proportion (max transit limit is 15 days)
              const percentage = (supplier.shippingTime / 15) * 100;

              return (
                <div key={supplier.id} className="bg-slate-950/60 p-4 border border-slate-850 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-500">RANK #{index + 1}</span>
                      <h4 className="font-sans font-bold text-white text-sm mt-0.5">{supplier.name}</h4>
                    </div>
                    <span className="font-mono font-bold text-emerald-400 text-sm">{supplier.shippingTime} Days</span>
                  </div>

                  <div className="w-full bg-slate-900 h-3 rounded-full relative overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-emerald-500 to-cyan-500 h-full rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>Dispatch Origin: {supplier.country}</span>
                    <span>Processing: {supplier.processingTime} days</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-950/60 p-4 border border-slate-850 rounded-xl flex gap-2 items-start text-xs text-slate-400">
            <HelpCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
            <p className="leading-relaxed font-sans">
              To minimize customer return rates, DropMind AI recommends opting for transit speeds under 10 days, even if unit wholesale price rises by up to 15%. Delaying transit times beyond 12 days frequently triggers Shopify chargeback actions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
