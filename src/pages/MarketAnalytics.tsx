/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, TrendingUp, DollarSign, ShoppingCart, Percent, Calendar, Globe, Sparkles, AlertTriangle, ArrowUpRight, ArrowDownRight, RefreshCw, BarChart } from 'lucide-react';
import CustomChart from '../components/CustomChart';

export default function MarketAnalytics() {
  const [timeframe, setTimeframe] = useState<'30' | '90' | 'ytd'>('30');
  const [market, setMarket] = useState<'all' | 'us' | 'eu'>('all');

  // Dynamically scale KPIs based on timeframe
  const scale = timeframe === '30' ? 1 : timeframe === '90' ? 2.8 : 8.5;

  const kpiData = [
    {
      title: 'Store Revenue',
      value: `$${Math.round(142450 * scale).toLocaleString()}`,
      change: '+12.4%',
      isPositive: true,
      icon: DollarSign,
      color: 'text-cyan-400 border-cyan-800/40 bg-cyan-950/20'
    },
    {
      title: 'Fulfillment Orders',
      value: Math.round(3140 * scale).toLocaleString(),
      change: '+8.5%',
      isPositive: true,
      icon: ShoppingCart,
      color: 'text-purple-400 border-purple-800/40 bg-purple-950/20'
    },
    {
      title: 'Net Profit',
      value: `$${Math.round(41200 * scale).toLocaleString()}`,
      change: '+14.2%',
      isPositive: true,
      icon: TrendingUp,
      color: 'text-emerald-400 border-emerald-800/40 bg-emerald-950/20'
    },
    {
      title: 'Fulfillment ROI',
      value: '188%',
      change: '+5.2%',
      isPositive: true,
      icon: Percent,
      color: 'text-indigo-400 border-indigo-800/40 bg-indigo-950/20'
    }
  ];

  // Dummy Chart Datasets
  const revenueHistory = [
    { period: 'Jan', revenue: 42000, profit: 12000 },
    { period: 'Feb', revenue: 48000, profit: 14000 },
    { period: 'Mar', revenue: 59000, profit: 18000 },
    { period: 'Apr', revenue: 74000, profit: 22000 },
    { period: 'May', revenue: 91000, profit: 28000 },
    { period: 'Jun', revenue: 112000, profit: 34000 }
  ];

  const seasonalTrends = [
    { period: 'Q1 Spring', value: 72 },
    { period: 'Q2 Summer', value: 85 },
    { period: 'Q3 Autumn', value: 94 },
    { period: 'Q4 Winter (BFCM)', value: 165 }
  ];

  const customerRetention = [
    { period: 'Week 1', value: 100 },
    { period: 'Week 2', value: 74 },
    { period: 'Week 3', value: 58 },
    { period: 'Week 4', value: 45 },
    { period: 'Week 5', value: 38 }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-sans font-bold text-white flex items-center gap-2.5">
            <LayoutDashboard className="w-8 h-8 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
            Intelligence Cockpit
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Monitor central metrics, dynamic sales projections, and pipeline health scores in real time.
          </p>
        </div>

        {/* Dashboard filter controls */}
        <div className="flex gap-3 flex-wrap items-center">
          {/* Timeframe selector */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-1 flex">
            {(['30', '90', 'ytd'] as const).map(tf => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1.5 rounded-lg text-xs font-sans font-semibold transition-colors uppercase cursor-pointer ${
                  timeframe === tf ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tf === '30' ? '30 Days' : tf === '90' ? '90 Days' : 'Year-To-Date'}
              </button>
            ))}
          </div>

          {/* Regional Country Select */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-1 flex">
            {(['all', 'us', 'eu'] as const).map(reg => (
              <button
                key={reg}
                onClick={() => setMarket(reg)}
                className={`px-3 py-1.5 rounded-lg text-xs font-sans font-semibold transition-colors uppercase cursor-pointer ${
                  market === reg ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {reg === 'all' ? 'Global' : reg === 'us' ? 'North America' : 'Europe'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpiData.map((kpi, idx) => {
          const IconComp = kpi.icon;
          return (
            <div key={idx} className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-xs font-sans font-medium text-slate-400 uppercase tracking-wider">{kpi.title}</span>
                <div className={`p-2.5 rounded-xl border ${kpi.color}`}>
                  <IconComp className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <h3 className="text-2xl md:text-3xl font-sans font-black text-white tracking-tight">{kpi.value}</h3>
                <div className="flex items-center gap-1.5 text-xs font-mono">
                  {kpi.isPositive ? (
                    <span className="text-emerald-400 flex items-center font-bold">
                      <ArrowUpRight className="w-4 h-4" />
                      {kpi.change}
                    </span>
                  ) : (
                    <span className="text-red-400 flex items-center font-bold">
                      <ArrowDownRight className="w-4 h-4" />
                      {kpi.change}
                    </span>
                  )}
                  <span className="text-slate-500">vs last period</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sales & Profit Over Time Line Area Chart */}
        <div className="lg:col-span-8 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="text-xs font-sans font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <BarChart className="w-4 h-4 text-cyan-400" />
              Dynamic Revenue & Net Profits Run-Rate ($)
            </h4>
            <div className="flex items-center gap-4 text-[10px] font-mono">
              <span className="flex items-center gap-1 text-sky-400 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400" /> Gross sales
              </span>
              <span className="flex items-center gap-1 text-emerald-400 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Net profit
              </span>
            </div>
          </div>
          <div className="h-64">
            <CustomChart type="area" data={revenueHistory} dataKeys={['revenue', 'profit']} colors={['#38bdf8', '#34d399']} height={250} />
          </div>
        </div>

        {/* Seasonal volume Trends column Bar Chart */}
        <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 space-y-4">
          <h4 className="text-xs font-sans font-bold text-slate-300 uppercase tracking-wider">
            Quarterly Demand Seasonality
          </h4>
          <div className="h-64">
            <CustomChart type="bar" data={seasonalTrends} dataKeys={['value']} colors={['#a855f7']} height={250} />
          </div>
          <div className="text-[10px] font-mono text-slate-500 text-center">
            Peak volume expected in Q4 (Holiday Season / BFCM rush)
          </div>
        </div>
      </div>

      {/* Sub row: Winning vs Losing products & Customer retention */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Winning vs Underperforming list */}
        <div className="lg:col-span-7 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-6">
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">Product Stacking diagnostics</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Winners */}
            <div className="space-y-3">
              <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-2.5 py-1 rounded-lg flex items-center gap-1.5 w-max">
                <Sparkles className="w-3.5 h-3.5" /> High-Flyers
              </span>
              <div className="space-y-2">
                {[
                  { name: 'Lumira Aura Ambient Lamp', sales: '1,200/mo', profit: '$42,500' },
                  { name: 'ActiveGlow Facial Cleanser', sales: '2,100/mo', profit: '$56,000' },
                  { name: 'FlexiBlend USB Blender', sales: '3,400/mo', profit: '$77,800' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-slate-950/40 p-3 border border-slate-850 rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <p className="font-sans font-bold text-white leading-none">{item.name}</p>
                      <span className="text-[10px] text-slate-500 font-mono mt-1 block">Volume: {item.sales}</span>
                    </div>
                    <span className="font-mono font-black text-emerald-400">{item.profit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Losers */}
            <div className="space-y-3">
              <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-red-400 bg-red-950/60 border border-red-900/50 px-2.5 py-1 rounded-lg flex items-center gap-1.5 w-max">
                <AlertTriangle className="w-3.5 h-3.5" /> Profit Drains
              </span>
              <div className="space-y-2">
                {[
                  { name: 'Heavy Pet Mat Mattress', cause: 'High shipping costs', cost: '-$1,200/mo' },
                  { name: 'Retro Bluetooth Dial Clock', cause: 'Low ad conversion rate', cost: '-$2,450/mo' },
                  { name: 'Nylon Travel Tech Cable', cause: 'Saturated niche market', cost: '-$800/mo' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-slate-950/40 p-3 border border-slate-850 rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <p className="font-sans font-bold text-white leading-none">{item.name}</p>
                      <span className="text-[10px] text-red-400/80 font-mono mt-1 block">{item.cause}</span>
                    </div>
                    <span className="font-mono font-bold text-red-400">{item.cost}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Customer Cohort Retention */}
        <div className="lg:col-span-5 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 space-y-4">
          <h4 className="text-xs font-sans font-bold text-slate-300 uppercase tracking-wider">
            Cohort Cohort Retention (%)
          </h4>
          <div className="h-44">
            <CustomChart type="area" data={customerRetention} dataKeys={['value']} colors={['#38bdf8']} height={170} />
          </div>
          <div className="text-[10px] font-mono text-slate-500 text-center">
            Avg. LTV retention: <span className="text-sky-400 font-bold">34%</span> (above industry average of 22%)
          </div>
        </div>
      </div>
    </div>
  );
}
