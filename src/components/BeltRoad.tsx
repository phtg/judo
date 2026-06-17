import { BELT_TIPS } from '../data/curriculum';

interface Props {
  activeTip: string | null;
  onSelectTip: (id: string) => void;
}

export function BeltRoad({ activeTip, onSelectTip }: Props) {
  return (
    <div className="flex items-center justify-center gap-2 px-4 py-3 bg-white shadow-sm overflow-x-auto">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 border-2 border-gray-300 flex items-center justify-center text-xs font-bold text-gray-500">
        W
      </div>

      {BELT_TIPS.map((tip) => (
        <div key={tip.id} className="flex items-center gap-2 flex-shrink-0">
          <div className="w-6 h-1 bg-gray-300 rounded" />
          <button
            onClick={() => onSelectTip(tip.id)}
            className={`w-10 h-10 rounded-full border-4 ${tip.color} ${tip.borderColor} transition-transform active:scale-95 shadow
              ${activeTip === tip.id ? 'scale-110 ring-2 ring-offset-2 ring-gray-400' : ''}`}
            title={tip.label}
          />
        </div>
      ))}

      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="w-6 h-1 bg-gray-300 rounded" />
        <div className="w-12 h-12 rounded-full bg-yellow-400 border-4 border-yellow-500 flex items-center justify-center shadow text-xl">
          🥋
        </div>
      </div>
    </div>
  );
}
