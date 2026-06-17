import type { Technique } from './types';
import { Judoka, TORI, UKE, Mat } from './figures';

const W = 220, H = 280;

// De-ashi-barai: advancing foot sweep — tori sweeps uke's foot as it steps forward

const Frame1 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Both moving: uke stepping forward with right foot */}
    <Judoka x={80} y={90} color={TORI}
      torsoEnd={[0, 35]} leftArm={[28, 15]} rightArm={[-8, 20]}
      leftLeg={[-14, 60]} rightLeg={[10, 60]} />
    <Judoka x={148} y={90} color={UKE}
      torsoEnd={[0, 35]} leftArm={[-28, 15]} rightArm={[8, 20]}
      leftLeg={[-8, 58]} rightLeg={[16, 52]} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Beweging – uke stapt naar voren</text>
  </svg>
);

const Frame2 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Tori pulls with arms to shift uke's weight onto stepping foot */}
    <Judoka x={82} y={90} color={TORI}
      torsoEnd={[2, 35]} leftArm={[30, 12]} rightArm={[-10, 22]}
      leftLeg={[-14, 60]} rightLeg={[8, 60]} rotation={5} />
    <Judoka x={150} y={93} color={UKE}
      torsoEnd={[0, 35]} leftArm={[-28, 12]} rightArm={[8, 22]}
      leftLeg={[-5, 55]} rightLeg={[18, 50]} rotation={-8} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Kuzushi – gewicht op voorste been</text>
  </svg>
);

const Frame3 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Tori's right foot sweeping uke's right ankle from the outside */}
    <Judoka x={85} y={90} color={TORI}
      torsoEnd={[2, 35]} leftArm={[30, 10]} rightArm={[-8, 20]}
      leftLeg={[-14, 60]} rightLeg={[30, 50]} rotation={8} />
    <Judoka x={150} y={93} color={UKE}
      torsoEnd={[0, 35]} leftArm={[-28, 10]} rightArm={[8, 20]}
      leftLeg={[-5, 55]} rightLeg={[20, 48]} rotation={-10} />
    {/* Sweep arc */}
    <path d="M 115 143 Q 135 130 148 143" stroke="#c0392b" strokeWidth={2} fill="none" strokeDasharray="4,3" />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Veeg – enkel wegslaan</text>
  </svg>
);

const Frame4 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Uke unbalanced sideways, one leg swept */}
    <Judoka x={85} y={90} color={TORI}
      torsoEnd={[2, 35]} leftArm={[30, 8]} rightArm={[-8, 20]}
      leftLeg={[-14, 60]} rightLeg={[25, 48]} rotation={8} />
    <Judoka x={155} y={115} color={UKE}
      torsoEnd={[20, 28]} leftArm={[-15, 5]} rightArm={[20, -5]}
      leftLeg={[10, 52]} rightLeg={[38, 30]} rotation={-35} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Kake – uke kantelt opzij</text>
  </svg>
);

const Frame5 = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Mat y={H - 30} width={W} />
    {/* Uke on mat, tori standing */}
    <Judoka x={85} y={92} color={TORI}
      torsoEnd={[0, 35]} leftArm={[22, 18]} rightArm={[-8, 20]}
      leftLeg={[-12, 60]} rightLeg={[12, 60]} />
    <Judoka x={158} y={207} color={UKE}
      torsoEnd={[35, 0]} leftArm={[15, -18]} rightArm={[15, 18]}
      leftLeg={[55, -8]} rightLeg={[55, 8]} />
    <text x={W/2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">Nage – uke op de mat</text>
  </svg>
);

export const deAshiBarai: Technique = {
  id: 'de-ashi-barai',
  nameJp: 'De-ashi-barai',
  nameDutch: 'Voorwaartse enkelveeg',
  category: 'tachi_waza',
  tip: 'green',
  frames: [
    { label: 'Beweging', description: 'Beweeg samen met uke. Wacht tot hij zijn voet naar voren zet.', Component: Frame1 },
    { label: 'Kuzushi', description: 'Trek met je handen zodat uke zijn gewicht op zijn voorste been plaatst.', Component: Frame2 },
    { label: 'Veeg', description: 'Sla met de zool van je voet de enkel van uke weg op het moment dat zijn voet de mat raakt.', Component: Frame3 },
    { label: 'Kake', description: 'Blijf trekken met je handen terwijl je veegt. Uke verliest zijn evenwicht opzij.', Component: Frame4 },
    { label: 'Nage', description: 'Uke valt op de mat. De timing van de veeg is alles bij deze techniek.', Component: Frame5 },
  ],
};
