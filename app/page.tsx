'use client';

import { metrics, stateUpdates, timeline, sources } from '../lib/data';
import MetricCard from '../lib/components/MetricCard';
import StateTable from '../lib/components/StateTable';
import FilterBar from '../lib/components/FilterBar';
import { useState } from 'react';

type Filter = 'all' | 'court' | 'legislative' | 'referendum';

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all');
  const [viewMode, setViewMode] = useState<'overview' | 'timeline'>('overview');

  const filteredUpdates = stateUpdates.filter(u => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'court') return u.status.includes('Court') || u.status.includes('SCOTUS');
    if (activeFilter === 'legislative') return u.status.includes('Session') || u.status.includes('Proposed');
    if (activeFilter === 'referendum') return u.status.includes('Referendum') || u.status.includes('Nullified');
    return true;
  });

  return (
    <main className="min-h-screen bg-slate-800 text-white p-6">
      {/* Header */}
      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Redistricting War Tracker</h1>
          <p className="text-sm text-slate-400">Last updated: May 14, 2026</p>
        </div>
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-900 text-red-300">
          🔴 Active
        </span>
      </header>

      {/* Stat Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map(m => (
          <MetricCard key={m.id} metric={m} detail="Based on AP and NPR reports" />
        ))}
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 mb-4">
        <button
          onClick={() => setViewMode('overview')}
          className={`pb-1 ${viewMode === 'overview' ? 'border-b-2 border-amber-500 text-amber-400' : 'text-slate-400'}`}
        >
          Overview
        </button>
        <button
          onClick={() => setViewMode('timeline')}
          className={`pb-1 ${viewMode === 'timeline' ? 'border-b-2 border-amber-500 text-amber-400' : 'text-slate-400'}`}
        >
          Timeline
        </button>
      </div>

      {/* Content */}
      {viewMode === 'overview' ? (
        <>
          <FilterBar active={activeFilter} onChange={setActiveFilter} />
          {filteredUpdates.length === 0 ? (
            <p className="text-slate-500 italic">No updates match this filter.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {filteredUpdates.map((u, i) => (
                <div key={i} className="bg-slate-800 rounded p-4 border border-slate-700">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-white">{u.state}</h3>
                    <span className="text-xs text-slate-400">{u.date}</span>
                  </div>
                  <span className="inline-block mt-1 px-2 py-0.5 text-xs rounded-full bg-red-900 text-red-300">{u.status}</span>
                  <p className="mt-2 text-sm text-slate-300">{u.summary}</p>
                </div>
              ))}
            </div>
          )}
          <StateTable />
        </>
      ) : (
        <div className="bg-slate-800 rounded p-4 border border-slate-700">
          <h2 className="text-lg font-semibold mb-4">Key Dates</h2>
          <ul className="space-y-3">
            {timeline.map((t, i) => (
              <li key={i} className="flex items-start">
                <span className="w-24 text-sm text-slate-400 flex-shrink-0">{t.date}</span>
                <span className="text-sm text-white before:content-['→'] before:mr-2 before:text-amber-500">{t.event}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Sources */}
      <div className="mt-8 text-xs text-slate-500">
        <p className="mb-2">Sources:</p>
        <ul className="space-y-1">
          {sources.map((s, i) => (
            <li key={i}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline text-amber-400">
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}