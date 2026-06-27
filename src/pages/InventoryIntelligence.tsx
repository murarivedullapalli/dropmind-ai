/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Package, Sparkles, AlertTriangle, CheckCircle, RefreshCw, Sliders, Calendar } from 'lucide-react';
import { INITIAL_INVENTORY } from '../data';
import { InventoryItem } from '../types';

export default function InventoryIntelligence() {
  const [inventoryList, setInventoryList] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [safetyBufferPercent, setSafetyBufferPercent] = useState(20);
  const [simulating, setSimulating] = useState(false);

  const handleRestock = (id: string, amount: number) => {
    setInventoryList(prev => prev.map(item => {
      if (item.id === id) {
        const nextQuantity = item.quantity + amount;
        const nextDays = Math.ceil(nextQuantity / item.dailySalesRate);
        const nextStatus = nextQuantity === 0 ? 'Out of Stock' : nextQuantity < (item.dailySalesRate * 5) ? 'Low Stock' : 'In Stock';
        return {
          ...item,
          quantity: nextQuantity,
          daysLeft: nextDays,
          status: nextStatus
        };
      }
      return item;
    }));
  };

  const handleSimulateForecast = () => {
    setSimulating(true);
    setTimeout(() => {
      setSimulating(false);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-sans font-bold text-white flex items-center gap-2.5">
            <Package className="w-8 h-8 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
            Inventory Intelligence Command
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Forecast stock depletion times and schedule manufacturer re-orders based on daily client sales volumes.
          </p>
        </div>
        <button
          onClick={handleSimulateForecast}
          disabled={simulating}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-sans font-semibold text-xs px-4 py-2.5 rounded-xl cursor-pointer shadow-lg flex items-center gap-2"
        >
          {simulating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Calendar className="w-4 h-4" />}
          {simulating ? 'Analyzing velocity...' : 'Simulate Sales Projections'}
        </button>
      </div>

      {/* Safety Threshold Sliders bar */}
      <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <Sliders className="w-5 h-5 text-indigo-400" />
          <div>
            <h4 className="text-xs font-sans font-bold text-white uppercase tracking-wider">Safety stock safety buffer: {safetyBufferPercent}%</h4>
            <p className="text-[10px] text-slate-500 font-mono mt-0.5">Extra stock reserved for sudden advertising conversion surges</p>
          </div>
        </div>
        <input
          type="range"
          min="10"
          max="50"
          value={safetyBufferPercent}
          onChange={e => setSafetyBufferPercent(parseInt(e.target.value))}
          className="w-full md:w-60 h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
        />
      </div>

      {/* Main Stock Inventory Roster */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {inventoryList.map(item => {
          // Calculate if item is breaching safety margin (safety margin is dailySalesRate * 7 days * buffer factor)
          const safetyLimit = Math.ceil(item.dailySalesRate * 7 * (1 + safetyBufferPercent / 100));
          const isBreachingSafety = item.quantity < safetyLimit;

          return (
            <div
              key={item.id}
              className={`bg-slate-900/30 border rounded-2xl p-5 space-y-4 transition-all ${
                item.status === 'Low Stock'
                  ? 'border-amber-500/20 shadow-[inset_0_0_12px_rgba(245,158,11,0.03)]'
                  : item.status === 'Out of Stock'
                    ? 'border-red-500/20 shadow-[inset_0_0_12px_rgba(239,68,68,0.03)]'
                    : 'border-slate-800/80'
              }`}
            >
              {/* Card Head */}
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-base font-sans font-bold text-white leading-tight">{item.productName}</h3>
                  <span className="text-[10px] font-mono text-slate-500 mt-1 block">SKU Index ID: {item.id}</span>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-[9px] font-mono uppercase font-bold tracking-wider ${
                  item.status === 'In Stock'
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-900/40'
                    : item.status === 'Low Stock'
                      ? 'bg-amber-950 text-amber-400 border border-amber-900/40 animate-pulse'
                      : 'bg-red-950 text-red-400 border border-red-900/40'
                }`}>
                  {item.status}
                </span>
              </div>

              {/* Data numbers row */}
              <div className="grid grid-cols-3 gap-3 bg-slate-950/60 p-3 border border-slate-850 rounded-xl text-xs font-mono text-center">
                <div>
                  <span className="text-slate-500 text-[10px]">Current Quantity</span>
                  <p className="text-white font-bold text-sm mt-0.5">{item.quantity} units</p>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px]">Daily Velocity</span>
                  <p className="text-cyan-400 font-bold text-sm mt-0.5">{item.dailySalesRate}/day</p>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px]">Days Remaining</span>
                  <p className={`font-bold text-sm mt-0.5 ${item.daysLeft < 7 ? 'text-red-400' : 'text-slate-300'}`}>{item.daysLeft} days</p>
                </div>
              </div>

              {/* Warning flags if stock below threshold */}
              {isBreachingSafety && item.status !== 'Out of Stock' && (
                <div className="bg-amber-950/30 border border-amber-800/40 p-3 rounded-xl flex gap-2 text-[11px] text-amber-300 font-sans leading-relaxed">
                  <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <p>
                    Stock level is below the <strong>{safetyLimit} unit</strong> safety margin. Re-orders are suggested by <strong>{item.nextRestockDate}</strong> to avoid sales interruption.
                  </p>
                </div>
              )}

              {item.status === 'Out of Stock' && (
                <div className="bg-red-950/30 border border-red-900/40 p-3 rounded-xl flex gap-2 text-[11px] text-red-300 font-sans leading-relaxed">
                  <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <p>
                    <strong>Fulfillment Stalled:</strong> Current stock levels have reached zero. Supplier factory lines are waiting for order dispatch instructions.
                  </p>
                </div>
              )}

              {/* Action restock block */}
              <div className="flex gap-2 justify-end pt-1">
                <button
                  onClick={() => handleRestock(item.id, 50)}
                  className="bg-slate-950 border border-slate-800 hover:border-slate-600 text-slate-300 text-[11px] font-sans font-semibold px-3 py-1.5 rounded-lg cursor-pointer transition-all"
                >
                  Restock 50 Units
                </button>
                <button
                  onClick={() => handleRestock(item.id, 200)}
                  className="bg-indigo-600/90 hover:bg-indigo-600 text-white text-[11px] font-sans font-semibold px-3 py-1.5 rounded-lg cursor-pointer transition-all shadow"
                >
                  Restock 200 Units
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
