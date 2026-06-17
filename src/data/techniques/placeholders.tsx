import type { Technique, TipColor, Category } from './types';
import { Judoka, TORI, UKE, Mat } from './figures';

const W = 220, H = 280;

function makeFrame(label: string, description: string, toriX: number, ukeX: number, phase: number) {
  const ukeRot = phase === 0 ? 0 : phase === 1 ? -20 : -80;
  const ukeY = phase === 2 ? 207 : 90;
  const Component = () => (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <Mat y={H - 30} width={W} />
      <Judoka x={toriX} y={90} color={TORI}
        torsoEnd={[0, 35]} leftArm={[22, 18]} rightArm={[-22, 18]}
        leftLeg={[-12, 60]} rightLeg={[12, 60]} />
      <Judoka x={ukeX} y={ukeY} color={UKE}
        torsoEnd={phase === 2 ? [35, 0] : [0, 35]}
        leftArm={phase === 2 ? [15, -18] : [-22, 18]}
        rightArm={phase === 2 ? [15, 18] : [22, 18]}
        leftLeg={phase === 2 ? [55, -8] : [-12, 60]}
        rightLeg={phase === 2 ? [55, 8] : [12, 60]}
        rotation={ukeRot} />
      <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={12} fill="#555">{label}</text>
    </svg>
  );
  return { label, description, Component };
}

function placeholder(id: string, nameJp: string, nameDutch: string, category: Category, tip: TipColor): Technique {
  return {
    id, nameJp, nameDutch, category, tip,
    frames: [
      makeFrame('Begin', 'Beginpositie: sta tegenover uke en pak goed vast.', 75, 145, 0),
      makeFrame('Uitvoering', 'Breng uke uit balans en voer de techniek uit.', 95, 145, 1),
      makeFrame('Afronding', 'Techniek afgerond. Uke is neergeworpen of vastgehouden.', 80, 155, 2),
    ],
  };
}

export const yokoUkemi       = placeholder('yoko-ukemi',        'Yoko-ukemi',        'Zijwaartse val',                    'ukemi',     'orange');
export const osotoGari        = placeholder('osoto-gari',        'Osoto-gari',        'Grote buitenwaartse zwiep',         'tachi_waza','orange');
export const yokoShihoGatame  = placeholder('yoko-shiho-gatame', 'Yoko-shiho-gatame', 'Dwarse vierpuntshoudgreep',         'ne_waza',  'orange');
export const maeUkemi         = placeholder('mae-ukemi',         'Mae-ukemi',         'Voorwaartse val',                   'ukemi',     'green');
export const deAshiBarai      = placeholder('de-ashi-barai',     'De-ashi-barai',     'Voorwaartse enkelveeg',             'tachi_waza','green');
export const kuzureKesaGatame = placeholder('kuzure-kesa-gatame','Kuzure-kesa-gatame','Gewijzigde sjaalgreep',             'ne_waza',  'green');
export const oUchiGari        = placeholder('o-uchi-gari',       'O-uchi-gari',       'Grote binnenwaartse maaislag',      'tachi_waza','blue');
export const koUchiGari       = placeholder('ko-uchi-gari',      'Ko-uchi-gari',      'Kleine binnenwaartse maaislag',     'tachi_waza','blue');
export const kamiShihoGatame  = placeholder('kami-shiho-gatame', 'Kami-shiho-gatame', 'Bovenwaartse vierpuntshoudgreep',   'ne_waza',  'blue');
export const moroteSeoinNage  = placeholder('morote-seoi-nage',  'Morote-seoi-nage',  'Tweehands schouderworp',            'tachi_waza','brown');
export const tateShihoGatame  = placeholder('tate-shiho-gatame', 'Tate-shiho-gatame', 'Lengtewaartse vierpuntshoudgreep',  'ne_waza',  'brown');
