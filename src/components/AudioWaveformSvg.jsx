import React from 'react';

export default function AudioWaveformSvg({ bars = [], playing = false, resolved = false }) {
  const activeColor = resolved ? '#94A3B8' : playing ? '#D97706' : '#059669';

  return (
    <div className="flex items-center gap-1 h-9 px-2 bg-slate-50 rounded-lg border border-slate-200/80">
      {bars.map((heightPct, idx) => (
        <div
          key={idx}
          className={`w-1.5 rounded-full transition-all duration-200 ${
            playing ? 'animate-wave-bar' : ''
          }`}
          style={{
            height: `${Math.max(22, heightPct)}%`,
            backgroundColor: activeColor,
            animationDelay: playing ? `${idx * 65}ms` : '0ms',
          }}
        />
      ))}
    </div>
  );
}
