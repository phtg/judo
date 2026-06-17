export interface JudokaProps {
  x: number;
  y: number;
  color: string;
  headR?: number;
  torsoEnd?: [number, number];
  leftArm?: [number, number];
  rightArm?: [number, number];
  leftLeg?: [number, number];
  rightLeg?: [number, number];
  rotation?: number;
  opacity?: number;
}

export function Judoka({
  x, y, color,
  headR = 10,
  torsoEnd = [0, 35],
  leftArm = [-20, 20],
  rightArm = [20, 20],
  leftLeg = [-12, 60],
  rightLeg = [12, 60],
  rotation = 0,
  opacity = 1,
}: JudokaProps) {
  const sw = 3.5;
  const g = `translate(${x},${y}) rotate(${rotation},0,0)`;
  return (
    <g transform={g} opacity={opacity} stroke={color} strokeWidth={sw} strokeLinecap="round" fill="none">
      <circle cx={0} cy={-headR} r={headR} fill={color} stroke="none" />
      <line x1={0} y1={0} x2={torsoEnd[0]} y2={torsoEnd[1]} />
      <line x1={0} y1={10} x2={leftArm[0]} y2={leftArm[1]} />
      <line x1={0} y1={10} x2={rightArm[0]} y2={rightArm[1]} />
      <line x1={torsoEnd[0]} y1={torsoEnd[1]} x2={leftLeg[0]} y2={leftLeg[1]} />
      <line x1={torsoEnd[0]} y1={torsoEnd[1]} x2={rightLeg[0]} y2={rightLeg[1]} />
    </g>
  );
}

export const TORI = '#c0392b';
export const UKE  = '#2980b9';

export function Mat({ y, width }: { y: number; width: number }) {
  return <rect x={0} y={y} width={width} height={8} fill="#c8e6c9" rx={2} />;
}
