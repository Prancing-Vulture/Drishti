import React from 'react';

export const Header: React.FC = () => {
  return (
    <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/50 to-transparent pointer-events-none">
      <div className="px-8 py-6">
        <div className="flex items-center gap-3 pointer-events-auto">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
            <span className="text-white font-bold text-lg">✈️</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">DRISHTI</h1>
            <p className="text-xs text-gray-400">3D Aircraft Health Twin</p>
          </div>
        </div>
      </div>
    </div>
  );
};
