import { Defect, DefectSeverity, DefectType } from '../types/defects';

export const getColorByType = (type: DefectType): number => {
  switch (type) {
    case 'Dent':
      return 0x3b82f6; // Blue
    case 'Rupture':
      return 0xef4444; // Red
    case 'Fastener Damage':
      return 0xf59e0b; // Amber
    default:
      return 0x8b5cf6; // Purple
  }
};

export const getColorBySeverity = (severity: DefectSeverity): number => {
  switch (severity) {
    case 'Low':
      return 0x10b981; // Green
    case 'Medium':
      return 0xf59e0b; // Amber
    case 'High':
      return 0xef4444; // Red
    default:
      return 0x808080; // Gray
  }
};

export const generateDefectId = (): string => {
  return `defect-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const generateRandomPosition = () => {
  return {
    x: (Math.random() - 0.5) * 20,
    y: (Math.random() - 0.5) * 10,
    z: (Math.random() - 0.5) * 10,
  };
};
