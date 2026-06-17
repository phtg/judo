import type { Technique } from './types';
import { Judoka, TORI, UKE, Mat } from './figures';

const W = 220, H = 280;

// Osoto-gari: Tori steps outside uke's right leg and sweeps it backward

const Frame1 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Standing face to face, gripping */}
    <Judoka x={80} y={90} color={TORI}
      torsoEnd={[0, 35]} leftArm={[28, 15]} rightArm={[-5, 20]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} />
    <Judoka x={145} y={90} color={UKE}
      torsoEnd={[0, 35]} leftArm={[-28, 15]} rightArm={[5, 20]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Greep – maai-greep</text>
  </svg>
);

const Frame2 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Tori steps to the outside of uke's right leg, pulling uke forward/sideways */}
    <Judoka x={90} y={88} color={TORI}
      torsoEnd={[5, 35]} leftArm={[32, 12]} rightArm={[-8, 18]}
      leftLeg={[20, 62]} rightLeg={[-5, 58]} rotation={8} />
    <Judoka x={148} y={92} color={UKE}
      torsoEnd={[-5, 35]} leftArm={[-30, 12]} rightArm={[5, 20]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} rotation={-10} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Kuzushi – achterwaarts uit balans</text>
  </svg>
);

const Frame3 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Tori plants left foot beside uke, right leg swinging back for reap */}
    <Judoka x={95} y={88} color={TORI}
      torsoEnd={[5, 35]} leftArm={[30, 10]} rightArm={[-5, 22]}
      leftLeg={[-8, 58]} rightLeg={[28, 40]} rotation={12} />
    <Judoka x={150} y={95} color={UKE}
      torsoEnd={[-8, 35]} leftArm={[-28, 10]} rightArm={[5, 22]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} rotation={-15} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Tsukuri – been plaatsen</text>
  </svg>
);

const Frame4 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Tori's right leg sweeps uke's right leg backward — both leaning */}
    <Judoka x={100} y={85} color={TORI}
      torsoEnd={[8, 38]} leftArm={[30, 8]} rightArm={[-8, 25]}
      leftLeg={[-5, 58]} rightLeg={[30, 20]} rotation={18} />
    <Judoka x={152} y={100} color={UKE}
      torsoEnd={[-10, 32]} leftArm={[-25, 8]} rightArm={[8, 20]}
      leftLeg={[-5, 52]} rightLeg={[25, 35]} rotation={-25} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Kake – been maaien</text>
  </svg>
);

const Frame5 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Uke flat on back, tori standing in control */}
    <Judoka x={95} y={92} color={TORI}
      torsoEnd={[5, 35]} leftArm={[22, 18]} rightArm={[-5, 22]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} rotation={5} />
    <Judoka x={158} y={207} color={UKE}
      torsoEnd={[35, 0]} leftArm={[15, -18]} rightArm={[15, 18]}
      leftLeg={[55, -8]} rightLeg={[55, 8]} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Nage – uke gevallen</text>
  </svg>
);

export const osotoGari: Technique = {
  id: 'osoto-gari',
  nameJp: 'Osoto-gari',
  nameDutch: 'Grote buitenwaartse maaislag',
  category: 'tachi_waza',
  tip: 'orange',
  frames: [
    { label: 'Greep', description: 'Pak uke vast met één hand aan de kraag en één aan de mouw. Sta recht tegenover hem.', Component: Frame1 },
    { label: 'Kuzushi', description: 'Trek uke naar achteren en opzij zodat zijn gewicht op zijn hielzijde komt.', Component: Frame2 },
    { label: 'Tsukuri', description: 'Stap met je linkervoet naast uke\'s rechtervoet. Leun naar voren over hem.', Component: Frame3 },
    { label: 'Kake', description: 'Maai met je rechterbeen krachtig achterwaarts langs uke\'s rechterbeen. Gooi hem achterover.', Component: Frame4 },
    { label: 'Nage', description: 'Uke valt recht op zijn rug. Houd de greep vast en volg hem naar beneden.', Component: Frame5 },
  ],
};
