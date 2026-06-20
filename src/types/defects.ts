export type DefectType = 'Dent' | 'Rupture' | 'Fastener Damage';
export type DefectSeverity = 'Low' | 'Medium' | 'High';

export interface Position {
  x: number;
  y: number;
  z: number;
}

export interface Defect {
  id: string;
  name: string;
  type: DefectType;
  severity: DefectSeverity;
  position: Position;
  description: string;
  date: string;
}

export interface DefectMarker {
  id: string;
  position: Position;
  severity: DefectSeverity;
  type: DefectType;
  meshes: {
    sphere: THREE.Mesh;
    ring: THREE.Mesh;
  };
}

import * as THREE from 'three';
