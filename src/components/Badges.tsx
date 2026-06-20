import React from 'react';
import { DefectType, DefectSeverity } from '../types/defects';

interface SeverityChipProps {
  severity: DefectSeverity;
}

export const SeverityChip: React.FC<SeverityChipProps> = ({ severity }) => {
  const severityStyles = {
    Low: 'bg-green-900/30 text-green-200 border-green-700',
    Medium: 'bg-amber-900/30 text-amber-200 border-amber-700',
    High: 'bg-red-900/30 text-red-200 border-red-700',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${severityStyles[severity]}`}>
      {severity}
    </span>
  );
};

interface DefectBadgeProps {
  type: DefectType;
  count?: number;
}

export const DefectBadge: React.FC<DefectBadgeProps> = ({ type, count }) => {
  const typeStyles = {
    Dent: 'bg-blue-900/30 text-blue-200 border-blue-700',
    Rupture: 'bg-red-900/30 text-red-200 border-red-700',
    'Fastener Damage': 'bg-amber-900/30 text-amber-200 border-amber-700',
  };

  return (
    <div className={`px-4 py-2 rounded-lg text-sm font-medium border ${typeStyles[type]}`}>
      {type}
      {count !== undefined && <span className="ml-2 font-bold">({count})</span>}
    </div>
  );
};
