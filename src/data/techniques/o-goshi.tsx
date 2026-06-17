import type { Technique } from './types';
import { Judoka, TORI, UKE, Mat } from './figures';

const W = 220, H = 280;

const Frame1 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    <Judoka x={75} y={90} color={TORI}
      torsoEnd={[0, 35]} leftArm={[28, 18]} rightArm={[-8, 22]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} />
    <Judoka x={145} y={90} color={UKE}
      torsoEnd={[0, 35]} leftArm={[-28, 18]} rightArm={[8, 22]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Kumi-kata – Greep</text>
  </svg>
);

const Frame2 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    <Judoka x={100} y={90} color={TORI}
      torsoEnd={[8, 35]} leftArm={[30, 15]} rightArm={[-15, 25]}
      leftLeg={[-5, 60]} rightLeg={[18, 60]} rotation={15} />
    <Judoka x={148} y={90} color={UKE}
      torsoEnd={[0, 35]} leftArm={[-28, 18]} rightArm={[8, 22]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Kuzushi – Uit balans</text>
  </svg>
);

const Frame3 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    <Judoka x={110} y={95} color={TORI}
      torsoEnd={[0, 35]} leftArm={[32, 10]} rightArm={[-5, 28]}
      leftLeg={[-18, 60]} rightLeg={[5, 60]} rotation={-5} />
    <Judoka x={145} y={100} color={UKE}
      torsoEnd={[25, 20]} leftArm={[-10, 5]} rightArm={[30, 0]}
      leftLeg={[20, 40]} rightLeg={[35, 30]} rotation={-30} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Tsukuri – Indraaien</text>
  </svg>
);

const Frame4 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    <Judoka x={105} y={100} color={TORI}
      torsoEnd={[0, 35]} leftArm={[30, 5]} rightArm={[5, 30]}
      leftLeg={[-15, 62]} rightLeg={[10, 62]} />
    <Judoka x={148} y={68} color={UKE}
      torsoEnd={[30, 12]} leftArm={[-5, -8]} rightArm={[25, -12]}
      leftLeg={[35, 25]} rightLeg={[45, 10]} rotation={-55} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Kake – Gooien</text>
  </svg>
);

const Frame5 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    <Judoka x={100} y={95} color={TORI}
      torsoEnd={[0, 35]} leftArm={[22, 20]} rightArm={[-5, 22]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} />
    <Judoka x={158} y={205} color={UKE}
      torsoEnd={[35, 0]} leftArm={[15, -15]} rightArm={[15, 15]}
      leftLeg={[55, -8]} rightLeg={[55, 8]} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Nage – Gevallen</text>
  </svg>
);

export const oGoshi: Technique = {
  id: 'o-goshi',
  nameJp: 'O-goshi',
  nameDutch: 'Grote heupworp',
  category: 'tachi_waza',
  tip: 'yellow',
  frames: [
    { label: 'Greep', description: 'Pak uke vast: één hand aan zijn kraag, één hand aan zijn mouw. Sta recht tegenover elkaar.', Component: Frame1 },
    { label: 'Kuzushi', description: 'Trek uke naar voren en uit balans. Duw hem op zijn tenen.', Component: Frame2 },
    { label: 'Tsukuri', description: 'Draai je heup volledig voor uke. Je heup raakt zijn buik.', Component: Frame3 },
    { label: 'Kake', description: 'Gooi uke over je heup door je knieën te strekken en voorover te buigen.', Component: Frame4 },
    { label: 'Nage', description: 'Uke valt op de mat. Blijf de greep vasthouden en controleer de val.', Component: Frame5 },
  ],
};
