import type { BeltTip } from '../data/curriculum';
import type { Technique } from '../data/techniques/types';
import { TechniqueCard } from './TechniqueCard';

interface Props {
  tip: BeltTip;
  sectionRef?: (el: HTMLDivElement | null) => void;
  onSelectTechnique: (t: Technique) => void;
}

export function TipSection({ tip, sectionRef, onSelectTechnique }: Props) {
  return (
    <section ref={sectionRef} className="mb-6">
      <div className={`${tip.color} px-4 py-3 flex items-center gap-3`}>
        <div className="w-5 h-5 rounded-full bg-white/40" />
        <h2 className="text-white font-bold text-xl tracking-wide m-0">{tip.label}</h2>
        <span className="ml-auto text-white/80 text-sm">{tip.techniques.length} technieken</span>
      </div>
      <div className="p-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {tip.techniques.map(tech => (
          <TechniqueCard
            key={tech.id}
            technique={tech}
            tipColor={tip.color}
            onClick={() => onSelectTechnique(tech)}
          />
        ))}
      </div>
    </section>
  );
}
