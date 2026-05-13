'use client';
import { tableData } from '../data';
import { useState } from 'react';

export default function StateTable() {
  const [sortField, setSortField] = useState<'state' | 'action' | 'court' | 'impact'>('state');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const sorted = [...tableData].sort((a, b) => {
    const aVal = a[sortField];
    const bVal = b[sortField];
    if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  const toggleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const SortIcon = ({ field }: { field: string }) => {
    if (sortField !== field) return null;
    return <span className="ml-1">{sortDir === 'asc' ? '▲' : '▼'}</span>;
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm text-left text-slate-300">
        <thead className="text-xs uppercase bg-slate-700 text-slate-400">
          <tr>
            <th className="px-4 py-3 cursor-pointer" onClick={() => toggleSort('state')}>
              State <SortIcon field="state" />
            </th>
            <th className="px-4 py-3 cursor-pointer" onClick={() => toggleSort('action')}>
              Action <SortIcon field="action" />
            </th>
            <th className="px-4 py-3 cursor-pointer" onClick={() => toggleSort('court')}>
              Court/Body <SortIcon field="court" />
            </th>
            <th className="px-4 py-3 cursor-pointer" onClick={() => toggleSort('impact')}>
              Impact <SortIcon field="impact" />
            </th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, i) => (
            <tr key={i} className="border-b border-slate-700 hover:bg-slate-700/50">
              <td className="px-4 py-3 font-medium text-white">{row.state}</td>
              <td className="px-4 py-3">{row.action}</td>
              <td className="px-4 py-3">{row.court}</td>
              <td className="px-4 py-3">{row.impact}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}