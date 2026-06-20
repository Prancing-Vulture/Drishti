import React from 'react';
import { Defect } from '../types/defects';
import { SeverityChip } from './Badges';

interface InfoCardProps {
  defect: Defect | null;
  onClose: () => void;
}

export const InfoCard: React.FC<InfoCardProps> = ({ defect, onClose }) => {
  if (!defect) {
    return (
      <div className="absolute bottom-6 right-6 z-10 bg-dark-card backdrop-blur-md border border-dark-border rounded-lg p-6 shadow-2xl w-80 text-center">
        <p className="text-gray-400">Click on a defect marker to view details</p>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="absolute bottom-6 right-6 z-10 bg-dark-card backdrop-blur-md border border-dark-border rounded-lg p-6 shadow-2xl w-80 animate-in fade-in slide-in-from-right-2 duration-200">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-white mb-2">{defect.name}</h3>
          <div className="flex gap-2">
            <div className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-gray-300">
              {defect.type}
            </div>
            <SeverityChip severity={defect.severity} />
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors"
        >
          ✕
        </button>
      </div>

      <div className="space-y-4 mt-6">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Description</p>
          <p className="text-sm text-gray-300">{defect.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Position</p>
            <p className="text-sm text-gray-300">
              X: {defect.position.x.toFixed(2)}<br />
              Y: {defect.position.y.toFixed(2)}<br />
              Z: {defect.position.z.toFixed(2)}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Detected</p>
            <p className="text-sm text-gray-300">{formatDate(defect.date)}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-dark-border flex gap-2">
        <button className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-sm transition-colors">
          Edit
        </button>
        <button className="flex-1 px-4 py-2 bg-red-900/30 hover:bg-red-900/50 text-red-200 rounded-lg font-medium text-sm transition-colors border border-red-700">
          Remove
        </button>
      </div>
    </div>
  );
};
