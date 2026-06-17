import type { Technique } from './types';
import { Judoka, TORI, Mat } from './figures';

const W = 220, H = 280;

const Frame1 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    <Judoka x={110} y={90} color={TORI}
      torsoEnd={[0, 35]} leftArm={[30, 5]} rightArm={[-30, 5]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Beginhouding – rechtop staan</text>
  </svg>
);

const Frame2 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    <Judoka x={110} y={150} color={TORI}
      torsoEnd={[0, 20]} leftArm={[30, -5]} rightArm={[-30, -5]}
      leftLeg={[-18, 35]} rightLeg={[18, 35]} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Hurken – armen naar voren</text>
  </svg>
);

const Frame3 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    <Judoka x={110} y={175} color={TORI}
      torsoEnd={[0, 15]} leftArm={[25, -10]} rightArm={[-25, -10]}
      leftLeg={[-10, 20]} rightLeg={[10, 20]} rotation={-40} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Rollen – kin op borst</text>
  </svg>
);

const Frame4 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    <Judoka x={110} y={207} color={TORI}
      torsoEnd={[35, 0]} leftArm={[18, -22]} rightArm={[18, 22]}
      leftLeg={[55, -8]} rightLeg={[55, 8]} />
    <line x1={90} y1={195} x2={55} y2={165} stroke="#e74c3c" strokeWidth={2} strokeDasharray="4,3" />
    <line x1={130} y1={195} x2={165} y2={165} stroke="#e74c3c" strokeWidth={2} strokeDasharray="4,3" />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Afslaan – armen op de mat</text>
  </svg>
);

export const ushiroUkemi: Technique = {
  id: 'ushiro-ukemi',
  nameJp: 'Ushiro-ukemi',
  nameDutch: 'Achterwaartse val',
  category: 'ukemi',
  tip: 'yellow',
  frames: [
    { label: 'Start', description: 'Sta recht, voeten op schouderbreedte. Armen losjes naast je lichaam.', Component: Frame1 },
    { label: 'Hurken', description: 'Ga door je knieën, strek je armen naar voren. Kin op de borst.', Component: Frame2 },
    { label: 'Rollen', description: 'Rol achterover, houd je kin op de borst zodat je hoofd niet de mat raakt.', Component: Frame3 },
    { label: 'Afslaan', description: 'Sla beide armen tegelijk op de mat op 45 graden. Dat neemt de klap op.', Component: Frame4 },
  ],
};
