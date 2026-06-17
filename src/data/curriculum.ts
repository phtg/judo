import type { Technique, TipColor } from './techniques/types';
import { ushiroUkemi } from './techniques/ushiro-ukemi';
import { oGoshi } from './techniques/o-goshi';
import { honKesaGatame } from './techniques/hon-kesa-gatame';
import {
  yokoUkemi, osotoGari, yokoShihoGatame,
  maeUkemi, deAshiBarai, kuzureKesaGatame,
  oUchiGari, koUchiGari, kamiShihoGatame,
  moroteSeoinNage, tateShihoGatame,
} from './techniques/placeholders';

export interface BeltTip {
  id: TipColor;
  label: string;
  color: string;
  borderColor: string;
  techniques: Technique[];
}

export const BELT_TIPS: BeltTip[] = [
  {
    id: 'yellow',
    label: 'Gele tip',
    color: 'bg-yellow-400',
    borderColor: 'border-yellow-400',
    techniques: [ushiroUkemi, oGoshi, honKesaGatame],
  },
  {
    id: 'orange',
    label: 'Oranje tip',
    color: 'bg-orange-400',
    borderColor: 'border-orange-400',
    techniques: [yokoUkemi, osotoGari, yokoShihoGatame],
  },
  {
    id: 'green',
    label: 'Groene tip',
    color: 'bg-green-500',
    borderColor: 'border-green-500',
    techniques: [maeUkemi, deAshiBarai, kuzureKesaGatame],
  },
  {
    id: 'blue',
    label: 'Blauwe tip',
    color: 'bg-blue-500',
    borderColor: 'border-blue-500',
    techniques: [oUchiGari, koUchiGari, kamiShihoGatame],
  },
  {
    id: 'brown',
    label: 'Bruine tip',
    color: 'bg-amber-700',
    borderColor: 'border-amber-700',
    techniques: [moroteSeoinNage, tateShihoGatame],
  },
];
