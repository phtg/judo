import type { Technique } from './types';
import { Judoka, TORI, Mat } from './figures';

const W = 220, H = 280;

// Mae-ukemi: forward breakfall — fall forward, both arms absorb the impact flat

const Frame1 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Standing upright, arms loosely at sides */}
    <Judoka x={110} y={90} color={TORI}
      torsoEnd={[0, 35]} leftArm={[-18, 20]} rightArm={[18, 20]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Beginhouding – rechtop staan</text>
  </svg>
);

const Frame2 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Leaning forward, arms rising to brace position (triangle shape) */}
    <Judoka x={110} y={115} color={TORI}
      torsoEnd={[0, 30]} leftArm={[-25, -5]} rightArm={[25, -5]}
      leftLeg={[-10, 55]} rightLeg={[10, 55]} rotation={-20} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Armen heffen – driehoek vormen</text>
  </svg>
);

const Frame3 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Airborne / tipping — body diagonal, arms leading */}
    <Judoka x={110} y={145} color={TORI}
      torsoEnd={[5, 28]} leftArm={[-28, -8]} rightArm={[28, -8]}
      leftLeg={[0, 55]} rightLeg={[12, 48]} rotation={-45} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Val – lichaam recht naar voren</text>
  </svg>
);

const Frame4 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Flat on front, forearms on mat, head up, toes pointing */}
    <Judoka x={95} y={210} color={TORI}
      torsoEnd={[38, -2]} leftArm={[15, -18]} rightArm={[15, 12]}
      leftLeg={[58, 8]} rightLeg={[58, -5]} rotation={0} />
    {/* Both forearms shown flat */}
    <line x1={88} y1={200} x2={60} y2={188} stroke="#c0392b" strokeWidth={3} strokeLinecap="round" />
    <line x1={110} y1={198} x2={82} y2={186} stroke="#c0392b" strokeWidth={3} strokeLinecap="round" />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Afvangen – onderarmen op de mat</text>
  </svg>
);

export const maeUkemi: Technique = {
  id: 'mae-ukemi',
  nameJp: 'Mae-ukemi',
  nameDutch: 'Voorwaartse val',
  category: 'ukemi',
  tip: 'green',
  frames: [
    { label: 'Start', description: 'Sta rechtop. Houd je lichaam gespannen — je gaat gecontroleerd voorover vallen.', Component: Frame1 },
    { label: 'Armen heffen', description: 'Hef je armen voor je in een driehoek: handpalmen naar buiten, duimen naar beneden.', Component: Frame2 },
    { label: 'Val', description: 'Val recht naar voren. Houd je lichaam stijf als een plank. Kin op de borst.', Component: Frame3 },
    { label: 'Afvangen', description: 'Vang jezelf op met beide onderarmen tegelijk plat op de mat. Hoofd omhoog, heupen iets gebogen.', Component: Frame4 },
  ],
};
