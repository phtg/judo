import { useRef, useState } from 'react';
import type { Technique } from './data/techniques/types';
import { BELT_TIPS } from './data/curriculum';
import { BeltRoad } from './components/BeltRoad';
import { TipSection } from './components/TipSection';
import { TechniqueViewer } from './components/TechniqueViewer';

export default function App() {
  const [activeTip, setActiveTip] = useState<string | null>(null);
  const [selectedTechnique, setSelectedTechnique] = useState<Technique | null>(null);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  function handleSelectTip(id: string) {
    setActiveTip(id);
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <header className="bg-red-700 text-white px-4 py-3 flex items-center gap-3 shadow-md flex-shrink-0">
        <span className="text-3xl">🥋</span>
        <div>
          <h1 className="font-bold text-xl leading-tight m-0">Judo Leren</h1>
          <p className="text-red-200 text-xs m-0">JBN – Wit naar Geel</p>
        </div>
      </header>

      <div className="sticky top-0 z-10 flex-shrink-0">
        <BeltRoad activeTip={activeTip} onSelectTip={handleSelectTip} />
      </div>

      <div className="px-4 py-2 bg-white border-b border-gray-200 flex gap-4 text-xs text-gray-500 flex-shrink-0">
        <span><span className="text-red-500 font-bold">●</span> Rood = Tori (jij)</span>
        <span><span className="text-blue-500 font-bold">●</span> Blauw = Uke (partner)</span>
        <span className="ml-auto italic">Tik een kaart aan om te oefenen</span>
      </div>

      <main className="flex-1 overflow-y-auto">
        {BELT_TIPS.map(tip => (
          <TipSection
            key={tip.id}
            tip={tip}
            sectionRef={(el) => { sectionRefs.current[tip.id] = el; }}
            onSelectTechnique={setSelectedTechnique}
          />
        ))}
        <div className="h-8" />
      </main>

      {selectedTechnique && (
        <TechniqueViewer
          technique={selectedTechnique}
          onClose={() => setSelectedTechnique(null)}
        />
      )}
    </div>
  );
}
