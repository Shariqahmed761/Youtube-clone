"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, Pause, Volume2, Settings, Maximize } from "lucide-react";

export default function VideoPlayer({
  thumbnail,
  title,
}: {
  thumbnail: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className="group relative aspect-video w-full overflow-hidden bg-black sm:rounded-xl"
      onClick={() => setPlaying((p) => !p)}
    >
      <Image
        src={thumbnail}
        alt={title}
        fill
        sizes="100vw"
        priority
        className={`object-cover transition-opacity ${
          playing ? "opacity-60" : "opacity-100"
        }`}
      />
      <button
        aria-label={playing ? "Pause" : "Play"}
        className="absolute inset-0 flex items-center justify-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/50 text-white transition-transform group-hover:scale-105 sm:h-16 sm:w-16">
          {playing ? (
            <Pause size={28} fill="white" />
          ) : (
            <Play size={28} fill="white" className="ml-1" />
          )}
        </span>
      </button>

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-black/70 to-transparent p-2 sm:p-3">
        <div className="h-1 w-full rounded-full bg-white/30">
          <div
            className="h-1 rounded-full bg-red-600"
            style={{ width: playing ? "37%" : "0%" }}
          />
        </div>
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <button
              aria-label={playing ? "Pause" : "Play"}
              onClick={(e) => {
                e.stopPropagation();
                setPlaying((p) => !p);
              }}
            >
              {playing ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <Volume2 size={20} className="hidden sm:block" />
            <span className="text-xs sm:text-sm">
              {playing ? "3:42" : "0:00"} / 12:04
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Settings size={18} className="hidden sm:block" />
            <Maximize size={18} />
          </div>
        </div>
      </div>
    </div>
  );
}
