import { useState } from "react";

export default function SliderBar() {
  const [progress, setProgress] = useState(52); // 0 ~ 100

  return (
    <div className="relative flex h-5 w-full items-center group">
      <div className="relative h-2.5 w-full rounded-full bg-zinc-100 shadow-inner">
        <div
          className="h-full rounded-full bg-(--pink) transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />

        <div
          className="pointer-events-none absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-(--pink) bg-white shadow-sm transition-transform duration-150 group-hover:scale-125"
          style={{ left: `${progress}%` }}
        />
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={0.1}
        value={progress}
        onChange={(e) => setProgress(Number(e.target.value))}
        aria-label="Playback progress"
        className="absolute inset-0 size-full cursor-pointer opacity-0"
      />
    </div>
  );
}
