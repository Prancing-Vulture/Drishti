import React from 'react';
import { Defect, DefectType } from '../types/defects';
import { useDefectStore } from '../store/defectStore';
import { DefectBadge } from './Badges';

export const FilterPanel: React.FC = () => {
  const { activeFilter, setActiveFilter, defects } = useDefectStore();

  const defectTypes: (DefectType | 'All')[] = ['All', 'Dent', 'Rupture', 'Fastener Damage'];

  const getCountByType = (type: DefectType | 'All'): number => {
    if (type === 'All') return defects.length;
    return defects.filter((d) => d.type === type).length;
  };

  return (
    <div className="absolute top-6 left-6 z-10 bg-dark-card backdrop-blur-md border border-dark-border rounded-lg p-5 shadow-2xl w-72">
      <h2 className="text-base font-bold text-white mb-4 truncate">Filter Defects</h2>

      <div className="space-y-2">
        {defectTypes.map((type) => (
          <button
            key={type}
            onClick={() => setActiveFilter(type)}
            className={`w-full px-4 py-3 rounded-lg text-left font-medium transition-all duration-200 flex items-center justify-between text-sm ${
              activeFilter === type
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                : 'bg-white/5 text-gray-300 hover:bg-white/10'
            }`}
          >
            <span className="truncate">{type}</span>
            <span className="text-xs font-bold opacity-70 ml-2 flex-shrink-0">{getCountByType(type)}</span>
          </button>
        ))}
      </div>

      <div className="mt-5 pt-4 border-t border-dark-border">
        <p className="text-xs text-gray-500 mb-2">Total Defects</p>
        <p className="text-2xl font-bold text-white">{defects.length}</p>
      </div>
    </div>
  );
};
