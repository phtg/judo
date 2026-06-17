import { useState, useEffect, useRef, useCallback } from 'react';
import type { Technique } from '../data/techniques/types';

interface Props {
  technique: Technique;
  onClose: () => void;
}

const SPEEDS = [0.5, 1, 1.5, 2];
const BASE_MS = 1400;

export function TechniqueViewer({ technique, onClose }: Props) {
  const [frameIdx, setFrameIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const touchStartX = useRef<number | null>(null);

  const total = technique.frames.length;
  const frame = technique.frames[frameIdx];
  const Frame = frame.Component;

  const goNext = useCallback(() => setFrameIdx(i => (i + 1) % total), [total]);
  const goPrev = useCallback(() => setFrameIdx(i => (i - 1 + total) % total), [total]);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(goNext, BASE_MS / speed);
    return () => clearInterval(id);
  }, [playing, speed, goNext]);

  // Reset on technique change
  useEffect(() => {
    setFrameIdx(0);
    setPlaying(false);
  }, [technique.id]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) {
      dx < 0 ? goNext() : goPrev();
      setPlaying(false);
    }
    touchStartX.current = null;
  };

  return (
    <div className="fixed inset-0 bg-gray-900 z-50 flex flex-col">
      {/* Header */}
      <div className="bg-gray-800 px-4 py-3 flex items-center gap-3 flex-shrink-0">
        <button
          onClick={onClose}
          className="text-white text-2xl w-10 h-10 flex items-center justify-center rounded-full active:bg-gray-700"
        >
          ←
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-white font-bold text-lg leading-tight truncate">{technique.nameJp}</p>
          <p className="text-gray-400 text-sm truncate">{technique.nameDutch}</p>
        </div>
        <div className="flex gap-1 flex-shrink-0">
          {SPEEDS.map(s => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`px-2 py-1 rounded text-sm font-mono transition-colors
                ${speed === s ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-300 active:bg-gray-600'}`}
            >
              {s}×
            </button>
          ))}
        </div>
      </div>

      {/* SVG frame area */}
      <div
        className="flex-1 flex flex-col items-center justify-center select-none px-4"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="bg-white rounded-3xl shadow-2xl overflow-hidden w-full"
          style={{ maxWidth: 380, aspectRatio: '3/4' }}
        >
          <Frame />
        </div>
        <div className="mt-5 text-center max-w-sm">
          <p className="text-yellow-400 font-bold text-xl">{frame.label}</p>
          <p className="text-gray-300 text-base mt-2 leading-relaxed">{frame.description}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-gray-800 px-6 py-5 flex-shrink-0">
        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mb-5">
          {technique.frames.map((_, i) => (
            <button
              key={i}
              onClick={() => { setFrameIdx(i); setPlaying(false); }}
              className={`rounded-full transition-all ${
                i === frameIdx ? 'w-6 h-3 bg-yellow-400' : 'w-3 h-3 bg-gray-600 active:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Prev / Play / Next */}
        <div className="flex items-center justify-center gap-5">
          <button
            onClick={() => { goPrev(); setPlaying(false); }}
            className="w-14 h-14 rounded-full bg-gray-700 text-white text-2xl flex items-center justify-center active:bg-gray-600 transition-colors"
          >
            ◀
          </button>
          <button
            onClick={() => setPlaying(p => !p)}
            className="w-20 h-20 rounded-full bg-yellow-400 text-gray-900 text-3xl flex items-center justify-center active:bg-yellow-300 transition-colors shadow-lg"
          >
            {playing ? '⏸' : '▶'}
          </button>
          <button
            onClick={() => { goNext(); setPlaying(false); }}
            className="w-14 h-14 rounded-full bg-gray-700 text-white text-2xl flex items-center justify-center active:bg-gray-600 transition-colors"
          >
            ▶
          </button>
        </div>

        <p className="text-center text-gray-600 text-xs mt-4">
          Veeg links/rechts of gebruik de pijltjes om door de stappen te gaan
        </p>
      </div>
    </div>
  );
}
