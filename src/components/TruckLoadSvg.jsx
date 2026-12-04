import React from 'react';
import { toBengaliNumber } from '../utils/formatters';

export default function TruckLoadSvg({ buyerA, buyerB, capacity = 100 }) {
  const buyerAPct = Math.round((buyerA.sacks / capacity) * 100);
  const buyerBPct = buyerB ? Math.round((buyerB.sacks / capacity) * 100) : 0;
  const emptyPct = Math.max(0, 100 - buyerAPct - buyerBPct);

  return (
    <div className="w-full">
      <svg viewBox="0 0 640 165" className="w-full h-auto max-h-48" aria-label="শেয়ার্ড ট্রাক লোড ভিজ্যুয়ালাইজার">
        {/* Road */}
        <line x1="20" y1="145" x2="620" y2="145" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
        <line
          x1="40"
          y1="153"
          x2="600"
          y2="153"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeDasharray="14 10"
        />

        {/* Cargo Container Frame */}
        <rect
          x="24"
          y="20"
          width="450"
          height="102"
          rx="10"
          fill="#F8FAFC"
          stroke="#064E3B"
          strokeWidth="3"
        />

        {/* Buyer A Segment (80%) */}
        <rect
          x="28"
          y="24"
          width={(442 * buyerAPct) / 100}
          height="94"
          rx="6"
          fill="#2563EB"
          fillOpacity="0.88"
        />
        <text
          x={28 + (442 * buyerAPct) / 200}
          y="65"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="15"
          fontWeight="700"
        >
          Buyer A: {toBengaliNumber(buyerA.sacks)} বস্তা ({toBengaliNumber(buyerAPct)}%)
        </text>
        <text
          x={28 + (442 * buyerAPct) / 200}
          y="87"
          textAnchor="middle"
          fill="#DBEAFE"
          fontSize="12"
          fontWeight="500"
        >
          {buyerA.name} • {buyerA.destination}
        </text>

        {/* Buyer B Segment (20%) or Empty */}
        {buyerB ? (
          <>
            <rect
              x={28 + (442 * buyerAPct) / 100 + 2}
              y="24"
              width={(442 * buyerBPct) / 100 - 2}
              height="94"
              rx="6"
              fill="#059669"
            />
            <text
              x={28 + (442 * buyerAPct) / 100 + (442 * buyerBPct) / 200}
              y="66"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="13"
              fontWeight="700"
            >
              {toBengaliNumber(buyerBPct)}%
            </text>
            <text
              x={28 + (442 * buyerAPct) / 100 + (442 * buyerBPct) / 200}
              y="84"
              textAnchor="middle"
              fill="#D1FAE5"
              fontSize="11"
              fontWeight="600"
            >
              Buyer B
            </text>
          </>
        ) : (
          <>
            <rect
              x={28 + (442 * buyerAPct) / 100 + 2}
              y="24"
              width={(442 * emptyPct) / 100 - 2}
              height="94"
              rx="6"
              fill="#FEF3C7"
              stroke="#D97706"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <text
              x={28 + (442 * buyerAPct) / 100 + (442 * emptyPct) / 200}
              y="66"
              textAnchor="middle"
              fill="#B45309"
              fontSize="13"
              fontWeight="700"
            >
              {toBengaliNumber(emptyPct)}% খালি
            </text>
            <text
              x={28 + (442 * buyerAPct) / 100 + (442 * emptyPct) / 200}
              y="84"
              textAnchor="middle"
              fill="#92400E"
              fontSize="11"
              fontWeight="600"
            >
              ২০ বস্তা
            </text>
          </>
        )}

        {/* Truck Cabin */}
        <path
          d="M478 44 L558 44 L588 78 L588 122 L478 122 Z"
          fill="#064E3B"
          stroke="#064E3B"
          strokeWidth="2"
        />
        {/* Windshield */}
        <path d="M492 52 L550 52 L574 78 L492 78 Z" fill="#A7F3D0" />
        {/* Headlight */}
        <rect x="580" y="96" width="10" height="12" rx="2" fill="#F59E0B" />
        {/* Bumper */}
        <rect x="472" y="120" width="122" height="8" rx="3" fill="#1E293B" />

        {/* Wheels */}
        <circle cx="96" cy="130" r="18" fill="#1E293B" />
        <circle cx="96" cy="130" r="8" fill="#CBD5E1" />
        <circle cx="152" cy="130" r="18" fill="#1E293B" />
        <circle cx="152" cy="130" r="8" fill="#CBD5E1" />
        <circle cx="420" cy="130" r="18" fill="#1E293B" />
        <circle cx="420" cy="130" r="8" fill="#CBD5E1" />
        <circle cx="542" cy="130" r="18" fill="#1E293B" />
        <circle cx="542" cy="130" r="8" fill="#CBD5E1" />
      </svg>
    </div>
  );
}
