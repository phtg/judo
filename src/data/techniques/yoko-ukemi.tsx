import type { Technique } from './types';
import { Judoka, TORI, Mat } from './figures';

const W = 220, H = 280;

// Yoko-ukemi: sideways breakfall — fall to the side, slap the mat with the arm

const Frame1 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Standing, right arm extended outward ready */}
    <Judoka x={110} y={90} color={TORI}
      torsoEnd={[0, 35]} leftArm={[-15, 18]} rightArm={[38, 5]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Beginhouding – rechtop staan</text>
  </svg>
);

const Frame2 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Shifting weight to right side, starting to fall */}
    <Judoka x={115} y={120} color={TORI}
      torsoEnd={[12, 28]} leftArm={[-10, 8]} rightArm={[35, -5]}
      leftLeg={[-18, 50]} rightLeg={[8, 55]} rotation={20} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Gewicht verplaatsen – opzij laten vallen</text>
  </svg>
);

const Frame3 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Mid-fall, body rotating sideways */}
    <Judoka x={120} y={160} color={TORI}
      torsoEnd={[22, 15]} leftArm={[5, -5]} rightArm={[38, -8]}
      leftLeg={[5, 38]} rightLeg={[25, 30]} rotation={55} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Val – lichaam zijwaarts draaien</text>
  </svg>
);

const Frame4 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Landed on side, right arm slapping mat at ~45°, left arm up, legs together */}
    <Judoka x={115} y={205} color={TORI}
      torsoEnd={[38, 2]} leftArm={[20, -25]} rightArm={[20, 20]}
      leftLeg={[58, -5]} rightLeg={[60, 10]} rotation={0} />
    {/* Slap emphasis line */}
    <line x1={135} y1={212} x2={168} y2={183} stroke="#e74c3c" strokeWidth={2} strokeDasharray="4,3" />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Afslaan – arm plat op de mat</text>
  </svg>
);

export const yokoUkemi: Technique = {
  id: 'yoko-ukemi',
  nameJp: 'Yoko-ukemi',
  nameDutch: 'Zijwaartse val',
  category: 'ukemi',
  tip: 'orange',
  frames: [
    { label: 'Start', description: 'Sta rechtop met je rechterarm iets opzij gestrekt, klaar om te vallen.', Component: Frame1 },
    { label: 'Laten vallen', description: 'Verplaats je gewicht naar rechts. Laat je gecontroleerd opzij zakken.', Component: Frame2 },
    { label: 'Val', description: 'Draai je lichaam zijwaarts. Kin op de borst zodat je hoofd omhoog blijft.', Component: Frame3 },
    { label: 'Afslaan', description: 'Sla je rechterarm plat op de mat op 45 graden. Houd de arm gestrekt — dat vangt de klap op.', Component: Frame4 },
  ],
};
