import { create } from 'zustand';
import { Defect, DefectType, DefectSeverity } from '../types/defects';

interface DefectStore {
  defects: Defect[];
  selectedDefect: Defect | null;
  activeFilter: DefectType | 'All';
  
  setDefects: (defects: Defect[]) => void;
  addDefect: (defect: Defect) => void;
  removeDefect: (id: string) => void;
  setSelectedDefect: (defect: Defect | null) => void;
  setActiveFilter: (filter: DefectType | 'All') => void;
  getFilteredDefects: () => Defect[];
}

export const useDefectStore = create<DefectStore>((set, get) => ({
  defects: [
    {
      id: '1',
      name: 'Fuselage Dent',
      type: 'Dent',
      severity: 'Medium',
      position: { x: -5, y: 2, z: 0 },
      description: 'Small dent on left side of fuselage',
      date: '2024-01-15',
    },
    {
      id: '2',
      name: 'Wing Rupture',
      type: 'Rupture',
      severity: 'High',
      position: { x: 10, y: 1, z: 2 },
      description: 'Micro-rupture on wing surface',
      date: '2024-01-18',
    },
    {
      id: '3',
      name: 'Fastener Issue',
      type: 'Fastener Damage',
      severity: 'Low',
      position: { x: -8, y: -1, z: 3 },
      description: 'Loose fastener detected',
      date: '2024-01-20',
    },
  ],
  selectedDefect: null,
  activeFilter: 'All',

  setDefects: (defects) => set({ defects }),
  
  addDefect: (defect) => set((state) => ({
    defects: [...state.defects, defect],
  })),
  
  removeDefect: (id) => set((state) => ({
    defects: state.defects.filter((d) => d.id !== id),
  })),
  
  setSelectedDefect: (defect) => set({ selectedDefect: defect }),
  
  setActiveFilter: (filter) => set({ activeFilter: filter }),
  
  getFilteredDefects: () => {
    const { defects, activeFilter } = get();
    if (activeFilter === 'All') return defects;
    return defects.filter((d) => d.type === activeFilter);
  },
}));
