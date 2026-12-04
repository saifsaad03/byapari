import React from 'react';

export default function QrCodeSvg({ seed = 'QR-BP-8801', color = '#064E3B', size = 104 }) {
  // Deterministic 9x9 matrix from seed string
  const hash = seed.split('').reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 7), 0);
  const cells = [];

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      // Keep 3x3 finder patterns in top-left, top-right, bottom-left
      const inTopLeft = r < 3 && c < 3;
      const inTopRight = r < 3 && c >= 6;
      const inBottomLeft = r >= 6 && c < 3;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      const bit = ((hash + r * 13 + c * 19 + r * c * 7) % 11) > 4;
      if (bit) {
        cells.push({ r, c });
      }
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 90 90"
      className="bg-white rounded-lg p-1.5 border border-slate-200 shrink-0"
      aria-label={`QR Code ${seed}`}
    >
      {/* Finder top-left */}
      <rect x="2" y="2" width="24" height="24" rx="3" fill="none" stroke={color} strokeWidth="3" />
      <rect x="8" y="8" width="12" height="12" rx="1.5" fill={color} />

      {/* Finder top-right */}
      <rect x="64" y="2" width="24" height="24" rx="3" fill="none" stroke={color} strokeWidth="3" />
      <rect x="70" y="8" width="12" height="12" rx="1.5" fill={color} />

      {/* Finder bottom-left */}
      <rect x="2" y="64" width="24" height="24" rx="3" fill="none" stroke={color} strokeWidth="3" />
      <rect x="8" y="70" width="12" height="12" rx="1.5" fill={color} />

      {/* Data modules */}
      {cells.map(({ r, c }, idx) => (
        <rect
          key={idx}
          x={c * 9 + 4}
          y={r * 9 + 4}
          width="7"
          height="7"
          rx="1.2"
          fill={color}
        />
      ))}
    </svg>
  );
}
