'use client';
import { Metric } from '../data';

interface MetricCardProps {
  metric: Metric;
  detail?: string;
}

export default function MetricCard({ metric, detail }: MetricCardProps) {
  const trendArrow = metric.trend === 'up' ? '▲' : metric.trend === 'down' ? '▼' : '—';
  const trendColor = metric.trend === 'up' ? 'text-red-500' : metric.trend === 'down' ? 'text-green-500' : 'text-slate-400';
  const cardBorder = metric.color === 'red' ? 'border-red-500' : metric.color === 'amber' ? 'border-amber-500' : 'border-green-500';

  return (
    <div className={`bg-slate-800 border-l-4 ${cardBorder} rounded p-4 shadow-md hover:shadow-lg transition-shadow`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-slate-400 uppercase tracking-wide">{metric.label}</p>
          <p className="text-3xl font-bold text-white mt-1">{metric.value}</p>
        </div>
        <span className={`text-xl ${trendColor}`}>{trendArrow}</span>
      </div>
      {metric.change && (
        <p className="text-xs text-slate-500 mt-2">{metric.change}</p>
      )}
      {detail && (
        <div className="mt-2 text-xs text-slate-400 bg-slate-700 p-2 rounded opacity-0 hover:opacity-100 transition-opacity">
          {detail}
        </div>
      )}
    </div>
  );
}