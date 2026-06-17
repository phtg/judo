import type { Technique } from './types';
import { Judoka, TORI, UKE, Mat } from './figures';

const W = 220, H = 280;

const Frame1 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    <Judoka x={145} y={207} color={UKE}
      torsoEnd={[35, 0]} leftArm={[15, -18]} rightArm={[15, 18]}
      leftLeg={[55, -8]} rightLeg={[55, 8]} />
    <Judoka x={80} y={120} color={TORI}
      torsoEnd={[0, 35]} leftArm={[22, 18]} rightArm={[-22, 18]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Aanpak – naast uke knielen</text>
  </svg>
);

const Frame2 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    <Judoka x={145} y={207} color={UKE}
      torsoEnd={[35, 0]} leftArm={[15, -18]} rightArm={[15, 18]}
      leftLeg={[55, -8]} rightLeg={[55, 8]} />
    <Judoka x={98} y={185} color={TORI}
      torsoEnd={[18, 10]} leftArm={[35, -5]} rightArm={[0, -20]}
      leftLeg={[-15, 20]} rightLeg={[5, 22]} rotation={-20} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Arm onder nek – zijkant rijden</text>
  </svg>
);

const Frame3 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    <Judoka x={145} y={207} color={UKE}
      torsoEnd={[35, 0]} leftArm={[15, -18]} rightArm={[15, 18]}
      leftLeg={[55, -8]} rightLeg={[55, 8]} />
    <Judoka x={100} y={192} color={TORI}
      torsoEnd={[20, 8]} leftArm={[42, -2]} rightArm={[2, -18]}
      leftLeg={[-5, 18]} rightLeg={[12, 20]} rotation={-15} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Sjaal-greep – hoofd vasthouden</text>
  </svg>
);

const Frame4 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    <Judoka x={148} y={207} color={UKE}
      torsoEnd={[35, 0]} leftArm={[15, -18]} rightArm={[15, 18]}
      leftLeg={[55, -8]} rightLeg={[55, 8]} />
    <Judoka x={102} y={195} color={TORI}
      torsoEnd={[22, 5]} leftArm={[45, -5]} rightArm={[5, -15]}
      leftLeg={[-18, 15]} rightLeg={[8, 20]} rotation={-12} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Vasthouden – stabiel & laag</text>
  </svg>
);

export const honKesaGatame: Technique = {
  id: 'hon-kesa-gatame',
  nameJp: 'Hon-kesa-gatame',
  nameDutch: 'Sjaalgreep houdgreep',
  category: 'ne_waza',
  tip: 'yellow',
  frames: [
    { label: 'Aanpak', description: 'Uke ligt op zijn rug. Knie naast zijn hoofd, klaar om te gaan zitten.', Component: Frame1 },
    { label: 'Positioneren', description: 'Schuif je arm onder de nek van uke. Grijp zijn mouw met je andere hand.', Component: Frame2 },
    { label: 'Sjaal-greep', description: 'Je arm omsluit zijn hoofd als een sjaal. Trek hem tegen je zij aan.', Component: Frame3 },
    { label: 'Vasthouden', description: 'Spreid je benen voor stabiliteit. Blijf laag. Uke kan niet bewegen.', Component: Frame4 },
  ],
};
