import type { Technique } from './types';
import { Judoka, TORI, UKE, Mat } from './figures';

const W = 220, H = 280;

// O-uchi-gari: tori steps between uke's legs and reaps the inside of uke's leg backward

const Frame1 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    <Judoka x={80} y={90} color={TORI}
      torsoEnd={[0, 35]} leftArm={[28, 15]} rightArm={[-8, 20]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} />
    <Judoka x={148} y={90} color={UKE}
      torsoEnd={[0, 35]} leftArm={[-28, 15]} rightArm={[8, 20]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Greep – standaard kumi-kata</text>
  </svg>
);

const Frame2 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Tori pulls uke forward and to the right to load uke's right leg */}
    <Judoka x={85} y={90} color={TORI}
      torsoEnd={[2, 35]} leftArm={[30, 10]} rightArm={[-10, 22]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} rotation={6} />
    <Judoka x={150} y={93} color={UKE}
      torsoEnd={[-2, 35]} leftArm={[-28, 10]} rightArm={[8, 22]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} rotation={-10} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Kuzushi – naar voren trekken</text>
  </svg>
);

const Frame3 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Tori steps right foot between uke's feet (inside) */}
    <Judoka x={105} y={90} color={TORI}
      torsoEnd={[2, 35]} leftArm={[28, 10]} rightArm={[-8, 20]}
      leftLeg={[-14, 60]} rightLeg={[8, 58]} rotation={10} />
    <Judoka x={150} y={93} color={UKE}
      torsoEnd={[-2, 35]} leftArm={[-28, 10]} rightArm={[8, 20]}
      leftLeg={[-14, 60]} rightLeg={[12, 60]} rotation={-10} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Tsukuri – binnenstappen</text>
  </svg>
);

const Frame4 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Tori's right leg hooked behind uke's right leg, reaping backward */}
    <Judoka x={108} y={88} color={TORI}
      torsoEnd={[4, 35]} leftArm={[28, 8]} rightArm={[-10, 22]}
      leftLeg={[-12, 58]} rightLeg={[22, 30]} rotation={15} />
    <Judoka x={152} y={98} color={UKE}
      torsoEnd={[-5, 32]} leftArm={[-25, 5]} rightArm={[8, 18]}
      leftLeg={[-12, 58]} rightLeg={[8, 48]} rotation={-20} />
    {/* Reap arc */}
    <path d="M 130 123 Q 145 108 150 128" stroke="#c0392b" strokeWidth={2} fill="none" strokeDasharray="4,3" />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Kake – been maaien van binnen</text>
  </svg>
);

const Frame5 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    <Judoka x={95} y={92} color={TORI}
      torsoEnd={[2, 35]} leftArm={[22, 18]} rightArm={[-8, 20]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} rotation={5} />
    <Judoka x={155} y={207} color={UKE}
      torsoEnd={[35, 0]} leftArm={[15, -18]} rightArm={[15, 18]}
      leftLeg={[55, -8]} rightLeg={[55, 8]} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Nage – uke achterover gevallen</text>
  </svg>
);

export const oUchiGari: Technique = {
  id: 'o-uchi-gari',
  nameJp: 'O-uchi-gari',
  nameDutch: 'Grote binnenwaartse maaislag',
  category: 'tachi_waza',
  tip: 'blue',
  frames: [
    { label: 'Greep', description: 'Pak uke vast in standaard kumi-kata. Sta iets dichter bij dan normaal.', Component: Frame1 },
    { label: 'Kuzushi', description: 'Trek uke naar voren en iets naar rechts zodat zijn gewicht op zijn rechterbeen komt.', Component: Frame2 },
    { label: 'Tsukuri', description: 'Stap met je rechterbeen tussen de benen van uke door. Leun naar voren over hem.', Component: Frame3 },
    { label: 'Kake', description: 'Maai met je rechterbeen krachtig achterwaarts langs de binnenkant van uke\'s rechterbeen.', Component: Frame4 },
    { label: 'Nage', description: 'Uke valt achterover. Blijf de greep vasthouden en volg hem naar beneden toe.', Component: Frame5 },
  ],
};
