'use client';
import { ChevronsLeftRight } from 'lucide-react';
import { type CSSProperties, useState } from 'react';

interface CompareSliderProps {
  before: { src: string; label: string };
  after: { src: string; label: string };
  width: number;
  height: number;
  label: string;
}

const tagClass = 'absolute top-3 rounded-md bg-black/60 px-2 py-1 text-xs font-medium text-white';

// Two pictures from the same camera. Drag or use the arrow keys to move the split.
export function CompareSlider({ before, after, width, height, label }: CompareSliderProps) {
  const [split, setSplit] = useState(50);

  return (
    <div className="relative overflow-hidden select-none" style={{ '--split': `${split}%` } as CSSProperties}>
      <img src={before.src} alt="" width={width} height={height} fetchPriority="high" className="block h-auto w-full" />
      <img
        src={after.src}
        alt=""
        width={width}
        height={height}
        className="absolute inset-0 size-full [clip-path:inset(0_0_0_var(--split))]"
      />
      <span className={`${tagClass} start-3`}>{before.label}</span>
      <span className={`${tagClass} end-3`}>{after.label}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={split}
        aria-label={label}
        onChange={(e) => setSplit(e.target.valueAsNumber)}
        className="peer absolute inset-0 z-10 size-full cursor-ew-resize opacity-0"
      />
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-(--split) w-0.5 -translate-x-1/2 bg-white" />
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-(--split) grid size-10 -translate-1/2 place-items-center rounded-full bg-white text-black shadow-lg peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-white"
      >
        <ChevronsLeftRight className="size-5" />
      </span>
    </div>
  );
}
