import React, { useState, useRef, useEffect } from 'react';
import { ThreeCanvas } from './ThreeCanvas';
import { FilterPanel } from './FilterPanel';
import { InfoCard } from './InfoCard';
import { Header } from './Header';
import { useDefectStore } from '../store/defectStore';
import { generateDefectId, getColorByType } from '../utils/colors';
import { DefectSeverity, DefectType } from '../types/defects';
import { useThreeScene } from '../hooks/useThreeScene';

export const App: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { addDefect, selectedDefect, setSelectedDefect, defects, getFilteredDefects } =
    useDefectStore();
  const { isReady, addMarker, clearMarkers, onCanvasClick } = useThreeScene(canvasRef);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newDefectData, setNewDefectData] = useState<{
    position: { x: number; y: number; z: number } | null;
    type: DefectType | null;
    severity: DefectSeverity | null;
  }>({
    position: null,
    type: null,
    severity: null,
  });

  // Add markers to scene when ready and defects change
  useEffect(() => {
    if (!isReady) return;

    clearMarkers();
    const filteredDefects = getFilteredDefects();

    filteredDefects.forEach((defect) => {
      const color = getColorByType(defect.type);
      addMarker(defect.id, defect.position, color, defect.severity);
    });
  }, [isReady, defects, getFilteredDefects, addMarker, clearMarkers]);

  // Setup click handler for marker selection
  useEffect(() => {
    if (!isReady) return;

    const unsubscribe = onCanvasClick((point, object) => {
      // Find defect by marker ID
      const markerParent = object.parent;
      const markerId = object.uuid;

      // Search for the defect with this marker
      const defect = defects.find((d) => d.id === markerId);
      if (defect) {
        setSelectedDefect(defect);
      }
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [isReady, defects, onCanvasClick, setSelectedDefect]);

  const handleCanvasDoubleClick = (position: { x: number; y: number; z: number }) => {
    setNewDefectData({ ...newDefectData, position });
    setShowAddDialog(true);
  };

  const handleAddDefect = () => {
    if (!newDefectData.position || !newDefectData.type || !newDefectData.severity) return;

    const defect = {
      id: generateDefectId(),
      name: `New ${newDefectData.type}`,
      type: newDefectData.type,
      severity: newDefectData.severity,
      position: newDefectData.position,
      description: 'Newly added defect',
      date: new Date().toISOString().split('T')[0],
    };

    addDefect(defect);
    setShowAddDialog(false);
    setNewDefectData({
      position: null,
      type: null,
      severity: null,
    });
  };

  return (
    <div className="w-full h-screen overflow-hidden bg-dark-bg">
      {/* 3D Canvas */}
      <ThreeCanvas ref={canvasRef} onDoubleClick={handleCanvasDoubleClick} />

      {/* UI Overlays */}
      <Header />
      <FilterPanel />
      <InfoCard defect={selectedDefect} onClose={() => setSelectedDefect(null)} />

      {/* Add Defect Dialog */}
      {showAddDialog && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 pointer-events-auto">
          <div className="bg-dark-card border border-dark-border rounded-lg p-8 w-96 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6">Add New Defect</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Defect Type
                </label>
                <select
                  value={newDefectData.type || ''}
                  onChange={(e) =>
                    setNewDefectData({
                      ...newDefectData,
                      type: e.target.value as DefectType,
                    })
                  }
                  className="w-full px-4 py-2 bg-white/10 border border-dark-border rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="">Select Type</option>
                  <option value="Dent">Dent</option>
                  <option value="Rupture">Rupture</option>
                  <option value="Fastener Damage">Fastener Damage</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Severity</label>
                <select
                  value={newDefectData.severity || ''}
                  onChange={(e) =>
                    setNewDefectData({
                      ...newDefectData,
                      severity: e.target.value as DefectSeverity,
                    })
                  }
                  className="w-full px-4 py-2 bg-white/10 border border-dark-border rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="">Select Severity</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Position</label>
                <div className="p-3 bg-white/5 border border-dark-border rounded-lg">
                  <p className="text-xs text-gray-400">
                    X: {newDefectData.position?.x.toFixed(2) || 'N/A'}
                    <br />
                    Y: {newDefectData.position?.y.toFixed(2) || 'N/A'}
                    <br />
                    Z: {newDefectData.position?.z.toFixed(2) || 'N/A'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button
                onClick={() => {
                  setShowAddDialog(false);
                  setNewDefectData({ position: null, type: null, severity: null });
                }}
                className="flex-1 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddDefect}
                disabled={!newDefectData.type || !newDefectData.severity}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
              >
                Add Defect
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
