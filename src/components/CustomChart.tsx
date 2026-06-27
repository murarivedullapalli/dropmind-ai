/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface DataPoint {
  period: string;
  value?: number;
  revenue?: number;
  profit?: number;
  [key: string]: any;
}

interface CustomChartProps {
  type: 'area' | 'bar' | 'donut';
  data: DataPoint[];
  dataKeys: string[]; // e.g. ['value'] or ['revenue', 'profit']
  colors?: string[]; // e.g. ['#00d2ff', '#00e676']
  height?: number;
}

export default function CustomChart({
  type,
  data,
  dataKeys,
  colors = ['#38bdf8', '#34d399', '#c084fc'],
  height = 200
}: CustomChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 bg-slate-900/40 rounded-xl border border-slate-800">
        <span className="text-sm text-slate-500">No telemetry data available</span>
      </div>
    );
  }

  const padding = { top: 20, right: 20, bottom: 30, left: 45 };
  const chartWidth = 500;
  const chartHeight = height;

  // Find max value in datasets to scale properly
  let maxValue = 10;
  data.forEach((d) => {
    dataKeys.forEach((key) => {
      const v = Number(d[key]) || 0;
      if (v > maxValue) maxValue = v;
    });
  });
  // Add 15% head room
  maxValue = Math.ceil(maxValue * 1.15);

  const getX = (index: number) => {
    const step = (chartWidth - padding.left - padding.right) / Math.max(1, data.length - 1);
    return padding.left + index * step;
  };

  const getY = (val: number) => {
    const scale = (chartHeight - padding.top - padding.bottom) / maxValue;
    return chartHeight - padding.bottom - val * scale;
  };

  const handleMouseMove = (e: React.MouseEvent, idx: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setHoveredIdx(idx);
    setTooltipPos({ x, y });
  };

  const renderAreaChart = () => {
    return (
      <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full overflow-visible">
        <defs>
          {dataKeys.map((key, kIdx) => (
            <linearGradient key={key} id={`grad-${key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={colors[kIdx]} stopOpacity={0.4} />
              <stop offset="100%" stopColor={colors[kIdx]} stopOpacity={0.0} />
            </linearGradient>
          ))}
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
          const val = Math.round(maxValue * ratio);
          const y = getY(val);
          return (
            <g key={idx} className="opacity-20">
              <line
                x1={padding.left}
                y1={y}
                x2={chartWidth - padding.right}
                y2={y}
                stroke="#475569"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <text
                x={padding.left - 8}
                y={y + 4}
                className="fill-slate-400 font-mono text-[10px]"
                textAnchor="end"
              >
                {val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val}
              </text>
            </g>
          );
        })}

        {/* X Axis Labels */}
        {data.map((d, idx) => {
          // Decimate labels if too crowded
          if (data.length > 8 && idx % 2 !== 0) return null;
          const x = getX(idx);
          return (
            <text
              key={idx}
              x={x}
              y={chartHeight - 10}
              className="fill-slate-400 font-mono text-[10px]"
              textAnchor="middle"
            >
              {d.period}
            </text>
          );
        })}

        {/* Render paths */}
        {dataKeys.map((key, kIdx) => {
          let pathPoints = '';
          let areaPoints = `M ${getX(0)} ${getY(0)}`;

          data.forEach((d, idx) => {
            const x = getX(idx);
            const y = getY(Number(d[key]) || 0);
            if (idx === 0) {
              pathPoints += `M ${x} ${y}`;
              areaPoints = `M ${x} ${chartHeight - padding.bottom} L ${x} ${y}`;
            } else {
              // Create clean spline
              const prevX = getX(idx - 1);
              const prevY = getY(Number(data[idx - 1][key]) || 0);
              const cpX1 = prevX + (x - prevX) / 2;
              const cpY1 = prevY;
              const cpX2 = prevX + (x - prevX) / 2;
              const cpY2 = y;
              pathPoints += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${x} ${y}`;
              areaPoints += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${x} ${y}`;
            }

            if (idx === data.length - 1) {
              areaPoints += ` L ${x} ${chartHeight - padding.bottom} Z`;
            }
          });

          return (
            <g key={key}>
              {/* Shaded Area */}
              <motion.path
                d={areaPoints}
                fill={`url(#grad-${key})`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />

              {/* Glowing Line */}
              <motion.path
                d={pathPoints}
                fill="none"
                stroke={colors[kIdx]}
                strokeWidth="2.5"
                filter="url(#glow)"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              />

              {/* Interactive nodes */}
              {data.map((d, idx) => {
                const x = getX(idx);
                const y = getY(Number(d[key]) || 0);
                const isHovered = hoveredIdx === idx;

                return (
                  <circle
                    key={idx}
                    cx={x}
                    cy={y}
                    r={isHovered ? 6 : 3}
                    fill={isHovered ? colors[kIdx] : '#0f172a'}
                    stroke={colors[kIdx]}
                    strokeWidth={isHovered ? 2 : 1.5}
                    className="transition-all duration-150 cursor-pointer"
                    onMouseEnter={(e) => handleMouseMove(e, idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                  />
                );
              })}
            </g>
          );
        })}
      </svg>
    );
  };

  const renderBarChart = () => {
    const count = data.length;
    const groupWidth = (chartWidth - padding.left - padding.right) / count;
    const barWidth = Math.max(3, (groupWidth * 0.6) / dataKeys.length);

    return (
      <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full overflow-visible">
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
          const val = Math.round(maxValue * ratio);
          const y = getY(val);
          return (
            <g key={idx} className="opacity-20">
              <line
                x1={padding.left}
                y1={y}
                x2={chartWidth - padding.right}
                y2={y}
                stroke="#475569"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <text
                x={padding.left - 8}
                y={y + 4}
                className="fill-slate-400 font-mono text-[10px]"
                textAnchor="end"
              >
                {val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val}
              </text>
            </g>
          );
        })}

        {/* X Axis labels */}
        {data.map((d, idx) => {
          const x = padding.left + idx * groupWidth + groupWidth / 2;
          return (
            <text
              key={idx}
              x={x}
              y={chartHeight - 10}
              className="fill-slate-400 font-mono text-[10px]"
              textAnchor="middle"
            >
              {d.period}
            </text>
          );
        })}

        {/* Bar Groups */}
        {data.map((d, idx) => {
          const groupX = padding.left + idx * groupWidth;
          const totalGroupWidth = barWidth * dataKeys.length;
          const startX = groupX + (groupWidth - totalGroupWidth) / 2;

          return (
            <g
              key={idx}
              onMouseEnter={(e) => handleMouseMove(e, idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-pointer"
            >
              {/* Hover highlight background bar */}
              <rect
                x={groupX + 2}
                y={padding.top}
                width={groupWidth - 4}
                height={chartHeight - padding.top - padding.bottom}
                fill="#334155"
                opacity={hoveredIdx === idx ? 0.15 : 0}
                className="transition-opacity duration-150 rounded-md"
                rx={4}
              />

              {/* Render clustered columns */}
              {dataKeys.map((key, kIdx) => {
                const x = startX + kIdx * barWidth;
                const val = Number(d[key]) || 0;
                const y = getY(val);
                const h = Math.max(2, chartHeight - padding.bottom - y);

                return (
                  <motion.rect
                    key={key}
                    x={x}
                    y={y}
                    width={barWidth - 1}
                    height={h}
                    fill={colors[kIdx]}
                    rx={2}
                    initial={{ scaleY: 0, originY: 1 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.8, delay: idx * 0.05 }}
                    style={{ transformOrigin: 'bottom' }}
                  />
                );
              })}
            </g>
          );
        })}
      </svg>
    );
  };

  const renderDonutChart = () => {
    // Collect segment weights
    const key = dataKeys[0];
    const total = data.reduce((sum, d) => sum + (Number(d[key]) || 0), 0);
    let accumulatedAngle = 0;

    const r = 60;
    const cx = chartWidth / 2;
    const cy = chartHeight / 2;
    const strokeWidth = 14;

    return (
      <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full overflow-visible">
        <g transform={`rotate(-90 ${cx} ${cy})`}>
          {data.map((d, idx) => {
            const val = Number(d[key]) || 0;
            const percentage = total > 0 ? val / total : 0;
            const angle = percentage * 360;
            const strokeDash = percentage * 2 * Math.PI * r;
            const strokeOffset = (1 - percentage) * 2 * Math.PI * r;
            const rotate = accumulatedAngle;
            accumulatedAngle += angle;

            const isHovered = hoveredIdx === idx;

            return (
              <g
                key={idx}
                onMouseEnter={(e) => handleMouseMove(e, idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="none"
                  stroke={colors[idx % colors.length]}
                  strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                  strokeDasharray={`${strokeDash} ${2 * Math.PI * r}`}
                  strokeDashoffset={-rotate * (2 * Math.PI * r) / 360}
                  className="transition-all duration-200"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
        </g>

        {/* Legend block on the side */}
        <g transform={`translate(${cx + 90}, ${cy - 45})`}>
          {data.map((d, idx) => (
            <g key={idx} transform={`translate(0, ${idx * 20})`}>
              <rect width={12} height={12} fill={colors[idx % colors.length]} rx={2} />
              <text x={18} y={10} className="fill-slate-300 text-[11px] font-sans">
                {d.period}: {Number(d[key]).toLocaleString()}
              </text>
            </g>
          ))}
        </g>
      </svg>
    );
  };

  return (
    <div className="relative w-full h-full">
      {type === 'area' && renderAreaChart()}
      {type === 'bar' && renderBarChart()}
      {type === 'donut' && renderDonutChart()}

      {/* Dynamic interactive Tooltip */}
      <AnimatePresence>
        {hoveredIdx !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.12 }}
            style={{
              position: 'absolute',
              left: tooltipPos.x + 12,
              top: tooltipPos.y - 45,
              pointerEvents: 'none'
            }}
            className="z-50 min-w-36 p-2.5 bg-slate-950/95 border border-slate-700/80 rounded-xl shadow-2xl backdrop-blur-md"
          >
            <p className="text-[10px] font-mono tracking-wider text-slate-400 uppercase font-bold">
              {data[hoveredIdx].period}
            </p>
            <div className="mt-1 space-y-0.5">
              {dataKeys.map((key, kIdx) => {
                const val = data[hoveredIdx][key];
                return (
                  <div key={key} className="flex items-center justify-between gap-4 text-xs font-sans">
                    <span className="text-slate-400 flex items-center gap-1.5 capitalize">
                      <span
                        className="w-2 h-2 rounded-full inline-block"
                        style={{ backgroundColor: colors[kIdx % colors.length] }}
                      />
                      {key === 'value' ? 'Metric' : key}
                    </span>
                    <span className="font-mono text-slate-100 font-semibold">
                      {typeof val === 'number'
                        ? val % 1 === 0
                          ? val.toLocaleString()
                          : `$${val.toFixed(2)}`
                        : val}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
