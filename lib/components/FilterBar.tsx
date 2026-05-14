'use client';

type Filter = 'all' | 'court' | 'legislative' | 'referendum';

interface FilterBarProps {
  active: Filter;
  onChange: (f: Filter) => void;
}

export default function FilterBar({ active, onChange }: FilterBarProps) {
  const filters: { key: Filter; label: string }[] = [
    { key: 'all', label: 'All States' },
    { key: 'court', label: 'Court Actions' },
    { key: 'legislative', label: 'Legislative' },
    { key: 'referendum', label: 'Referendum' },
  ];

  return (
    <div className="flex space-x-2 mb-4">
      {filters.map(f => (
        <button
          key={f.key}
          onClick={() => onChange(f.key)}
          className={`px-3 py-1 text-sm rounded-full transition-colors ${
            active === f.key
              ? 'bg-amber-600 text-white'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}