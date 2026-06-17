import type { Technique } from '../data/techniques/types';

const CATEGORY_EMOJI: Record<string, string> = {
  ukemi:      '🤸',
  tachi_waza: '🥋',
  ne_waza:    '🔵',
};

const CATEGORY_LABEL: Record<string, string> = {
  ukemi:      'Valbreking',
  tachi_waza: 'Staandwerk',
  ne_waza:    'Grondwerk',
};

interface Props {
  technique: Technique;
  tipColor: string;
  onClick: () => void;
}

export function TechniqueCard({ technique, tipColor, onClick }: Props) {
  const FirstFrame = technique.frames[0]?.Component;
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col active:scale-95 transition-transform w-full text-left"
    >
      <div className="bg-gray-50 flex items-center justify-center" style={{ height: 140 }}>
        {FirstFrame ? (
          <div style={{ width: 140, height: 140 }}>
            <FirstFrame />
          </div>
        ) : (
          <span className="text-5xl">{CATEGORY_EMOJI[technique.category]}</span>
        )}
      </div>
      <div className={`h-1.5 ${tipColor}`} />
      <div className="p-3">
        <div className="flex items-center gap-1.5 mb-1">
          <span className="text-lg">{CATEGORY_EMOJI[technique.category]}</span>
          <span className="text-xs text-gray-500 font-medium">{CATEGORY_LABEL[technique.category]}</span>
        </div>
        <p className="font-bold text-gray-800 text-base leading-tight">{technique.nameJp}</p>
        <p className="text-sm text-gray-500 mt-0.5">{technique.nameDutch}</p>
      </div>
    </button>
  );
}
