import type React from 'react';

export interface SvgFrame {
  label: string;
  description: string;
  Component: React.FC<{ width?: number; height?: number }>;
}

export type TipColor = 'yellow' | 'orange' | 'green' | 'blue' | 'brown';
export type Category = 'ukemi' | 'tachi_waza' | 'ne_waza';

export interface Technique {
  id: string;
  nameJp: string;
  nameDutch: string;
  category: Category;
  tip: TipColor;
  frames: SvgFrame[];
}
