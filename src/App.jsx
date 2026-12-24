import React, { useState, useEffect, useMemo, useRef } from 'react';

// ============================================================================
// SELF-CONTAINED INLINE SVG ICONS & LOGOS (React 18.2.0 Safe)
// ============================================================================
const IconBase = ({ className = 'w-4 h-4', children, ...rest }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    {...rest}
  >
    {children}
  </svg>
);

const Home = (p) => <IconBase {...p}><path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z" /></IconBase>;
const Gem = (p) => <IconBase {...p}><path d="M6 3h12l4 6-10 12L2 9l4-6z" /><path d="M2 9h20" /></IconBase>;
const BookOpen = (p) => <IconBase {...p}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></IconBase>;
const Shield = (p) => <IconBase {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></IconBase>;
const TrendingUp = (p) => <IconBase {...p}><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" /></IconBase>;
const Clock = (p) => <IconBase {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></IconBase>;
const Search = (p) => <IconBase {...p}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></IconBase>;
const ChevronDown = (p) => <IconBase {...p}><path d="m6 9 6 6 6-6" /></IconBase>;
const ChevronUp = (p) => <IconBase {...p}><path d="m18 15-6-6-6 6" /></IconBase>;
const ChevronLeft = (p) => <IconBase {...p}><path d="m15 18-6-6 6-6" /></IconBase>;
const Download = (p) => <IconBase {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" /><path d="M12 15V3" /></IconBase>;
const FileText = (p) => <IconBase {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M16 13H8M16 17H8M10 9H8" /></IconBase>;
const Copy = (p) => <IconBase {...p}><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></IconBase>;
const RotateCcw = (p) => <IconBase {...p}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></IconBase>;
const Plus = (p) => <IconBase {...p}><path d="M12 5v14M5 12h14" /></IconBase>;
const Trash2 = (p) => <IconBase {...p}><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" /></IconBase>;
const X = (p) => <IconBase {...p}><path d="M18 6 6 18M6 6l12 12" /></IconBase>;
const Zap = (p) => <IconBase {...p}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></IconBase>;
const Swords = (p) => <IconBase {...p}><path d="M14.5 17.5 3 6V3h3l11.5 11.5" /><path d="m13 19 6-6" /><path d="m16 16 4 4" /><path d="m19 21 2-2" /></IconBase>;
const Flame = (p) => <IconBase {...p}><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z" /></IconBase>;
const Lock = (p) => <IconBase {...p}><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></IconBase>;
const Check = (p) => <IconBase {...p}><path d="M20 6 9 17l-5-5" /></IconBase>;

function JoestarStarIcon({ className = 'w-5 h-5', color = '#c0395b' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M36 4 L40 24 L60 12 L45 31 L57 52 L35 42 L11 60 L25 34 L6 27 L27 25 Z"
        fill={color}
        stroke="#fef2f2"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StatOutCubeLogo({ accent = '#f5df18', secondary = '#c084fc', bg = '#0c0e12' }) {
  return (
    <svg viewBox="0 0 280 56" className="h-11 sm:h-12 w-auto overflow-visible" role="img" aria-label="STAT OUT Logo">
      <g>
        <text
          x="140"
          y="37"
          textAnchor="middle"
          fill="#e11d48"
          fontSize="34"
          fontWeight="900"
          letterSpacing="3.5"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          STAT&nbsp;&nbsp;OUT
        </text>
        {/* Horizontal slash slicing across midline */}
        <rect x="18" y="25.5" width="244" height="3.2" fill={bg} />
        <line x1="34" y1="45" x2="246" y2="45" stroke="#e11d48" strokeWidth="2.4" strokeLinecap="round" />
        {/* Piercing 4-point star emblem */}
        <path
          d="M140 2 L144.5 22.5 L168 27 L144.5 31.5 L140 52 L135.5 31.5 L112 27 L135.5 22.5 Z"
          fill={accent}
          stroke={bg}
          strokeWidth="1.2"
        />
        <path d="M140 19 L142.8 27 L140 35 L137.2 27 Z" fill={secondary} />
        {/* Small left spark star */}
        <path d="M40 28 L41.8 33 L47 34.5 L41.8 36 L40 41 L38.2 36 L33 34.5 L38.2 33 Z" fill={accent} />
      </g>
    </svg>
  );
}

// ============================================================================
// UNIQUE STAND TAROT PORTRAITS (Faces for Humanoid Stands, Objects for Bound)
// ============================================================================
function StandTarotIcon({ standKey, color = '#f5df18', className = 'w-7 h-7', x, y, width, height }) {
  const s = {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 36 36',
    fill: 'none',
    stroke: color,
    strokeWidth: '1.6',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    ...(x !== undefined ? { x } : {}),
    ...(y !== undefined ? { y } : {}),
    ...(width !== undefined ? { width } : {}),
    ...(height !== undefined ? { height } : {}),
    'aria-hidden': 'true'
  };

  switch (standKey) {
    // --- Humanoid / Physical Stands (Stylized Faces, Visors & Helmets) ---
    case 'starPlatinum':
    case 'starPlatinumTheWorld':
      return (
        <svg {...s}>
          {/* Spiky Hair & Headband */}
          <path d="M9 14l-2-5 5 2 3-5 3 4 4-4 1 5 5-2-2 5" fill={color} fillOpacity="0.2" />
          {/* Jawline / Face */}
          <path d="M10 14h16v6c0 5-3.6 9-8 10-4.4-1-8-5-8-10v-6z" fill="#0d0f14" />
          {/* Brow & Headband Star */}
          <path d="M10 14.5h16" strokeWidth="2.2" />
          <path d="M18 11.2l.8 2 2 .2-1.5 1.3.4 2-1.7-1-1.7 1 .4-2-1.5-1.3 2-.2.8-2z" fill={color} stroke="none" />
          {/* Fierce Eyes & Chin */}
          <path d="M12.5 19l3.2 1M23.5 19l-3.2 1" strokeWidth="1.8" />
          <path d="M15 24.5h6M18 20v3" strokeOpacity="0.7" />
          {standKey === 'starPlatinumTheWorld' && <circle cx="18" cy="18" r="16" strokeDasharray="3 3" strokeOpacity="0.55" />}
        </svg>
      );
    case 'theWorld':
    case 'theWorldAU':
      return (
        <svg {...s}>
          {/* Iconic Flat-Top Egyptian/Scuba Helmet */}
          <path d="M10 12h16l2 5v5c0 4-3 7-10 9-7-2-10-5-10-9v-5l2-5z" fill="#0d0f14" />
          <path d="M10 12L12 7h12l2 5" fill={color} fillOpacity="0.22" />
          {/* Side Air-Tubes / Ears */}
          <path d="M8 17H5v5h3M28 17h3v5h-3" strokeOpacity="0.8" />
          {/* Heart Crest on Forehead & Chin */}
          <path d="M18 11.5c-.8-.9-2.2-.4-2.2.8 0 1.2 2.2 2.4 2.2 2.4s2.2-1.2 2.2-2.4c0-1.2-1.4-1.7-2.2-.8z" fill={color} stroke="none" />
          <path d="M12 18.5h12M18 15v8" strokeOpacity="0.6" />
          <path d="M13 20l2.5 1M23 20l-2.5 1" stroke="#ffffff" strokeWidth="1.6" />
          {standKey === 'theWorldAU' && <path d="M6 9l24 18" strokeOpacity="0.35" strokeDasharray="2 3" />}
        </svg>
      );
    case 'crazyDiamond':
      return (
        <svg {...s}>
          {/* Helmet Crest & Heart Crown */}
          <path d="M11 13V8h14v5" fill={color} fillOpacity="0.18" />
          <path d="M18 6c-1.5-1.5-3.8-.5-3.8 1.5 0 2 3.8 4.2 3.8 4.2s3.8-2.2 3.8-4.2C21.8 5.5 19.5 4.5 18 6z" fill={color} />
          {/* Armored Face */}
          <path d="M10 13h16v7c0 5-3.5 9-8 10.5C13.5 29 10 25 10 20v-7z" fill="#0d0f14" />
          {/* Visor & Chin Heart */}
          <path d="M12.5 18.5h4M19.5 18.5h4" strokeWidth="1.9" />
          <path d="M18 22.5v3M15.5 26.5h5" strokeOpacity="0.7" />
        </svg>
      );
    case 'kingCrimson':
      return (
        <svg {...s}>
          {/* Head & Crosshatched Crown */}
          <path d="M10 12c0-4 3.6-7 8-7s8 3 8 7v9c0 5-3.6 9-8 10-4.4-1-8-5-8-10v-9z" fill="#0d0f14" />
          <path d="M10 12h16M14 5.5v6.5M18 5v7M22 5.5v6.5" strokeOpacity="0.65" />
          {/* Epitaph Face on Forehead */}
          <ellipse cx="18" cy="12" rx="3.4" ry="2" fill={color} fillOpacity="0.28" />
          <circle cx="17" cy="12" r="0.6" fill="#ffffff" stroke="none" />
          <circle cx="19" cy="12" r="0.6" fill="#ffffff" stroke="none" />
          {/* Angry Eyes & Scowl */}
          <path d="M12.5 19l3.5 1.5M23.5 19l-3.5 1.5" strokeWidth="1.9" />
          <path d="M14 25c1.5-1.4 6.5-1.4 8 0" strokeOpacity="0.85" />
        </svg>
      );
    case 'weatherReport':
      return (
        <svg {...s}>
          {/* Fluffy Cloud-Hair / Hat */}
          <path d="M9 15a5 5 0 0 1 2-9.5A6 6 0 0 1 24 6.5a5 5 0 0 1 3 8.5H9z" fill={color} fillOpacity="0.22" />
          {/* Face Mask */}
          <path d="M10.5 15h15v6c0 4.5-3.3 8.2-7.5 9.2-4.2-1-7.5-4.7-7.5-9.2v-6z" fill="#0d0f14" />
          {/* Glowing Eyes */}
          <path d="M13 19.5h3M20 19.5h3" stroke="#ffffff" strokeWidth="1.8" />
          {/* Vertical Face Seam & Chin Spike */}
          <path d="M18 15v14" strokeOpacity="0.45" strokeDasharray="2 2" />
          <path d="M15.5 25l2.5-1.5 2.5 1.5" strokeOpacity="0.7" />
        </svg>
      );
    case 'whiteAlbum':
      return (
        <svg {...s}>
          {/* Cryo-Suit Helmet with Cat-Like Ears */}
          <path d="M9 12l3-6 4 4h4l4-4 3 6v9c0 5-4 8.5-9 10-5-1.5-9-5-9-10v-9z" fill="#0d0f14" />
          <path d="M9 12l3-6 4 4h4l4-4 3 6" fill={color} fillOpacity="0.22" />
          {/* Swirled Eyeglass Visor */}
          <circle cx="14" cy="18.5" r="3" fill={color} fillOpacity="0.2" />
          <circle cx="22" cy="18.5" r="3" fill={color} fillOpacity="0.2" />
          <path d="M17 18.5h2M18 22.5v3" />
        </svg>
      );
    case 'theHand':
      return (
        <svg {...s}>
          {/* Visored Helmet with Blinkers */}
          <path d="M10 11h16v10c0 5-3.6 8.8-8 10-4.4-1.2-8-5-8-10V11z" fill="#0d0f14" />
          <path d="M8 11l2-5h16l2 5H8z" fill={color} fillOpacity="0.2" />
          {/* Wide White Visor Band */}
          <path d="M10 16h16v4H10z" fill={color} fillOpacity="0.16" />
          <path d="M13 18h3M20 18h3" stroke="#ffffff" strokeWidth="1.8" />
          {/* Chin Strap */}
          <path d="M15 24.5h6M18 11v5" strokeOpacity="0.6" />
        </svg>
      );
    case 'silverChariot':
      return (
        <svg {...s}>
          {/* Sleek Knight Helmet with Fin */}
          <path d="M18 3l2.5 5h-5L18 3z" fill={color} fillOpacity="0.25" />
          <path d="M10.5 13c0-4 3.4-7 7.5-7s7.5 3 7.5 7v8c0 4.5-3.4 8.5-7.5 10-4.1-1.5-7.5-5.5-7.5-10v-8z" fill="#0d0f14" />
          {/* Visor Slit */}
          <path d="M11 17h14M13.5 17v2.5M22.5 17v2.5" stroke="#ffffff" strokeWidth="1.6" />
          {/* Armored Chin Guard */}
          <path d="M14 23h8M18 20v9" strokeOpacity="0.65" />
        </svg>
      );
    case 'magiciansRed':
      return (
        <svg {...s}>
          {/* Bird Head Crest & Flame Feathers */}
          <path d="M12 12c0-4 3-7 6-7s6 3 6 7v4l4 3-6 2c-1 4-2.5 7-4 8-1.5-1-3-4-4-8l-6-2 4-3v-4z" fill="#0d0f14" />
          <path d="M12 12l6-7 6 7" fill={color} fillOpacity="0.22" />
          {/* Sharp Hawk Eyes & Beak */}
          <path d="M13 15l3 1.2M23 15l-3 1.2" stroke="#ffffff" strokeWidth="1.7" />
          <path d="M15.5 19l2.5 5 2.5-5-2.5-1.2-2.5 1.2z" fill={color} fillOpacity="0.35" />
        </svg>
      );
    case 'heavensDoor':
    case 'heavensDoorPrime':
      return (
        <svg {...s}>
          {/* Round Bowler/Top Hat */}
          <ellipse cx="18" cy="11.5" rx="11" ry="2.6" fill={color} fillOpacity="0.22" />
          <path d="M12 11.5V7c0-1.5 2.7-2.5 6-2.5s6 1 6 2.5v4.5" fill={color} fillOpacity="0.18" />
          {/* Gentle Smiling Face */}
          <path d="M11 13.5c0 8 3 14.5 7 15.5 4-1 7-7.5 7-15.5" fill="#0d0f14" />
          <circle cx="14.5" cy="18.5" r="1.1" fill="#ffffff" stroke="none" />
          <circle cx="21.5" cy="18.5" r="1.1" fill="#ffffff" stroke="none" />
          <path d="M15 23.5c1.5 1.6 4.5 1.6 6 0" strokeOpacity="0.85" />
          {standKey === 'heavensDoorPrime' && <circle cx="18" cy="3" r="1.6" fill={color} stroke="none" />}
        </svg>
      );
    case 'highwayStar':
      return (
        <svg {...s}>
          {/* Sleek Checkered Humanoid Head */}
          <path d="M11 11c0-4 3.1-6.5 7-6.5s7 2.5 7 6.5v10c0 5-3.1 8.5-7 9.5-3.9-1-7-4.5-7-9.5V11z" fill="#0d0f14" />
          <path d="M11 14h14M11 20h14M18 4.5v26" strokeOpacity="0.45" />
          <path d="M13 17h3M20 17h3" stroke="#ffffff" strokeWidth="1.7" />
        </svg>
      );
    case 'kiss':
      return (
        <svg {...s}>
          {/* Diamond Forehead & Lipstick Head */}
          <path d="M11 10l7-5 7 5v10c0 5-3 9-7 10.5-4-1.5-7-5.5-7-10.5V10z" fill="#0d0f14" />
          <path d="M18 7.5l2.5 3-2.5 3-2.5-3 2.5-3z" fill={color} fillOpacity="0.3" />
          <path d="M13 17.5h3M20 17.5h3" stroke="#ffffff" strokeWidth="1.6" />
          <path d="M14.5 23.5c1.2-.8 2.4-.8 3.5 0 1.1-.8 2.3-.8 3.5 0-1.2 1.8-2.3 2.2-3.5 2.2s-2.3-.4-3.5-2.2z" fill={color} fillOpacity="0.3" />
        </svg>
      );
    case 'death13':
      return (
        <svg {...s}>
          {/* Jester / Reaper Hooded Mask */}
          <path d="M8 10c4-4 16-4 20 0l-3 5v8c0 4-3 7-7 8-4-1-7-4-7-8v-8l-3-5z" fill="#0d0f14" />
          <path d="M18 4l-3 6h6l-3-6z" fill={color} fillOpacity="0.22" />
          <circle cx="14.5" cy="18" r="2" fill={color} fillOpacity="0.25" />
          <circle cx="21.5" cy="18" r="2" fill={color} fillOpacity="0.25" />
          <path d="M14 24.5h8M16 23v3M20 23v3" strokeOpacity="0.8" />
        </svg>
      );
    case 'theGratefulDead':
      return (
        <svg {...s}>
          {/* Eyeless Veined Torso-Head */}
          <path d="M11 11c0-3.5 3-6 7-6s7 2.5 7 6v9c0 4.5-3 8.5-7 9.5-4-1-7-5-7-9.5v-9z" fill="#0d0f14" />
          <path d="M12.5 14.5h11M18 11v12" strokeOpacity="0.55" />
          <circle cx="14.5" cy="17.5" r="1.4" fill={color} stroke="none" />
          <circle cx="21.5" cy="17.5" r="1.4" fill={color} stroke="none" />
          <path d="M14 23.5c1.5-1 6.5-1 8 0" />
        </svg>
      );
    case 'walkingHeart':
      return (
        <svg {...s}>
          <path d="M12 10h12v11c0 4.5-2.8 8-6 9-3.2-1-6-4.5-6-9V10z" fill="#0d0f14" />
          <path d="M18 5l2.5 4h-5L18 5z" fill={color} fillOpacity="0.25" />
          <path d="M14 16.5h2.5M19.5 16.5H22" stroke="#ffffff" strokeWidth="1.6" />
          <path d="M14.5 22.5h7" strokeOpacity="0.65" />
        </svg>
      );
    case 'cinderella':
      return (
        <svg {...s}>
          {/* Porcelain Mask Face */}
          <path d="M11 10c0-3.5 3.1-6 7-6s7 2.5 7 6v10c0 5-3.1 9-7 10.5-3.9-1.5-7-5.5-7-10.5V10z" fill="#0d0f14" />
          <path d="M11 12h14" strokeOpacity="0.5" />
          <path d="M13.5 16.5h3M19.5 16.5h3" stroke="#ffffff" strokeWidth="1.5" />
          <path d="M15.5 23c1.2 1.2 3.8 1.2 5 0" strokeOpacity="0.85" />
        </svg>
      );
    case 'heyYa':
      return (
        <svg {...s}>
          {/* Cheerful Little Head */}
          <circle cx="18" cy="18" r="10" fill="#0d0f14" />
          <path d="M12 11l3-4 3 3 3-3 3 4" fill={color} fillOpacity="0.22" />
          <circle cx="14.5" cy="17" r="1.4" fill="#ffffff" stroke="none" />
          <circle cx="21.5" cy="17" r="1.4" fill="#ffffff" stroke="none" />
          <path d="M13 21.5c1.8 3 8.2 3 10 0" stroke={color} strokeWidth="1.8" />
        </svg>
      );
    case 'cheapTrick':
      return (
        <svg {...s}>
          <path d="M11 12c0-4 3.1-6.5 7-6.5s7 2.5 7 6.5v8c0 4.5-3.1 8-7 9-3.9-1-7-4.5-7-9v-8z" fill="#0d0f14" />
          <path d="M13.5 16l3 2.5M22.5 16l-3 2.5" strokeWidth="1.8" />
          <path d="M13 23.5c2 1.5 8 1.5 10 0" strokeOpacity="0.85" />
        </svg>
      );

    // --- Bound / Object / Colony / Tool Stands (Actual Items) ---
    case 'emperor':
      return (
        <svg {...s}>
          <path d="M6 13h22v6H15l-2.5 11H8l2.5-11H6v-6z" fill={color} fillOpacity="0.2" />
          <path d="M28 16h4M13 19l2 4h3.5" />
          <circle cx="10" cy="16" r="1" fill="#ffffff" stroke="none" />
        </svg>
      );
    case 'gloryDays':
      return (
        <svg {...s}>
          <rect x="6" y="13" width="24" height="8" rx="2" fill={color} fillOpacity="0.2" />
          <path d="M11 21v8H8l1.5-8M26 17h4M14 13v-3h4v3" />
        </svg>
      );
    case 'mandom':
      return (
        <svg {...s}>
          {/* Classic Wristwatch / Rewind Dial */}
          <rect x="14" y="4" width="8" height="4" rx="1" fill={color} fillOpacity="0.2" />
          <rect x="14" y="28" width="8" height="4" rx="1" fill={color} fillOpacity="0.2" />
          <circle cx="18" cy="18" r="10.5" fill="#0d0f14" />
          <circle cx="18" cy="18" r="8.5" strokeOpacity="0.4" strokeDasharray="2 2" />
          <path d="M18 11v7l4.5 3" stroke="#ffffff" strokeWidth="1.7" />
        </svg>
      );
    case 'theLock':
      return (
        <svg {...s}>
          <path d="M12 15V10a6 6 0 0 1 12 0v5" strokeWidth="2.2" />
          <rect x="7" y="15" width="22" height="16" rx="3" fill={color} fillOpacity="0.22" />
          <circle cx="18" cy="22" r="2.2" fill="#0d0f14" stroke={color} />
          <path d="M18 24.2v3.5" stroke="#0d0f14" strokeWidth="2" />
        </svg>
      );
    case 'mrPresident':
      return (
        <svg {...s}>
          {/* Coco Jumbo Turtle Shell w/ Key */}
          <path d="M7 22c0-6 4.8-11 11-11s11 5 11 11H7z" fill={color} fillOpacity="0.2" />
          <path d="M13 22l5-6 5 6M5 25h26" />
          <circle cx="18" cy="8" r="2.2" fill={color} fillOpacity="0.35" />
          <path d="M18 10.2v2" />
        </svg>
      );
    case 'badCompany':
      return (
        <svg {...s}>
          {/* Attack Helicopter Silhouette */}
          <path d="M5 19l8-4h11l7 4-4 3.5H9L5 19z" fill={color} fillOpacity="0.2" />
          <path d="M14 15v-4.5h9V15M5 12h6M18.5 7v3.5M12 26h12" />
        </svg>
      );
    case 'harvest':
      return (
        <svg {...s}>
          {/* Little Harvest Unit */}
          <circle cx="18" cy="14" r="6" fill="#0d0f14" />
          <path d="M15 13h2M19 13h2M16 17h4" stroke="#ffffff" strokeWidth="1.4" />
          <path d="M18 20v8M12 25l6-5 6 5M12 10l-4-3M24 10l4-3" />
        </svg>
      );
    case 'sixPistols':
      return (
        <svg {...s}>
          {/* Revolver Cylinder */}
          <circle cx="18" cy="18" r="11.5" fill={color} fillOpacity="0.16" />
          <circle cx="18" cy="10.5" r="2.2" fill="#0d0f14" stroke={color} />
          <circle cx="24.5" cy="14.2" r="2.2" fill="#0d0f14" stroke={color} />
          <circle cx="24.5" cy="21.8" r="2.2" fill="#0d0f14" stroke={color} />
          <circle cx="18" cy="25.5" r="2.2" fill="#0d0f14" stroke={color} />
          <circle cx="11.5" cy="21.8" r="2.2" fill="#0d0f14" stroke={color} />
          <circle cx="11.5" cy="14.2" r="2.2" fill="#0d0f14" stroke={color} />
          <circle cx="18" cy="18" r="1.5" fill={color} stroke="none" />
        </svg>
      );
    case 'manhattanTransfer':
      return (
        <svg {...s}>
          {/* Floating Radar Disc */}
          <ellipse cx="18" cy="18" rx="13" ry="5" fill={color} fillOpacity="0.16" />
          <circle cx="18" cy="18" r="4" fill="#0d0f14" stroke={color} />
          <path d="M18 6v24M5 18h26" strokeOpacity="0.45" />
        </svg>
      );
    case 'beachBoy':
      return (
        <svg {...s}>
          <path d="M18 5v18a5.5 5.5 0 0 1-11 0" strokeWidth="2" />
          <path d="M7 23l3.5-2.5M18 10l5-2.5" />
          <circle cx="18" cy="5" r="2" fill={color} stroke="none" />
        </svg>
      );
    case 'superFly':
      return (
        <svg {...s}>
          <path d="M18 4L8 31M18 4l10 27M11 21h14M14 13h8M8 29l19-8M28 29L9 21" />
        </svg>
      );
    case 'rollingStones':
      return (
        <svg {...s}>
          <circle cx="18" cy="18" r="11.5" fill={color} fillOpacity="0.2" />
          <path d="M12 13l4.5 3.5-3.5 7M24 16l-5.5 4.5 3.5 5.5" strokeOpacity="0.8" />
        </svg>
      );
    case 'tubularBells':
    case 'twoHundredBalloons':
      return (
        <svg {...s}>
          <ellipse cx="18" cy="14" rx="8" ry="9" fill={color} fillOpacity="0.22" />
          <path d="M18 23v8M14.5 23l3.5 2.5 3.5-2.5" />
          <path d="M13.5 11.5c1-2.2 2.8-3.2 4.5-3.2" stroke="#ffffff" strokeOpacity="0.7" />
        </svg>
      );
    case 'novemberRain':
      return (
        <svg {...s}>
          <path d="M6 12h24l-5 4H11l-5-4z" fill={color} fillOpacity="0.2" />
          <path d="M10 19v10M15 18v12M21 18v12M26 19v10" />
        </svg>
      );
    case 'catchTheRainbow':
      return (
        <svg {...s}>
          <path d="M6 19a12 12 0 0 1 24 0" strokeOpacity="0.95" />
          <path d="M10 19a8 8 0 0 1 16 0" strokeOpacity="0.65" />
          <path d="M12 23v5M18 22v7M24 23v5" />
        </svg>
      );
    case 'hermitPurple':
      return (
        <svg {...s}>
          <path d="M6 28c5-2.5 7-9 12-9s5-9 12-11" strokeWidth="2.2" />
          <path d="M11 16l-3.5-2.5M17 22l3.5 3.5M23 12l2.5-4.5M15 19l-2.5 4.5" />
        </svg>
      );
    case 'theSun':
      return (
        <svg {...s}>
          <circle cx="18" cy="18" r="7" fill={color} fillOpacity="0.28" />
          <path d="M18 3v5M18 28v5M3 18h5M28 18h5M7.4 7.4l3.5 3.5M25.1 25.1l3.5 3.5M28.6 7.4l-3.5 3.5M10.9 25.1l-3.5 3.5" />
        </svg>
      );
    case 'dollyDagger':
      return (
        <svg {...s}>
          <path d="M8 28L26 10" strokeWidth="2" />
          <path d="M26 10l-2.5 7-4.5-4.5 7-2.5z" fill={color} fillOpacity="0.3" />
          <path d="M10 19l7 7" />
        </svg>
      );
    case 'westEndGirl':
      return (
        <svg {...s}>
          <rect x="7" y="13" width="22" height="16" rx="2.5" fill={color} fillOpacity="0.2" />
          <path d="M13 13V9.5a5 5 0 0 1 10 0V13M7 20h22" />
        </svg>
      );
    case 'burningDownTheHouse':
      return (
        <svg {...s}>
          <path d="M6 17l12-10 12 10" />
          <path d="M9 16v13h18V16" fill={color} fillOpacity="0.16" />
          <path d="M18 26c2.2-2.2 3.2-5 1-8-1 1.6-2.8 2.2-2.8 4.8 0 1.6.9 2.6 1.8 3.2z" fill={color} fillOpacity="0.55" />
        </svg>
      );
    case 'beyondTheSea':
      return (
        <svg {...s}>
          <path d="M9 17a9 9 0 0 1 18 0H9z" fill={color} fillOpacity="0.22" />
          <path d="M11 17c0 4.5 2 7 0 12M15.5 17c0 5.5-1 8 1 12.5M20.5 17c0 4.5 2 8 0 12.5M25 17c0 4.5-1 7 1 12" />
        </svg>
      );
    case 'kraftWork':
      return (
        <svg {...s}>
          <path d="M11 11c0-3.5 3.1-6 7-6s7 2.5 7 6v10c0 4.5-3.1 8-7 9.5-3.9-1.5-7-5-7-9.5V11z" fill="#0d0f14" />
          <path d="M11 15h14M18 5v25" strokeOpacity="0.45" />
          <path d="M13 18h3M20 18h3" stroke="#ffffff" strokeWidth="1.6" />
        </svg>
      );
    case 'underWorld':
      return (
        <svg {...s}>
          <path d="M5 20l11-2 7-10 3.5 1-3.5 9 9 2-1 3.5-9-1-6 8-3.5-1 3.5-7-11-1v-1.5z" fill={color} fillOpacity="0.2" />
        </svg>
      );
    case 'strengthStand':
      return (
        <svg {...s}>
          <circle cx="18" cy="8" r="3" fill={color} fillOpacity="0.2" />
          <path d="M18 11v17M11 16h14M7.5 22.5c0 4.5 4.5 7 10.5 7s10.5-2.5 10.5-7" strokeWidth="2" />
        </svg>
      );
    case 'bigMouthStrikesAgain':
      return (
        <svg {...s}>
          <path d="M5 18c3.5-7 22.5-7 26 0-3.5 7-22.5 7-26 0z" fill={color} fillOpacity="0.2" />
          <path d="M9.5 16.5v3M14 15.5v5M18 15v6M22 15.5v5M26.5 16.5v3" />
        </svg>
      );
    case 'towerOfGray':
      return (
        <svg {...s}>
          <ellipse cx="18" cy="18" rx="7" ry="10" fill={color} fillOpacity="0.2" />
          <path d="M18 8V3M11.5 13.5L6 10M24.5 13.5L30 10M11.5 22.5L6 26M24.5 22.5L30 26" />
        </svg>
      );
    case 'yellowTemperance':
      return (
        <svg {...s}>
          <path d="M9 16c0-6 4.5-9 9-9s9 3 9 9c0 3.5-2.2 4.5-2.2 9 0 3.2-2.2 4.2-4.5 4.2s-2.3-3.2-4.5-3.2-2.3 3.2-4.5 3.2-4.5-2.2-4.5-5.5c0-3.2 2.2-4.5 2.2-7.7z" fill={color} fillOpacity="0.24" />
        </svg>
      );
    case 'smoothOperators':
      return (
        <svg {...s}>
          <rect x="7" y="9" width="10" height="10" rx="2.5" fill={color} fillOpacity="0.2" />
          <rect x="19" y="17" width="10" height="10" rx="2.5" fill={color} fillOpacity="0.2" />
          <path d="M17 14h6.5M12.5 22h6.5" strokeDasharray="2 2" />
        </svg>
      );
    case 'lyinEyes':
      return (
        <svg {...s}>
          <path d="M4 18s5.5-8 14-8 14 8 14 8-5.5 8-14 8S4 18 4 18z" fill={color} fillOpacity="0.18" />
          <circle cx="18" cy="18" r="4" fill="#0d0f14" stroke={color} />
          <circle cx="18" cy="18" r="1.4" fill={color} stroke="none" />
        </svg>
      );
    default:
      return (
        <svg {...s}>
          <circle cx="18" cy="18" r="11" fill="#0d0f14" />
          <path d="M13 16.5h3M20 16.5h3" stroke="#ffffff" strokeWidth="1.6" />
          <path d="M14.5 23h7" strokeOpacity="0.6" />
        </svg>
      );
  }
}

// ============================================================================
// CONSTANTS, THEME PRESETS & DATABASES
// ============================================================================
const STAT_SOFT_CAP = 226;
const STORAGE_KEY = 'stat_out_saved_builds_v1';
const THEME_STORAGE_KEY = 'stat_out_theme_preset_v1';
const ROMAN_NUMERALS = [
  'I','II','III','IV','V','VI','VII','VIII','IX','X',
  'XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX',
  'XXI','XXII','XXIII','XXIV','XXV','XXVI','XXVII','XXVIII','XXIX','XXX',
  'XXXI','XXXII','XXXIII','XXXIV','XXXV','XXXVI','XXXVII','XXXVIII','XXXIX','XL',
  'XLI','XLII','XLIII','XLIV','XLV','XLVI','XLVII','XLVIII','XLIX','L',
  'LI','LII','LIII','LIV','LV','LVI','LVII','LVIII','LIX','LX'
];

const JOJO_COLOR_PRESETS = {
  part1: {
    id: 'part1',
    shortLabel: 'Part 1: Phantom',
    label: 'Part 1: Phantom Blood',
    accent: '#38bdf8',
    secondary: '#d4af37',
    bgCanvas: '#0b1018',
    bgSidebar: '#080c12',
    bgSurface: '#111824',
    bgCardEnd: '#090d14',
    border: '#1d283a'
  },
  part2: {
    id: 'part2',
    shortLabel: 'Part 2: Battle',
    label: 'Part 2: Battle Tendency',
    accent: '#34d399',
    secondary: '#f43f5e',
    bgCanvas: '#0c1210',
    bgSidebar: '#080d0b',
    bgSurface: '#121b17',
    bgCardEnd: '#090e0c',
    border: '#1d2d26'
  },
  part3: {
    id: 'part3',
    shortLabel: 'Part 3: Stardust',
    label: 'Part 3: Stardust Crusaders',
    accent: '#f5df18',
    secondary: '#c084fc',
    bgCanvas: '#101216',
    bgSidebar: '#0c0e12',
    bgSurface: '#15181e',
    bgCardEnd: '#090b0f',
    border: '#1e222b'
  },
  part4: {
    id: 'part4',
    shortLabel: 'Part 4: Diamond',
    label: 'Part 4: Diamond Is Unbreakable',
    accent: '#ff7eb6',
    secondary: '#38bdf8',
    bgCanvas: '#121018',
    bgSidebar: '#0d0b12',
    bgSurface: '#191522',
    bgCardEnd: '#0b090f',
    border: '#282136'
  },
  part5: {
    id: 'part5',
    shortLabel: 'Part 5: Golden',
    label: 'Part 5: Golden Wind',
    accent: '#fbbf24',
    secondary: '#fb7185',
    bgCanvas: '#14110f',
    bgSidebar: '#0e0c0a',
    bgSurface: '#1c1814',
    bgCardEnd: '#0c0a08',
    border: '#2e261f'
  }
};

const VIEW_SUBTITLES = {
  home: 'Database — stat points, the 226 soft cap and Stand ability scaling',
  builder: 'Stat Builder — allocate level SP, accessory bonuses and move estimates',
  library: 'Stand Library — PvP & PvE tier list with auto-solved templates',
  accessories: 'Database — accessories, their stats and their sources',
  telemetry: 'Breakpoints & Saves — 226 soft cap checks, Discord export & browser slots',
  guides: 'Guides & Updates — Update 2.0 raids, accessories, gardening & bound rules'
};

const ACCESSORY_PRESETS = {
  balancedHybrid: { label: 'Balanced (+15/+15/+20)', hp: 15, str: 15, abi: 20, dioMult: false },
  weatherSet: { label: 'Weather (+15/+10/+25)', hp: 15, str: 10, abi: 25, dioMult: false },
  dioPost20: { label: 'DIO Set (+10/+15/+50)', hp: 10, str: 15, abi: 50, dioMult: false },
  tankBruiser: { label: 'Tank (+30/+15/+10)', hp: 30, str: 15, abi: 10, dioMult: false }
};

const ACCESSORY_SETS = [
  { id: 'darby', pairLabel: "D'Arby's Jacket + D'Arby's Pants", pieces: ['darbys-jacket', 'darbys-pants'], bonusText: '+10% Money earned', hp: 0, str: 0, abi: 0 },
  { id: 'dio', pairLabel: "DIO's Jacket + DIO's Pants", pieces: ['dios-jacket', 'dios-pants'], bonusText: '+20 Ability', hp: 0, str: 0, abi: 20 },
  { id: 'enrico', pairLabel: "Enrico's Jacket + Enrico's Pants", pieces: ['enricos-jacket', 'enricos-pants'], bonusText: '+15% Walkspeed', hp: 0, str: 0, abi: 0 },
  { id: 'jotaro', pairLabel: "Jotaro's Jacket + Jotaro's Pants", pieces: ['jotaros-jacket', 'jotaros-pants'], bonusText: '+15 Ability, more Rage Finish damage, +10% EX Gain and +1 second of Time Stop', hp: 0, str: 0, abi: 15 },
  { id: 'ningbo', pairLabel: "Ningbo's Jacket + Ningbo's Pants", pieces: ['ningbos-jacket', 'ningbos-pants'], bonusText: '+15% Fire resistance', hp: 0, str: 0, abi: 0 },
  { id: 'rohan', pairLabel: "Rohan's Jacket + Rohan's Pants", pieces: ['rohans-jacket', 'rohans-pants'], bonusText: '+10 Ability and +5% Money earned', hp: 0, str: 0, abi: 10 },
  { id: 'swat', pairLabel: 'SWAT Jacket + SWAT Pants', pieces: ['swat-jacket', 'swat-pants'], bonusText: '+5% Damage Resistance', hp: 0, str: 0, abi: 0 },
  { id: 'shigechi', pairLabel: "Shigechi's Jacket + Shigechi's Pants", pieces: ['shigechis-jacket', 'shigechis-pants'], bonusText: '+10% Money earned', hp: 0, str: 0, abi: 0 }
];

const ACCESSORY_DATABASE = [
  { id: 'angelos-eye', name: "Angelo's Eye", category: 'Hat / Head', abi: 10, str: 5, hp: 0, whileEquipped: '+10 Ability · +5 Strength · +3% Damage resistance', setBonusText: 'None', source: 'Number One' },
  { id: 'blackmores-jacket', name: "Blackmore's Jacket", category: 'Jacket', abi: 2, str: 2, hp: 4, whileEquipped: '+2 Ability · +2 Damage · +4 Health', setBonusText: 'None', source: 'Not published' },
  { id: 'blackmores-mask', name: "Blackmore's Mask", category: 'Hat / Head', abi: 0, str: 0, hp: 0, whileEquipped: 'No bonuses', setBonusText: 'None', source: 'Not published' },
  { id: 'blackmores-pants', name: "Blackmore's Pants", category: 'Pants', abi: 1, str: 2, hp: 1, whileEquipped: '+1 Ability · +2 Damage · +1 Health', setBonusText: 'None', source: 'Not published' },
  { id: 'bobby-jeans-hat', name: "Bobby Jean's Hat", category: 'Hat / Head', abi: 2, str: 2, hp: 0, whileEquipped: '+2 Ability · +2 Damage · +5% Bullet Damage', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'charming-mans-jacket', name: "Charming Man's Jacket", category: 'Jacket', abi: 2, str: 2, hp: 3, whileEquipped: '+2 Ability · +2 Damage · +3 Health', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'charming-mans-pants', name: "Charming Man's Pants", category: 'Pants', abi: 2, str: 2, hp: 4, whileEquipped: '+2 Ability · +2 Damage · +4 Health', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'cloak', name: 'Cloak', category: 'Misc / Gear', abi: 0, str: 0, hp: 0, whileEquipped: 'No stat line. Protects vampires from sunlight until enemies deal a quarter of your health, and it cannot be knocked off for 20 seconds after you put it back on', setBonusText: 'None', source: 'the 77 Rings raid' },
  { id: 'coat-dedicated-bodyguard', name: 'Coat of a Dedicated Bodyguard', category: 'Jacket', abi: 0, str: 10, hp: 5, whileEquipped: '+10 Strength · +5 Health · +5% Guard', setBonusText: 'None', source: 'Yo-Yo, What the hell, Ma?! (Exclusive to the fifth clear)' },
  { id: 'crumpled-tinfoil-hat', name: 'Crumpled Tinfoil Hat', category: 'Hat / Head', abi: 1, str: 1, hp: 1, whileEquipped: '+1 Ability · +1 Strength · +1 Health', setBonusText: 'None', source: 'The Honored One' },
  { id: 'darbys-jacket', name: "D'Arby's Jacket", category: 'Jacket', abi: 3, str: 2, hp: 3, setId: 'darby', whileEquipped: '+3 Ability · +2 Damage · +3 Health', setBonusText: "With D'Arby's Pants: +10% Money earned", source: "Obtained from D'arby's Rematch" },
  { id: 'darbys-pants', name: "D'Arby's Pants", category: 'Pants', abi: 2, str: 1, hp: 3, setId: 'darby', whileEquipped: '+2 Ability · +1 Damage · +3 Health', setBonusText: "With D'Arby's Jacket: +10% Money earned", source: "Obtained from D'arby's Rematch" },
  { id: 'dios-jacket', name: "DIO's Jacket", category: 'Jacket', abi: 15, str: 10, hp: 5, setId: 'dio', whileEquipped: '+15 Ability · +10 Damage · +5 Health', setBonusText: "With DIO's Pants: +20 Ability", source: 'Drops from DIO' },
  { id: 'dios-pants', name: "DIO's Pants", category: 'Pants', abi: 15, str: 5, hp: 5, setId: 'dio', whileEquipped: '+15 Ability · +5 Damage · +5 Health', setBonusText: "With DIO's Jacket: +20 Ability", source: 'Drops from DIO' },
  { id: 'doom-repeller', name: 'Doom Repeller', category: 'Misc / Gear', abi: 6, str: 4, hp: 0, whileEquipped: '+6 Ability · +4 Strength. Also carries Aware, Repel and Uninterested', setBonusText: 'None', source: 'Crafted with 10 Steel Ingot, 5 Arrow Part, 1 Poop, 1 Rokaka and 1 Crumpled Tinfoil Hat' },
  { id: 'dragonas-jacket', name: "Dragona's Jacket", category: 'Jacket', abi: 2, str: 3, hp: 4, whileEquipped: '+2 Ability · +3 Damage · +4 Health', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'dragonas-pants', name: "Dragona's Pants", category: 'Pants', abi: 1, str: 2, hp: 2, whileEquipped: '+1 Ability · +2 Damage · +2 Health', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'enricos-jacket', name: "Enrico's Jacket", category: 'Jacket', abi: 6, str: 10, hp: 7, setId: 'enrico', whileEquipped: '+6 Ability · +10 Damage · +7 Health', setBonusText: "With Enrico's Pants: +15% Walkspeed", source: 'Not published' },
  { id: 'enricos-pants', name: "Enrico's Pants", category: 'Pants', abi: 6, str: 10, hp: 6, setId: 'enrico', whileEquipped: '+6 Ability · +10 Damage · +6 Health', setBonusText: "With Enrico's Jacket: +15% Walkspeed", source: 'Not published' },
  { id: 'fsa-hat', name: 'FSA Hat', category: 'Hat / Head', abi: 0, str: 0, hp: 2, whileEquipped: '+2 Health · +10% Growth Speed', setBonusText: 'None', source: 'Food Safety Agency' },
  { id: 'hand-of-fate', name: 'Hand Of Fate', category: 'Misc / Gear', abi: 3, str: 7, hp: 3, whileEquipped: '+3 Ability · +7 Strength · +3 Health', setBonusText: 'None', source: 'The Statue of Sorrow (if Rolling Stones lured)' },
  { id: 'hawaii-warriors-jacket', name: "Hawaii Warrior's Jacket", category: 'Jacket', abi: 1, str: 4, hp: 1, whileEquipped: '+1 Ability · +4 Damage · +1 Health', setBonusText: 'None', source: 'Drops from Bubble Practice' },
  { id: 'heavens-door-hat', name: "Heaven's Door Hat", category: 'Hat / Head', abi: 5, str: 2, hp: 4, whileEquipped: '+5 Ability · +2 Strength · +4 Health · +3% Guard', setBonusText: 'None', source: 'Obtained by reaching INKED in the Catalog tab' },
  { id: 'howlers-jacket', name: "Howler's Jacket", category: 'Jacket', abi: 3, str: 3, hp: 5, whileEquipped: '+3 Ability · +3 Damage · +5 Health', setBonusText: 'None', source: 'Obtainable from HOWLER Crates' },
  { id: 'howlers-pants', name: "Howler's Pants", category: 'Pants', abi: 2, str: 3, hp: 4, whileEquipped: '+2 Ability · +3 Damage · +4 Health', setBonusText: 'None', source: 'Obtainable from HOWLER Crates' },
  { id: 'jodios-earrings', name: "Jodio's Earrings", category: 'Hat / Head', abi: 3, str: 0, hp: 3, whileEquipped: '+3 Ability · +3 Health', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'jodios-jacket', name: "Jodio's Jacket", category: 'Jacket', abi: 3, str: 0, hp: 7, whileEquipped: '+3 Ability · +7 Health', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'jodios-pants', name: "Jodio's Pants", category: 'Pants', abi: 2, str: 0, hp: 6, whileEquipped: '+2 Ability · +6 Health', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'joseal-badge', name: 'Joseal Badge', category: 'Misc / Gear', abi: 8, str: 0, hp: -5, whileEquipped: '+8 Ability · -5 Health. Carries Sand-Seeker and Marked', setBonusText: 'None', source: 'Seal The Deal' },
  { id: 'jotaros-jacket', name: "Jotaro's Jacket", category: 'Jacket', abi: 5, str: 15, hp: 5, setId: 'jotaro', whileEquipped: '+5 Ability · +15 Damage · +5 Health', setBonusText: "With Jotaro's Pants: +15 Ability, more Rage Finish damage, +10% EX Gain and +1 second of Time Stop", source: 'Drops from Jotaro' },
  { id: 'jotaros-pants', name: "Jotaro's Pants", category: 'Pants', abi: 5, str: 15, hp: 5, setId: 'jotaro', whileEquipped: '+5 Ability · +15 Damage · +5 Health', setBonusText: "With Jotaro's Jacket: +15 Ability, more Rage Finish damage, +10% EX Gain and +1 second of Time Stop", source: 'Drops from Jotaro' },
  { id: 'keichos-bow', name: "Keicho's Bow", category: 'Misc / Gear', abi: 4, str: 0, hp: 0, whileEquipped: '+4 Ability · +10% Projectile Speed · +15% Grounded pilot speed', setBonusText: 'None', source: 'Nijimura House raid' },
  { id: 'keichos-earrings', name: "Keicho's Earrings", category: 'Hat / Head', abi: 2, str: 0, hp: 0, whileEquipped: '+2 Ability · +5% Explosion Damage · +5% Bullet Damage', setBonusText: 'None', source: 'Nijimura House raid' },
  { id: 'key-wests-jacket', name: "Key West's Jacket", category: 'Jacket', abi: 3, str: 2, hp: 4, whileEquipped: '+3 Ability · +2 Damage · +4 Health', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'key-wests-pants', name: "Key West's Pants", category: 'Pants', abi: 2, str: 4, hp: 3, whileEquipped: '+2 Ability · +4 Damage · +3 Health', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'laem-chabangs-holster', name: "Laem Chabang's Holster", category: 'Misc / Gear', abi: 6, str: 0, hp: 0, whileEquipped: '+6 Ability · +5% Bullet Damage', setBonusText: 'None', source: 'Drops from Ocean Crates and Sand (Metal Detecting)' },
  { id: 'laem-chabangs-jacket', name: "Laem Chabang's Jacket", category: 'Jacket', abi: 4, str: 1, hp: 4, whileEquipped: '+4 Ability · +1 Damage · +4 Health', setBonusText: 'None', source: 'Drops from Ocean Crates and Sand (Metal Detecting)' },
  { id: 'laem-chabangs-pants', name: "Laem Chabang's Pants", category: 'Pants', abi: 2, str: 2, hp: 2, whileEquipped: '+2 Ability · +2 Damage · +2 Health', setBonusText: 'None', source: 'Drops from Ocean Crates and Sand (Metal Detecting)' },
  { id: 'merchant-hat', name: 'Merchant Hat', category: 'Hat / Head', abi: 5, str: 0, hp: 2, whileEquipped: "+5 Ability · +2 Health. Carries Trader's Eye", setBonusText: 'None', source: 'Drops from the Wandering Trader' },
  { id: 'merchant-jacket', name: 'Merchant Jacket', category: 'Jacket', abi: 2, str: 4, hp: 6, whileEquipped: "+2 Ability · +4 Strength · +6 Health. Carries Trader's Eye", setBonusText: 'None', source: 'Drops from the Wandering Trader' },
  { id: 'merchant-pants', name: 'Merchant Pants', category: 'Pants', abi: 2, str: 3, hp: 4, whileEquipped: "+2 Ability · +3 Strength · +4 Health. Carries Trader's Eye", setBonusText: 'None', source: 'Drops from the Wandering Trader' },
  { id: 'meryl-mei-qis-jacket', name: "Meryl Mei Qi's Jacket", category: 'Jacket', abi: 0, str: 1, hp: 2, whileEquipped: '+1 Damage · +2 Health', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'meryl-mei-qis-necklace', name: "Meryl Mei Qi's Necklace", category: 'Misc / Gear', abi: 3, str: 0, hp: 0, whileEquipped: '+3 Ability', setBonusText: 'None', source: 'Drops from Crash Course' },
  { id: 'meryl-mei-qis-pants', name: "Meryl Mei Qi's Pants", category: 'Pants', abi: 0, str: 3, hp: 1, whileEquipped: '+3 Damage · +1 Health', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'meryl-mei-qis-shoulder-bows', name: "Meryl Mei Qi's Shoulder Bows", category: 'Misc / Gear', abi: 0, str: 0, hp: 4, whileEquipped: '+4 Health', setBonusText: 'None', source: 'Drops from Crash Course' },
  { id: 'ningbos-hat', name: "Ningbo's Hat", category: 'Hat / Head', abi: 0, str: 1, hp: 5, whileEquipped: '+1 Damage · +5 Health · +5% Fire Resistance', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'ningbos-jacket', name: "Ningbo's Jacket", category: 'Jacket', abi: 1, str: 6, hp: 3, setId: 'ningbo', whileEquipped: '+1 Ability · +6 Damage · +3 Health', setBonusText: "With Ningbo's Pants: +15% Fire resistance", source: 'Drops from Bounties' },
  { id: 'ningbos-pants', name: "Ningbo's Pants", category: 'Pants', abi: 1, str: 3, hp: 3, setId: 'ningbo', whileEquipped: '+1 Ability · +3 Damage · +3 Health', setBonusText: "With Ningbo's Jacket: +15% Fire resistance", source: 'Not published' },
  { id: 'pacos-hat', name: "Paco's Hat", category: 'Hat / Head', abi: 0, str: 0, hp: 0, whileEquipped: 'No bonuses', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'pacos-jacket', name: "Paco's Jacket", category: 'Jacket', abi: 0, str: 4, hp: 6, whileEquipped: '+4 Damage · +6 Health', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'pacos-pants', name: "Paco's Pants", category: 'Pants', abi: 1, str: 4, hp: 3, whileEquipped: '+1 Ability · +4 Damage · +3 Health', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'pescis-jacket', name: "Pesci's Jacket", category: 'Jacket', abi: 6, str: 8, hp: 8, whileEquipped: '+6 Ability · +8 Damage · +8 Health · +5% Water Stand Damage', setBonusText: 'None', source: 'Train Raid or Train Shop' },
  { id: 'record-keepers-monocle', name: "Record Keeper's Monocle", category: 'Hat / Head', abi: 5, str: 0, hp: 3, whileEquipped: 'Jodio +13 ABI, -5 STR, +1 HP · Big Chop -2 ABI, -2 STR, +9 HP · Lettuce Trader +7 ABI, -5 STR, +6 HP · Meryl Mei Qi +5 ABI, +5 STR, +3 HP', setBonusText: 'None', source: 'Museum Errands' },
  { id: 'ripple-training-mask', name: 'Ripple Training Mask', category: 'Hat / Head', abi: 3, str: 0, hp: 0, whileEquipped: '+3 Ability', setBonusText: 'None', source: 'Bought from Lisa Lisa' },
  { id: 'rohans-earrings', name: "Rohan's Earrings", category: 'Hat / Head', abi: 3, str: 1, hp: 2, whileEquipped: '+3 Ability · +1 Strength · +2 Health · +3% Recovery', setBonusText: 'None', source: 'Obtained by reaching ROUGH SKETCH in the Catalog tab' },
  { id: 'rohans-g-pen', name: "Rohan's G-Pen", category: 'Misc / Gear', abi: 5, str: 3, hp: 0, whileEquipped: '+5 Ability · +3 Strength · +3% Money Earned', setBonusText: 'None', source: 'Obtained by reaching STORYBOARD in the Catalog tab' },
  { id: 'rohans-jacket', name: "Rohan's Jacket", category: 'Jacket', abi: 12, str: 8, hp: 8, setId: 'rohan', whileEquipped: '+12 Ability · +8 Strength · +8 Health · +8% Recovery', setBonusText: "With Rohan's Pants: +10 Ability and +5% Money earned", source: 'Obtained by reaching BESTSELLER in the Catalog tab' },
  { id: 'rohans-pants', name: "Rohan's Pants", category: 'Pants', abi: 8, str: 6, hp: 6, setId: 'rohan', whileEquipped: '+8 Ability · +6 Strength · +6 Health · +5% Walkspeed', setBonusText: "With Rohan's Jacket: +10 Ability and +5% Money earned", source: 'Obtained by reaching SERIALIZED in the Catalog tab' },
  { id: 'shigechis-jacket', name: "Shigechi's Jacket", category: 'Jacket', abi: 0, str: 0, hp: 0, setId: 'shigechi', whileEquipped: 'No bonuses', setBonusText: "With Shigechi's Pants: +10% Money earned", source: 'Drops from Bounties' },
  { id: 'shigechis-pants', name: "Shigechi's Pants", category: 'Pants', abi: 0, str: 0, hp: 0, setId: 'shigechi', whileEquipped: 'No bonuses', setBonusText: "With Shigechi's Jacket: +10% Money earned", source: 'Drops from Bounties' },
  { id: 'six-eyes', name: 'Six Eyes', category: 'Hat / Head', abi: 6, str: 0, hp: 6, whileEquipped: '+6 Ability · +6 Health · +6 Cursed Energy. Also carries Limitless Style', setBonusText: 'None', source: 'The Honored One' },
  { id: 'slave-of-fate', name: 'Slave Of Fate', category: 'Misc / Gear', abi: 5, str: 3, hp: 5, whileEquipped: '+5 Ability · +3 Strength · +5 Health', setBonusText: 'None', source: 'The Statue of Sorrow (if caught by Rolling Stones)' },
  { id: 'stand-out-badge', name: 'STAND OUT Badge', category: 'Misc / Gear', abi: 1, str: 1, hp: 1, whileEquipped: '+1 Health · +1 Ability · +1 Strength', setBonusText: 'None', source: 'Given to players who finished the storyline, or joined in the first 24h' },
  { id: 'swat-backpack', name: 'SWAT Backpack', category: 'Misc / Gear', abi: 0, str: 0, hp: 6, whileEquipped: '+6 Health', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'swat-jacket', name: 'SWAT Jacket', category: 'Jacket', abi: 0, str: 2, hp: 5, setId: 'swat', whileEquipped: '+2 Damage · +5 Health', setBonusText: 'With SWAT Pants: +5% Damage Resistance', source: 'Drops from Bounties' },
  { id: 'swat-pants', name: 'SWAT Pants', category: 'Pants', abi: 0, str: 2, hp: 5, setId: 'swat', whileEquipped: '+2 Damage · +5 Health', setBonusText: 'With SWAT Jacket: +5% Damage Resistance', source: 'Drops from Bounties' },
  { id: 'tarkuss-helmet', name: "Tarkus's Helmet", category: 'Hat / Head', abi: 0, str: 1, hp: 3, whileEquipped: '+1 Strength · +3 Health · -10% Walk Speed · +12% Damage Resistance', setBonusText: 'None', source: 'the 77 Rings raid' },
  { id: 'this-coat-is-on-fire', name: 'This Coat is on Fire', category: 'Jacket', abi: 0, str: 10, hp: 5, whileEquipped: '+10 Strength · +5 Health · +10% Fire Resistance', setBonusText: 'None', source: 'Clean Business' },
  { id: 'traders-sticky-hat', name: "Trader's Sticky Hat", category: 'Hat / Head', abi: 6, str: 3, hp: 0, whileEquipped: "+6 Ability · +3 Strength · +10% Crouch Speed · +20% Search Party luck · Yo-Yo Ma's favourite", setBonusText: 'None', source: 'Yo-Yo, What the hell, Ma?! (Exclusive to the first clear)' },
  { id: 'treasure-lettuce-dealer', name: 'Treasure of the Lettuce Dealer', category: 'Misc / Gear', abi: -6, str: -15, hp: -5, whileEquipped: '-6 Ability · -15 Strength · -5 Health · +15% Crop sale price · +2% Delivery pay per gardening level · +5% Seed discount', setBonusText: 'None', source: 'Yo-Yo, What the hell, Ma?! (Exclusive to the tenth clear)' },
  { id: 'turkey-wings', name: 'Turkey Wings', category: 'Misc / Gear', abi: -5, str: -5, hp: 2, whileEquipped: '+2 Health · -5 Strength · -5 Ability · +5% Damage Resistance · +50% Jump Height on new servers (every 3rd jump)', setBonusText: 'None', source: 'Dropped by Turkey Tendency turkeys (Nov 26–29, 2026)' },
  { id: 'usagis-backpack', name: "Usagi's Backpack", category: 'Misc / Gear', abi: 3, str: 0, hp: 2, whileEquipped: '+3 Ability · +2 Health', setBonusText: 'None', source: 'Drops from Bounties' },
  { id: 'usagis-pants', name: "Usagi's Pants", category: 'Pants', abi: 4, str: 2, hp: 0, whileEquipped: '+2 Damage · +4 Ability', setBonusText: 'None', source: 'Drops from Bounties' }
];

const UNIVERSAL_MOVES = [
  { name: 'Standard M1 Chain (4-Hit)', baseDmg: 22, strRatio: 1.0, abiRatio: 0.0, tag: '100% STR', note: 'Close-range light combo' },
  { name: 'Heavy Guard Break (M2)', baseDmg: 24, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Block-breaking heavy strike' },
  { name: 'Hybrid Signature Skill', baseDmg: 28, strRatio: 0.5, abiRatio: 0.5, tag: '50% STR / 50% ABI', note: 'Balanced stand rush/projectile' },
  { name: 'Pure Ability Ultimate', baseDmg: 38, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI', note: 'High-EX elemental/special burst' }
];
// Optional PNG art slots: drop files into public/stands/ (missing PNGs auto-fallback to StandTarotIcon)
const STAND_IMAGES = {
  weatherReport: '/stands/weather-report.png',
  starPlatinum: '/stands/star-platinum.png',
  starPlatinumTheWorld: '/stands/star-platinum.png',
  theWorld: '/stands/the-world.png',
  theWorldAU: '/stands/the-world.png',
  kingCrimson: '/stands/king-crimson.png',
  crazyDiamond: '/stands/crazy-diamond.png',
  whiteAlbum: '/stands/white-album.png',
  hermitPurple: '/stands/hermit-purple.png',
  theHand: '/stands/the-hand.png'
};

const STAND_PART_MAP = {
  weatherReport: 'PART 6',
  crazyDiamond: 'PART 4',
  kingCrimson: 'PART 5',
  starPlatinum: 'PART 3',
  starPlatinumTheWorld: 'PART 4',
  theWorld: 'PART 3',
  theWorldAU: 'PART 7',
  whiteAlbum: 'PART 5',
  hermitPurple: 'PART 3',
  theHand: 'PART 4',
  theHustle: 'PART 9',
  kraftWork: 'PART 5',
  mandom: 'PART 7',
  manhattanTransfer: 'PART 6',
  novemberRain: 'PART 9',
  badCompany: 'PART 4',
  underWorld: 'PART 6',
  theLock: 'PART 4',
  mrPresident: 'PART 5',
  harvest: 'PART 4',
  heavensDoor: 'PART 4',
  heavensDoorPrime: 'PART 4',
  highwayStar: 'PART 4',
  bigMouthStrikesAgain: 'PART 9',
  beyondTheSea: 'PART 9',
  burningDownTheHouse: 'PART 6',
  catchTheRainbow: 'PART 7',
  death13: 'PART 3',
  emperor: 'PART 3',
  kiss: 'PART 6',
  magiciansRed: 'PART 3',
  silverChariot: 'PART 3',
  strengthStand: 'PART 3',
  cheapTrick: 'PART 4',
  gloryDays: 'PART 9',
  notoriousBIG: 'PART 5',
  rollingStones: 'PART 5',
  sixPistols: 'PART 5',
  smokeOnTheWater: 'PART 6',
  superFly: 'PART 4',
  theGratefulDead: 'PART 5',
  tubularBells: 'PART 7',
  walkingHeart: 'PART 8',
  twoHundredBalloons: 'PART 9',
  beachBoy: 'PART 5',
  cinderella: 'PART 4',
  heyYa: 'PART 7',
  lyinEyes: 'PART 9',
  smoothOperators: 'PART 9',
  theMattekudasai: 'PART 9',
  theSun: 'PART 3',
  towerOfGray: 'PART 3',
  yellowTemperance: 'PART 3',
  yoYoMa: 'PART 6',
  jojosapiens: 'SPECIAL',
  dollyDagger: 'RANKED',
  westEndGirl: 'PART 9'
};
const STAND_TEMPLATES = {
  weatherReport: {
    name: 'WEATHER REPORT', auraColor: '#7dd3fc', pvpTier: 'S', pveTier: 'S', primaryStat: 'abi',
    archetype: 'Elemental Reaction & Climate Zoner',
    scalingSummary: '100% of elemental reactions/DoT & 60% of direct hits scale with Ability; 40% direct hits with Strength.',
    gearSummary: "Weather Report's Jacket & Pants (discounts Heavy Weather 4 EX → 3 EX) + Zeppeli Hamon or Vampire.",
    t75: { hp: 75, str: 30, abi: 120 }, t100: { hp: 100, str: 50, abi: 150 },
    moves: [
      { name: 'Elemental Reaction Burst', baseDmg: 20, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI', note: 'Soaked → Freeze / Shock proc' },
      { name: 'Atmospheric Propulsion', baseDmg: 24, strRatio: 0.4, abiRatio: 0.6, tag: '40% STR / 60% ABI', note: 'Direct wind/air hit' },
      { name: 'Elemental Barrage', baseDmg: 28, strRatio: 0.4, abiRatio: 0.6, tag: '40% STR / 60% ABI', note: 'Multi-hit rush' },
      { name: 'Frog Rain / Heavy Weather', baseDmg: 42, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI', note: '3 EX w/ Boss Set (4 EX base)' }
    ]
  },
  crazyDiamond: {
    name: 'CRAZY DIAMOND', auraColor: '#ff7eb6', pvpTier: 'S', pveTier: 'S', primaryStat: 'str', secondaryStat: 'abi',
    archetype: 'Hybrid Brawler, Homing Tracker & Restoration Healer',
    scalingSummary: 'Strength scales Dora Barrage, guard-breaking Crazy Uppercut, Shining Kick & Blood Knife / Bearing Shot; Ability scales Restoration Mode (G) ally healing (45 HP restore at 151+ ABI).',
    gearSummary: "Part 1 Dio's Set or Josuke/Hybrid gear + Jonathan Hamon or Vampire.",
    t75: { hp: 65, str: 95, abi: 65 }, t100: { hp: 74, str: 115, abi: 111 },
    moves: [
      { name: 'Dora Barrage / Crazy Uppercut', baseDmg: 28, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Guard-breaking combo starter' },
      { name: 'Blood Knife → Bearing Shot', baseDmg: 26, strRatio: 0.8, abiRatio: 0.2, tag: '80% STR / 20% ABI', note: 'Homing shot on marked target' },
      { name: 'Tandem Uppercut (2 EX) / Yo Angelo', baseDmg: 38, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Back-launch & Rage petrify' },
      { name: 'Restoration Mode (G) & Rage', isUtility: true, tag: '151 ABI Scale', getUtility: (hp, str, abi) => `${abi >= 151 ? '45 HP Max Restore' : `${Math.round(30 + (Math.min(151, abi) / 151) * 15)} HP Restore`} • 5 EX Rage` }
    ]
  },
  kingCrimson: {
    name: 'KING CRIMSON (FULL)', auraColor: '#fb7185', pvpTier: 'S', pveTier: 'A', primaryStat: 'str',
    archetype: 'Counter-Punish & Guard-Break Assassin',
    scalingSummary: 'Strength scales Chop, Impale, Tandem & Barrage; Ability scales Time Erase/Epitaph; Health absorbs parry risks.',
    gearSummary: "Part 1 Dio's Set or Risotto Outfit + Vampire sub-ability.",
    t75: { hp: 85, str: 115, abi: 25 }, t100: { hp: 110, str: 150, abi: 40 },
    moves: [
      { name: 'Crimson Chop', baseDmg: 22, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Fast bleed & combo starter' },
      { name: 'Decree (Guard Break)', baseDmg: 26, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Shatters block cleanly' },
      { name: 'Impale / Tandem Finisher', baseDmg: 36, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Post-Time Erase burst' },
      { name: 'Epitaph Counter Punish', baseDmg: 30, strRatio: 0.75, abiRatio: 0.25, tag: '75% STR / 25% ABI', note: 'Auto-dodge counter hit' }
    ]
  },
  starPlatinum: {
    name: 'STAR PLATINUM', auraColor: '#c084fc', pvpTier: 'S', pveTier: 'S', primaryStat: 'str',
    archetype: 'All-Rounder Brawler & Time-Stop',
    scalingSummary: 'Strength scales Barrage, Rage Finish & Star Finger; Ability hits max TS duration at 100+ and overwrites at 125.',
    gearSummary: "Part 1 Dio's Set (or Jotaro Set for +1s TS) + Jonathan Hamon.",
    t75: { hp: 50, str: 75, abi: 100 }, t100: { hp: 70, str: 105, abi: 125 },
    moves: [
      { name: 'Star Finger', baseDmg: 20, strRatio: 0.8, abiRatio: 0.2, tag: '80% STR / 20% ABI', note: 'Mid-range poke & extend' },
      { name: 'Ora Barrage Total', baseDmg: 30, strRatio: 0.95, abiRatio: 0.05, tag: '95% STR / 5% ABI', note: 'Full melee barrage' },
      { name: 'Rage Beatdown Finisher', baseDmg: 42, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Heavy slam finisher' },
      { name: 'Time Stop Status', isUtility: true, tag: 'ABI Threshold', getUtility: (hp, str, abi) => (abi >= 125 ? 'Max TS + Overwrite' : abi >= 100 ? 'Max TS Window' : `${(2.5 + (abi / 100) * 2.5).toFixed(1)}s TS`) }
    ]
  },
  theWorld: {
    name: 'THE WORLD', auraColor: '#facc15', pvpTier: 'A+', pveTier: 'S', primaryStat: 'str',
    archetype: 'Hybrid Knife Pressure & Time-Stop',
    scalingSummary: '80% Strength / 20% Ability on Knives, 100% Strength on Barrage/Hole Puncher; Ability scales TS & knife velocity/range.',
    gearSummary: 'Part 3 DIO Set (+20% Ability multiplier helps hit 125 ABI cheaply) + Vampire.',
    t75: { hp: 50, str: 75, abi: 100 }, t100: { hp: 70, str: 105, abi: 125 },
    moves: [
      { name: 'Knife Volley (4x)', baseDmg: 24, strRatio: 0.8, abiRatio: 0.2, tag: '80% STR / 20% ABI', note: 'Range & speed scale w/ ABI' },
      { name: 'Hole Puncher', baseDmg: 28, strRatio: 0.95, abiRatio: 0.05, tag: '95% STR / 5% ABI', note: 'Guard-break impale' },
      { name: 'Road Roller / Head Slam', baseDmg: 40, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Heavy AoE crush' },
      { name: 'Time Stop Status', isUtility: true, tag: 'ABI Threshold', getUtility: (hp, str, abi) => (abi >= 125 ? 'Max TS + Overwrite' : abi >= 100 ? 'Max TS Window' : `${(2.5 + (abi / 100) * 2.5).toFixed(1)}s TS`) }
    ]
  },
  whiteAlbum: {
    name: 'WHITE ALBUM', auraColor: '#e0f2fe', pvpTier: 'A', pveTier: 'A', primaryStat: 'str', secondaryStat: 'abi',
    archetype: 'Cryo-Suit Tank, Ice-Stack Controller & Deflector',
    scalingSummary: 'Hybrid Physical/Element kit: Strength scales Shattering Cold, Arabesque Chill & barrage damage; Ability scales Sub Zero, Titanic (3 EX), Gently Weeps (1 EX) mist & Ice Stack buildup (freezes at 225 stacks).',
    gearSummary: "Ghiaccio's Glasses / Tank-Hybrid gear + Vampire or Caesar Hamon.",
    t75: { hp: 85, str: 85, abi: 55 }, t100: { hp: 115, str: 105, abi: 80 },
    moves: [
      { name: 'Shattering Cold / Arabesque Chill', baseDmg: 26, strRatio: 0.65, abiRatio: 0.35, tag: '65% STR / 35% ABI', note: 'Melee cryo combo + Ice Stacks' },
      { name: 'Sub Zero (Ground Freeze)', baseDmg: 24, strRatio: 0.35, abiRatio: 0.65, tag: '35% STR / 65% ABI', note: 'AoE ice kick + instant freeze' },
      { name: 'Titanic (3 EX Ice Block)', baseDmg: 42, strRatio: 0.45, abiRatio: 0.55, tag: '45% STR / 55% ABI', note: 'Massive ice slam + freeze' },
      { name: 'Gently Weeps (1 EX) & Ice Suit', isUtility: true, tag: 'Cryo Passive/EX', getUtility: () => 'Deflects Bullets • Freeze @ 225 Stacks' }
    ]
  },
  hermitPurple: {
    name: 'HERMIT PURPLE', auraColor: '#a78bfa', pvpTier: 'B', pveTier: 'B', primaryStat: 'str', secondaryStat: 'abi',
    archetype: 'Guard-Bypass Catcher, Hamon Conductor & Mobility Swing',
    scalingSummary: "Unlocked via Billy's Hospital Quest (Jonathan Hamon + no Stand) or Part 3 Arrow: Strength scales vine-conducted M1 chains; Ability scales Hermit's Sling travel/search range up to +50%.",
    gearSummary: 'Ripple Training Mask / Hybrid Strength-Ability gear + Jonathan Hamon.',
    t75: { hp: 70, str: 90, abi: 65 }, t100: { hp: 95, str: 115, abi: 90 },
    moves: [
      { name: 'Vine-Conducted M1 Chain', baseDmg: 26, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'High-damage Hamon vine combo' },
      { name: 'Hermit Grasp (Guard-Bypass Pull)', baseDmg: 22, strRatio: 0.35, abiRatio: 0.65, tag: '35% STR / 65% ABI', note: 'Pulls foes straight through block' },
      { name: 'Overdrive Vine Beatdown', baseDmg: 34, strRatio: 0.6, abiRatio: 0.4, tag: '60% STR / 40% ABI', note: 'Conducted Hamon rush finisher' },
      { name: "Hermit's Sling & Spirit Photo", isUtility: true, tag: 'Mobility / Recon', getUtility: (hp, str, abi) => `${abi >= 90 ? 'Max Sling Swing' : `${Math.round(65 + abi * 0.4)} Stud Sling`} • Leaderboard Photo` }
    ]
  },
  theHand: {
    name: 'THE HAND', auraColor: '#38bdf8', pvpTier: 'S', pveTier: 'A', primaryStat: 'str',
    archetype: 'High-Burst Guard-Breaker',
    scalingSummary: 'Heavy Strength scaling across Erasure (guard-break + limb loss), Heavy Flurry & 5 EX; Ability scales 141-stud Leap.',
    gearSummary: "Okuyasu Accessory + Part 1 Dio's Set + Jonathan Hamon or Vampire.",
    t75: { hp: 85, str: 120, abi: 20 }, t100: { hp: 115, str: 155, abi: 30 },
    moves: [
      { name: 'Erasure Swipe', baseDmg: 30, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Breaks guard + limb-loss roll' },
      { name: 'Heavy Flurry', baseDmg: 34, strRatio: 0.95, abiRatio: 0.05, tag: '95% STR / 5% ABI', note: 'Close-quarters rush' },
      { name: 'ZA HANDO ZA WARUDO (5 EX)', baseDmg: 48, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Ultimate spatial tear' },
      { name: 'Erasure Leap Range', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `${Math.min(141, Math.round(75 + abi * 0.66))} Studs` }
    ]
  },
  theHustle: {
    name: 'THE HUSTLE', auraColor: '#f472b6', pvpTier: 'S', pveTier: 'B', primaryStat: 'str',
    archetype: 'Sustained Melee & Parry Bruiser',
    scalingSummary: '90% Strength / 10% Ability on Brutal Beatdown and grabs; Health stacks with innate 10% Damage Reduction.',
    gearSummary: 'High-Health/Strength tank gear + Vampire.',
    t75: { hp: 95, str: 120, abi: 10 }, t100: { hp: 135, str: 150, abi: 15 },
    moves: [
      { name: 'Muscle Grab & Slam', baseDmg: 26, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Armored command grab' },
      { name: 'Tense Up Parry Counter', baseDmg: 24, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Counter-hit punish' },
      { name: 'Brutal Beatdown', baseDmg: 38, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Signature melee rush' },
      { name: 'Effective HP (w/ 10% DR)', isUtility: true, tag: 'Passive DR', getUtility: (hp) => `${Math.round(estimateMaxHpFromStat(hp) / 0.9)} EHP` }
    ]
  },
  kraftWork: {
    name: 'KRAFT WORK', auraColor: '#2dd4bf', pvpTier: 'S', pveTier: 'A', primaryStat: 'abi',
    archetype: 'Technical Projectile & Terrain Controller',
    scalingSummary: 'Ability scales stored-object kinetic volleys and Fixation uptime; Strength scales melee confirms and Held Werk pins.',
    gearSummary: 'Zeppeli Hamon or Caesar Hamon.',
    t75: { hp: 55, str: 65, abi: 105 }, t100: { hp: 80, str: 85, abi: 135 },
    moves: [
      { name: 'Kinetic Volley (Tapped)', baseDmg: 28, strRatio: 0.15, abiRatio: 0.85, tag: '15% STR / 85% ABI', note: 'Released stored projectiles' },
      { name: 'Held Werk Pin Combo', baseDmg: 30, strRatio: 0.6, abiRatio: 0.4, tag: '60% STR / 40% ABI', note: 'Melee lock-in follow-up' },
      { name: 'Kinetic Leap Dive', baseDmg: 24, strRatio: 0.4, abiRatio: 0.6, tag: '40% STR / 60% ABI', note: 'Aerial pressure slam' },
      { name: 'Contact Fixation CD', isUtility: true, tag: 'Utility', getUtility: () => '12.0s Freeze Trap' }
    ]
  },
  mandom: {
    name: 'MANDOM', auraColor: '#e879f9', pvpTier: 'A', pveTier: 'B', primaryStat: 'str',
    archetype: 'Ranged Duelist & Time-Rewind',
    scalingSummary: "Strength scales Ol' Reliable revolver shots and Deadeye; Ability improves Watch Set rewind utility.",
    gearSummary: 'Risotto Outfit / Damage gear + Caesar Hamon.',
    t75: { hp: 75, str: 115, abi: 35 }, t100: { hp: 100, str: 150, abi: 50 },
    moves: [
      { name: "Ol' Reliable Shot", baseDmg: 22, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Fast mid-range revolver' },
      { name: 'Deadeye Critical', baseDmg: 34, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Precision burst shot' },
      { name: 'Fan the Hammer Burst', baseDmg: 38, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Full cylinder unload' },
      { name: 'Watch Set Rewind', isUtility: true, tag: 'Temporal', getUtility: () => '6.0s HP/Pos Rewind' }
    ]
  },
  manhattanTransfer: {
    name: 'MANHATTAN TRANSFER', auraColor: '#cbd5e1', pvpTier: 'A', pveTier: 'A', primaryStat: 'str',
    archetype: 'Long-Range Sniper & Boss DPS',
    scalingSummary: '80–90% Strength (amplifies Pistol/Rifle rounds & 4-EX Boom, Headshot!) and 10–20% Ability (Mark tracking/Drift).',
    gearSummary: 'Pure Damage/Strength accessories + Zeppeli Hamon.',
    t75: { hp: 60, str: 135, abi: 30 }, t100: { hp: 100, str: 160, abi: 40 },
    moves: [
      { name: 'Pistol Ricochet Shot', baseDmg: 22, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Mid-range redirect shot' },
      { name: 'Sniper Rifle Round', baseDmg: 32, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Long-range knockdown' },
      { name: 'Boom, Headshot! (4 EX)', baseDmg: 46, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Wall-piercing EX snipe' },
      { name: 'Drone Knockdown Threshold', isUtility: true, tag: 'Passive', getUtility: () => '20 DMG / 4s Down' }
    ]
  },
  novemberRain: {
    name: 'NOVEMBER RAIN', auraColor: '#60a5fa', pvpTier: 'A', pveTier: 'S', primaryStat: 'abi',
    archetype: 'AoE Raid Clearer & Chokepoint Zoner',
    scalingSummary: 'Heavy Ability scaling for 60-stud Rainfall ticks, Tilt spread & Soaked buildup; Health sustains inside rain zone.',
    gearSummary: "Ghiaccio's Glasses / Ability gear + Vampire.",
    t75: { hp: 85, str: 20, abi: 120 }, t100: { hp: 115, str: 35, abi: 150 },
    moves: [
      { name: 'Rainfall Zone Tick', baseDmg: 16, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI', note: '60-stud AoE crushing rain' },
      { name: 'Tilt Heavy Downpour', baseDmg: 28, strRatio: 0.1, abiRatio: 0.9, tag: '10% STR / 90% ABI', note: 'Wide spread +30% Soaked' },
      { name: 'Skewer (Guard Break)', baseDmg: 26, strRatio: 0.3, abiRatio: 0.7, tag: '30% STR / 70% ABI', note: 'Close-range guard break' },
      { name: 'Isolation Veil', isUtility: true, tag: 'Defense', getUtility: () => 'Blocks Projectiles' }
    ]
  },
  badCompany: {
    name: 'BAD COMPANY', auraColor: '#a3e635', pvpTier: 'B', pveTier: 'S', primaryStat: 'abi',
    archetype: 'Colony Zoner & Safe Boss DPS',
    scalingSummary: 'Ability scales army DPS (+25% single-unit bonus), Landmines & Atomic Strike; Health protects body during 180-stud pilot.',
    gearSummary: 'Part 3 DIO Set (+20% Ability) + Vampire.',
    t75: { hp: 85, str: 15, abi: 125 }, t100: { hp: 125, str: 20, abi: 155 },
    moves: [
      { name: 'Single-Unit Salvo (+25%)', baseDmg: 25, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI', note: 'Focused platoon fire' },
      { name: 'Airstrike / Landmine', baseDmg: 32, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI', note: 'AoE explosive trap' },
      { name: 'Atomic Strike (4 EX)', baseDmg: 48, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI', note: 'Massive boss nuke' },
      { name: 'Pilot Deployment Range', isUtility: true, tag: 'Utility', getUtility: () => '180 Studs Safe Range' }
    ]
  },
  underWorld: {
    name: 'UNDER WORLD', auraColor: '#fdba74', pvpTier: 'B', pveTier: 'A', primaryStat: 'abi',
    archetype: 'Memory Summoner & Area Control',
    scalingSummary: 'Every 30 Ability adds +1 Tora plane, extends Burrow/Warrior lifespan +50%, and cuts wind-ups by 33%.',
    gearSummary: 'Mysterious Doctor Gear / Ability sets + Caesar Hamon.',
    t75: { hp: 85, str: 20, abi: 120 }, t100: { hp: 120, str: 30, abi: 150 },
    moves: [
      { name: 'Tora! Tora! Tora! Volley', baseDmg: 26, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI', note: 'Scales plane count per 30 ABI' },
      { name: 'Unearthed Warrior Slash', baseDmg: 30, strRatio: 0.15, abiRatio: 0.85, tag: '15% STR / 85% ABI', note: '+50% lifespan at high ABI' },
      { name: 'Proper Memory Crash', baseDmg: 36, strRatio: 0.2, abiRatio: 0.8, tag: '20% STR / 80% ABI', note: '-33% wind-up at high ABI' },
      { name: 'Active Tora Planes', isUtility: true, tag: '30-ABI Scale', getUtility: (hp, str, abi) => `${1 + Math.floor(abi / 30)} Planes (+${Math.floor(abi / 30)})` }
    ]
  },
  theLock: {
    name: 'THE LOCK', auraColor: '#f5df18', pvpTier: 'B', pveTier: 'B', primaryStat: 'abi', secondaryStat: 'hp',
    archetype: 'Guilt Stack Lockdown & Reflect Tank',
    scalingSummary: 'Ability scales Heavy Conscience & sub-ability pokes; Health lets you absorb 16-DMG hits to attach Locks.',
    gearSummary: 'High-Ability/Health gear + Vampire or Caesar Hamon.',
    t75: { hp: 145, str: 20, abi: 155 }, t100: { hp: 175, str: 20, abi: 205 },
    moves: [
      { name: 'Heavy Conscience (0 Guilt)', baseDmg: 22, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI • T1', note: '1.0s ground-slam hold' },
      { name: 'Heavy Conscience (50 Guilt)', baseDmg: 34, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI • T3', note: '2.0s hold (+12 base DMG)' },
      { name: 'Heavy Conscience (100 Guilt)', baseDmg: 46, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI • T5', note: '3.0s hold (+24 base DMG)' },
      { name: 'Iron Lock Barrage', baseDmg: 24, strRatio: 0.7, abiRatio: 0.3, tag: '70% STR / 30% ABI', note: 'Close-range rush' }
    ]
  },
  mrPresident: {
    name: 'MR. PRESIDENT', auraColor: '#34d399', pvpTier: 'B', pveTier: 'C', primaryStat: 'str',
    archetype: 'BANKEY Melee Bruiser / Support Room',
    scalingSummary: 'With BANKEY equipped, all stat scaling converts into 100% Strength; Health supports close-range M1 brawling.',
    gearSummary: "Bank Key (BANKEY) + Part 1 Dio's Set + Jonathan Hamon.",
    t75: { hp: 95, str: 130, abi: 0 }, t100: { hp: 140, str: 160, abi: 0 },
    moves: [
      { name: 'BANKEY M1 Chain', baseDmg: 26, strRatio: 1.0, abiRatio: 0.0, tag: '100% STR', note: 'All stats converted to STR' },
      { name: 'BANKEY Heavy Slam', baseDmg: 32, strRatio: 1.0, abiRatio: 0.0, tag: '100% STR', note: 'Guard-break punish' },
      { name: 'BANKEY Combo Finisher', baseDmg: 38, strRatio: 1.0, abiRatio: 0.0, tag: '100% STR', note: 'High-damage melee burst' },
      { name: 'Turtle Room Utility', isUtility: true, tag: 'Support', getUtility: () => 'Safe Team Heal Zone' }
    ]
  },
  harvest: {
    name: 'HARVEST', auraColor: '#fbbf24', pvpTier: 'C', pveTier: 'C', primaryStat: 'abi',
    archetype: 'Item/Dalas Scavenger & DoT Swarm',
    scalingSummary: 'Ability speeds up Search Party by +50%, adds +3 extra finds per search, and boosts poison tick damage by +50%.',
    gearSummary: 'Max Ability accessories + Zeppeli Hamon.',
    t75: { hp: 75, str: 0, abi: 150 }, t100: { hp: 124, str: 0, abi: 226 },
    moves: [
      { name: 'Poison Needle Swarm', baseDmg: 22, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI', note: '+50% DoT tick scaling' },
      { name: 'Colony Rush', baseDmg: 24, strRatio: 0.15, abiRatio: 0.85, tag: '15% STR / 85% ABI', note: 'Multi-hit swarm' },
      { name: 'Search Party Interval', isUtility: true, tag: 'Farming', getUtility: (hp, str, abi) => (abi >= 150 ? '+50% Speed / +3 Finds' : 'Scales up to 150 ABI') },
      { name: 'Colony Carry Escape', isUtility: true, tag: 'Utility', getUtility: () => 'High-Speed Item Carry' }
    ]
  },
  // --- Pinnacle Evolutions ---
  starPlatinumTheWorld: {
    name: 'STAR PLATINUM: THE WORLD', auraColor: '#a855f7', pvpTier: 'S', pveTier: 'S', primaryStat: 'str', secondaryStat: 'abi',
    archetype: 'Pinnacle Evolution Brawler & Time-Stop',
    scalingSummary: 'Time Stop Stand: 100 Ability doubles Full/Quick Time Stop (5s → 10s / 2.5s → 6s). Strength scales punches, Star Finger, & beatdown combos.',
    gearSummary: "Jotaro's Set (+1s TS, +15 ABI) or Part 1 Dio's Set + Jonathan Hamon.",
    t75: { hp: 50, str: 75, abi: 100 }, t100: { hp: 70, str: 105, abi: 125 },
    moves: [
      { name: 'Star Finger / Bearing', baseDmg: 22, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Fast poke & confirm' },
      { name: 'Ora Barrage Finisher', baseDmg: 34, strRatio: 0.95, abiRatio: 0.05, tag: '95% STR / 5% ABI', note: 'Heavy close-range rush' },
      { name: 'Beatdown Slam', baseDmg: 44, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Post-TS burst finisher' },
      { name: 'Time Stop Status', isUtility: true, tag: '100+ ABI Scale', getUtility: (hp, str, abi) => (abi >= 125 ? 'Max TS + Overwrite' : abi >= 100 ? '2x TS (10s Full)' : `${(5 + (abi / 100) * 5).toFixed(1)}s Full TS`) }
    ]
  },
  theWorldAU: {
    name: 'THE WORLD: ALTERNATIVE UNIVERSE', auraColor: '#eab308', pvpTier: 'S', pveTier: 'S', primaryStat: 'str', secondaryStat: 'abi',
    archetype: 'Pinnacle Evolution Ranged & Time-Stop',
    scalingSummary: 'Time Stop Stand: 100 Ability doubles Full/Quick Time Stop (5s → 10s / 2.5s → 6s). Strength scales knives, revolver, & ranged burst.',
    gearSummary: "DIO's Set or Jotaro's Set + Vampire.",
    t75: { hp: 50, str: 75, abi: 100 }, t100: { hp: 70, str: 105, abi: 125 },
    moves: [
      { name: 'Revolver & Knife Volley', baseDmg: 26, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'High-speed ranged poke' },
      { name: 'Pocket Match / Ignition', baseDmg: 30, strRatio: 0.7, abiRatio: 0.3, tag: '70% STR / 30% ABI', note: 'Explosive oil combo' },
      { name: 'AU Barrage / Slam', baseDmg: 38, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Melee guard-break' },
      { name: 'Time Stop Status', isUtility: true, tag: '100+ ABI Scale', getUtility: (hp, str, abi) => (abi >= 125 ? 'Max TS + Overwrite' : abi >= 100 ? '2x TS (10s Full)' : `${(5 + (abi / 100) * 5).toFixed(1)}s Full TS`) }
    ]
  },
  // --- Mythical ---
  heavensDoor: {
    name: "HEAVEN'S DOOR", auraColor: '#38bdf8', pvpTier: 'S', pveTier: 'A', primaryStat: 'abi',
    archetype: 'Command Debuffer & Lockdown Controller',
    scalingSummary: 'Written Command ("Forget Motion", "Forget Me", "Lower Your Guard") durations scale up to +50% longer. Safety Lock prevents up to +3 additional attacks.',
    gearSummary: "Rohan's Jacket & Pants (+10 ABI set) + Zeppeli Hamon.",
    t75: { hp: 70, str: 30, abi: 125 }, t100: { hp: 95, str: 45, abi: 160 },
    moves: [
      { name: 'Written Command Burst', baseDmg: 24, strRatio: 0.15, abiRatio: 0.85, tag: '15% STR / 85% ABI', note: 'Up to +50% debuff duration' },
      { name: 'Page Rip Slash', baseDmg: 26, strRatio: 0.5, abiRatio: 0.5, tag: '50% STR / 50% ABI', note: 'Mid-range punish' },
      { name: 'Safety Lock', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `Blocks +${Math.min(3, Math.floor(abi / 40))} Extra Hits` },
      { name: 'Command Duration Bonus', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `+${Math.min(50, Math.round((abi / 150) * 50))}% Duration` }
    ]
  },
  highwayStar: {
    name: 'HIGHWAY STAR', auraColor: '#c084fc', pvpTier: 'A', pveTier: 'A', primaryStat: 'str',
    archetype: 'Chaser Brawler & Lifesteal Duelist',
    scalingSummary: 'Not on the Ability scaling card. Strength scales fast barrage combos & chase hits; Health pairs with lifesteal sustain.',
    gearSummary: 'Strength/Health bruiser gear + Vampire.',
    t75: { hp: 85, str: 115, abi: 25 }, t100: { hp: 115, str: 150, abi: 35 },
    moves: [
      { name: 'Nutrient Drain Barrage', baseDmg: 28, strRatio: 0.95, abiRatio: 0.05, tag: '95% STR / 5% ABI', note: 'Rapid sustain rush' },
      { name: 'Footprint Pursuit', baseDmg: 24, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Gap-closing chase' },
      { name: 'Room Trap Finisher', baseDmg: 36, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'High-damage execute' },
      { name: 'Lifesteal Sustain', isUtility: true, tag: 'Passive', getUtility: (hp) => `Est. ${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  bigMouthStrikesAgain: {
    name: 'BIG MOUTH STRIKES AGAIN', auraColor: '#f472b6', pvpTier: 'A', pveTier: 'B', primaryStat: 'str',
    archetype: 'Mythical Melee & Utility Bruiser',
    scalingSummary: 'Not on the Ability scaling card. Standard Strength scales combat damage & Health supports survivability and Block HP.',
    gearSummary: 'Balanced Strength/Health gear + Hamon or Vampire.',
    t75: { hp: 85, str: 120, abi: 20 }, t100: { hp: 120, str: 150, abi: 30 },
    moves: [
      { name: 'Primary M1 Combo', baseDmg: 24, strRatio: 1.0, abiRatio: 0.0, tag: '100% STR', note: 'Core melee chain' },
      { name: 'Heavy Guard Break', baseDmg: 30, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Block shatter' },
      { name: 'Signature Strike', baseDmg: 34, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Combo finisher' },
      { name: 'Block HP Durability', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `+${Math.round((Math.min(STAT_SOFT_CAP, hp) / STAT_SOFT_CAP) * 30)}% Guard` }
    ]
  },
  // --- Legendary ---
  beyondTheSea: {
    name: 'BEYOND THE SEA', auraColor: '#22d3ee', pvpTier: 'A', pveTier: 'A', primaryStat: 'abi',
    archetype: 'Aquatic Summoner & Pressure Zoner',
    scalingSummary: 'Jellyfish Summon and Humu Summon lifespan scales directly with Ability.',
    gearSummary: "Pesci's Jacket (+5% Water Stand DMG) + Ability gear.",
    t75: { hp: 75, str: 30, abi: 120 }, t100: { hp: 100, str: 45, abi: 155 },
    moves: [
      { name: 'Jellyfish Sting', baseDmg: 24, strRatio: 0.15, abiRatio: 0.85, tag: '15% STR / 85% ABI', note: 'Lifespan scales w/ ABI' },
      { name: 'Humu Swarm Bite', baseDmg: 28, strRatio: 0.2, abiRatio: 0.8, tag: '20% STR / 80% ABI', note: 'Lifespan scales w/ ABI' },
      { name: 'Tidal Crash', baseDmg: 34, strRatio: 0.4, abiRatio: 0.6, tag: '40% STR / 60% ABI', note: 'AoE water knockback' },
      { name: 'Summon Lifespan', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `+${Math.min(50, Math.round((abi / 150) * 50))}% Lifespan` }
    ]
  },
  burningDownTheHouse: {
    name: 'BURNING DOWN THE HOUSE', auraColor: '#94a3b8', pvpTier: 'B', pveTier: 'B', primaryStat: 'str',
    archetype: 'Ghost Room Utility & Melee Fighter',
    scalingSummary: 'Not on the Ability scaling card. Standard Strength & Health scaling for trades and survivability.',
    gearSummary: 'Strength/Health gear + Hamon.',
    t75: { hp: 90, str: 115, abi: 20 }, t100: { hp: 125, str: 145, abi: 30 },
    moves: [
      { name: 'M1 Combo Chain', baseDmg: 22, strRatio: 1.0, abiRatio: 0.0, tag: '100% STR', note: 'Standard close-range' },
      { name: 'Ghost Object Strike', baseDmg: 28, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Heavy impact' },
      { name: 'Room Ambush', baseDmg: 32, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Punish combo' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  catchTheRainbow: {
    name: 'CATCH THE RAINBOW', auraColor: '#60a5fa', pvpTier: 'A', pveTier: 'A', primaryStat: 'abi',
    archetype: 'Rain-Blade Zoner & Mobility Assassin',
    scalingSummary: 'Motionless Rain creates +1 additional drop per arm for every 50 Ability points invested.',
    gearSummary: 'Ability/Strength hybrid gear + Weather/Pesci pieces.',
    t75: { hp: 65, str: 60, abi: 100 }, t100: { hp: 85, str: 65, abi: 150 },
    moves: [
      { name: 'Motionless Rain Drops', baseDmg: 26, strRatio: 0.15, abiRatio: 0.85, tag: '15% STR / 85% ABI', note: '+1 drop/arm per 50 ABI' },
      { name: 'Rain Mask Slash', baseDmg: 28, strRatio: 0.65, abiRatio: 0.35, tag: '65% STR / 35% ABI', note: 'Melee finisher' },
      { name: 'Suspended Drop Burst', baseDmg: 36, strRatio: 0.25, abiRatio: 0.75, tag: '25% STR / 75% ABI', note: 'Area denial spike' },
      { name: 'Extra Drops / Arm', isUtility: true, tag: '50-ABI Scale', getUtility: (hp, str, abi) => `+${Math.floor(abi / 50)} Drop(s) / Arm` }
    ]
  },
  death13: {
    name: 'DEATH 13', auraColor: '#a78bfa', pvpTier: 'B', pveTier: 'B', primaryStat: 'str',
    archetype: 'Scythe Brawler & Dream-Realm Duelist',
    scalingSummary: 'Not on the Ability scaling card. Standard Strength for realm/melee damage & Health for defense.',
    gearSummary: 'Strength/Health bruiser gear + Vampire.',
    t75: { hp: 85, str: 120, abi: 20 }, t100: { hp: 115, str: 155, abi: 30 },
    moves: [
      { name: 'Scythe Slash Combo', baseDmg: 26, strRatio: 0.95, abiRatio: 0.05, tag: '95% STR / 5% ABI', note: 'Fast bleeding swings' },
      { name: 'Dream Execution', baseDmg: 34, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Guard-break cleave' },
      { name: 'Nightmare Rush', baseDmg: 38, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Combo finisher' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  emperor: {
    name: 'EMPEROR', auraColor: '#facc15', pvpTier: 'A', pveTier: 'A', primaryStat: 'abi', secondaryStat: 'str',
    archetype: 'Homing Gunfighter & Kiting Zoner',
    scalingSummary: 'Hol Horse Philosophy time limit & Blind Shot bullet lifespan scale up to +50% longer. Emperor Pulemet movement penalty reduced by up to 35%.',
    gearSummary: "Laem Chabang's Holster (+5% Bullet DMG) + Ability gear.",
    t75: { hp: 60, str: 45, abi: 120 }, t100: { hp: 85, str: 65, abi: 150 },
    moves: [
      { name: 'Blind Shot (Homing)', baseDmg: 24, strRatio: 0.35, abiRatio: 0.65, tag: '35% STR / 65% ABI', note: 'Up to +50% bullet lifespan' },
      { name: 'Emperor Pulemet', baseDmg: 30, strRatio: 0.5, abiRatio: 0.5, tag: '50% STR / 50% ABI', note: 'Up to -35% move penalty' },
      { name: 'Glass Shatter Shot', baseDmg: 34, strRatio: 0.45, abiRatio: 0.55, tag: '45% STR / 55% ABI', note: 'Burst redirect' },
      { name: 'Pulemet Penalty Cut', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `-${Math.min(35, Math.round((abi / 150) * 35))}% Slow` }
    ]
  },
  kiss: {
    name: 'KISS (KIZZ)', auraColor: '#f472b6', pvpTier: 'A', pveTier: 'B', primaryStat: 'str',
    archetype: 'Sticker-Clone Brawler & Snap-Back Burst',
    scalingSummary: 'Not on the Ability scaling card. Standard Strength for brawling & Health for aggressive trades.',
    gearSummary: 'Strength/Health gear + Hamon.',
    t75: { hp: 85, str: 120, abi: 20 }, t100: { hp: 115, str: 155, abi: 30 },
    moves: [
      { name: 'Duplicate Limb M1s', baseDmg: 26, strRatio: 0.95, abiRatio: 0.05, tag: '95% STR / 5% ABI', note: 'Heavy brawler combo' },
      { name: 'Sticker Snap-Back', baseDmg: 32, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'High-damage recoil hit' },
      { name: 'Double Barrage', baseDmg: 38, strRatio: 0.95, abiRatio: 0.05, tag: '95% STR / 5% ABI', note: 'Close-quarters rush' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  magiciansRed: {
    name: "MAGICIAN'S RED", auraColor: '#f97316', pvpTier: 'A', pveTier: 'S', primaryStat: 'abi',
    archetype: 'Pyromancer Zoner & Homing Tracker',
    scalingSummary: 'Crossfire Hurricane range scales up to +50% further. Life Detector homing range, duration, turn speed, radius, & lifespan all scale up to +50%.',
    gearSummary: 'Ability gear + Zeppeli Hamon.',
    t75: { hp: 70, str: 30, abi: 125 }, t100: { hp: 95, str: 45, abi: 160 },
    moves: [
      { name: 'Crossfire Hurricane', baseDmg: 30, strRatio: 0.1, abiRatio: 0.9, tag: '10% STR / 90% ABI', note: 'Up to +50% range' },
      { name: 'Red Bind Slam', baseDmg: 26, strRatio: 0.35, abiRatio: 0.65, tag: '35% STR / 65% ABI', note: 'Lockdown fire tether' },
      { name: 'Life Detector Burst', baseDmg: 36, strRatio: 0.1, abiRatio: 0.9, tag: '10% STR / 90% ABI', note: '+50% homing radius/turn' },
      { name: 'Range & Homing Boost', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `+${Math.min(50, Math.round((abi / 150) * 50))}% Range/Turn` }
    ]
  },
  silverChariot: {
    name: 'SILVER CHARIOT', auraColor: '#e2e8f0', pvpTier: 'A', pveTier: 'A', primaryStat: 'str',
    archetype: 'Pure Melee Rapier Duelist',
    scalingSummary: 'Not on the Ability scaling card. Pure melee/rapier brawler — Strength scales M1s, Rapier Uppercut, & Chariot Barrage.',
    gearSummary: 'Strength/Health gear + Jonathan Hamon.',
    t75: { hp: 80, str: 125, abi: 20 }, t100: { hp: 110, str: 160, abi: 30 },
    moves: [
      { name: 'Rapier Thrust Chain', baseDmg: 26, strRatio: 1.0, abiRatio: 0.0, tag: '100% STR', note: 'Fast linear pokes' },
      { name: 'Rapier Uppercut', baseDmg: 30, strRatio: 0.95, abiRatio: 0.05, tag: '95% STR / 5% ABI', note: 'Combo launcher' },
      { name: 'Chariot Barrage', baseDmg: 38, strRatio: 1.0, abiRatio: 0.0, tag: '100% STR', note: 'Armor-off DPS rush' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  strengthStand: {
    name: 'STRENGTH', auraColor: '#94a3b8', pvpTier: 'B', pveTier: 'B', primaryStat: 'str',
    archetype: 'Bruiser & Terrain Grappler',
    scalingSummary: 'Not on the Ability scaling card. Standard Strength & Health scaling for heavy brawling.',
    gearSummary: 'Tank Strength/Health gear + Vampire.',
    t75: { hp: 95, str: 115, abi: 15 }, t100: { hp: 130, str: 150, abi: 20 },
    moves: [
      { name: 'Heavy Swing', baseDmg: 28, strRatio: 0.95, abiRatio: 0.05, tag: '95% STR / 5% ABI', note: 'High-impact strike' },
      { name: 'Anchor Slam', baseDmg: 34, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'AoE guard-break' },
      { name: 'Crushing Grip', baseDmg: 36, strRatio: 0.95, abiRatio: 0.05, tag: '95% STR / 5% ABI', note: 'Close-range burst' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  // --- Epic ---
  cheapTrick: {
    name: 'CHEAP TRICK', auraColor: '#a3e635', pvpTier: 'C', pveTier: 'C', primaryStat: 'str',
    archetype: 'Gimmick / Back-Latch Utility Stand',
    scalingSummary: 'Not on the Ability scaling card. Gimmick Stand — invest in Health for survivability.',
    gearSummary: 'High-Health tank accessories.',
    t75: { hp: 150, str: 45, abi: 30 }, t100: { hp: 200, str: 60, abi: 40 },
    moves: [
      { name: 'Standard M1 Chain', baseDmg: 20, strRatio: 1.0, abiRatio: 0.0, tag: '100% STR', note: 'Base melee' },
      { name: 'Heavy Strike', baseDmg: 24, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Block break' },
      { name: 'Back-Latch Trick', isUtility: true, tag: 'Gimmick', getUtility: () => 'Survival Focus' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  gloryDays: {
    name: 'GLORY DAYS', auraColor: '#fbbf24', pvpTier: 'B', pveTier: 'B', primaryStat: 'abi', secondaryStat: 'str',
    archetype: 'Ammo-Scaling Gunfighter',
    scalingSummary: 'Mag Size increases by +1 round for every 30 Ability points invested.',
    gearSummary: "Bobby Jean's Hat / Laem Chabang's Holster (+Bullet DMG) + Ability.",
    t75: { hp: 60, str: 45, abi: 120 }, t100: { hp: 85, str: 65, abi: 150 },
    moves: [
      { name: 'Standard Shot', baseDmg: 20, strRatio: 0.55, abiRatio: 0.45, tag: '55% STR / 45% ABI', note: 'Extended mag poke' },
      { name: 'Suppression Burst', baseDmg: 30, strRatio: 0.5, abiRatio: 0.5, tag: '50% STR / 50% ABI', note: 'Multi-round spray' },
      { name: 'Mag Size Bonus', isUtility: true, tag: '30-ABI Scale', getUtility: (hp, str, abi) => `+${Math.floor(abi / 30)} Extra Rounds` },
      { name: 'Reload Pressure', isUtility: true, tag: 'Utility', getUtility: () => 'Scales w/ ABI' }
    ]
  },
  notoriousBIG: {
    name: 'NOTORIOUS B.I.G', auraColor: '#fb7185', pvpTier: 'B', pveTier: 'B', primaryStat: 'str',
    archetype: 'Pursuit & Tank Bruiser',
    scalingSummary: 'Not on the Ability scaling card. Standard Strength & Health scaling for chasing and trading.',
    gearSummary: 'Health/Strength tank gear + Vampire.',
    t75: { hp: 100, str: 110, abi: 15 }, t100: { hp: 135, str: 145, abi: 20 },
    moves: [
      { name: 'Flesh Swipe', baseDmg: 24, strRatio: 0.95, abiRatio: 0.05, tag: '95% STR / 5% ABI', note: 'Close-range hit' },
      { name: 'Velocity Lunge', baseDmg: 30, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Chases fast foes' },
      { name: 'Devour Finisher', baseDmg: 36, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Heavy slam' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  rollingStones: {
    name: 'ROLLING STONES', auraColor: '#cbd5e1', pvpTier: 'B', pveTier: 'B', primaryStat: 'abi',
    archetype: 'Fate-Tracking Juggernaut & Support Glue',
    scalingSummary: "Super Glue healing & duration scale up to +50%. Begins moving up to 33% sooner. Within Death's Reach triggers earlier (10s → 15s max).",
    gearSummary: 'Ability/Health gear + Vampire.',
    t75: { hp: 85, str: 20, abi: 120 }, t100: { hp: 115, str: 35, abi: 150 },
    moves: [
      { name: 'Stone Slam', baseDmg: 28, strRatio: 0.35, abiRatio: 0.65, tag: '35% STR / 65% ABI', note: 'Heavy boulder hit' },
      { name: 'Super Glue Heal/Buff', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `+${Math.min(50, Math.round((abi / 150) * 50))}% Heal/Dur` },
      { name: 'Move Windup Reduction', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `-${Math.min(33, Math.round((abi / 150) * 33))}% Delay` },
      { name: "Within Death's Reach", isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `${(10 + Math.min(5, (abi / 150) * 5)).toFixed(1)}s Trigger` }
    ]
  },
  sixPistols: {
    name: 'SIX PISTOLS', auraColor: '#f59e0b', pvpTier: 'A', pveTier: 'A', primaryStat: 'str',
    archetype: 'Ricochet Marksman & Combo Extender',
    scalingSummary: 'Not on the Ability scaling card. Strength scales bullet damage; Health supports close-to-mid trades.',
    gearSummary: "Laem Chabang's Holster / Bobby Jean's Hat (+Bullet DMG) + Strength.",
    t75: { hp: 70, str: 130, abi: 25 }, t100: { hp: 100, str: 160, abi: 40 },
    moves: [
      { name: 'Standard Bullet Shot', baseDmg: 22, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Fast mid-range poke' },
      { name: 'Ricochet Redirect', baseDmg: 30, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Curves around block' },
      { name: 'Number 1–7 Volley', baseDmg: 40, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Full cylinder burst' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  smokeOnTheWater: {
    name: 'SMOKE ON THE WATER', auraColor: '#38bdf8', pvpTier: 'B', pveTier: 'A', primaryStat: 'abi',
    archetype: 'Puddle Control & Heat DoT Zoner',
    scalingSummary: 'Boil & Pressure Cooker durations scale up to +50% longer. Super Soaker & Hot Potato puddles scale up to +50% wider/deeper. Heat self-damage reduced by up to 1/3rd.',
    gearSummary: 'Ability/Health gear + Zeppeli Hamon.',
    t75: { hp: 80, str: 25, abi: 120 }, t100: { hp: 110, str: 40, abi: 150 },
    moves: [
      { name: 'Super Soaker / Hot Potato', baseDmg: 26, strRatio: 0.15, abiRatio: 0.85, tag: '15% STR / 85% ABI', note: '+50% puddle width/depth' },
      { name: 'Pressure Cooker Burst', baseDmg: 34, strRatio: 0.1, abiRatio: 0.9, tag: '10% STR / 90% ABI', note: '+50% duration' },
      { name: 'Boil Duration Bonus', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `+${Math.min(50, Math.round((abi / 150) * 50))}% Duration` },
      { name: 'Heat Self-DMG Cut', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `-${Math.min(33, Math.round((abi / 150) * 33))}% Self-DMG` }
    ]
  },
  superFly: {
    name: 'SUPER FLY', auraColor: '#94a3b8', pvpTier: 'B', pveTier: 'C', primaryStat: 'abi', secondaryStat: 'hp',
    archetype: 'Reflective Pylon Trap & Tank',
    scalingSummary: "Damage Redirection's max damage stored scales with Ability, from 120 up to a max of 180.",
    gearSummary: 'High Ability + Health accessories.',
    t75: { hp: 90, str: 15, abi: 120 }, t100: { hp: 125, str: 25, abi: 150 },
    moves: [
      { name: 'Pylon Swing', baseDmg: 22, strRatio: 0.7, abiRatio: 0.3, tag: '70% STR / 30% ABI', note: 'Melee knockback' },
      { name: 'Stored Damage Burst', baseDmg: 32, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI', note: 'Reflects stored hits' },
      { name: 'Max Redirection Cap', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `${Math.min(180, Math.round(120 + (abi / 150) * 60))} Max DMG` },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  theGratefulDead: {
    name: 'THE GRATEFUL DEAD', auraColor: '#c084fc', pvpTier: 'A', pveTier: 'A', primaryStat: 'abi',
    archetype: 'Aging Mist Debuffer & Area Controller',
    scalingSummary: 'Withering Mist range & aging stacks/tick scale up to +50%. Senior Citizen EX gain up to +50%, aging stacks -33%. Ice Pack & unclaimed ice lifespan up to +50% longer.',
    gearSummary: 'Ability/Health gear + Vampire.',
    t75: { hp: 80, str: 25, abi: 120 }, t100: { hp: 110, str: 40, abi: 150 },
    moves: [
      { name: 'Withering Mist Tick', baseDmg: 22, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI', note: '+50% range & stacks/tick' },
      { name: 'Grab & Age Slam', baseDmg: 30, strRatio: 0.45, abiRatio: 0.55, tag: '45% STR / 55% ABI', note: 'Close-range finisher' },
      { name: 'Senior Citizen EX Gain', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `+${Math.min(50, Math.round((abi / 150) * 50))}% EX / -${Math.min(33, Math.round((abi / 150) * 33))}% Stacks` },
      { name: 'Ice Pack Lifespan', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `+${Math.min(50, Math.round((abi / 150) * 50))}% Lifespan` }
    ]
  },
  tubularBells: {
    name: 'TUBULAR BELLS', auraColor: '#38bdf8', pvpTier: 'B', pveTier: 'A', primaryStat: 'abi',
    archetype: 'Balloon Animal Summoner & Tracker',
    scalingSummary: "Inflate Balloons' balloon slots increase by +1 per 30 ABI. Pick Up Scent, Balloon Flower, & Balloon Parade durations scale up to +50% longer.",
    gearSummary: 'Ability gear + Zeppeli Hamon.',
    t75: { hp: 75, str: 20, abi: 130 }, t100: { hp: 100, str: 40, abi: 160 },
    moves: [
      { name: 'Balloon Dog Strike', baseDmg: 24, strRatio: 0.1, abiRatio: 0.9, tag: '10% STR / 90% ABI', note: 'Homing metal balloon' },
      { name: 'Balloon Parade Burst', baseDmg: 34, strRatio: 0.1, abiRatio: 0.9, tag: '10% STR / 90% ABI', note: '+50% duration' },
      { name: 'Extra Balloon Slots', isUtility: true, tag: '30-ABI Scale', getUtility: (hp, str, abi) => `+${Math.floor(abi / 30)} Slot(s)` },
      { name: 'Scent / Flower Dur.', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `+${Math.min(50, Math.round((abi / 150) * 50))}% Duration` }
    ]
  },
  walkingHeart: {
    name: 'WALKING HEART', auraColor: '#fb7185', pvpTier: 'B', pveTier: 'B', primaryStat: 'abi', secondaryStat: 'str',
    archetype: 'Spiked-Heel Melee & Reach Controller',
    scalingSummary: 'Highest Heels duration scales from 10s up to a max of 15s with Ability. Heel length and other moves remain fixed.',
    gearSummary: 'Hybrid Strength/Ability gear + Hamon.',
    t75: { hp: 70, str: 70, abi: 85 }, t100: { hp: 90, str: 90, abi: 120 },
    moves: [
      { name: 'Heel Spike Thrust', baseDmg: 26, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Mid-range pierce' },
      { name: 'Highest Heels Kick', baseDmg: 32, strRatio: 0.8, abiRatio: 0.2, tag: '80% STR / 20% ABI', note: 'Duration scales w/ ABI' },
      { name: 'Highest Heels Dur.', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `${(10 + Math.min(5, (abi / 150) * 5)).toFixed(1)}s / 15s Max` },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  // --- Rare ---
  twoHundredBalloons: {
    name: '200 BALLOONS', auraColor: '#f472b6', pvpTier: 'C', pveTier: 'B', primaryStat: 'abi',
    archetype: 'Balloon Bomb & EX-Efficiency Zoner',
    scalingSummary: "Inflate's Slam variant creates +1 more balloon per 30 ABI (up to +5 extra). Total Balloons' EX meter drain is reduced by up to 1/3rd.",
    gearSummary: 'Ability gear + Zeppeli Hamon.',
    t75: { hp: 70, str: 25, abi: 130 }, t100: { hp: 95, str: 45, abi: 160 },
    moves: [
      { name: 'Inflate Slam Burst', baseDmg: 26, strRatio: 0.15, abiRatio: 0.85, tag: '15% STR / 85% ABI', note: '+1 balloon per 30 ABI' },
      { name: 'Total Balloons Barrage', baseDmg: 34, strRatio: 0.1, abiRatio: 0.9, tag: '10% STR / 90% ABI', note: 'Reduced EX drain' },
      { name: 'Extra Slam Balloons', isUtility: true, tag: '30-ABI Scale', getUtility: (hp, str, abi) => `+${Math.min(5, Math.floor(abi / 30))} / 5 Max` },
      { name: 'EX Drain Reduction', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `-${Math.min(33, Math.round((abi / 150) * 33))}% Drain` }
    ]
  },
  beachBoy: {
    name: 'BEACH BOY', auraColor: '#38bdf8', pvpTier: 'B', pveTier: 'B', primaryStat: 'str',
    archetype: 'Fishing-Line Pull & Melee Catcher',
    scalingSummary: 'Not on the Ability scaling card. Standard Strength & Health scaling for hook damage and trades.',
    gearSummary: "Pesci's Jacket (+5% Water Stand DMG) + Strength gear.",
    t75: { hp: 80, str: 120, abi: 25 }, t100: { hp: 110, str: 155, abi: 35 },
    moves: [
      { name: 'Hook Pull & Slash', baseDmg: 26, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Reels targets in' },
      { name: 'Internal Line Rip', baseDmg: 34, strRatio: 0.95, abiRatio: 0.05, tag: '95% STR / 5% ABI', note: 'Burst execute' },
      { name: 'Casting Poke', baseDmg: 22, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Range opener' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  cinderella: {
    name: 'CINDERELLA', auraColor: '#fbcfe8', pvpTier: 'C', pveTier: 'C', primaryStat: 'str',
    archetype: 'Utility & Cosmetic Support Stand',
    scalingSummary: 'Not on the Ability scaling card. Standard Health/Utility focus for survivability.',
    gearSummary: 'Health/Utility gear.',
    t75: { hp: 140, str: 55, abi: 30 }, t100: { hp: 185, str: 75, abi: 40 },
    moves: [
      { name: 'Standard M1 Chain', baseDmg: 20, strRatio: 1.0, abiRatio: 0.0, tag: '100% STR', note: 'Base melee' },
      { name: 'Face Swap Utility', isUtility: true, tag: 'Support', getUtility: () => 'Cosmetic Swap' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` },
      { name: 'Guard Bonus', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `+${Math.round((Math.min(STAT_SOFT_CAP, hp) / STAT_SOFT_CAP) * 30)}% Guard` }
    ]
  },
  heyYa: {
    name: 'HEY YA!', auraColor: '#fde047', pvpTier: 'C', pveTier: 'C', primaryStat: 'str',
    archetype: 'Luck & Support Buff Stand',
    scalingSummary: 'Not on the Ability scaling card. Luck/support Stand — focus on Health for survivability and Strength for sub-ability punches.',
    gearSummary: 'Health/Strength gear + Hamon.',
    t75: { hp: 130, str: 75, abi: 20 }, t100: { hp: 170, str: 100, abi: 30 },
    moves: [
      { name: 'Standard M1 Chain', baseDmg: 20, strRatio: 1.0, abiRatio: 0.0, tag: '100% STR', note: 'Hamon-boosted hits' },
      { name: 'Pep Talk Buff', isUtility: true, tag: 'Support', getUtility: () => 'Luck & Dodge Aid' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` },
      { name: 'Guard Bonus', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `+${Math.round((Math.min(STAT_SOFT_CAP, hp) / STAT_SOFT_CAP) * 30)}% Guard` }
    ]
  },
  lyinEyes: {
    name: "LYIN' EYES", auraColor: '#cbd5e1', pvpTier: 'C', pveTier: 'C', primaryStat: 'str',
    archetype: 'Rare Brawler & Utility Stand',
    scalingSummary: 'Not on the Ability scaling card. Standard Strength & Health scaling.',
    gearSummary: 'Strength/Health gear.',
    t75: { hp: 85, str: 115, abi: 25 }, t100: { hp: 115, str: 150, abi: 35 },
    moves: [
      { name: 'Primary M1 Chain', baseDmg: 22, strRatio: 1.0, abiRatio: 0.0, tag: '100% STR', note: 'Melee chain' },
      { name: 'Heavy Guard Break', baseDmg: 26, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Block break' },
      { name: 'Signature Strike', baseDmg: 30, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Punish hit' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  smoothOperators: {
    name: 'SMOOTH OPERATORS', auraColor: '#2dd4bf', pvpTier: 'B', pveTier: 'B', primaryStat: 'abi',
    archetype: 'EX Displacement & Debuff Support',
    scalingSummary: 'All special effects from EX moves have their duration scale with Ability, up to +50% longer.',
    gearSummary: 'Ability/Health gear + Zeppeli Hamon.',
    t75: { hp: 75, str: 30, abi: 120 }, t100: { hp: 100, str: 45, abi: 155 },
    moves: [
      { name: 'EX Slide / Shift', baseDmg: 24, strRatio: 0.2, abiRatio: 0.8, tag: '20% STR / 80% ABI', note: 'Up to +50% effect dur.' },
      { name: 'Colony Poke', baseDmg: 22, strRatio: 0.35, abiRatio: 0.65, tag: '35% STR / 65% ABI', note: 'Disruptive jab' },
      { name: 'EX Effect Duration', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `+${Math.min(50, Math.round((abi / 150) * 50))}% Duration` },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  theMattekudasai: {
    name: 'THE MATTEKUDASAI', auraColor: '#94a3b8', pvpTier: 'C', pveTier: 'C', primaryStat: 'str',
    archetype: 'Trap & Utility Support Stand',
    scalingSummary: 'Not on the Ability scaling card. Utility/trap Stand — invest in Health for survivability.',
    gearSummary: 'Health/Utility gear.',
    t75: { hp: 140, str: 55, abi: 30 }, t100: { hp: 185, str: 75, abi: 40 },
    moves: [
      { name: 'Standard M1 Chain', baseDmg: 20, strRatio: 1.0, abiRatio: 0.0, tag: '100% STR', note: 'Base melee' },
      { name: 'Transform Trap', isUtility: true, tag: 'Utility', getUtility: () => 'Support Item Copy' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` },
      { name: 'Guard Bonus', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `+${Math.round((Math.min(STAT_SOFT_CAP, hp) / STAT_SOFT_CAP) * 30)}% Guard` }
    ]
  },
  theSun: {
    name: 'THE SUN', auraColor: '#fb923c', pvpTier: 'C', pveTier: 'B', primaryStat: 'abi',
    archetype: 'Thermal Beam & Giant Area Zoner',
    scalingSummary: "The Sun's model size scales with Ability, capped at 2× its normal size.",
    gearSummary: 'High-Ability gear + Vampire or Hamon.',
    t75: { hp: 75, str: 20, abi: 130 }, t100: { hp: 100, str: 40, abi: 160 },
    moves: [
      { name: 'Solar Laser Beam', baseDmg: 28, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI', note: 'Thermal ranged poke' },
      { name: 'Heat Wave Tick', baseDmg: 22, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI', note: 'AoE zone burn' },
      { name: 'Model Size Multiplier', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `${(1 + Math.min(1, abi / 150)).toFixed(2)}× Size (Max 2×)` },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  towerOfGray: {
    name: 'TOWER OF GRAY', auraColor: '#a3e635', pvpTier: 'B', pveTier: 'B', primaryStat: 'abi',
    archetype: 'High-Speed Acid Spit Zoner',
    scalingSummary: 'Acid Spit fires +1 additional glob per 30 points in Ability, up to +5 extra.',
    gearSummary: 'Ability gear + Zeppeli Hamon.',
    t75: { hp: 65, str: 30, abi: 130 }, t100: { hp: 90, str: 50, abi: 160 },
    moves: [
      { name: 'Acid Spit Volley', baseDmg: 22, strRatio: 0.0, abiRatio: 1.0, tag: '100% ABI', note: '+1 glob per 30 ABI' },
      { name: 'Stinger Rush', baseDmg: 28, strRatio: 0.45, abiRatio: 0.55, tag: '45% STR / 55% ABI', note: 'Fast linear pierce' },
      { name: 'Extra Acid Globs', isUtility: true, tag: '30-ABI Scale', getUtility: (hp, str, abi) => `+${Math.min(5, Math.floor(abi / 30))} / 5 Extra Globs` },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  yellowTemperance: {
    name: 'YELLOW TEMPERANCE', auraColor: '#facc15', pvpTier: 'B', pveTier: 'B', primaryStat: 'str',
    archetype: 'Tank Armor & Melee Assimilation',
    scalingSummary: 'Not on the Ability scaling card. Standard Strength & Health scaling for armor tanking and brawling.',
    gearSummary: 'Health/Strength tank gear + Vampire.',
    t75: { hp: 95, str: 115, abi: 15 }, t100: { hp: 130, str: 150, abi: 20 },
    moves: [
      { name: 'Ooze Punch Chain', baseDmg: 24, strRatio: 0.95, abiRatio: 0.05, tag: '95% STR / 5% ABI', note: 'Armor-backed trades' },
      { name: 'Assimilation Grab', baseDmg: 30, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Heavy grab punish' },
      { name: 'Heavy Slam', baseDmg: 34, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Guard-break hit' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  yoYoMa: {
    name: 'YO-YO MA', auraColor: '#86efac', pvpTier: 'C', pveTier: 'C', primaryStat: 'str',
    archetype: 'Utility & Acid Spit Support Stand',
    scalingSummary: 'Not on the Ability scaling card. Standard Health/Strength scaling for survivability.',
    gearSummary: "Trader's Sticky Hat / Health gear.",
    t75: { hp: 130, str: 70, abi: 25 }, t100: { hp: 170, str: 95, abi: 35 },
    moves: [
      { name: 'Standard M1 Chain', baseDmg: 20, strRatio: 1.0, abiRatio: 0.0, tag: '100% STR', note: 'Base melee' },
      { name: 'Acid Saliva', baseDmg: 24, strRatio: 0.5, abiRatio: 0.5, tag: '50% STR / 50% ABI', note: 'DoT annoyance' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` },
      { name: 'Guard Bonus', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `+${Math.round((Math.min(STAT_SOFT_CAP, hp) / STAT_SOFT_CAP) * 30)}% Guard` }
    ]
  },
  // --- Special, Quest, Exclusive & Rework ---
  jojosapiens: {
    name: 'JOJOSAPIENS', auraColor: '#f5df18', pvpTier: 'A', pveTier: 'A', primaryStat: 'str',
    archetype: 'Quest Exclusive All-Rounder (45 Stands)',
    scalingSummary: 'Not on the Ability scaling card. Standard Strength & Health scaling.',
    gearSummary: 'Strength/Health gear + Hamon or Vampire.',
    t75: { hp: 85, str: 120, abi: 20 }, t100: { hp: 115, str: 155, abi: 30 },
    moves: [
      { name: 'Primary M1 Chain', baseDmg: 26, strRatio: 1.0, abiRatio: 0.0, tag: '100% STR', note: 'Melee chain' },
      { name: 'Heavy Guard Break', baseDmg: 32, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Block shatter' },
      { name: 'Quest Finisher', baseDmg: 38, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Burst combo' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  heavensDoorPrime: {
    name: "HEAVEN'S DOOR PRIME", auraColor: '#0ea5e9', pvpTier: 'S', pveTier: 'A', primaryStat: 'abi',
    archetype: 'Exclusive Controller & Command Debuffer',
    scalingSummary: "Same Ability scaling kit as Heaven's Door: Written Command duration up to +50% longer, Safety Lock prevents up to +3 additional attacks.",
    gearSummary: "Rohan's Jacket & Pants (+10 ABI set) + Zeppeli Hamon.",
    t75: { hp: 70, str: 30, abi: 125 }, t100: { hp: 95, str: 45, abi: 160 },
    moves: [
      { name: 'Prime Written Command', baseDmg: 26, strRatio: 0.15, abiRatio: 0.85, tag: '15% STR / 85% ABI', note: 'Up to +50% debuff duration' },
      { name: 'Prime Page Slash', baseDmg: 28, strRatio: 0.5, abiRatio: 0.5, tag: '50% STR / 50% ABI', note: 'Mid-range punish' },
      { name: 'Safety Lock', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `Blocks +${Math.min(3, Math.floor(abi / 40))} Extra Hits` },
      { name: 'Command Duration Bonus', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `+${Math.min(50, Math.round((abi / 150) * 50))}% Duration` }
    ]
  },
  dollyDagger: {
    name: 'DOLLY DAGGER', auraColor: '#fb7185', pvpTier: 'A', pveTier: 'B', primaryStat: 'str',
    archetype: 'Ranked Exclusive Counter & Duelist',
    scalingSummary: 'Not on the Ability scaling card. Standard Strength & Health scaling.',
    gearSummary: 'Strength/Health gear + Vampire.',
    t75: { hp: 85, str: 120, abi: 20 }, t100: { hp: 115, str: 155, abi: 30 },
    moves: [
      { name: 'Dagger Slash Chain', baseDmg: 26, strRatio: 0.95, abiRatio: 0.05, tag: '95% STR / 5% ABI', note: 'Fast melee' },
      { name: 'Damage Transfer Counter', baseDmg: 32, strRatio: 0.85, abiRatio: 0.15, tag: '85% STR / 15% ABI', note: 'Punishes heavy hits' },
      { name: 'Ranked Finisher', baseDmg: 36, strRatio: 0.9, abiRatio: 0.1, tag: '90% STR / 10% ABI', note: 'Execute strike' },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  },
  westEndGirl: {
    name: 'WEST END GIRL', auraColor: '#34d399', pvpTier: 'B', pveTier: 'B', primaryStat: 'abi',
    archetype: 'Rework / Testing — Mobility & Utility Zoner',
    scalingSummary: 'Money Case lifespan & Gap Traverse range scale with Ability, up to +50% longer.',
    gearSummary: 'Ability/Health gear + Hamon.',
    t75: { hp: 75, str: 30, abi: 120 }, t100: { hp: 100, str: 45, abi: 155 },
    moves: [
      { name: 'Gap Traverse Strike', baseDmg: 26, strRatio: 0.35, abiRatio: 0.65, tag: '35% STR / 65% ABI', note: 'Up to +50% range' },
      { name: 'Money Case Trap', baseDmg: 28, strRatio: 0.15, abiRatio: 0.85, tag: '15% STR / 85% ABI', note: 'Up to +50% lifespan' },
      { name: 'Traverse & Lifespan', isUtility: true, tag: 'ABI Scaling', getUtility: (hp, str, abi) => `+${Math.min(50, Math.round((abi / 150) * 50))}% Range/Dur` },
      { name: 'Max HP Pool', isUtility: true, tag: 'HP Scaling', getUtility: (hp) => `${estimateMaxHpFromStat(hp)} Max HP` }
    ]
  }
};

// ============================================================================
// PURE HELPER FUNCTIONS
// ============================================================================
function clamp(val, min, max) {
  const n = Number(val);
  return Number.isNaN(n) ? min : Math.min(max, Math.max(min, Math.round(n)));
}

function getStatDamageMultiplier(activeStat) {
  const basePoints = Math.min(STAT_SOFT_CAP, activeStat);
  const overflowPoints = Math.max(0, activeStat - STAT_SOFT_CAP);
  return 1 + basePoints * 0.005 + overflowPoints * 0.0015;
}

function estimateMaxHpFromStat(activeHp) {
  const basePoints = Math.min(STAT_SOFT_CAP, activeHp);
  const overflowPoints = Math.max(0, activeHp - STAT_SOFT_CAP);
  return Math.round(100 + (basePoints / STAT_SOFT_CAP) * 250 + overflowPoints * 0.35);
}

function formatSignedStat(val, label) {
  return `${val >= 0 ? '+' : ''}${val} ${label}`;
}

function formatMathEq(invVal, gearVal) {
  return gearVal >= 0 ? `${invVal} + ${gearVal} =` : `${invVal} - ${Math.abs(gearVal)} =`;
}

function getTierBadgeClasses(tier) {
  if (tier.startsWith('S')) return 'bg-[#f5df18]/10 border-[#f5df18]/35 text-[#f5df18]';
  if (tier.startsWith('A')) return 'bg-sky-400/10 border-sky-400/30 text-sky-400';
  if (tier.startsWith('B')) return 'bg-emerald-400/10 border-emerald-400/30 text-emerald-400';
  return 'bg-white/5 border-[#252a35] text-[#8b94a5]';
}

function computeAccessoryTotals(accMode, equippedAccessories, accHp, accStr, accAbi, dioMultiplier) {
  if (accMode === 'custom') {
    return { hp: accHp, str: accStr, abi: accAbi, dioMult: dioMultiplier, activeSets: [] };
  }
  let hp = 0;
  let str = 0;
  let abi = 0;
  const equippedSet = new Set(equippedAccessories);
  equippedAccessories.forEach((accId) => {
    const item = ACCESSORY_DATABASE.find((a) => a.id === accId);
    if (item) {
      hp += item.hp;
      str += item.str;
      abi += item.abi;
    }
  });
  const activeSets = [];
  ACCESSORY_SETS.forEach((s) => {
    if (s.pieces.every((pId) => equippedSet.has(pId))) {
      hp += s.hp;
      str += s.str;
      abi += s.abi;
      activeSets.push(s);
    }
  });
  return { hp, str, abi, dioMult: false, activeSets };
}

function getPresetsForStand(standKey) {
  const tpl = STAND_TEMPLATES[standKey] || STAND_TEMPLATES.weatherReport;
  if (tpl.primaryStat === 'abi') {
    return [
      { key: 'recommended', label: 'Recommended', desc: 'Curated meta spread balancing Ability breakpoints with raid/PvP survivability.' },
      { key: 'primaryFocus', label: 'Ability Focus', wHp: 0.28, wStr: 0.06, wAbi: 0.66, desc: 'Ability Focus (~66% ABI / ~28% HP / ~6% STR, capped at 226): Maximizes Ability-scaled skills, DoTs, and 30-ABI milestones.' },
      { key: 'balanced', label: 'Balanced', wHp: 0.40, wStr: 0.10, wAbi: 0.50, desc: 'Balanced (~50% ABI / ~40% HP / ~10% STR): High survivability and Guard pool while keeping strong Ability damage.' },
      { key: 'hybrid', label: 'Hybrid', wHp: 0.28, wStr: 0.27, wAbi: 0.45, desc: 'Hybrid (~45% ABI / ~27% STR / ~28% HP): Splits offense between Ability skills and Strength-scaled M1s/barrages.' },
      { key: 'softCapFocus', label: '226 ABI Soft Cap', desc: '226 ABI Soft Cap: Pushes Ability right to the 226 soft cap first and invests remaining SP into Health.' }
    ];
  }
  return [
    { key: 'recommended', label: 'Recommended', desc: 'Curated meta spread hitting key Strength & Time-Stop/utility thresholds.' },
    { key: 'primaryFocus', label: 'Strength Focus', wHp: 0.28, wStr: 0.66, wAbi: 0.06, desc: 'Strength Focus (~66% STR / ~28% HP / ~6% ABI, capped at 226): Maximizes melee barrages, guard breaks, and Strength projectiles.' },
    { key: 'balanced', label: 'Balanced', wHp: 0.40, wStr: 0.50, wAbi: 0.10, desc: 'Balanced (~50% STR / ~40% HP / ~10% ABI): Durable frontline brawler spread for consistent trades.' },
    { key: 'hybrid', label: 'Hybrid', wHp: 0.24, wStr: 0.42, wAbi: 0.34, desc: 'Hybrid (~42% STR / ~34% ABI / ~24% HP): Blends Strength burst with high Ability utility & Time-Stop/special scaling.' },
    { key: 'softCapFocus', label: '226 STR Soft Cap', desc: '226 STR Soft Cap: Pushes Strength right to the 226 soft cap first and invests remaining SP into Health.' }
  ];
}

function getActivePresetObj(standKey, presetKey) {
  const list = getPresetsForStand(standKey);
  return list.find((p) => p.key === presetKey) || list[0];
}

function getInterpolatedTargetTotals(standKey, budget) {
  const tpl = STAND_TEMPLATES[standKey] || STAND_TEMPLATES.weatherReport;
  if (budget <= 225) {
    const ratio = budget / 225;
    return {
      hp: Math.min(STAT_SOFT_CAP, Math.round(tpl.t75.hp * ratio)),
      str: Math.min(STAT_SOFT_CAP, Math.round(tpl.t75.str * ratio)),
      abi: Math.min(STAT_SOFT_CAP, Math.round(tpl.t75.abi * ratio))
    };
  }
  const alpha = Math.min(1, (budget - 225) / 75);
  return {
    hp: Math.min(STAT_SOFT_CAP, Math.round(tpl.t75.hp + (tpl.t100.hp - tpl.t75.hp) * alpha)),
    str: Math.min(STAT_SOFT_CAP, Math.round(tpl.t75.str + (tpl.t100.str - tpl.t75.str) * alpha)),
    abi: Math.min(STAT_SOFT_CAP, Math.round(tpl.t75.abi + (tpl.t100.abi - tpl.t75.abi) * alpha))
  };
}

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// ============================================================================
// BRIEF STAND ARROW INTRO ANIMATION
// ============================================================================
function IntroAnimation({ accent = '#f5df18', secondary = '#c084fc', bg = '#0c0e12', onComplete }) {
  const [phase, setPhase] = useState('charge'); // 'charge' -> 'pierce' -> 'reveal' -> 'fade'

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('pierce'), 650);
    const t2 = setTimeout(() => setPhase('reveal'), 1000);
    const t3 = setTimeout(() => setPhase('fade'), 2200);
    const t4 = setTimeout(() => {
      if (typeof onComplete === 'function') onComplete();
    }, 2700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  const speedLines = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const angle = (i / 18) * 360;
        const len = 90 + (i % 3) * 45;
        return { id: i, angle, len, delay: (i % 4) * 0.02 };
      }),
    []
  );

  const isImpact = phase === 'pierce' || phase === 'reveal';

  return (
    <div
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-500 ${
        phase === 'fade' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background: `radial-gradient(circle at 50% 50%, ${isImpact ? `${accent}26` : `${accent}12`} 0%, ${bg} 62%)`
      }}
      role="dialog"
      aria-label="Stand Arrow Intro Animation"
    >
      <style>{`
        @keyframes introRingSpin {
          0%   { transform: rotate(0deg) scale(0.75); opacity: 0; }
          40%  { opacity: 0.9; }
          100% { transform: rotate(90deg) scale(1); opacity: 0.7; }
        }
        @keyframes introStarPulse {
          0%   { transform: scale(0.4) rotate(-18deg); opacity: 0; filter: drop-shadow(0 0 0px #c0395b); }
          45%  { transform: scale(1.08) rotate(0deg); opacity: 1; filter: drop-shadow(0 0 18px #c0395b); }
          100% { transform: scale(1) rotate(0deg); opacity: 0.95; filter: drop-shadow(0 0 10px #c0395b); }
        }
        @keyframes introArrowStrike {
          0%   { transform: translate(-220px, -160px) rotate(36deg) scale(1.1); opacity: 0; }
          65%  { transform: translate(0, 0) rotate(36deg) scale(1); opacity: 1; }
          100% { transform: translate(12px, 9px) rotate(36deg) scale(0.96); opacity: 1; }
        }
        @keyframes introShockwave {
          0%   { transform: scale(0.2); opacity: 0.95; }
          100% { transform: scale(2.8); opacity: 0; }
        }
        @keyframes introFlash {
          0%   { opacity: 0.85; }
          100% { opacity: 0; }
        }
        @keyframes introTitlePop {
          0%   { transform: translateY(14px) scale(0.92); opacity: 0; letter-spacing: 0.4em; }
          100% { transform: translateY(0) scale(1); opacity: 1; letter-spacing: 0.22em; }
        }
        @keyframes introSpeedLine {
          0%   { transform: rotate(var(--ang)) translateX(28px) scaleX(0.3); opacity: 0; }
          35%  { opacity: 0.9; }
          100% { transform: rotate(var(--ang)) translateX(170px) scaleX(1.2); opacity: 0; }
        }
      `}</style>

      {/* Brief Impact Flash */}
      {phase === 'pierce' && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle, #ffffff 0%, ${accent} 35%, transparent 70%)`,
            animation: 'introFlash 0.32s ease-out forwards'
          }}
        />
      )}

      {/* Central Emblem Stage */}
      <div className="relative w-72 h-72 flex items-center justify-center">
        {/* Expanding Shockwave Rings */}
        {isImpact && (
          <>
            <div
              className="absolute w-44 h-44 rounded-full border-2 pointer-events-none"
              style={{ borderColor: accent, animation: 'introShockwave 0.65s ease-out forwards' }}
            />
            <div
              className="absolute w-32 h-32 rounded-full border pointer-events-none"
              style={{ borderColor: secondary, animation: 'introShockwave 0.55s ease-out 0.08s forwards' }}
            />
            {/* Anime Speed Lines Burst */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {speedLines.map((line) => (
                <div
                  key={line.id}
                  className="absolute h-[2px] origin-left rounded-full"
                  style={{
                    width: `${line.len}px`,
                    background: `linear-gradient(90deg, ${accent}, transparent)`,
                    '--ang': `${line.angle}deg`,
                    animation: `introSpeedLine 0.48s ease-out ${line.delay}s forwards`
                  }}
                />
              ))}
            </div>
          </>
        )}

        {/* Rotating Astrolabe Ring & Joestar Birthmark Star */}
        <svg
          viewBox="0 0 200 200"
          className="w-56 h-56 pointer-events-none"
          style={{ animation: 'introRingSpin 1.8s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
        >
          <circle cx="100" cy="100" r="88" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="3 8" opacity="0.45" />
          <circle cx="100" cy="100" r="72" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.7" />
          <circle cx="100" cy="100" r="54" fill="none" stroke={secondary} strokeWidth="0.9" strokeDasharray="6 6" opacity="0.55" />
          <polygon points="100,22 167,139 33,139" fill="none" stroke={accent} strokeWidth="1.2" opacity="0.6" />
        </svg>

        <div
          className="absolute flex items-center justify-center pointer-events-none"
          style={{
            animation: 'introStarPulse 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            transform: isImpact ? 'scale(1.16)' : 'scale(1)',
            transition: 'transform 0.2s ease'
          }}
        >
          <JoestarStarIcon className="w-20 h-20" color="#c0395b" />
        </div>

        {/* Piercing Stand Arrow (Ornate Wooden Shaft & Trefoil Gold Head) */}
        <svg
          viewBox="0 0 240 240"
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
          style={{ animation: 'introArrowStrike 0.42s cubic-bezier(0.22, 1, 0.36, 1) 0.25s both' }}
        >
          <defs>
            <linearGradient id="introArrowGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#92400e" />
              <stop offset="35%" stopColor="#d4af37" />
              <stop offset="55%" stopColor={accent} />
              <stop offset="85%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#a16207" />
            </linearGradient>
            <linearGradient id="introArrowWood" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5c3416" />
              <stop offset="45%" stopColor="#8c5425" />
              <stop offset="100%" stopColor="#3b1f0b" />
            </linearGradient>
            <radialGradient id="introArrowGlint" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="40%" stopColor={accent} stopOpacity="0.85" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Wooden Shaft with subtle grain lines */}
          <rect x="10" y="114.5" width="114" height="11" rx="2" fill="url(#introArrowWood)" stroke="#0c0e12" strokeWidth="1.6" />
          <line x1="18" y1="118" x2="118" y2="118" stroke="#3b1f0b" strokeWidth="1" opacity="0.65" />
          <line x1="14" y1="122" x2="115" y2="122" stroke="#b0723b" strokeWidth="0.9" opacity="0.45" />

          {/* Ribbed Golden Ferrule / Collar */}
          <path d="M122 112 L134 113 L134 127 L122 128 Z" fill="url(#introArrowGold)" stroke="#0c0e12" strokeWidth="1.4" strokeLinejoin="round" />
          <ellipse cx="123" cy="120" rx="2.6" ry="8.5" fill="#d4af37" stroke="#0c0e12" strokeWidth="1.3" />
          <ellipse cx="127" cy="120" rx="2.2" ry="7.8" fill={accent} stroke="#0c0e12" strokeWidth="1.1" />
          <path d="M134 113.5 L154 114 L154 126 L134 126.5 Z" fill="url(#introArrowGold)" stroke="#0c0e12" strokeWidth="1.4" />
          <ellipse cx="152" cy="120" rx="2.6" ry="7.2" fill="#d4af37" stroke="#0c0e12" strokeWidth="1.2" />

          {/* Ornate Curved Arrowhead with Barbs & Central Ridge */}
          <path
            d="M226 120 C210 100 184 86 154 84 L152 108 C164 102 176 104 176 112 C176 116 170 118 164 118 L153 116 L153 124 L164 122 C170 122 176 124 176 128 C176 136 164 138 152 132 L154 156 C184 154 210 140 226 120 Z"
            fill="url(#introArrowGold)"
            stroke="#0c0e12"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Raised Inner Bevel / Center Spine */}
          <path d="M153 120 L224 120" stroke="#0c0e12" strokeWidth="1.5" opacity="0.65" />
          <path d="M164 119 L219 119" stroke="#ffffff" strokeWidth="1" opacity="0.55" />

          {/* Upper Trefoil / Spade Cutout near Tip */}
          <path
            d="M196 120 C192 115 186 115 186 120 C186 125 192 125 196 120 Z"
            fill="#0c0e12"
          />
          <circle cx="195" cy="116.8" r="3.4" fill="#0c0e12" />
          <circle cx="195" cy="123.2" r="3.4" fill="#0c0e12" />
          <circle cx="200.5" cy="120" r="3.2" fill="#0c0e12" />

          {/* Decorative Symmetrical Filigree Engraving on Wings */}
          <path d="M162 93 C170 94 176 98 182 104 M169 98 C174 96 179 98 181 101" fill="none" stroke="#0c0e12" strokeWidth="1.1" strokeLinecap="round" opacity="0.72" />
          <path d="M162 147 C170 146 176 142 182 136 M169 142 C174 144 179 142 181 139" fill="none" stroke="#0c0e12" strokeWidth="1.1" strokeLinecap="round" opacity="0.72" />

          {/* Specular Star Glint on Leading Edge */}
          <circle cx="208" cy="103" r="8" fill="url(#introArrowGlint)" opacity="0.85" />
          <path d="M208 93 L209.5 101.5 L218 103 L209.5 104.5 L208 113 L206.5 104.5 L198 103 L206.5 101.5 Z" fill="#ffffff" opacity="0.9" />
        </svg>
      </div>

      {/* Crisp Title Reveal */}
      <div className="relative z-10 text-center -mt-3 flex flex-col items-center">
        <div
          className="font-mono text-[10px] uppercase tracking-[0.34em] mb-2"
          style={{ color: accent, opacity: isImpact ? 1 : 0, transition: 'opacity 0.25s ease' }}
        >
          STAND OUT • UPD 2.0
        </div>
        <div
          style={{
            opacity: 0,
            animation: isImpact ? 'introTitlePop 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.05s forwards' : 'none',
            filter: `drop-shadow(0 0 22px ${accent}55)`
          }}
        >
          <StatOutCubeLogo accent={accent} secondary={secondary} bg={bg} />
        </div>
      </div>

      {/* Skip Button */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute bottom-6 right-6 z-20 px-3 py-1.5 rounded-md bg-[#15181e] border border-[#252a35] font-mono text-[11px] text-[#cbd5e1] hover:text-white hover:border-[#f5df18]/50 transition"
      >
        Skip Intro
      </button>
    </div>
  );
}

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================
export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  // Core Calculator State
  const [level, setLevel] = useState(75);
  const [minusThreeOffset, setMinusThreeOffset] = useState(false);
  const [accMode, setAccMode] = useState('select');
  const [equippedAccessories, setEquippedAccessories] = useState(['dios-jacket', 'dios-pants']);
  const [accHp, setAccHp] = useState(15);
  const [accStr, setAccStr] = useState(15);
  const [accAbi, setAccAbi] = useState(20);
  const [dioMultiplier, setDioMultiplier] = useState(false);

  const [invHp, setInvHp] = useState(77);
  const [invStr, setInvStr] = useState(19);
  const [invAbi, setInvAbi] = useState(129);

  const [activeStand, setActiveStand] = useState('weatherReport');
  const [activePreset, setActivePreset] = useState('recommended');
  const [colorPreset, setColorPreset] = useState('part3');
  const [activeView, setActiveView] = useState('home');
  const [hubTab, setHubTab] = useState('stats');
  const [useUniversalDmg, setUseUniversalDmg] = useState(false);

  // Filters & Searches
  const [standSearch, setStandSearch] = useState('');
  const [standFilter, setStandFilter] = useState('all');
  const [builderAccSearch, setBuilderAccSearch] = useState('');
  const [builderAccCat, setBuilderAccCat] = useState('all');
  const [wikiAccSearch, setWikiAccSearch] = useState('');
  const [wikiAccCat, setWikiAccCat] = useState('all');

  // Saved Builds & UI Chrome
  const [savedBuilds, setSavedBuilds] = useState([]);
  const [homeSaveName, setHomeSaveName] = useState('');
  const [telemetrySaveName, setTelemetrySaveName] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [pngModal, setPngModal] = useState(null);
  const [imgFailed, setImgFailed] = useState({});
  const [headerCollapsed, setHeaderCollapsed] = useState(false);
  const [headerManualCollapse, setHeaderManualCollapse] = useState(false);

  const toastTimerRef = useRef(null);
  const dragStartYRef = useRef(null);
  const draggedRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const cmdInputRef = useRef(null);
  const standExportIconRef = useRef(null);

  const closePngModal = () => {
    setPngModal((prev) => {
      if (prev?.blobUrl) URL.revokeObjectURL(prev.blobUrl);
      return null;
    });
  };

  const showToast = (msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2400);
  };

  const activeTheme = JOJO_COLOR_PRESETS[colorPreset] || JOJO_COLOR_PRESETS.part3;

  // Load saved theme preset on mount
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme && JOJO_COLOR_PRESETS[savedTheme]) {
        setColorPreset(savedTheme);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSelectTheme = (presetId) => {
    if (!JOJO_COLOR_PRESETS[presetId]) return;
    setColorPreset(presetId);
    setThemeMenuOpen(false);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, presetId);
    } catch {
      // Ignore storage errors
    }
    showToast(`Theme switched to ${JOJO_COLOR_PRESETS[presetId].label}!`);
  };

  // Load saved builds from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSavedBuilds(parsed);
          return;
        }
      }
    } catch {
      // Ignore storage errors
    }
    setSavedBuilds([
      {
        id: 'default-wr-75',
        name: 'Lv.75 WEATHER REPORT (Balanced Gear)',
        level: 75,
        minusThreeOffset: false,
        accMode: 'custom',
        equippedAccessories: [],
        accHp: 15,
        accStr: 15,
        accAbi: 20,
        dioMultiplier: false,
        invHp: 77,
        invStr: 19,
        invAbi: 129,
        activeStand: 'weatherReport'
      },
      {
        id: 'default-hp-100',
        name: 'Lv.100 HERMIT PURPLE (Hamon Vine Catcher)',
        level: 100,
        minusThreeOffset: false,
        accMode: 'custom',
        equippedAccessories: [],
        accHp: 15,
        accStr: 15,
        accAbi: 20,
        dioMultiplier: false,
        invHp: 80,
        invStr: 100,
        invAbi: 120,
        activeStand: 'hermitPurple'
      }
    ]);
  }, []);

  // Keyboard shortcuts (Ctrl/Cmd + K and Esc)
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        if (cmdOpen) setCmdOpen(false);
        if (themeMenuOpen) setThemeMenuOpen(false);
        setPngModal((prev) => {
          if (prev?.blobUrl) URL.revokeObjectURL(prev.blobUrl);
          return null;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cmdOpen, themeMenuOpen]);

  useEffect(() => {
    if (cmdOpen) {
      setCmdQuery('');
      setTimeout(() => cmdInputRef.current?.focus(), 20);
    }
  }, [cmdOpen]);

  // Auto-collapse top header on downward scroll
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (!headerManualCollapse) {
        if (y > 120 && y > lastScrollYRef.current + 6) setHeaderCollapsed(true);
        else if (y < 40) setHeaderCollapsed(false);
      }
      lastScrollYRef.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [headerManualCollapse]);

  // Derived Totals
  const acc = useMemo(
    () => computeAccessoryTotals(accMode, equippedAccessories, accHp, accStr, accAbi, dioMultiplier),
    [accMode, equippedAccessories, accHp, accStr, accAbi, dioMultiplier]
  );

  const budget = Math.max(0, level * 3 - (minusThreeOffset ? 3 : 0));
  const allocated = invHp + invStr + invAbi;
  const remaining = budget - allocated;

  const totalHp = Math.max(0, invHp + acc.hp);
  const totalStr = Math.max(0, invStr + acc.str);
  const rawAbi = Math.max(0, invAbi + acc.abi);
  const effectiveAbi = acc.dioMult ? Math.round(rawAbi * 1.2) : rawAbi;

  const activeTpl = STAND_TEMPLATES[activeStand] || STAND_TEMPLATES.weatherReport;
  const activePresetObj = getActivePresetObj(activeStand, activePreset);
  const strMult = getStatDamageMultiplier(totalStr);
  const abiMult = getStatDamageMultiplier(effectiveAbi);
  const estMaxHp = estimateMaxHpFromStat(totalHp);
  const guardBonusPct = Math.round((Math.min(STAT_SOFT_CAP, totalHp) / STAT_SOFT_CAP) * 30);
  const overCap = totalHp > STAT_SOFT_CAP || totalStr > STAT_SOFT_CAP || effectiveAbi > STAT_SOFT_CAP;

  const switchView = (viewKey) => {
    setActiveView(viewKey);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleAccessoryEquip = (accId) => {
    const item = ACCESSORY_DATABASE.find((a) => a.id === accId);
    setAccMode('select');
    setEquippedAccessories((prev) => {
      const exists = prev.includes(accId);
      if (item) showToast(exists ? `Unequipped ${item.name}` : `Equipped ${item.name}`);
      return exists ? prev.filter((id) => id !== accId) : [...prev, accId];
    });
  };

  const toggleAccessoryPair = (setObj) => {
    setAccMode('select');
    setEquippedAccessories((prev) => {
      const allEq = setObj.pieces.every((pid) => prev.includes(pid));
      if (allEq) {
        showToast(`Unequipped ${setObj.pairLabel}`);
        return prev.filter((id) => !setObj.pieces.includes(id));
      }
      showToast(`Equipped ${setObj.pairLabel}!`);
      const next = [...prev];
      setObj.pieces.forEach((pid) => {
        if (!next.includes(pid)) next.push(pid);
      });
      return next;
    });
  };

  const applyStandTemplate = (standKey, jumpToBuilder = false, presetKey = null) => {
    const tpl = STAND_TEMPLATES[standKey];
    if (!tpl) return;
    const resolvedPresetKey = presetKey || (activeStand === standKey ? activePreset : 'recommended');
    const presetObj = getActivePresetObj(standKey, resolvedPresetKey);
    const totalPool = budget + acc.hp + acc.str + acc.abi;

    let target = { hp: 0, str: 0, abi: 0 };
    if (presetObj.key === 'recommended') {
      target = getInterpolatedTargetTotals(standKey, budget);
    } else if (presetObj.key === 'softCapFocus') {
      if (tpl.primaryStat === 'abi') {
        const abiTarget = Math.min(STAT_SOFT_CAP, totalPool);
        const remPool = Math.max(0, totalPool - abiTarget);
        const strTarget = Math.round(remPool * 0.12);
        target = { hp: Math.min(STAT_SOFT_CAP, remPool - strTarget), str: strTarget, abi: abiTarget };
      } else {
        const strTarget = Math.min(STAT_SOFT_CAP, totalPool);
        const remPool = Math.max(0, totalPool - strTarget);
        const abiTarget = Math.round(remPool * 0.12);
        target = { hp: Math.min(STAT_SOFT_CAP, remPool - abiTarget), str: strTarget, abi: abiTarget };
      }
    } else {
      const hpTarget = Math.min(STAT_SOFT_CAP, Math.round(totalPool * presetObj.wHp));
      const strTarget = Math.min(STAT_SOFT_CAP, Math.round(totalPool * presetObj.wStr));
      const abiTarget = Math.min(STAT_SOFT_CAP, Math.max(0, totalPool - hpTarget - strTarget));
      target = { hp: hpTarget, str: strTarget, abi: abiTarget };
    }

    const effectiveTargetAbi = acc.dioMult && presetObj.key === 'recommended' ? Math.round(target.abi / 1.2) : target.abi;
    let reqHp = Math.max(0, Math.min(STAT_SOFT_CAP - acc.hp, target.hp - acc.hp));
    let reqStr = Math.max(0, Math.min(STAT_SOFT_CAP - acc.str, target.str - acc.str));
    let reqAbi = Math.max(0, Math.min(STAT_SOFT_CAP - acc.abi, effectiveTargetAbi - acc.abi));

    const sum = reqHp + reqStr + reqAbi;
    if (sum > budget && sum > 0) {
      const scale = budget / sum;
      reqHp = Math.floor(reqHp * scale);
      reqStr = Math.floor(reqStr * scale);
      reqAbi = Math.max(0, budget - reqHp - reqStr);
    } else if (sum < budget) {
      let leftover = budget - sum;
      const fillOrder = tpl.primaryStat === 'str' ? ['str', 'hp', 'abi'] : ['abi', 'hp', 'str'];
      fillOrder.forEach((statKey) => {
        if (leftover <= 0) return;
        if (statKey === 'hp') {
          const add = Math.min(leftover, Math.max(0, STAT_SOFT_CAP - acc.hp - reqHp));
          reqHp += add;
          leftover -= add;
        } else if (statKey === 'str') {
          const add = Math.min(leftover, Math.max(0, STAT_SOFT_CAP - acc.str - reqStr));
          reqStr += add;
          leftover -= add;
        } else {
          const add = Math.min(leftover, Math.max(0, STAT_SOFT_CAP - acc.abi - reqAbi));
          reqAbi += add;
          leftover -= add;
        }
      });
      if (leftover > 0) {
        if (tpl.primaryStat === 'str') reqStr += leftover;
        else reqAbi += leftover;
      }
    }

    setInvHp(reqHp);
    setInvStr(reqStr);
    setInvAbi(reqAbi);
    setActiveStand(standKey);
    setActivePreset(presetObj.key);
    if (jumpToBuilder) {
      switchView('builder');
      showToast(`Loaded ${tpl.name} (${presetObj.label})!`);
    }
  };

  const handleBalanceSp = () => {
    if (remaining === 0) {
      showToast('All Stat Points are already allocated!');
      return;
    }
    let nextHp = invHp;
    let nextStr = invStr;
    let nextAbi = invAbi;

    if (remaining > 0) {
      let left = remaining;
      const order = activeTpl.primaryStat === 'str' ? ['str', 'hp', 'abi'] : ['abi', 'hp', 'str'];
      order.forEach((k) => {
        if (left <= 0) return;
        if (k === 'hp') {
          const add = Math.min(left, Math.max(0, STAT_SOFT_CAP - acc.hp - nextHp));
          nextHp += add;
          left -= add;
        } else if (k === 'str') {
          const add = Math.min(left, Math.max(0, STAT_SOFT_CAP - acc.str - nextStr));
          nextStr += add;
          left -= add;
        } else {
          const add = Math.min(left, Math.max(0, STAT_SOFT_CAP - acc.abi - nextAbi));
          nextAbi += add;
          left -= add;
        }
      });
      if (left > 0) {
        if (activeTpl.primaryStat === 'str') nextStr = clamp(nextStr + left, 0, 300);
        else nextAbi = clamp(nextAbi + left, 0, 300);
      }
    } else {
      let over = Math.abs(remaining);
      const order = activeTpl.primaryStat === 'str' ? ['abi', 'hp', 'str'] : ['str', 'hp', 'abi'];
      order.forEach((k) => {
        if (over <= 0) return;
        if (k === 'hp') {
          const cut = Math.min(nextHp, over);
          nextHp -= cut;
          over -= cut;
        } else if (k === 'str') {
          const cut = Math.min(nextStr, over);
          nextStr -= cut;
          over -= cut;
        } else {
          const cut = Math.min(nextAbi, over);
          nextAbi -= cut;
          over -= cut;
        }
      });
    }
    setInvHp(nextHp);
    setInvStr(nextStr);
    setInvAbi(nextAbi);
    showToast('Balanced SP to exact level budget!');
  };

  const handleSaveBuild = (label) => {
    const cleanName = (label || '').trim() || `Lv.${level} ${activeTpl.name}`;
    const next = [
      {
        id: `build-${Date.now()}`,
        name: cleanName,
        level,
        minusThreeOffset,
        accMode,
        equippedAccessories: [...equippedAccessories],
        accHp,
        accStr,
        accAbi,
        dioMultiplier,
        invHp,
        invStr,
        invAbi,
        activeStand
      },
      ...savedBuilds
    ];
    setSavedBuilds(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
    showToast(`Saved "${cleanName}"!`);
  };

  const handleLoadBuild = (b) => {
    setLevel(b.level);
    setMinusThreeOffset(Boolean(b.minusThreeOffset));
    setAccMode(b.accMode || 'custom');
    setEquippedAccessories(Array.isArray(b.equippedAccessories) ? [...b.equippedAccessories] : []);
    setAccHp(b.accHp);
    setAccStr(b.accStr);
    setAccAbi(b.accAbi);
    setDioMultiplier(Boolean(b.dioMultiplier));
    setInvHp(b.invHp);
    setInvStr(b.invStr);
    setInvAbi(b.invAbi);
    setActiveStand(b.activeStand || 'weatherReport');
    switchView('builder');
    showToast(`Loaded "${b.name}"!`);
  };

  const handleDeleteBuild = (id) => {
    const next = savedBuilds.filter((b) => b.id !== id);
    setSavedBuilds(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
    showToast('Removed saved build.');
  };

  const summaryText = useMemo(() => {
    const gearNames =
      accMode === 'select'
        ? equippedAccessories.length > 0
          ? equippedAccessories.map((id) => ACCESSORY_DATABASE.find((a) => a.id === id)?.name).filter(Boolean).join(', ')
          : 'None Equipped'
        : 'Custom Flat Stats';
    const setNames = acc.activeSets.length > 0 ? ` | Active Set: ${acc.activeSets.map((s) => s.pairLabel).join(', ')}` : '';
    return [
      'STAT OUT • STAND OUT Build Summary (UPD 2.0 • 226 Soft Cap)',
      `Stand: ${activeTpl.name} [${activePresetObj.label}] (PvP: ${activeTpl.pvpTier} | PvE: ${activeTpl.pveTier})`,
      `Level: ${level} (${allocated}/${budget} SP Allocated${minusThreeOffset ? ', -3 Legacy Offset' : ''})`,
      `Gear (${accMode === 'select' ? 'Equipped' : 'Custom'}): ${gearNames}${setNames}`,
      '----------------------------------------',
      `Health:   ${invHp} Inv (${formatSignedStat(acc.hp, 'Gear')}) = ${totalHp} Active${totalHp >= STAT_SOFT_CAP ? ' [226 SOFT CAP]' : ''}`,
      `Strength: ${invStr} Inv (${formatSignedStat(acc.str, 'Gear')}) = ${totalStr} Active${totalStr >= STAT_SOFT_CAP ? ' [226 SOFT CAP]' : ''}`,
      `Ability:  ${invAbi} Inv (${formatSignedStat(acc.abi, 'Gear')})${acc.dioMult ? ' (x1.2)' : ''} = ${effectiveAbi} Active${effectiveAbi >= STAT_SOFT_CAP ? ' [226 SOFT CAP]' : ''}`,
      '----------------------------------------',
      `Recommended Gear: ${activeTpl.gearSummary}`
    ].join('\n');
  }, [accMode, equippedAccessories, acc, activeTpl, activePresetObj, level, allocated, budget, minusThreeOffset, invHp, invStr, invAbi, totalHp, totalStr, effectiveAbi]);

  const handleCopySummary = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summaryText).then(() => showToast('Build summary copied to clipboard!')).catch(() => showToast('Unable to copy automatically.'));
    } else {
      showToast('Clipboard not supported.');
    }
  };

  const handleReset = () => {
    setLevel(75);
    setMinusThreeOffset(false);
    setAccMode('select');
    setEquippedAccessories(['dios-jacket', 'dios-pants']);
    setAccHp(15);
    setAccStr(15);
    setAccAbi(20);
    setDioMultiplier(false);
    setUseUniversalDmg(false);
    setInvHp(77);
    setInvStr(19);
    setInvAbi(129);
    setActiveStand('weatherReport');
    setActivePreset('recommended');
    showToast('Reset to default Lv.75 WEATHER REPORT loadout.');
  };

  // Shareable PNG Export (1200x675 Canvas Card)
  const downloadBuildAsPng = () => {
    try {
      const aura = activeTpl.auraColor || activeTheme.accent;
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 675;
      const ctx = canvas.getContext('2d');

      const bgGrad = ctx.createLinearGradient(0, 0, 1200, 675);
      bgGrad.addColorStop(0, activeTheme.bgSidebar);
      bgGrad.addColorStop(0.55, activeTheme.bgSurface);
      bgGrad.addColorStop(1, activeTheme.bgCardEnd);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1200, 675);

      const glow = ctx.createRadialGradient(255, 360, 20, 255, 360, 240);
      glow.addColorStop(0, `${activeTheme.accent}33`);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 1200, 675);

      drawRoundRect(ctx, 22, 22, 1156, 631, 18);
      ctx.strokeStyle = `${activeTheme.accent}66`;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = activeTheme.accent;
      ctx.font = 'bold 14px "JetBrains Mono", monospace';
      ctx.fillText(`STAT OUT  •  ${activeTheme.label.toUpperCase()}  •  UPD 2.0`, 54, 68);

      ctx.fillStyle = '#8b94a5';
      ctx.font = '13px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText('BETA #1  •  226 SOFT CAP', 1146, 68);
      ctx.textAlign = 'left';

      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(54, 88);
      ctx.lineTo(1146, 88);
      ctx.stroke();

      ctx.fillStyle = aura;
      ctx.font = 'bold 42px "Space Grotesk", sans-serif';
      ctx.fillText(activeTpl.name, 54, 146);

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '18px "Inter", sans-serif';
      ctx.fillText(`${activePresetObj.label}  •  ${activeTpl.archetype}`, 54, 178);

      const drawBadge = (x, y, text, border, bg, fg) => {
        ctx.font = 'bold 13px "JetBrains Mono", monospace';
        const tw = ctx.measureText(text).width;
        drawRoundRect(ctx, x, y, tw + 24, 30, 6);
        ctx.fillStyle = bg;
        ctx.fill();
        ctx.strokeStyle = border;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillStyle = fg;
        ctx.fillText(text, x + 12, y + 20);
      };
      drawBadge(840, 118, `LV.${level} (${allocated}/${budget} SP)`, 'rgba(255,255,255,0.2)', 'rgba(255,255,255,0.06)', '#f3f4f6');
      drawBadge(1014, 118, `P:${activeTpl.pvpTier} | E:${activeTpl.pveTier}`, `${activeTheme.accent}77`, `${activeTheme.accent}22`, activeTheme.accent);

      // Triangle radar
      const cx = 255;
      const cy = 398;
      const triR = 148;
      ctx.strokeStyle = `${activeTheme.accent}33`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, 178, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([4, 7]);
      ctx.beginPath();
      ctx.arc(cx, cy, 148, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      const vAbi = { x: cx, y: cy - triR };
      const vHp = { x: cx - triR * 0.866, y: cy + triR * 0.5 };
      const vStr = { x: cx + triR * 0.866, y: cy + triR * 0.5 };

      ctx.beginPath();
      ctx.moveTo(vAbi.x, vAbi.y);
      ctx.lineTo(vHp.x, vHp.y);
      ctx.lineTo(vStr.x, vStr.y);
      ctx.closePath();
      ctx.strokeStyle = `${activeTheme.accent}cc`;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      const norm = (v) => Math.max(0.18, Math.min(1, v / STAT_SOFT_CAP));
      const lerpPt = (v, t) => ({ x: cx + (v.x - cx) * t, y: cy + (v.y - cy) * t });
      const pA = lerpPt(vAbi, norm(effectiveAbi));
      const pH = lerpPt(vHp, norm(totalHp));
      const pS = lerpPt(vStr, norm(totalStr));
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(pH.x, pH.y);
      ctx.lineTo(pS.x, pS.y);
      ctx.closePath();
      ctx.fillStyle = `${aura}44`;
      ctx.fill();
      ctx.strokeStyle = aura;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      const drawRestAndExport = (standImg = null) => {
        // Center Stand Icon Medallion on PNG Radar
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.arc(cx, cy, 33, 0, Math.PI * 2);
        ctx.strokeStyle = `${activeTheme.accent}88`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.arc(cx, cy, 27, 0, Math.PI * 2);
        ctx.fillStyle = '#0b0d13';
        ctx.fill();
        ctx.strokeStyle = aura;
        ctx.lineWidth = 2;
        ctx.stroke();

        if (standImg) {
          ctx.drawImage(standImg, cx - 18, cy - 18, 36, 36);
        }
        ctx.restore();

        const drawNode = (pt, label, val, color) => {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 34, 0, Math.PI * 2);
          ctx.fillStyle = '#0d0f13';
          ctx.fill();
          ctx.strokeStyle = color;
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.textAlign = 'center';
          ctx.fillStyle = color;
          ctx.font = 'bold 11px "JetBrains Mono", monospace';
          ctx.fillText(label, pt.x, pt.y - 6);
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 18px "JetBrains Mono", monospace';
          ctx.fillText(String(val), pt.x, pt.y + 14);
          ctx.textAlign = 'left';
        };
        drawNode(vAbi, 'ABI', effectiveAbi, '#38bdf8');
        drawNode(vHp, 'HP', totalHp, '#34d399');
        drawNode(vStr, 'STR', totalStr, '#fb7185');

        const statsX = 485;
        const statBoxW = 205;
        const statCards = [
          { label: 'ACTIVE HEALTH', val: totalHp, sub: `${invHp} Inv ${formatSignedStat(acc.hp, 'Gear')}`, color: '#34d399' },
          { label: 'ACTIVE STRENGTH', val: totalStr, sub: `${invStr} Inv ${formatSignedStat(acc.str, 'Gear')}`, color: '#fb7185' },
          { label: 'ACTIVE ABILITY', val: effectiveAbi, sub: `${invAbi} Inv ${formatSignedStat(acc.abi, 'Gear')}${acc.dioMult ? ' ×1.2' : ''}`, color: '#38bdf8' }
        ];
        statCards.forEach((sc, i) => {
          const sx = statsX + i * (statBoxW + 22);
          drawRoundRect(ctx, sx, 214, statBoxW, 102, 12);
          ctx.fillStyle = 'rgba(255,255,255,0.04)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.1)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.fillStyle = sc.color;
          ctx.font = 'bold 11px "JetBrains Mono", monospace';
          ctx.fillText(sc.label, sx + 16, 240);
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 34px "Space Grotesk", sans-serif';
          ctx.fillText(String(sc.val), sx + 16, 282);
          ctx.fillStyle = '#94a3b8';
          ctx.font = '12px "JetBrains Mono", monospace';
          ctx.fillText(sc.sub, sx + 16, 304);
        });

        drawRoundRect(ctx, statsX, 336, 659, 174, 12);
        ctx.fillStyle = 'rgba(255,255,255,0.035)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.stroke();
        ctx.fillStyle = activeTheme.accent;
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.fillText('COMBAT TELEMETRY SUMMARY', statsX + 18, 364);

        const teleItems = [
          { k: 'Est. Max HP', v: `${estMaxHp} HP`, c: '#34d399' },
          { k: 'Guard Pool Bonus', v: `+${guardBonusPct}%`, c: activeTheme.accent },
          { k: 'Strength Mult', v: `${strMult.toFixed(2)}×`, c: '#fb7185' },
          { k: 'Ability Mult', v: `${abiMult.toFixed(2)}×`, c: '#38bdf8' }
        ];
        teleItems.forEach((ti, i) => {
          const tx = statsX + 18 + i * 160;
          ctx.fillStyle = '#8b94a5';
          ctx.font = '11px "Inter", sans-serif';
          ctx.fillText(ti.k, tx, 392);
          ctx.fillStyle = ti.c;
          ctx.font = 'bold 20px "JetBrains Mono", monospace';
          ctx.fillText(ti.v, tx, 418);
        });

        ctx.strokeStyle = 'rgba(255,255,255,0.07)';
        ctx.beginPath();
        ctx.moveTo(statsX + 18, 434);
        ctx.lineTo(statsX + 641, 434);
        ctx.stroke();

        const cardMoves = useUniversalDmg ? UNIVERSAL_MOVES : activeTpl.moves;
        cardMoves.slice(0, 2).forEach((m, i) => {
          const mx = statsX + 18 + i * 320;
          ctx.fillStyle = '#cbd5e1';
          ctx.font = '12px "Inter", sans-serif';
          ctx.fillText(m.name.slice(0, 32), mx, 460);
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 16px "JetBrains Mono", monospace';
          const outText = m.isUtility
            ? m.getUtility(totalHp, totalStr, effectiveAbi)
            : `${(m.baseDmg * (m.strRatio * strMult + m.abiRatio * abiMult)).toFixed(1)} DMG`;
          ctx.fillText(outText.slice(0, 28), mx, 486);
        });

        drawRoundRect(ctx, statsX, 528, 659, 86, 12);
        ctx.fillStyle = `${activeTheme.accent}12`;
        ctx.fill();
        ctx.strokeStyle = `${activeTheme.accent}44`;
        ctx.stroke();
        ctx.fillStyle = activeTheme.accent;
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.fillText(accMode === 'select' ? 'EQUIPPED ACCESSORIES' : 'CUSTOM GEAR BONUSES', statsX + 18, 554);

        const gearText =
          accMode === 'select'
            ? equippedAccessories.length > 0
              ? equippedAccessories.map((id) => ACCESSORY_DATABASE.find((a) => a.id === id)?.name).filter(Boolean).join(', ')
              : 'None Equipped'
            : `${formatSignedStat(acc.hp, 'HP')} • ${formatSignedStat(acc.str, 'STR')} • ${formatSignedStat(acc.abi, 'ABI')}`;
        ctx.fillStyle = '#f3f4f6';
        ctx.font = '14px "Inter", sans-serif';
        ctx.fillText(gearText.slice(0, 74), statsX + 18, 580);

        const filename = `stat_out_${colorPreset}_${activeTpl.name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_lv${level}.png`;
        const dataUrl = canvas.toDataURL('image/png');
        const base64 = dataUrl.split(',')[1];
        const binStr = atob(base64);
        const bytes = new Uint8Array(binStr.length);
        for (let i = 0; i < binStr.length; i += 1) {
          bytes[i] = binStr.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: 'image/png' });
        const blobUrl = URL.createObjectURL(blob);

        let file = null;
        let canShareFile = false;
        try {
          file = new File([blob], filename, { type: 'image/png' });
          canShareFile = Boolean(typeof navigator !== 'undefined' && navigator.canShare && navigator.canShare({ files: [file] }));
        } catch {
          canShareFile = false;
        }

        const isMobile =
          typeof window !== 'undefined' &&
          (window.matchMedia('(max-width: 1023px)').matches ||
            /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || ''));

        if (isMobile) {
          setPngModal((prev) => {
            if (prev?.blobUrl) URL.revokeObjectURL(prev.blobUrl);
            return { dataUrl, blobUrl, file, filename, canShareFile };
          });
          showToast('PNG build card ready!');
        } else {
          const link = document.createElement('a');
          link.download = filename;
          link.href = blobUrl;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
          showToast(`Saved ${activeTheme.shortLabel} PNG build card!`);
        }
      };

      const svgNode = standExportIconRef.current?.querySelector('svg');
      if (svgNode && typeof XMLSerializer !== 'undefined') {
        try {
          const svgMarkup = new XMLSerializer().serializeToString(svgNode);
          const svgDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
          const standImg = new Image();
          standImg.onload = () => drawRestAndExport(standImg);
          standImg.onerror = () => drawRestAndExport(null);
          standImg.src = svgDataUrl;
          return;
        } catch {
          // Fall through to synchronous export without SVG image
        }
      }
      drawRestAndExport(null);
    } catch {
      showToast('Could not export PNG card.');
    }
  };

  const exportBuildAsPdf = () => {
    setThemeMenuOpen(false);
    setCmdOpen(false);
    if (pngModal) closePngModal();
    showToast('Opening print dialog — choose "Save as PDF".');
    requestAnimationFrame(() => {
      window.print();
    });
  };

  // Filtered lists
  const filteredStands = useMemo(() => {
    const q = standSearch.trim().toLowerCase();
    return Object.entries(STAND_TEMPLATES).filter(([, tpl]) => {
      if (standFilter === 'pvpS' && !tpl.pvpTier.startsWith('S')) return false;
      if (standFilter === 'pveS' && !tpl.pveTier.startsWith('S')) return false;
      if (standFilter === 'abi' && tpl.primaryStat !== 'abi') return false;
      if (standFilter === 'str' && tpl.primaryStat !== 'str') return false;
      if (q && !`${tpl.name} ${tpl.archetype} ${tpl.scalingSummary} ${tpl.gearSummary}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [standSearch, standFilter]);

  const filteredBuilderAcc = useMemo(() => {
    const q = builderAccSearch.trim().toLowerCase();
    return ACCESSORY_DATABASE.filter((item) => {
      if (builderAccCat === 'set' && !item.setId) return false;
      if (builderAccCat !== 'all' && builderAccCat !== 'set' && item.category !== builderAccCat) return false;
      if (q && !`${item.name} ${item.whileEquipped} ${item.setBonusText} ${item.source} ${item.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [builderAccSearch, builderAccCat]);

  const filteredWikiAcc = useMemo(() => {
    const q = wikiAccSearch.trim().toLowerCase();
    return ACCESSORY_DATABASE.filter((item) => {
      if (wikiAccCat === 'set' && !item.setId) return false;
      if (wikiAccCat !== 'all' && wikiAccCat !== 'set' && item.category !== wikiAccCat) return false;
      if (q && !`${item.name} ${item.whileEquipped} ${item.setBonusText} ${item.source} ${item.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [wikiAccSearch, wikiAccCat]);

  // SVG Math for Celestial Triangle Radar
  const cx = 210;
  const cy = 210;
  const clampR = (val) => Math.max(0.18, Math.min(1.0, val / STAT_SOFT_CAP));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rAbi = clampR(effectiveAbi);
  const rHp = clampR(totalHp);
  const rStr = clampR(totalStr);
  const triRadarPoints = `${lerp(cx, 210, rAbi).toFixed(1)},${lerp(cy, 74, rAbi).toFixed(1)} ${lerp(cx, 92, rHp).toFixed(1)},${lerp(cy, 278, rHp).toFixed(1)} ${lerp(cx, 328, rStr).toFixed(1)},${lerp(cy, 278, rStr).toFixed(1)}`;

  // SVG Math for Stat Composition Ring
  const outerC = 2 * Math.PI * 92;
  const innerC = 2 * Math.PI * 69;
  const totalSum = Math.max(1, totalHp + totalStr + effectiveAbi);
  const hpLen = (totalHp / totalSum) * outerC;
  const strLen = (totalStr / totalSum) * outerC;
  const abiLen = (effectiveAbi / totalSum) * outerC;

  const invSum = Math.max(0, invHp + invStr + invAbi);
  const gearSum = Math.max(0, acc.hp + acc.str + acc.abi);
  const innerTotal = Math.max(1, invSum + gearSum);
  const invLen = (invSum / innerTotal) * innerC;
  const gearLen = (gearSum / innerTotal) * innerC;

  // Derived Combat Telemetry Moves
  const moves = useUniversalDmg ? UNIVERSAL_MOVES : activeTpl.moves || UNIVERSAL_MOVES;
  const numericMoves = moves
    .filter((m) => !m.isUtility)
    .map((m) => ({
      name: m.name,
      dmg: m.baseDmg * (m.strRatio * strMult + m.abiRatio * abiMult)
    }));
  const topMoveDmg = numericMoves.length > 0 ? Math.max(...numericMoves.map((m) => m.dmg)) : 0;
  const topMoveName = numericMoves.length > 0 ? numericMoves.find((m) => m.dmg === topMoveDmg)?.name || '—' : '—';
  const totalComboDmg = numericMoves.reduce((sum, m) => sum + m.dmg, 0);
  const primaryVal = activeTpl.primaryStat === 'str' ? totalStr : effectiveAbi;
  const capPct = Math.min(100, Math.round((primaryVal / STAT_SOFT_CAP) * 100));

  const navItems = [
    { key: 'home', label: 'Home', Icon: Home },
    { key: 'builder', label: 'Stat Builder', Icon: Gem },
    { key: 'library', label: 'Stand Library', Icon: BookOpen },
    { key: 'accessories', label: 'Accessories', Icon: Shield },
    { key: 'telemetry', label: 'Breakpoints & Saves', Icon: TrendingUp },
    { key: 'guides', label: 'UPD 2.0 Wiki & Raids', Icon: Clock }
  ];

  // Strictly invoke function components via React.createElement (React 18.2.0 safe)
  const renderIcon = (IconComponent, props = {}) => {
    if (typeof IconComponent !== 'function') return null;
    try {
      return IconComponent(props);
    } catch {
      return null;
    }
  };

  const renderSavedList = () =>
    savedBuilds.length === 0 ? (
      <div className="p-2 text-xs text-[#8b94a5]">No saved loadouts yet. Enter a name above and save your current spread!</div>
    ) : (
      savedBuilds.map((b) => {
        let bAccHp = b.accHp;
        let bAccStr = b.accStr;
        let bAccAbi = b.accAbi;
        if (b.accMode === 'select' && Array.isArray(b.equippedAccessories)) {
          bAccHp = 0;
          bAccStr = 0;
          bAccAbi = 0;
          const eqSet = new Set(b.equippedAccessories);
          b.equippedAccessories.forEach((id) => {
            const it = ACCESSORY_DATABASE.find((a) => a.id === id);
            if (it) {
              bAccHp += it.hp;
              bAccStr += it.str;
              bAccAbi += it.abi;
            }
          });
          ACCESSORY_SETS.forEach((s) => {
            if (s.pieces.every((pid) => eqSet.has(pid))) {
              bAccHp += s.hp;
              bAccStr += s.str;
              bAccAbi += s.abi;
            }
          });
        }
        const bHp = Math.max(0, b.invHp + bAccHp);
        const bStr = Math.max(0, b.invStr + bAccStr);
        const bRawAbi = Math.max(0, b.invAbi + bAccAbi);
        const bAbi = b.accMode !== 'select' && b.dioMultiplier ? Math.round(bRawAbi * 1.2) : bRawAbi;
        const bTpl = STAND_TEMPLATES[b.activeStand];
        return (
          <div key={b.id} className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-[#0d0f13] border border-[#1e222b]">
            <div>
              <div className="text-xs font-medium" style={{ color: bTpl ? bTpl.auraColor : '#fff' }}>
                {b.name}
              </div>
              <div className="font-mono text-[11px] text-[#8b94a5]">
                Lv.{b.level} • Active: <span className="text-emerald-400">{bHp} HP</span> / <span className="text-rose-400">{bStr} STR</span> / <span className="text-sky-400">{bAbi} ABI</span>
              </div>
            </div>
            <div className="flex gap-1.5">
              <button type="button" onClick={() => handleLoadBuild(b)} className="px-2 py-1 rounded text-[11px] font-mono bg-[#f5df18]/10 border border-[#f5df18]/35 text-[#f5df18] hover:bg-[#f5df18]/20 transition">
                Load
              </button>
              <button type="button" onClick={() => handleDeleteBuild(b.id)} className="px-2 py-1 rounded text-[11px] font-mono bg-[#15181e] border border-[#252a35] text-[#cbd5e1] hover:border-rose-400/50 hover:text-rose-400 transition">
                <Trash2 className="w-3 h-3 inline" />
              </button>
            </div>
          </div>
        );
      })
    );

  // Command Modal Results
  const cmdItems = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase();
    const list = [];
    Object.entries(VIEW_SUBTITLES).forEach(([id, desc]) => {
      const label = id === 'telemetry' ? 'Breakpoints & Saves' : id === 'guides' ? 'UPD 2.0 Wiki & Raids' : id.charAt(0).toUpperCase() + id.slice(1);
      if (!q || `${label} ${desc}`.toLowerCase().includes(q)) list.push({ type: 'view', id, label, tag: 'VIEW' });
    });
    Object.entries(STAND_TEMPLATES).forEach(([id, tpl]) => {
      if (!q || `${tpl.name} ${tpl.archetype} ${tpl.primaryStat}`.toLowerCase().includes(q)) list.push({ type: 'stand', id, label: tpl.name, color: tpl.auraColor, tag: 'STAND' });
    });
    if (q.length >= 2) {
      ACCESSORY_DATABASE.forEach((a) => {
        if (`${a.name} ${a.whileEquipped}`.toLowerCase().includes(q)) list.push({ type: 'accessory', id: a.id, label: a.name, tag: 'EQUIP' });
      });
    }
    return list.slice(0, 18);
  }, [cmdQuery]);

  return (
    <>
    <div
      className="stat-out-screen-only min-h-screen text-[#f3f4f6] flex flex-col lg:flex-row font-sans antialiased transition-colors duration-300 relative"
      style={{
        backgroundColor: activeTheme.bgCanvas,
        backgroundImage: `
          linear-gradient(135deg, ${activeTheme.accent}12 25%, transparent 25%),
          linear-gradient(225deg, ${activeTheme.secondary}12 25%, transparent 25%),
          linear-gradient(45deg, ${activeTheme.secondary}0d 25%, transparent 25%),
          linear-gradient(315deg, ${activeTheme.accent}0d 25%, ${activeTheme.bgCanvas} 25%)
        `,
        backgroundPosition: '36px 0, 36px 0, 0 0, 0 0',
        backgroundSize: '72px 72px',
        backgroundRepeat: 'repeat'
      }}
    >
      {showIntro && (
        <IntroAnimation
          accent={activeTheme.accent}
          secondary={activeTheme.secondary}
          bg={activeTheme.bgSidebar}
          onComplete={() => setShowIntro(false)}
        />
      )}

      {/* Drag-down arrow restore handle when header is collapsed */}
      <div
        className={`fixed top-0 right-6 z-50 transition-all duration-200 print:hidden ${
          headerCollapsed ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            if (draggedRef.current) {
              draggedRef.current = false;
              return;
            }
            setHeaderManualCollapse(false);
            setHeaderCollapsed(false);
          }}
          onPointerDown={(e) => {
            dragStartYRef.current = e.clientY;
            draggedRef.current = false;
          }}
          onPointerMove={(e) => {
            if (dragStartYRef.current !== null && e.clientY - dragStartYRef.current > 18) {
              draggedRef.current = true;
              dragStartYRef.current = null;
              setHeaderManualCollapse(false);
              setHeaderCollapsed(false);
            }
          }}
          onPointerUp={() => {
            dragStartYRef.current = null;
          }}
          title="Drag down or click to show header"
          className="flex flex-col items-center justify-center gap-0.5 w-12 h-7 rounded-b-lg bg-[#15181e] border border-t-0 border-[#f5df18]/40 text-[#f5df18] shadow-lg hover:h-8 hover:border-[#f5df18] transition-all cursor-grab active:cursor-grabbing"
        >
          <span className="w-4 h-0.5 rounded-full bg-[#f5df18]/50" />
         <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Floating Vertical Pill Side Navbar */}
      <aside
        className="w-full lg:w-[88px] shrink-0 flex lg:flex-col items-center justify-center lg:justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))] lg:py-6 z-40 print:hidden lg:sticky lg:top-0 lg:h-screen"
        aria-label="Floating Pill Navigation Dock"
      >
        <div
          className="relative w-full max-w-[420px] lg:w-[60px] lg:max-w-none flex flex-row lg:flex-col items-center justify-between lg:justify-start gap-0.5 sm:gap-1 lg:gap-2.5 p-1.5 sm:p-2 rounded-full border backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.55)] transition-colors duration-300 overflow-x-auto lg:overflow-visible"
          style={{
            background: `linear-gradient(180deg, ${activeTheme.bgSurface}f0 0%, ${activeTheme.bgSidebar}f5 55%, ${activeTheme.accent}18 100%)`,
            borderColor: 'rgba(255,255,255,0.12)',
            boxShadow: `0 20px 50px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.14)`
          }}
        >
          {/* Top Circular Logo / Home Button */}
          <button
            type="button"
            onClick={() => switchView('home')}
            title="STAT OUT — Home"
            aria-label="STAT OUT Home"
            className="group relative w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 hover:scale-105 active:scale-90"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)'
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z"
                fill={activeTheme.accent}
              />
            </svg>
            <span className="hidden lg:block pointer-events-none opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all absolute left-[calc(100%+14px)] top-1/2 -translate-y-1/2 whitespace-nowrap px-2.5 py-1 rounded-md bg-[#15181e] border border-[#252a35] text-[11px] font-medium text-white shadow-xl">
              STAT OUT • Home
            </span>
          </button>

          <div className="hidden lg:block w-6 h-px bg-white/10 my-0.5" />

          {/* Icon-Only Navigation Items with Circular Active Pill */}
          <nav className="flex flex-row lg:flex-col items-center gap-0.5 sm:gap-1 lg:gap-2">
            {navItems.map(({ key, label, Icon }) => {
              const active = activeView === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => switchView(key)}
                  aria-label={label}
                  title={label}
                  className={`group relative w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90 ${
                    active ? 'scale-105 shadow-[0_8px_24px_rgba(0,0,0,0.45)]' : 'text-[#8b94a5] hover:text-white hover:bg-white/[0.08]'
                  }`}
                  style={
                    active
                      ? {
                          backgroundColor: '#f8fafc',
                          color: '#0c0e12',
                          boxShadow: `0 0 0 1px rgba(255,255,255,0.25), 0 8px 24px ${activeTheme.accent}33`
                        }
                      : undefined
                  }
                >
                  {renderIcon(Icon, { className: 'w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] shrink-0' })}
                  {/* Hover Tooltip Label */}
                  <span className="hidden lg:block pointer-events-none opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all absolute left-[calc(100%+14px)] top-1/2 -translate-y-1/2 whitespace-nowrap px-2.5 py-1 rounded-md bg-[#15181e] border border-[#252a35] text-[11px] font-medium text-white shadow-xl z-50">
                    {label}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:block w-6 h-px bg-white/10 my-0.5" />

          {/* Bottom Circular Theme Preset Button (Joestar Birthmark Star) */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              aria-expanded={themeMenuOpen}
              aria-haspopup="menu"
              aria-label="Open JoJo Part 1–5 color presets"
              title={`Theme: ${activeTheme.label}`}
              className="group relative w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-90 border"
              style={{
                background: themeMenuOpen ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.06)',
                borderColor: themeMenuOpen ? activeTheme.accent : 'rgba(255,255,255,0.12)',
                boxShadow: themeMenuOpen ? `0 0 0 2px ${activeTheme.accent}44` : undefined
              }}
            >
              <JoestarStarIcon className="w-5 h-5" color="#c0395b" />
              <span className="hidden lg:block pointer-events-none opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all absolute left-[calc(100%+14px)] top-1/2 -translate-y-1/2 whitespace-nowrap px-2.5 py-1 rounded-md bg-[#15181e] border border-[#252a35] text-[11px] font-medium text-white shadow-xl">
                {activeTheme.shortLabel}
              </span>
            </button>
          </div>
        </div>
      </aside>

      {/* Right Workspace Column */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        {/* Collapsible Top Header */}
        <header
          className={`sticky top-0 z-30 border-b border-[#1e222b] bg-[#101216]/95 backdrop-blur-md transition-all duration-200 overflow-hidden print:hidden ${
            headerCollapsed ? 'max-h-0 opacity-0 border-transparent pointer-events-none' : 'max-h-24 opacity-100'
          }`}
        >
          <div className="max-w-[1120px] mx-auto px-4 sm:px-7 py-2.5 flex items-center justify-between gap-3 flex-wrap">
            <div className="text-xs font-light text-[#8b94a5] truncate">{VIEW_SUBTITLES[activeView]}</div>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                className="inline-flex items-center gap-4 px-2.5 py-1 rounded-md bg-[#15181e] border border-[#252a35] text-[#8b94a5] text-xs hover:border-[#343b4a] hover:text-white transition"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Search className="w-3.5 h-3.5" />
                  Search
                </span>
                <span className="font-mono text-[10px] px-1 py-0.5 rounded bg-[#0d0f13] border border-[#252a35] text-[#646d7e]">⌘K</span>
              </button>
              <button type="button" onClick={handleCopySummary} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#15181e] border border-[#252a35] text-xs hover:bg-[#191d25] transition">
                <Copy className="w-3.5 h-3.5" />
                Copy Build
              </button>
              <button type="button" onClick={handleReset} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#15181e] border border-[#252a35] text-xs hover:bg-[#191d25] transition">
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
              <button
                type="button"
                onClick={() => {
                  setHeaderManualCollapse(true);
                  setHeaderCollapsed(true);
                }}
                title="Hide header"
                className="p-1.5 rounded-md bg-[#15181e] border border-[#252a35] text-[#8b94a5] hover:text-white transition"
              >
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1120px] mx-auto px-4 sm:px-7 py-6 sm:py-8 space-y-5">
          {/* ================================================================= */}
          {/* VIEW 0: HOME                                                      */}
          {/* ================================================================= */}
          {activeView === 'home' && (
            <div className="space-y-6">
              {/* Dynamic Diagonal Split-Panel Hero Stage */}
              <div
                className="relative rounded-2xl border overflow-hidden p-5 sm:p-8 shadow-2xl"
                style={{
                  borderColor: `${activeTheme.accent}33`,
                  background: `radial-gradient(circle at 50% 0%, ${activeTheme.accent}18 0%, transparent 55%), ${activeTheme.bgSidebar}`
                }}
              >
                {/* Subtle Halftone Dot Backdrop */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.14]"
                  style={{
                    backgroundImage: 'radial-gradient(rgba(255,255,255,0.65) 1px, transparent 1px)',
                    backgroundSize: '14px 14px'
                  }}
                />

                {/* Top Wordmark & Headline Lockup */}
                <div className="relative z-10 flex flex-col items-center text-center mb-7">
                  <div className="mb-1">
                    <StatOutCubeLogo accent={activeTheme.accent} secondary={activeTheme.secondary} bg={activeTheme.bgSidebar} />
                  </div>
                  <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em]" style={{ color: activeTheme.accent }}>
                    STAND OUT • UPDATE 2.0 • 226 SOFT CAP
                  </div>
                  <p className="text-xs sm:text-sm font-light text-[#cbd5e1] mt-1.5 max-w-xl">
                    Currently tuned to <strong style={{ color: activeTpl.auraColor }}>{activeTpl.name}</strong> ({activePresetObj.label}) — Lv.{level} ({totalHp} HP / {totalStr} STR / {effectiveAbi} ABI)
                  </p>
                </div>

                {/* 4 Angled Module Preview Panels */}
                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2.5 items-stretch my-4">
                  {/* Panel 1: Stat Builder Live Preview */}
                  <button
                    type="button"
                    onClick={() => switchView('builder')}
                    className="group relative text-left p-4 sm:p-5 rounded-xl lg:rounded-none border-2 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:z-20 focus:outline-none lg:-skew-x-4"
                    style={{
                      borderColor: '#f5df18',
                      background: 'linear-gradient(160deg, #272208 0%, #141206 58%, #0c0e12 100%)',
                      boxShadow: '0 16px 36px rgba(0,0,0,0.6)'
                    }}
                  >
                    <div className="lg:skew-x-4 flex flex-col justify-between h-full min-h-[250px] gap-4">
                      <div>
                        <span className="inline-block px-2 py-0.5 rounded bg-[#f5df18] text-[#0c0e12] font-mono text-[10px] font-bold uppercase tracking-wider mb-2">
                          01 • BUILDER
                        </span>
                        <h3 className="text-lg font-extrabold italic uppercase tracking-wide text-[#f5df18] leading-tight">
                          Stat Astrolabe
                        </h3>
                        <p className="text-[11px] text-[#e2e8f0]/80 mt-1">
                          Tune SP with the celestial triangle &amp; Composition Ring.
                        </p>
                      </div>

                      {/* Mini Live Radar Preview */}
                      <div className="rounded-lg bg-black/50 border border-[#f5df18]/30 p-2.5 space-y-2 relative overflow-hidden">
                        <div className="flex items-center justify-center">
                          <svg viewBox="0 0 120 100" className="w-28 h-24 overflow-visible">
                            {/* Subtle concentric astrolabe rings */}
                            <circle cx="60" cy="52" r="44" fill="none" stroke="rgba(245,223,24,0.14)" strokeWidth="0.9" />
                            <circle cx="60" cy="52" r="36" fill="none" stroke="rgba(245,223,24,0.28)" strokeWidth="0.9" strokeDasharray="3 5">
                              <animateTransform attributeName="transform" type="rotate" from="0 60 52" to="360 60 52" dur="28s" repeatCount="indefinite" />
                            </circle>
                            <circle cx="60" cy="52" r="22" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
                            {/* Cardinal crosshair ticks */}
                            <line x1="60" y1="4" x2="60" y2="10" stroke="rgba(245,223,24,0.45)" strokeWidth="1" />
                            <line x1="60" y1="94" x2="60" y2="98" stroke="rgba(245,223,24,0.45)" strokeWidth="1" />
                            <line x1="12" y1="52" x2="18" y2="52" stroke="rgba(245,223,24,0.45)" strokeWidth="1" />
                            <line x1="102" y1="52" x2="108" y2="52" stroke="rgba(245,223,24,0.45)" strokeWidth="1" />
                            {/* Equilateral triangle & live stat polygon */}
                            <polygon points="60,14 20,82 100,82" fill="rgba(245,223,24,0.06)" stroke="#f5df18" strokeWidth="1.4" />
                            <polygon
                              points={`${lerp(60, 60, rAbi).toFixed(1)},${lerp(59, 14, rAbi).toFixed(1)} ${lerp(60, 20, rHp).toFixed(1)},${lerp(59, 82, rHp).toFixed(1)} ${lerp(60, 100, rStr).toFixed(1)},${lerp(59, 82, rStr).toFixed(1)}`}
                              fill={`${activeTpl.auraColor}55`}
                              stroke={activeTpl.auraColor}
                              strokeWidth="1.7"
                            />
                            {/* Vertex nodes */}
                            <circle cx="60" cy="14" r="3.4" fill="#0c0e12" stroke="#38bdf8" strokeWidth="1.5" />
                            <circle cx="20" cy="82" r="3.4" fill="#0c0e12" stroke="#34d399" strokeWidth="1.5" />
                            <circle cx="100" cy="82" r="3.4" fill="#0c0e12" stroke="#fb7185" strokeWidth="1.5" />
                          </svg>
                        </div>
                        <div className="grid grid-cols-3 gap-1 font-mono text-[10px] text-center">
                          <span className="text-emerald-400 font-semibold">{totalHp} HP</span>
                          <span className="text-rose-400 font-semibold">{totalStr} STR</span>
                          <span className="text-sky-400 font-semibold">{effectiveAbi} ABI</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#f5df18]/25">
                        <span className="font-mono text-[10px] text-[#f5df18]">Lv.{level} • {remaining} SP left</span>
                        <span className="px-2 py-0.5 rounded bg-white text-[#0c0e12] font-mono text-[10px] font-bold group-hover:bg-[#f5df18] transition">
                          OPEN →
                        </span>
                      </div>
                    </div>
                  </button>

                  {/* Panel 2: Stand Library Live Preview */}
                  <button
                    type="button"
                    onClick={() => switchView('library')}
                    className="group relative text-left p-4 sm:p-5 rounded-xl lg:rounded-none border-2 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:z-20 focus:outline-none lg:-skew-x-4"
                    style={{
                      borderColor: '#34d399',
                      background: 'linear-gradient(160deg, #0b291e 0%, #071711 58%, #0c0e12 100%)',
                      boxShadow: '0 16px 36px rgba(0,0,0,0.6)'
                    }}
                  >
                    <div className="lg:skew-x-4 flex flex-col justify-between h-full min-h-[250px] gap-4">
                      <div>
                        <span className="inline-block px-2 py-0.5 rounded bg-emerald-400 text-[#0c0e12] font-mono text-[10px] font-bold uppercase tracking-wider mb-2">
                          02 • LIBRARY
                        </span>
                        <h3 className="text-lg font-extrabold italic uppercase tracking-wide text-emerald-300 leading-tight">
                          Tarot Deck
                        </h3>
                        <p className="text-[11px] text-[#e2e8f0]/80 mt-1">
                          {Object.keys(STAND_TEMPLATES).length} Stands ranked by PvP &amp; PvE tiers.
                        </p>
                      </div>

                      {/* Mini Stand Cards Preview */}
                      <div className="relative h-28 flex items-center justify-center my-1">
                        {Object.entries(STAND_TEMPLATES).slice(0, 3).map(([k, t], idx) => {
                          const baseRotate = (idx - 1) * 10;
                          const baseX = (idx - 1) * 28;
                          const hoverX = (idx - 1) * 38;
                          return (
                            <div
                              key={k}
                              className="absolute w-[74px] h-[102px] rounded-lg border p-1.5 flex flex-col items-center justify-between transition-all duration-300 shadow-lg"
                              style={{
                                borderColor: `${t.auraColor}99`,
                                background: `linear-gradient(165deg, #161a24 0%, #0b0d12 100%)`,
                                transform: `translateX(${baseX}px) rotate(${baseRotate}deg) translateY(${idx === 1 ? -6 : 4}px)`,
                                zIndex: idx === 1 ? 10 : idx === 0 ? 5 : 6,
                                boxShadow: `0 8px 20px rgba(0,0,0,0.6), 0 0 12px -4px ${t.auraColor}66`
                              }}
                              data-hover-x={hoverX}
                            >
                              <div className="w-full flex items-center justify-between font-mono text-[7px]">
                                <span style={{ color: t.auraColor }}>{ROMAN_NUMERALS[idx]}</span>
                                <span className="text-[#f5df18]">{t.pvpTier}</span>
                              </div>
                              <div
                                className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center"
                                style={{ background: `radial-gradient(circle, ${t.auraColor}30, transparent 72%)` }}
                              >
                                <StandTarotIcon standKey={k} color={t.auraColor} className="w-4 h-4" />
                              </div>
                              <div className="w-full text-center border-t border-white/10 pt-1">
                                <div className="text-[7px] font-bold truncate" style={{ color: t.auraColor }}>
                                  {t.name.split(' ')[0]}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-emerald-400/25">
                        <span className="font-mono text-[10px] text-emerald-300">Auto-solved templates</span>
                        <span className="px-2 py-0.5 rounded bg-white text-[#0c0e12] font-mono text-[10px] font-bold group-hover:bg-emerald-400 transition">
                          VIEW →
                        </span>
                      </div>
                    </div>
                  </button>

                  {/* Panel 3: Accessories Live Preview */}
                  <button
                    type="button"
                    onClick={() => switchView('accessories')}
                    className="group relative text-left p-4 sm:p-5 rounded-xl lg:rounded-none border-2 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:z-20 focus:outline-none lg:-skew-x-4"
                    style={{
                      borderColor: '#fb7185',
                      background: 'linear-gradient(160deg, #2d0e15 0%, #17080c 58%, #0c0e12 100%)',
                      boxShadow: '0 16px 36px rgba(0,0,0,0.6)'
                    }}
                  >
                    <div className="lg:skew-x-4 flex flex-col justify-between h-full min-h-[250px] gap-4">
                      <div>
                        <span className="inline-block px-2 py-0.5 rounded bg-rose-400 text-[#0c0e12] font-mono text-[10px] font-bold uppercase tracking-wider mb-2">
                          03 • GEAR
                        </span>
                        <h3 className="text-lg font-extrabold italic uppercase tracking-wide text-rose-300 leading-tight">
                          Accessories
                        </h3>
                        <p className="text-[11px] text-[#e2e8f0]/80 mt-1">
                          All {ACCESSORY_DATABASE.length} items &amp; {ACCESSORY_SETS.length} pair set bonuses.
                        </p>
                      </div>

                      {/* Mini Gear Summary Preview */}
                      <div className="rounded-lg bg-black/50 border border-rose-400/25 p-2.5 space-y-1.5 font-mono text-[10px]">
                        <div className="flex items-center justify-between text-[#cbd5e1]">
                          <span>Equipped</span>
                          <strong className="text-rose-300">{equippedAccessories.length} items</strong>
                        </div>
                        <div className="space-y-1 max-h-[68px] overflow-hidden">
                          {(equippedAccessories.length > 0
                            ? equippedAccessories.map((id) => ACCESSORY_DATABASE.find((a) => a.id === id)).filter(Boolean)
                            : ACCESSORY_DATABASE.slice(0, 3)
                          )
                            .slice(0, 3)
                            .map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between gap-1.5 px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.07]"
                              >
                                <span className="truncate text-white text-[9.5px]">{item.name}</span>
                                <span className="text-rose-300 text-[8.5px] shrink-0">
                                  {item.abi > 0 ? `+${item.abi}A` : item.str > 0 ? `+${item.str}S` : `+${item.hp}H`}
                                </span>
                              </div>
                            ))}
                        </div>
                        <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[9.5px]">
                          <span className="text-emerald-400">{formatSignedStat(acc.hp, 'HP')}</span>
                          <span className="text-rose-400">{formatSignedStat(acc.str, 'STR')}</span>
                          <span className="text-sky-400">{formatSignedStat(acc.abi, 'ABI')}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-rose-400/25">
                        <span className="font-mono text-[10px] text-rose-300">{acc.activeSets.length} set bonus active</span>
                        <span className="px-2 py-0.5 rounded bg-white text-[#0c0e12] font-mono text-[10px] font-bold group-hover:bg-rose-400 transition">
                          EQUIP →
                        </span>
                      </div>
                    </div>
                  </button>

                  {/* Panel 4: UPD 2.0 Guides & Saves Live Preview */}
                  <button
                    type="button"
                    onClick={() => switchView('guides')}
                    className="group relative text-left p-4 sm:p-5 rounded-xl lg:rounded-none border-2 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:z-20 focus:outline-none lg:-skew-x-4"
                    style={{
                      borderColor: '#f59e0b',
                      background: 'linear-gradient(160deg, #2b1a07 0%, #160d04 58%, #0c0e12 100%)',
                      boxShadow: '0 16px 36px rgba(0,0,0,0.6)'
                    }}
                  >
                    <div className="lg:skew-x-4 flex flex-col justify-between h-full min-h-[250px] gap-4">
                      <div>
                        <span className="inline-block px-2 py-0.5 rounded bg-amber-400 text-[#0c0e12] font-mono text-[10px] font-bold uppercase tracking-wider mb-2">
                          04 • GUIDES
                        </span>
                        <h3 className="text-lg font-extrabold italic uppercase tracking-wide text-amber-300 leading-tight">
                          UPD 2.0 Wiki
                        </h3>
                        <p className="text-[11px] text-[#e2e8f0]/80 mt-1">
                          Raids, gardening timers, &amp; bound item rules.
                        </p>
                      </div>

                      {/* Mini Guide Highlights */}
                      <ul className="space-y-1.5 text-[11px] text-[#e2e8f0]/90">
                        <li className="px-2.5 py-1.5 rounded bg-black/50 border border-amber-400/25 truncate">
                          • Level 100 &amp; 226 Soft Cap
                        </li>
                        <li className="px-2.5 py-1.5 rounded bg-black/50 border border-amber-400/25 truncate">
                          • Nijimura House Solo
                        </li>
                        <li className="px-2.5 py-1.5 rounded bg-black/50 border border-amber-400/25 truncate">
                          • Private Server Roka Timers
                        </li>
                      </ul>

                      <div className="flex items-center justify-between pt-2 border-t border-amber-400/25">
                        <span className="font-mono text-[10px] text-amber-300">Patch 2.0 Reference</span>
                        <span className="px-2 py-0.5 rounded bg-white text-[#0c0e12] font-mono text-[10px] font-bold group-hover:bg-amber-400 transition">
                          READ →
                        </span>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Bold Centered CTA Button (like "GAME START") */}
                <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 mt-7">
                  <button
                    type="button"
                    onClick={() => switchView('builder')}
                    className="px-8 py-3 rounded-sm bg-[#0c0e12] border-2 font-display text-sm sm:text-base font-extrabold italic uppercase tracking-[0.18em] transition-all duration-200 hover:scale-105 shadow-[0_0_24px_rgba(245,223,24,0.22)]"
                    style={{
                      borderColor: activeTheme.accent,
                      color: activeTheme.accent
                    }}
                  >
                    Start Building →
                  </button>
                  <button
                    type="button"
                    onClick={() => switchView('telemetry')}
                    className="px-5 py-3 rounded-sm bg-white/[0.04] border border-white/15 font-mono text-xs uppercase tracking-wider text-[#cbd5e1] hover:text-white hover:border-white/30 transition"
                  >
                    Breakpoints &amp; Saves
                  </button>
                </div>
              </div>

              {/* Saved Loadouts Panel */}
              <section className="rounded-xl bg-[#15181e] border border-[#1e222b] p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: activeTheme.accent }}>
                      Browser Storage • Saved Loadouts
                    </span>
                    <h3 className="text-base font-medium text-white">Your Saved Stand Builds</h3>
                    <p className="text-xs text-[#8b94a5]">Save custom level &amp; accessory spreads locally in your browser.</p>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <input
                      type="text"
                      value={homeSaveName}
                      onChange={(e) => setHomeSaveName(e.target.value)}
                      placeholder="Build name (e.g. Lv100 Weather)"
                      className="w-52 px-2.5 py-1.5 rounded-md bg-[#0d0f13] border border-[#252a35] text-xs text-white focus:outline-none focus:border-[#f5df18]/40"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        handleSaveBuild(homeSaveName);
                        setHomeSaveName('');
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-[#0c0e12] text-xs font-medium hover:opacity-90 transition"
                      style={{ backgroundColor: activeTheme.accent }}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Save Current Build
                    </button>
                  </div>
                </div>
                <div className="space-y-2">{renderSavedList()}</div>
              </section>
            </div>
          )}

          {/* ================================================================= */}
          {/* VIEW 1: INTERACTIVE STAT BUILDER                                  */}
          {/* ================================================================= */}
          {activeView === 'builder' && (
            <div className="space-y-5">
              {/* Celestial Astrolabe Triangle Stage */}
              <div
                className="rounded-2xl border p-5 sm:p-6 shadow-2xl transition-all duration-300"
                style={{
                  borderColor: `${activeTheme.accent}44`,
                  background: `radial-gradient(circle at 38% 50%, ${activeTheme.accent}18 0%, ${activeTheme.bgSurface} 46%, ${activeTheme.bgCardEnd} 100%)`
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <button
                    type="button"
                    onClick={() => switchView('library')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#0c0e12]/80 font-mono text-[11px] tracking-[0.14em] uppercase hover:opacity-90 transition print:hidden border"
                    style={{ borderColor: `${activeTheme.accent}55`, color: activeTheme.accent }}
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Back • Stand Library
                  </button>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: activeTheme.accent }}>
                      LEVEL {level} • {allocated}/{budget} SP • 226 SOFT CAP
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[11px] font-mono border ${getTierBadgeClasses(activeTpl.pvpTier)}`}>
                      PvP: {activeTpl.pvpTier} | PvE: {activeTpl.pveTier}
                    </span>
                    <button
                      type="button"
                      onClick={downloadBuildAsPng}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[#0c0e12] text-[11px] font-mono font-semibold hover:opacity-90 transition print:hidden"
                      style={{ backgroundColor: activeTheme.accent }}
                    >
                      <Download className="w-3 h-3" />
                      Save PNG
                    </button>
                    <button
                      type="button"
                      onClick={exportBuildAsPdf}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded border text-[11px] font-mono hover:opacity-90 transition print:hidden"
                      style={{ backgroundColor: `${activeTheme.accent}18`, borderColor: `${activeTheme.accent}55`, color: activeTheme.accent }}
                    >
                      <FileText className="w-3 h-3" />
                      Save PDF
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Triangle SVG */}
                  <div className="lg:col-span-7 flex items-center justify-center">
                    <svg viewBox="0 0 420 420" className="w-full max-w-[440px] aspect-square overflow-visible" role="img" aria-label="Interactive Stat Triangle Constellation">
                      <defs>
                        <radialGradient id="triCenterGlow" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor={activeTpl.auraColor} stopOpacity="0.24" />
                          <stop offset="55%" stopColor={activeTheme.accent} stopOpacity="0.08" />
                          <stop offset="100%" stopColor="#0a0b0e" stopOpacity="0" />
                        </radialGradient>
                        <linearGradient id="triFrameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={activeTheme.accent} stopOpacity="0.9" />
                          <stop offset="50%" stopColor={activeTpl.auraColor} stopOpacity="0.65" />
                          <stop offset="100%" stopColor={activeTheme.accent} stopOpacity="0.85" />
                        </linearGradient>
                      </defs>

                      {/* Dynamic Orbital Rings & Breathing Celestial Field */}
                      <g transform="translate(210, 210)">
                        <g className="constellation-breathe">
                          <circle cx="0" cy="0" r="196" fill="url(#triCenterGlow)" />
                        </g>

                        {/* Outer Astrolabe Ring with Orbiting Star Pips */}
                        <g className="constellation-orbit-slow-cw">
                          <circle cx="0" cy="0" r="184" fill="none" stroke={activeTheme.accent} strokeOpacity="0.16" strokeWidth="1" />
                          <circle cx="0" cy="-184" r="2.6" fill={activeTheme.accent} fillOpacity="0.85" />
                          <circle cx="159.3" cy="92" r="2.2" fill={activeTpl.auraColor} fillOpacity="0.8" />
                          <circle cx="-159.3" cy="92" r="2.2" fill={activeTheme.secondary} fillOpacity="0.8" />
                        </g>

                        {/* Counter-Rotating Dashed Track */}
                        <g className="constellation-orbit-med-ccw">
                          <circle cx="0" cy="0" r="168" fill="none" stroke={activeTheme.accent} strokeOpacity="0.28" strokeWidth="1.1" strokeDasharray="3 8" />
                        </g>

                        {/* Segmented Sweeping Harmonic Arcs */}
                        <g className="constellation-orbit-arc-cw">
                          <circle cx="0" cy="0" r="146" fill="none" stroke={activeTpl.auraColor} strokeOpacity="0.2" strokeWidth="1.2" strokeDasharray="44 18 10 18" />
                        </g>

                        {/* Mid Resonance Ring & Counter-Orbiting Sparks */}
                        <g className="constellation-breathe">
                          <circle cx="0" cy="0" r="108" fill="none" stroke={activeTheme.accent} strokeOpacity="0.24" strokeWidth="1" />
                        </g>
                        <g className="constellation-orbit-med-ccw">
                          <circle cx="0" cy="-108" r="2" fill={activeTpl.auraColor} fillOpacity="0.85" />
                          <circle cx="0" cy="108" r="2" fill={activeTheme.accent} fillOpacity="0.85" />
                        </g>

                        {/* Inner Runic Dashed Ring */}
                        <g className="constellation-orbit-inner-ccw">
                          <circle cx="0" cy="0" r="76" fill="none" stroke={activeTpl.auraColor} strokeOpacity="0.24" strokeWidth="1" strokeDasharray="5 7" />
                        </g>
                      </g>

                      <line x1="210" y1="26" x2="210" y2="394" stroke={activeTheme.accent} strokeOpacity="0.08" strokeWidth="1" />
                      <line x1="48" y1="118" x2="372" y2="302" stroke={activeTheme.accent} strokeOpacity="0.08" strokeWidth="1" />
                      <line x1="372" y1="118" x2="48" y2="302" stroke={activeTheme.accent} strokeOpacity="0.08" strokeWidth="1" />

                      <polygon points="210,74 92,278 328,278" fill={`${activeTheme.accent}08`} stroke="url(#triFrameGrad)" strokeWidth="2.2" />
                      <polygon points="210,92 108,269 312,269" fill="none" stroke={activeTheme.accent} strokeOpacity="0.25" strokeWidth="0.9" />
                      <polygon
                        points={triRadarPoints}
                        fill={`${activeTpl.auraColor}30`}
                        stroke={activeTpl.auraColor}
                        strokeWidth="1.9"
                        style={{ transition: 'all 0.32s cubic-bezier(0.16, 1, 0.3, 1)' }}
                      />

                      {/* Center Stand Emblem Medallion */}
                      <g transform="translate(210, 210)">
                        <g className="constellation-halo-pulse">
                          <circle cx="0" cy="0" r="42" fill={`${activeTpl.auraColor}16`} stroke={activeTpl.auraColor} strokeOpacity="0.48" strokeWidth="1.2" />
                        </g>
                        <g className="constellation-orbit-bezel-cw">
                          <circle cx="0" cy="0" r="37" fill="none" stroke={activeTheme.accent} strokeOpacity="0.58" strokeWidth="1.1" strokeDasharray="7 5" />
                        </g>
                        <circle cx="0" cy="0" r="32" fill="#0b0d13" stroke={activeTpl.auraColor} strokeWidth="1.8" />
                        <StandTarotIcon
                          standKey={activeStand}
                          color={activeTpl.auraColor}
                          x={-20}
                          y={-20}
                          width={40}
                          height={40}
                          className=""
                        />
                      </g>

                      {/* Orbiting Level Nodes */}
                      {[
                        { lv: 50, sp: '150 SP', x: 72, y: 132, r: 18, floatCls: 'constellation-float-1' },
                        { lv: 75, sp: '225 SP', x: 348, y: 132, r: 18, floatCls: 'constellation-float-2' },
                        { lv: 100, sp: '300 SP', x: 210, y: 358, r: 20, floatCls: 'constellation-float-3' }
                      ].map((n) => {
                        const isLv = level === n.lv;
                        return (
                          <g
                            key={n.lv}
                            transform={`translate(${n.x}, ${n.y})`}
                            className="cursor-pointer hover:opacity-100 opacity-90"
                            onClick={() => {
                              setLevel(n.lv);
                              showToast(`Level set to ${n.lv}`);
                            }}
                          >
                            <g className={n.floatCls}>
                              {isLv && (
                                <g className="constellation-orbit-bezel-cw">
                                  <circle cx="0" cy="0" r={n.r + 4} fill="none" stroke={activeTheme.accent} strokeOpacity="0.7" strokeWidth="1.1" strokeDasharray="4 4" />
                                </g>
                              )}
                              <circle cx="0" cy="0" r={n.r} fill="#101216" stroke={isLv ? activeTheme.accent : `${activeTheme.accent}66`} strokeWidth={isLv ? 1.8 : 1.1} />
                              <text x="0" y="-1" textAnchor="middle" fill={isLv ? activeTheme.accent : '#e2e8f0'} fontSize="7.4" fontFamily="monospace">
                                LV.{n.lv}
                              </text>
                              <text x="0" y="8" textAnchor="middle" fill="#8b94a5" fontSize="5.4" fontFamily="monospace">
                                {n.sp}
                              </text>
                            </g>
                          </g>
                        );
                      })}

                      {/* Clickable Stat Vertex Medallions */}
                      <g
                        transform="translate(210, 74)"
                        className="cursor-pointer"
                        onClick={() => {
                          setInvAbi((v) => clamp(v + 10, 0, 300));
                          showToast('+10 Ability invested');
                        }}
                      >
                        <g className="constellation-halo-pulse">
                          <circle cx="0" cy="0" r="35" fill="none" stroke="#38bdf8" strokeOpacity={effectiveAbi >= STAT_SOFT_CAP ? '0.65' : '0.28'} strokeWidth="1.2" />
                        </g>
                        <circle cx="0" cy="0" r="31" fill="#0d0f14" stroke="#38bdf8" strokeWidth="2" />
                        <g className="constellation-orbit-vertex-cw">
                          <circle cx="0" cy="0" r="26" fill="rgba(56,189,248,0.12)" stroke={activeTheme.accent} strokeOpacity="0.55" strokeWidth="0.95" strokeDasharray="6 4" />
                        </g>
                        <text x="0" y="-6" textAnchor="middle" fill="#38bdf8" fontSize="7" fontFamily="monospace" letterSpacing="1">
                          ABI
                        </text>
                        <text x="0" y="10" textAnchor="middle" fill="#ffffff" fontSize="14" fontFamily="monospace" fontWeight="600">
                          {effectiveAbi}
                        </text>
                      </g>

                      <g
                        transform="translate(92, 278)"
                        className="cursor-pointer"
                        onClick={() => {
                          setInvHp((v) => clamp(v + 10, 0, 300));
                          showToast('+10 Health invested');
                        }}
                      >
                        <g className="constellation-halo-pulse">
                          <circle cx="0" cy="0" r="35" fill="none" stroke="#34d399" strokeOpacity={totalHp >= STAT_SOFT_CAP ? '0.65' : '0.28'} strokeWidth="1.2" />
                        </g>
                        <circle cx="0" cy="0" r="31" fill="#0d0f14" stroke="#34d399" strokeWidth="2" />
                        <g className="constellation-orbit-vertex-cw">
                          <circle cx="0" cy="0" r="26" fill="rgba(52,211,153,0.12)" stroke={activeTheme.accent} strokeOpacity="0.55" strokeWidth="0.95" strokeDasharray="6 4" />
                        </g>
                        <text x="0" y="-6" textAnchor="middle" fill="#34d399" fontSize="7" fontFamily="monospace" letterSpacing="1">
                          HP
                        </text>
                        <text x="0" y="10" textAnchor="middle" fill="#ffffff" fontSize="14" fontFamily="monospace" fontWeight="600">
                          {totalHp}
                        </text>
                      </g>

                      <g
                        transform="translate(328, 278)"
                        className="cursor-pointer"
                        onClick={() => {
                          setInvStr((v) => clamp(v + 10, 0, 300));
                          showToast('+10 Strength invested');
                        }}
                      >
                        <g className="constellation-halo-pulse">
                          <circle cx="0" cy="0" r="35" fill="none" stroke="#fb7185" strokeOpacity={totalStr >= STAT_SOFT_CAP ? '0.65' : '0.28'} strokeWidth="1.2" />
                        </g>
                        <circle cx="0" cy="0" r="31" fill="#0d0f14" stroke="#fb7185" strokeWidth="2" />
                        <g className="constellation-orbit-vertex-cw">
                          <circle cx="0" cy="0" r="26" fill="rgba(251,113,133,0.12)" stroke={activeTheme.accent} strokeOpacity="0.55" strokeWidth="0.95" strokeDasharray="6 4" />
                        </g>
                        <text x="0" y="-6" textAnchor="middle" fill="#fb7185" fontSize="7" fontFamily="monospace" letterSpacing="1">
                          STR
                        </text>
                        <text x="0" y="10" textAnchor="middle" fill="#ffffff" fontSize="14" fontFamily="monospace" fontWeight="600">
                          {totalStr}
                        </text>
                      </g>
                    </svg>
                  </div>

                  {/* Constellation Bonuses Readout Panel */}
                  <div className="lg:col-span-5 rounded-xl bg-[#0c0e12]/70 border border-white/[0.08] p-4 space-y-4 backdrop-blur-sm">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f5df18]">Stat Constellation Bonuses</span>
                      <h2 className="text-lg font-semibold mt-0.5" style={{ color: activeTpl.auraColor }}>
                        {activeTpl.name}
                      </h2>
                      <p className="text-xs text-[#8b94a5] mt-1">{activePresetObj.desc}</p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                        <label className="flex flex-col gap-1">
                          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#646d7e]">Stand</span>
                          <select
                            value={activeStand}
                            onChange={(e) => {
                              applyStandTemplate(e.target.value, false, 'recommended');
                              showToast(`Switched to ${STAND_TEMPLATES[e.target.value]?.name}`);
                            }}
                            className="w-full px-2 py-1.5 rounded-md bg-[#0d0f13] border border-[#252a35] text-xs text-white focus:outline-none focus:border-[#f5df18]/40"
                          >
                            {Object.entries(STAND_TEMPLATES).map(([k, t]) => (
                              <option key={k} value={k}>
                                {t.name}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label className="flex flex-col gap-1">
                          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#646d7e]">Stat Preset</span>
                          <select
                            value={activePresetObj.key}
                            onChange={(e) => {
                              applyStandTemplate(activeStand, false, e.target.value);
                              showToast(`Applied ${getActivePresetObj(activeStand, e.target.value).label} preset!`);
                            }}
                            className="w-full px-2 py-1.5 rounded-md bg-[#0d0f13] border border-[#252a35] text-xs text-white focus:outline-none focus:border-[#f5df18]/40"
                          >
                            {getPresetsForStand(activeStand).map((p) => (
                              <option key={p.key} value={p.key}>
                                {p.label}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-[#f5df18]/15 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[#cbd5e1]">Estimated Max HP</span>
                        <span className="font-mono font-medium text-emerald-400">{estMaxHp} HP</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#cbd5e1]">Guard Pool Bonus</span>
                        <span className="font-mono font-medium text-emerald-400">+{guardBonusPct}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#cbd5e1]">Strength Scaling Mult</span>
                        <span className="font-mono font-medium text-rose-400">{strMult.toFixed(2)}×</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#cbd5e1]">Ability Scaling Mult</span>
                        <span className="font-mono font-medium text-sky-400">{abiMult.toFixed(2)}×</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#cbd5e1]">226 Soft Cap Efficiency</span>
                        <span className={`font-mono font-medium ${overCap ? 'text-rose-400' : 'text-emerald-400'}`}>{overCap ? 'DR Active' : 'Optimal'}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/[0.08] space-y-2.5">
                      <div className="flex justify-between font-mono text-xs text-[#8b94a5]">
                        <span>SP Budget Remaining</span>
                        <span className={remaining === 0 ? 'text-emerald-400 font-medium' : remaining > 0 ? 'text-[#f5df18] font-medium' : 'text-rose-400 font-medium'}>
                          {remaining} SP
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button type="button" onClick={handleBalanceSp} className="py-1.5 rounded-md bg-[#f5df18] text-[#0c0e12] text-xs font-medium hover:bg-[#e5cf0e] transition">
                          Balance SP
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            applyStandTemplate(activeStand, false, activePreset);
                            showToast(`Re-solved ${activePresetObj.label} for current gear!`);
                          }}
                          className="py-1.5 rounded-md bg-[#f5df18]/10 border border-[#f5df18]/35 text-[#f5df18] text-xs hover:bg-[#f5df18]/20 transition"
                        >
                          Re-Solve Gear
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Unified Circular Stat Composition Ring */}
              <section className="rounded-xl bg-[#15181e] border border-[#1e222b] p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f5df18]">Allocation &amp; Equipment Overview</span>
                    <h2 className="text-base font-medium text-white">Stat Composition Ring</h2>
                    <p className="text-xs text-[#8b94a5]">Shaped live by your invested Level SP (outer arc) and equipped gear bonuses (inner arc).</p>
                  </div>
                  <div className="flex gap-1.5 print:hidden">
                    <button type="button" onClick={handleBalanceSp} className="px-2.5 py-1 rounded text-[11px] font-mono bg-[#f5df18]/10 border border-[#f5df18]/30 text-[#f5df18]">
                      Balance SP
                    </button>
                    <button type="button" onClick={() => applyStandTemplate(activeStand, false, activePreset)} className="px-2.5 py-1 rounded text-[11px] font-mono bg-[#0d0f13] border border-[#252a35] text-[#cbd5e1]">
                      Re-Solve Gear
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Ring Visual */}
                  <div className="lg:col-span-5 flex flex-col items-center gap-3">
                    <svg viewBox="0 0 240 240" className="w-full max-w-[260px] aspect-square overflow-visible">
                      <circle cx="120" cy="120" r="92" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="16" />
                      <circle cx="120" cy="120" r="69" fill="none" stroke="rgba(255,255,255,0.045)" strokeWidth="9" />

                      <circle cx="120" cy="120" r="92" fill="none" stroke="#34d399" strokeWidth="16" strokeDasharray={`${hpLen.toFixed(2)} ${outerC.toFixed(2)}`} strokeDashoffset="0" transform="rotate(-90 120 120)" className="transition-all duration-300" />
                      <circle cx="120" cy="120" r="92" fill="none" stroke="#fb7185" strokeWidth="16" strokeDasharray={`${strLen.toFixed(2)} ${outerC.toFixed(2)}`} strokeDashoffset={(-hpLen).toFixed(2)} transform="rotate(-90 120 120)" className="transition-all duration-300" />
                      <circle cx="120" cy="120" r="92" fill="none" stroke="#38bdf8" strokeWidth="16" strokeDasharray={`${abiLen.toFixed(2)} ${outerC.toFixed(2)}`} strokeDashoffset={(-(hpLen + strLen)).toFixed(2)} transform="rotate(-90 120 120)" className="transition-all duration-300" />

                      <circle cx="120" cy="120" r="69" fill="none" stroke="#f5df18" strokeWidth="9" strokeDasharray={`${invLen.toFixed(2)} ${innerC.toFixed(2)}`} strokeDashoffset="0" transform="rotate(-90 120 120)" opacity="0.88" className="transition-all duration-300" />
                      <circle cx="120" cy="120" r="69" fill="none" stroke="#a78bfa" strokeWidth="9" strokeDasharray={`${gearLen.toFixed(2)} ${innerC.toFixed(2)}`} strokeDashoffset={(-invLen).toFixed(2)} transform="rotate(-90 120 120)" opacity="0.92" className="transition-all duration-300" />

                      <circle cx="120" cy="120" r="54" fill="#0d0f13" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                      <text x="120" y="102" textAnchor="middle" fill="#8b94a5" fontSize="8" fontFamily="monospace" letterSpacing="1.2">
                        TOTAL ACTIVE
                      </text>
                      <text x="120" y="126" textAnchor="middle" fill="#ffffff" fontSize="25" fontWeight="600">
                        {totalHp + totalStr + effectiveAbi}
                      </text>
                      <text x="120" y="143" textAnchor="middle" fill="#f5df18" fontSize="7.6" fontFamily="monospace">
                        {invSum} SP + {gearSum} GEAR
                      </text>
                    </svg>

                    <div className="w-full grid grid-cols-3 gap-2">
                      {[
                        { label: 'HP', val: totalHp, pct: Math.round((totalHp / totalSum) * 100), color: 'text-emerald-400', dot: 'bg-emerald-400' },
                        { label: 'STR', val: totalStr, pct: Math.round((totalStr / totalSum) * 100), color: 'text-rose-400', dot: 'bg-rose-400' },
                        { label: 'ABI', val: effectiveAbi, pct: Math.round((effectiveAbi / totalSum) * 100), color: 'text-sky-400', dot: 'bg-sky-400' }
                      ].map((l) => (
                        <div key={l.label} className="p-2 rounded-md bg-[#0d0f13] border border-[#1e222b] text-center">
                          <div className={`font-mono text-[10px] flex items-center justify-center gap-1 ${l.color}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${l.dot}`} />
                            {l.label}
                          </div>
                          <div className="font-mono text-sm font-medium text-white mt-0.5">{l.val}</div>
                          <div className="font-mono text-[10px] text-[#646d7e]">{l.pct}%</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tabbed Controls */}
                  <div className="lg:col-span-7 space-y-3">
                    <div className="grid grid-cols-3 gap-1.5 p-1 rounded-lg bg-[#0d0f13] border border-[#1e222b] print:hidden">
                      {[
                        { id: 'stats', label: 'Level & Stats' },
                        { id: 'gear', label: 'Gear & Accessories' },
                        { id: 'template', label: 'Stand Preset' }
                      ].map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setHubTab(t.id)}
                          className={`py-1.5 rounded-md text-xs transition border ${
                            hubTab === t.id ? 'bg-[#15181e] border-[#f5df18]/35 text-[#f5df18] font-medium' : 'bg-transparent border-transparent text-[#8b94a5] hover:text-white'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>

                    {hubTab === 'stats' && (
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-3">
                          <input type="range" min="1" max="100" value={level} onChange={(e) => setLevel(clamp(e.target.value, 1, 100))} className="flex-1 accent-[#f5df18]" />
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs text-[#8b94a5]">Lv.</span>
                            <input type="number" min="1" max="100" value={level} onChange={(e) => setLevel(clamp(e.target.value, 1, 100))} className="w-16 px-2 py-1 text-right font-mono text-xs rounded bg-[#0d0f13] border border-[#252a35]" />
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex gap-1.5">
                            {[50, 75, 85, 100].map((lv) => (
                              <button
                                key={lv}
                                type="button"
                                onClick={() => setLevel(lv)}
                                className={`px-2.5 py-1 rounded text-[11px] font-mono border transition ${
                                  level === lv ? 'bg-[#f5df18]/10 border-[#f5df18]/35 text-[#f5df18]' : 'bg-[#0d0f13] border-[#1e222b] text-[#8b94a5] hover:text-white'
                                }`}
                              >
                                Lv.{lv}
                              </button>
                            ))}
                          </div>
                          <label className="inline-flex items-center gap-1.5 text-xs text-[#8b94a5] cursor-pointer">
                            <input type="checkbox" checked={minusThreeOffset} onChange={(e) => setMinusThreeOffset(e.target.checked)} className="accent-[#f5df18]" />
                            Legacy -3 SP
                          </label>
                        </div>

                        {[
                          { label: 'HEALTH', color: 'text-emerald-400', dot: 'bg-emerald-400', accent: 'accent-emerald-400', inv: invHp, setInv: setInvHp, gear: acc.hp, total: totalHp, pill: 'bg-emerald-400/10 border-emerald-400/30 text-emerald-400' },
                          { label: 'STRENGTH', color: 'text-rose-400', dot: 'bg-rose-400', accent: 'accent-rose-400', inv: invStr, setInv: setInvStr, gear: acc.str, total: totalStr, pill: 'bg-rose-400/10 border-rose-400/30 text-rose-400' },
                          { label: 'ABILITY', color: 'text-sky-400', dot: 'bg-sky-400', accent: 'accent-sky-400', inv: invAbi, setInv: setInvAbi, gear: acc.abi, total: effectiveAbi, pill: 'bg-sky-400/10 border-sky-400/30 text-sky-400', dio: acc.dioMult }
                        ].map((s) => (
                          <div key={s.label} className="p-2.5 rounded-lg bg-[#0d0f13] border border-[#1e222b] space-y-2">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <div className="flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${s.dot}`} />
                                <span className={`text-xs font-medium tracking-wider ${s.color}`}>{s.label}</span>
                              </div>
                              <div className="flex items-center gap-2 font-mono text-xs text-[#8b94a5]">
                                <span>
                                  {formatMathEq(s.inv, s.gear)}
                                  {s.dio ? ' (×1.2)' : ''}
                                </span>
                                <span className={`px-2 py-0.5 rounded border ${s.pill}`}>{s.total} Total</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button type="button" onClick={() => s.setInv((v) => clamp(v - 10, 0, 300))} className="px-1.5 py-0.5 rounded font-mono text-[10px] bg-[#15181e] border border-[#252a35]">-10</button>
                              <button type="button" onClick={() => s.setInv((v) => clamp(v - 1, 0, 300))} className="px-1.5 py-0.5 rounded font-mono text-[10px] bg-[#15181e] border border-[#252a35]">-1</button>
                              <input type="range" min="0" max="300" value={s.inv} onChange={(e) => s.setInv(clamp(e.target.value, 0, 300))} className={`flex-1 ${s.accent}`} />
                              <button type="button" onClick={() => s.setInv((v) => clamp(v + 1, 0, 300))} className="px-1.5 py-0.5 rounded font-mono text-[10px] bg-[#15181e] border border-[#252a35]">+1</button>
                              <button type="button" onClick={() => s.setInv((v) => clamp(v + 10, 0, 300))} className="px-1.5 py-0.5 rounded font-mono text-[10px] bg-[#15181e] border border-[#252a35]">+10</button>
                              <input type="number" min="0" max="300" value={s.inv} onChange={(e) => s.setInv(clamp(e.target.value, 0, 300))} className="w-14 px-1.5 py-0.5 text-right font-mono text-xs rounded bg-[#15181e] border border-[#252a35]" />
                            </div>
                            <div className={`flex items-center justify-between gap-2 px-2 py-1 rounded text-[11px] border ${s.total > STAT_SOFT_CAP ? 'bg-rose-400/10 border-rose-400/30 text-rose-300' : 'bg-emerald-400/5 border-emerald-400/20 text-emerald-300'}`}>
                              <span>
                                {s.total > STAT_SOFT_CAP
                                  ? `${s.total} / ${STAT_SOFT_CAP} Soft Cap (+${s.total - STAT_SOFT_CAP} in DR)`
                                  : s.total === STAT_SOFT_CAP
                                  ? `Exact ${STAT_SOFT_CAP} Soft Cap reached (100% linear)`
                                  : `Below ${STAT_SOFT_CAP} Soft Cap (${STAT_SOFT_CAP - s.total} pts left)`}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  const targetBase = s.dio ? Math.round(STAT_SOFT_CAP / 1.2) : STAT_SOFT_CAP;
                                  s.setInv(Math.max(0, targetBase - s.gear));
                                  showToast(`Snapped ${s.label} to exact ${STAT_SOFT_CAP} soft cap!`);
                                }}
                                className="px-2 py-0.5 rounded font-mono text-[10px] bg-[#15181e] border border-[#252a35] text-white"
                              >
                                Snap 226
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {hubTab === 'gear' && (
                      <div className="space-y-2.5">
                        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-[#0d0f13] border border-[#1e222b]">
                          {['select', 'custom'].map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => setAccMode(m)}
                              className={`py-1.5 rounded text-xs transition border ${
                                accMode === m ? 'bg-[#15181e] border-[#f5df18]/35 text-[#f5df18] font-medium' : 'bg-transparent border-transparent text-[#8b94a5]'
                              }`}
                            >
                              {m === 'select' ? 'Select Accessories' : 'Custom Stats'}
                            </button>
                          ))}
                        </div>

                        {accMode === 'select' ? (
                          <div className="space-y-2">
                            <div className="p-2.5 rounded-lg bg-[#0d0f13] border border-[#1e222b] space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#cbd5e1]">
                                <span>
                                  Gear ({equippedAccessories.length}): <span className="text-emerald-400">{formatSignedStat(acc.hp, 'HP')}</span> •{' '}
                                  <span className="text-rose-400">{formatSignedStat(acc.str, 'STR')}</span> •{' '}
                                  <span className="text-sky-400">{formatSignedStat(acc.abi, 'ABI')}</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEquippedAccessories([]);
                                    showToast('Cleared all equipped accessories.');
                                  }}
                                  className="px-2 py-0.5 rounded bg-[#15181e] border border-[#252a35] text-[10px]"
                                >
                                  Clear All
                                </button>
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {equippedAccessories.length === 0 ? (
                                  <span className="text-xs text-[#646d7e]">No accessories equipped. Click any item below to equip.</span>
                                ) : (
                                  equippedAccessories.map((id) => {
                                    const item = ACCESSORY_DATABASE.find((a) => a.id === id);
                                    if (!item) return null;
                                    return (
                                      <span key={id} className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#15181e] border border-[#252a35] text-xs">
                                        {item.name}
                                        <button type="button" onClick={() => toggleAccessoryEquip(id)} className="text-[#646d7e] hover:text-rose-400">
                                          <X className="w-3 h-3" />
                                        </button>
                                      </span>
                                    );
                                  })
                                )}
                              </div>
                              {acc.activeSets.map((s) => (
                                <div key={s.id} className="p-2 rounded bg-[#f5df18]/10 border border-[#f5df18]/30 text-[11px] text-[#f5df18]">
                                  <strong>Active Set ({s.pairLabel}):</strong> {s.bonusText}
                                </div>
                              ))}
                            </div>

                            <input
                              type="text"
                              value={builderAccSearch}
                              onChange={(e) => setBuilderAccSearch(e.target.value)}
                              placeholder="Search 73 accessories by name, stat, or source..."
                              className="w-full px-2.5 py-1.5 rounded-md bg-[#0d0f13] border border-[#252a35] text-xs text-white focus:outline-none focus:border-[#f5df18]/40"
                            />
                            <div className="flex flex-wrap gap-1">
                              {[
                                { k: 'all', l: 'All' },
                                { k: 'Jacket', l: 'Jackets' },
                                { k: 'Pants', l: 'Pants' },
                                { k: 'Hat / Head', l: 'Head' },
                                { k: 'Misc / Gear', l: 'Misc' },
                                { k: 'set', l: 'Set Pieces' }
                              ].map((c) => (
                                <button
                                  key={c.k}
                                  type="button"
                                  onClick={() => setBuilderAccCat(c.k)}
                                  className={`px-2 py-0.5 rounded text-[11px] font-mono border ${
                                    builderAccCat === c.k ? 'bg-[#f5df18]/10 border-[#f5df18]/35 text-[#f5df18]' : 'bg-[#0d0f13] border-[#1e222b] text-[#8b94a5]'
                                  }`}
                                >
                                  {c.l}
                                </button>
                              ))}
                            </div>

                            <div className="max-h-56 overflow-y-auto space-y-1 pr-1">
                              {filteredBuilderAcc.map((item) => {
                                const isEq = equippedAccessories.includes(item.id);
                                return (
                                  <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => toggleAccessoryEquip(item.id)}
                                    className={`w-full flex items-center justify-between gap-2 p-2 rounded border text-left transition ${
                                      isEq ? 'bg-[#f5df18]/5 border-[#f5df18]/35' : 'bg-[#0d0f13] border-[#1e222b] hover:border-[#343b4a]'
                                    }`}
                                  >
                                    <div className="min-w-0">
                                      <div className={`text-xs font-medium truncate ${isEq ? 'text-[#f5df18]' : 'text-white'}`}>
                                        {item.name} <span className="font-mono text-[10px] text-[#646d7e] ml-1">{item.category}</span>
                                      </div>
                                      <div className="text-[11px] text-[#8b94a5] truncate">{item.whileEquipped}</div>
                                    </div>
                                    <span className={`px-2 py-0.5 rounded font-mono text-[10px] shrink-0 ${isEq ? 'bg-[#f5df18] text-[#0c0e12] font-semibold' : 'bg-[#15181e] border border-[#252a35]'}`}>
                                      {isEq ? 'Equipped' : 'Equip'}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            <div className="flex flex-wrap gap-1.5">
                              {Object.entries(ACCESSORY_PRESETS).map(([k, p]) => (
                                <button
                                  key={k}
                                  type="button"
                                  onClick={() => {
                                    setAccMode('custom');
                                    setAccHp(p.hp);
                                    setAccStr(p.str);
                                    setAccAbi(p.abi);
                                    setDioMultiplier(Boolean(p.dioMult));
                                  }}
                                  className="px-2 py-1 rounded text-[11px] font-mono bg-[#0d0f13] border border-[#252a35] hover:border-[#f5df18]/40 text-[#cbd5e1]"
                                >
                                  {p.label}
                                </button>
                              ))}
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                              {[
                                { label: '+Health', val: accHp, set: setAccHp, color: 'text-emerald-400', max: 200 },
                                { label: '+Strength', val: accStr, set: setAccStr, color: 'text-rose-400', max: 200 },
                                { label: '+Ability', val: accAbi, set: setAccAbi, color: 'text-sky-400', max: 250 }
                              ].map((f) => (
                                <div key={f.label} className="p-2.5 rounded-lg bg-[#0d0f13] border border-[#1e222b] flex items-center justify-between gap-2">
                                  <span className={`text-xs ${f.color}`}>{f.label}</span>
                                  <input type="number" min="-100" max={f.max} value={f.val} onChange={(e) => f.set(clamp(e.target.value, -100, f.max))} className="w-16 px-1.5 py-1 text-right font-mono text-xs rounded bg-[#15181e] border border-[#252a35]" />
                                </div>
                              ))}
                            </div>
                            <label className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#0d0f13] border border-[#1e222b] cursor-pointer">
                              <div>
                                <div className="text-xs font-medium text-white">Legacy +20% Ability Multiplier</div>
                                <div className="text-[11px] text-[#8b94a5]">Multiplies total Ability by 1.20x for pre-UPD 2.0 comparison</div>
                              </div>
                              <input type="checkbox" checked={dioMultiplier} onChange={(e) => setDioMultiplier(e.target.checked)} className="accent-[#f5df18]" />
                            </label>
                          </div>
                        )}
                      </div>
                    )}

                    {hubTab === 'template' && (
                      <div className="space-y-3">
                        <div>
                          <div className="text-base font-medium" style={{ color: activeTpl.auraColor }}>
                            {activeTpl.name}
                          </div>
                          <div className="text-xs text-[#8b94a5]">{activeTpl.archetype}</div>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {getPresetsForStand(activeStand).map((p) => (
                            <button
                              key={p.key}
                              type="button"
                              onClick={() => {
                                applyStandTemplate(activeStand, false, p.key);
                                showToast(`Applied ${p.label} preset!`);
                              }}
                              className={`px-2.5 py-1 rounded text-[11px] font-mono border transition ${
                                activePresetObj.key === p.key ? 'bg-[#f5df18]/10 border-[#f5df18]/35 text-[#f5df18]' : 'bg-[#0d0f13] border-[#1e222b] text-[#8b94a5] hover:text-white'
                              }`}
                            >
                              {p.label}
                            </button>
                          ))}
                        </div>
                        <div className="p-3 rounded-lg bg-[#0d0f13] border border-[#1e222b] text-xs text-[#cbd5e1] space-y-1.5">
                          <div>{activePresetObj.desc}</div>
                          <div className="text-[#8b94a5]">
                            <strong>Gear Tip:</strong> {activeTpl.gearSummary}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </section>

              {/* Post-Match Scorecard Combat Telemetry */}
              <section
                className="relative rounded-2xl border border-[#252a35] p-5 sm:p-6 overflow-hidden shadow-2xl"
                style={{
                  background: `radial-gradient(circle at 18% 28%, ${activeTpl.auraColor}24, transparent 46%), radial-gradient(circle at 82% 76%, rgba(245, 223, 24, 0.06), transparent 48%), linear-gradient(145deg, #171822 0%, #11131a 55%, #0e1015 100%)`
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <h2 className="text-xl sm:text-2xl font-bold italic tracking-wider text-[#f5df18] uppercase">COMBAT TELEMETRY</h2>
                    <div className="leading-tight">
                      <div className="text-xs font-semibold italic tracking-wider uppercase" style={{ color: activeTpl.auraColor }}>
                        {activeTpl.name} • {activePresetObj.label}
                      </div>
                      <div className="font-mono text-[10px] text-[#8b94a5]">
                        {useUniversalDmg ? 'Universal baseline kit scaled to your current stats' : `${activeTpl.archetype} • Lv.${level}`}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setUseUniversalDmg((v) => !v)}
                    className="px-2.5 py-1 rounded text-[11px] font-mono bg-[#f5df18]/10 border border-[#f5df18]/35 text-[#f5df18] hover:bg-[#f5df18]/20 transition print:hidden"
                  >
                    {useUniversalDmg ? `${activeTpl.name} Kit` : 'Universal Kit'}
                  </button>
                </div>

                <div className="text-center text-xs italic text-[#f3f4f6] mb-4">
                  Primary {activeTpl.primaryStat.toUpperCase()} reaches <strong className="text-[#f5df18]">{capPct}%</strong> of the {STAT_SOFT_CAP} Soft Cap
                  {overCap ? ' • Diminishing Returns Active' : ''}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-[174px_1fr] gap-4 items-stretch">
                  {/* Framed Stand Portrait Card */}
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className="relative w-full flex-1 min-h-[220px] rounded-xl border-2 p-3 flex flex-col items-center justify-between overflow-hidden"
                      style={{
                        borderColor: activeTpl.auraColor,
                        background: `radial-gradient(circle at 50% 34%, ${activeTpl.auraColor}30, transparent 64%), linear-gradient(180deg, #1b202b 0%, #0c0e13 100%)`
                      }}
                    >
                      <span className="self-end px-1.5 py-0.5 rounded bg-[#0c0e12]/80 border border-white/15 font-mono text-[9px] text-[#f5df18]">
                        P {activeTpl.pvpTier} • E {activeTpl.pveTier}
                      </span>
                      <div className="w-20 h-20 rounded-full border border-white/15 flex items-center justify-center my-auto">
                        <StandTarotIcon standKey={activeStand} color={activeTpl.auraColor} className="w-10 h-10" />
                      </div>
                      <div className="w-full text-center pt-2 border-t border-white/10">
                        <div className="text-xs font-bold italic uppercase tracking-wider text-white">{activeTpl.name}</div>
                        <div className="font-mono text-[9px] tracking-wider mt-0.5" style={{ color: activeTpl.auraColor }}>
                          {activeTpl.primaryStat === 'abi' ? 'ABILITY SCALING' : 'STRENGTH SCALING'}
                        </div>
                      </div>
                    </div>
                    <div className="w-full text-center py-1 rounded-full bg-[#0c0e12]/80 border border-[#252a35] font-mono text-[10px] text-[#cbd5e1]">
                      Lv.{level} • {activePresetObj.label}
                    </div>
                  </div>

                  {/* 3-Column Scorecard Tile Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 content-start">
                    {[
                      { Icon: Shield, val: `${estMaxHp} HP`, cls: 'text-emerald-400', label: 'Estimated Max HP', sub: `${totalHp} / ${STAT_SOFT_CAP} Health` },
                      { Icon: Lock, val: `+${guardBonusPct}%`, cls: 'text-[#f5df18]', label: 'Guard Pool Bonus', sub: 'Block durability scale' },
                      { Icon: Swords, val: `${strMult.toFixed(2)}×`, cls: 'text-rose-400', label: 'Strength Multiplier', sub: `+${Math.round((strMult - 1) * 100)}%${totalStr > STAT_SOFT_CAP ? ' (DR)' : ' linear'}` },
                      { Icon: Zap, val: `${abiMult.toFixed(2)}×`, cls: 'text-sky-400', label: 'Ability Multiplier', sub: `+${Math.round((abiMult - 1) * 100)}%${effectiveAbi > STAT_SOFT_CAP ? ' (DR)' : ' linear'}` },
                      { Icon: Flame, val: `${Math.round(totalComboDmg)} DMG`, cls: 'text-[#f5df18]', label: 'Full Kit Rotation', sub: `Peak: ${topMoveDmg.toFixed(1)} (${topMoveName.split(' ')[0]})` },
                      ...moves.map((m) =>
                        m.isUtility
                          ? { Icon: Clock, val: m.getUtility(totalHp, totalStr, effectiveAbi), cls: 'text-sky-400 text-sm', label: m.name, sub: `${m.tag}${m.note ? ` • ${m.note}` : ''}` }
                          : { Icon: Flame, val: `${(m.baseDmg * (m.strRatio * strMult + m.abiRatio * abiMult)).toFixed(1)} DMG`, cls: 'text-white', label: m.name, sub: `${m.tag} • Base ${m.baseDmg}` }
                      )
                    ].map((t, i) => (
                      <div key={`${t.label}-${i}`} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.045] border border-white/[0.075] hover:bg-white/[0.075] hover:border-[#f5df18]/30 transition">
                        <div className="w-9 h-9 rounded-full bg-[#0c0e12]/70 border border-white/10 flex items-center justify-center shrink-0">
                          {renderIcon(t.Icon, { className: 'w-4 h-4 text-[#f3f4f6]' })}
                        </div>
                        <div className="min-w-0">
                          <div className={`text-lg font-bold italic leading-tight truncate ${t.cls}`}>{t.val}</div>
                          <div className="text-[11px] italic text-[#cbd5e1] truncate">{t.label}</div>
                          <div className="font-mono text-[9px] text-[#646d7e] truncate">{t.sub}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* ================================================================= */}
          {/* VIEW 2: STAND LIBRARY (TAROT DECK)                                */}
          {/* ================================================================= */}
          {activeView === 'library' && (
            <div className="space-y-5">
              <div className="pb-5 border-b border-[#1e222b]">
                <div className="flex items-center gap-1.5 text-xs text-[#646d7e] mb-3">
                  <button type="button" onClick={() => switchView('home')} className="text-[#f5df18] hover:underline">
                    Stat Out
                  </button>
                  <span>/</span>
                  <span>Database</span>
                  <span>/</span>
                  <span className="text-white">Stand Library</span>
                </div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f5df18] block mb-1">DATABASE • TIER LIST &amp; SCALING</span>
                <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-2">Stand Library &amp; Tier List</h1>
                <p className="text-sm font-light text-[#cbd5e1] max-w-3xl">
                  Selecting any Tarot Stand card interpolates its target Active Totals for your current level, subtracts your equipped accessories, respects the 226 stat soft cap, and opens the Stat Builder.
                </p>
              </div>

              <section className="rounded-xl bg-[#15181e] border border-[#1e222b] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f5df18]">Filter &amp; Inspect</span>
                    <h2 className="text-base font-medium text-white">Complete Stand Roster (PvP &amp; PvE Rankings)</h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={standSearch}
                      onChange={(e) => setStandSearch(e.target.value)}
                      placeholder="Search Stand, scaling, or gear..."
                      className="w-52 px-2.5 py-1.5 rounded-md bg-[#0d0f13] border border-[#252a35] text-xs text-white focus:outline-none focus:border-[#f5df18]/40"
                    />
                    <div className="flex flex-wrap gap-1">
                      {[
                        { k: 'all', l: 'All Stands' },
                        { k: 'pvpS', l: 'PvP S-Tier' },
                        { k: 'pveS', l: 'PvE S-Tier' },
                        { k: 'abi', l: 'Ability Scale' },
                        { k: 'str', l: 'Strength Scale' }
                      ].map((f) => (
                        <button
                          key={f.k}
                          type="button"
                          onClick={() => setStandFilter(f.k)}
                          className={`px-2 py-1 rounded text-[11px] font-mono border ${
                            standFilter === f.k ? 'bg-[#f5df18]/10 border-[#f5df18]/35 text-[#f5df18]' : 'bg-[#0d0f13] border-[#1e222b] text-[#8b94a5]'
                          }`}
                        >
                          {f.l}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Active Inspector */}
                <div className="p-3 rounded-lg bg-[#0d0f13] border border-[#1e222b] text-xs text-[#cbd5e1] space-y-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <strong style={{ color: activeTpl.auraColor }}>ACTIVE: {activeTpl.name}</strong>
                    <span className={`px-2 py-0.5 rounded font-mono text-[10px] border ${getTierBadgeClasses(activeTpl.pvpTier)}`}>
                      PvP: {activeTpl.pvpTier} | PvE: {activeTpl.pveTier}
                    </span>
                  </div>
                  <div>{activeTpl.scalingSummary}</div>
                  <div className="text-[#8b94a5]">
                    <strong>Gear:</strong> {activeTpl.gearSummary}
                  </div>
                </div>

                {/* Tarot Card Grid */}
                {/* Monster-Club TCG Stand Card Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {filteredStands.map(([key, tpl], idx) => {
                    const isActive = key === activeStand;
                    const target = getInterpolatedTargetTotals(key, budget);
                    const numeral = ROMAN_NUMERALS[idx] || String(idx + 1);
                    const partLabel = STAND_PART_MAP[key] || 'STAND';
                    const cardFaceBg = `linear-gradient(155deg, ${tpl.auraColor} 0%, #1e1b4b 58%, ${activeTheme.secondary} 100%)`;
                    const hasImage = Boolean(STAND_IMAGES[key] && !imgFailed[key]);

                    return (
                      <article
                        key={key}
                        onClick={() => applyStandTemplate(key, true, 'recommended')}
                        className={`group relative rounded-2xl border-[3px] border-[#090b0f] bg-[#090b0f] p-2.5 cursor-pointer transition-all duration-200 hover:-translate-y-1.5 shadow-[0_14px_30px_rgba(0,0,0,0.65)] ${
                          isActive ? 'ring-2 ring-[#f5df18]' : 'hover:ring-2 hover:ring-white/30'
                        }`}
                      >
                        <div className="rounded-xl overflow-hidden border-2 border-[#090b0f] flex flex-col h-full min-h-[340px]">
                          {/* Illustrated Artwork Window */}
                          <div
                            className="relative flex-1 p-3 flex flex-col justify-between overflow-hidden"
                            style={{ background: cardFaceBg }}
                          >
                            {/* Swirling TCG Aura / Smoke Shapes */}
                            <svg
                              viewBox="0 0 240 200"
                              className="pointer-events-none absolute inset-0 w-full h-full"
                              preserveAspectRatio="none"
                              aria-hidden="true"
                            >
                              <path
                                d="M-20 40 C55 15, 75 95, 145 65 C195 45, 225 10, 260 35 L260 120 C205 140, 165 95, 105 130 C55 160, 15 135, -20 155 Z"
                                fill={tpl.auraColor}
                                fillOpacity="0.45"
                              />
                              <path
                                d="M-10 155 C45 125, 95 185, 160 150 C200 130, 230 150, 255 135 L255 215 L-10 215 Z"
                                fill="#090b0f"
                                fillOpacity="0.88"
                              />
                            </svg>

                            {/* Card Title Header */}
                            <div className="relative z-10 flex items-start justify-between gap-2">
                              <span className="px-2 py-0.5 rounded bg-[#090b0f] text-white font-black italic uppercase text-[11px] tracking-wide leading-tight shadow">
                                {tpl.name}
                              </span>
                              <span
                                className="px-1.5 py-0.5 rounded bg-[#090b0f]/90 font-mono text-[9px] font-bold shrink-0"
                                style={{ color: tpl.auraColor }}
                              >
                                {numeral}
                              </span>
                            </div>

                            {/* Center Artwork: PNG Art Slot w/ auto SVG fallback */}
                            <div className="relative z-10 my-auto py-3 flex flex-col items-center justify-center">
                              {hasImage ? (
                                <div className="w-full max-w-[164px] h-[142px] flex items-end justify-center overflow-hidden">
                                  <img
                                    src={STAND_IMAGES[key]}
                                    alt={tpl.name}
                                    onError={() => setImgFailed((prev) => ({ ...prev, [key]: true }))}
                                    className="max-h-full w-auto object-contain object-bottom drop-shadow-[0_6px_0_#090b0f] transition-transform duration-200 group-hover:scale-105"
                                    loading="lazy"
                                  />
                                </div>
                              ) : (
                                <div className="w-20 h-20 rounded-full border-[3px] border-[#090b0f] bg-[#090b0f] flex items-center justify-center shadow-[0_6px_0_#090b0f] transition-transform duration-200 group-hover:scale-105">
                                  <StandTarotIcon standKey={key} color={tpl.auraColor} className="w-11 h-11" />
                                </div>
                              )}
                              <span className="mt-2.5 px-2.5 py-0.5 rounded-full bg-[#090b0f]/85 border border-white/15 font-mono text-[9px] text-white/95">
                                P:{tpl.pvpTier} • E:{tpl.pveTier}
                              </span>
                            </div>

                            {/* Short Archetype & Scaling Line */}
                            <p className="relative z-10 text-[10px] font-semibold text-white bg-[#090b0f]/85 rounded px-2 py-1.5 line-clamp-2 leading-snug">
                              {tpl.archetype} — {tpl.scalingSummary}
                            </p>
                          </div>

                          {/* TCG Bottom Stat Strip */}
                          <div className="bg-[#090b0f] px-3 py-2.5 text-white space-y-2">
                            <div className="flex items-center justify-between gap-2 font-mono">
                              <span className="inline-flex items-center justify-center w-6 h-6 rounded border border-white/30 text-[10px] font-bold text-[#f5df18]">
                                {level}
                              </span>
                              <span className="text-sm font-black tracking-widest uppercase text-white">
                                {partLabel}
                              </span>
                              <span className="text-[9px] text-[#94a3b8] uppercase">
                                {isActive ? 'ACTIVE' : `SO-${String(idx + 1).padStart(2, '0')}`}
                              </span>
                            </div>

                            <div className="grid grid-cols-3 gap-1 text-[9.5px] font-mono text-center bg-white/[0.05] rounded py-1 px-1">
                              <span className="text-emerald-400">{target.hp} HP</span>
                              <span className="text-rose-400">{target.str} STR</span>
                              <span className="text-sky-400">{target.abi} ABI</span>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {/* ================================================================= */}
          {/* VIEW 3: ACCESSORIES LIBRARY                                       */}
          {/* ================================================================= */}
          {activeView === 'accessories' && (
            <div className="space-y-5">
              <div className="pb-5 border-b border-[#1e222b]">
                <div className="flex items-center gap-1.5 text-xs text-[#646d7e] mb-3">
                  <button type="button" onClick={() => switchView('home')} className="text-[#f5df18] hover:underline">
                    Stat Out
                  </button>
                  <span>/</span>
                  <span>Database</span>
                  <span>/</span>
                  <span className="text-white">Accessories</span>
                </div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f5df18] block mb-1">DATABASE • ACCESSORIES &amp; SET BONUSES</span>
                <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-2">Stand Out Accessories Library</h1>
                <p className="text-sm font-light text-[#cbd5e1] max-w-3xl">
                  Search all 73 accessories, inspect set bonuses and drop sources, and equip items or matching pairs directly into your Stat Builder.
                </p>
              </div>

              <section className="rounded-xl bg-[#15181e] border border-[#1e222b] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-medium text-white">All Accessories ({ACCESSORY_DATABASE.length} Items)</h2>
                    <p className="text-xs text-[#8b94a5]">
                      Showing {filteredWikiAcc.length} of {ACCESSORY_DATABASE.length} • {equippedAccessories.length} currently equipped
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={wikiAccSearch}
                      onChange={(e) => setWikiAccSearch(e.target.value)}
                      placeholder="Search accessory, stat, or source..."
                      className="w-56 px-2.5 py-1.5 rounded-md bg-[#0d0f13] border border-[#252a35] text-xs text-white focus:outline-none focus:border-[#f5df18]/40"
                    />
                    <div className="flex flex-wrap gap-1">
                      {[
                        { k: 'all', l: 'All (73)' },
                        { k: 'Jacket', l: 'Jackets' },
                        { k: 'Pants', l: 'Pants' },
                        { k: 'Hat / Head', l: 'Head' },
                        { k: 'Misc / Gear', l: 'Misc' },
                        { k: 'set', l: 'Set Bonus' }
                      ].map((c) => (
                        <button
                          key={c.k}
                          type="button"
                          onClick={() => setWikiAccCat(c.k)}
                          className={`px-2 py-1 rounded text-[11px] font-mono border ${
                            wikiAccCat === c.k ? 'bg-[#f5df18]/10 border-[#f5df18]/35 text-[#f5df18]' : 'bg-[#0d0f13] border-[#1e222b] text-[#8b94a5]'
                          }`}
                        >
                          {c.l}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-lg border border-[#1e222b] bg-[#0d0f13]">
                  <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead>
                      <tr className="bg-[#161920] border-b border-[#1e222b] font-mono text-[10px] uppercase tracking-wider text-[#646d7e]">
                        <th className="py-2.5 px-3">Accessory</th>
                        <th className="py-2.5 px-3">While Equipped</th>
                        <th className="py-2.5 px-3">Set Bonus</th>
                        <th className="py-2.5 px-3">Source</th>
                        <th className="py-2.5 px-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1e222b] text-xs">
                      {filteredWikiAcc.map((item) => {
                        const isEq = equippedAccessories.includes(item.id);
                        return (
                          <tr key={item.id} className={isEq ? 'bg-[#f5df18]/[0.04]' : 'hover:bg-white/[0.02]'}>
                            <td className="py-2.5 px-3 font-medium text-white">{item.name}</td>
                            <td className="py-2.5 px-3 text-[#cbd5e1]">{item.whileEquipped}</td>
                            <td className={`py-2.5 px-3 ${item.setId ? 'text-[#f5df18]' : 'text-[#646d7e]'}`}>{item.setBonusText}</td>
                            <td className="py-2.5 px-3 text-[#8b94a5]">{item.source}</td>
                            <td className="py-2.5 px-3 text-right">
                              <button
                                type="button"
                                onClick={() => toggleAccessoryEquip(item.id)}
                                className={`px-2 py-1 rounded font-mono text-[10px] ${
                                  isEq ? 'bg-[#f5df18] text-[#0c0e12] font-semibold' : 'bg-[#15181e] border border-[#252a35] text-white'
                                }`}
                              >
                                {isEq ? 'Equipped' : 'Equip'}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="rounded-xl bg-[#15181e] border border-[#1e222b] p-5 space-y-3">
                <h2 className="text-base font-medium text-white">Pair Set Bonuses</h2>
                <div className="overflow-x-auto rounded-lg border border-[#1e222b] bg-[#0d0f13]">
                  <table className="w-full text-left border-collapse min-w-[560px]">
                    <thead>
                      <tr className="bg-[#161920] border-b border-[#1e222b] font-mono text-[10px] uppercase tracking-wider text-[#646d7e]">
                        <th className="py-2.5 px-3">Pair</th>
                        <th className="py-2.5 px-3">Bonus When Both Are Worn</th>
                        <th className="py-2.5 px-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1e222b] text-xs">
                      {ACCESSORY_SETS.map((s) => {
                        const isPairEq = s.pieces.every((pid) => equippedAccessories.includes(pid));
                        return (
                          <tr key={s.id} className={isPairEq ? 'bg-[#f5df18]/[0.04]' : 'hover:bg-white/[0.02]'}>
                            <td className="py-2.5 px-3 font-medium text-white">{s.pairLabel}</td>
                            <td className="py-2.5 px-3 text-[#cbd5e1]">{s.bonusText}</td>
                            <td className="py-2.5 px-3 text-right">
                              <button
                                type="button"
                                onClick={() => toggleAccessoryPair(s)}
                                className={`px-2 py-1 rounded font-mono text-[10px] border ${
                                  isPairEq ? 'bg-[#f5df18] border-[#f5df18] text-[#0c0e12] font-semibold' : 'bg-[#f5df18]/10 border-[#f5df18]/35 text-[#f5df18]'
                                }`}
                              >
                                {isPairEq ? 'Equipped' : 'Equip Pair'}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* ================================================================= */}
          {/* VIEW 4: BREAKPOINTS & SAVES                                       */}
          {/* ================================================================= */}
          {activeView === 'telemetry' && (
            <div className="space-y-5">
              <div className="pb-5 border-b border-[#1e222b]">
                <div className="flex items-center gap-1.5 text-xs text-[#646d7e] mb-3">
                  <button type="button" onClick={() => switchView('home')} className="text-[#f5df18] hover:underline">
                    Stat Out
                  </button>
                  <span>/</span>
                  <span>Database</span>
                  <span>/</span>
                  <span className="text-white">Breakpoints &amp; Saves</span>
                </div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f5df18] block mb-1">DATABASE • CEILINGS &amp; EXPORTS</span>
                <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-2">Stat Ceilings, Breakpoints &amp; Saved Builds</h1>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <section className="rounded-xl bg-[#15181e] border border-[#1e222b] p-5 space-y-4">
                  <div>
                    <h2 className="text-base font-medium text-white">Breakpoints &amp; 226 Soft-Cap Analysis</h2>
                    <p className="text-xs text-[#8b94a5]">Evaluates your active totals against Update 2.0 thresholds.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-[#0d0f13] border border-[#1e222b]">
                      <div className="font-mono text-[10px] uppercase text-[#646d7e]">Estimated Max HP</div>
                      <div className="font-mono text-xl text-emerald-400 mt-0.5">{estMaxHp} HP</div>
                      <div className="text-[11px] text-[#8b94a5]">
                        {totalHp}/{STAT_SOFT_CAP} • +{guardBonusPct}% Guard HP
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#0d0f13] border border-[#1e222b]">
                      <div className="font-mono text-[10px] uppercase text-[#646d7e]">Effective Ability</div>
                      <div className="font-mono text-xl text-sky-400 mt-0.5">{effectiveAbi} ABI</div>
                      <div className="text-[11px] text-[#8b94a5]">
                        Tier {Math.floor(effectiveAbi / 30)} Milestone ({Math.floor(effectiveAbi / 30) * 30}+)
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { label: 'Time Stop Double Duration (100+ ABI)', met: effectiveAbi >= 100, status: effectiveAbi >= 100 ? 'MET' : `${100 - effectiveAbi} short` },
                      { label: 'Time Stop Overwrite Threshold (125+ ABI)', met: effectiveAbi >= 125, status: effectiveAbi >= 125 ? 'MET' : `${125 - effectiveAbi} short` },
                      { label: 'Crazy Diamond Max Restore (151+ ABI)', met: effectiveAbi >= 151, status: effectiveAbi >= 151 ? 'MET' : `${151 - effectiveAbi} short` },
                      { label: 'Health 226 Soft Cap Efficiency', met: totalHp <= STAT_SOFT_CAP, status: totalHp <= STAT_SOFT_CAP ? `${totalHp}/226` : `+${totalHp - STAT_SOFT_CAP} DR` },
                      { label: 'Strength 226 Soft Cap Efficiency', met: totalStr <= STAT_SOFT_CAP, status: totalStr <= STAT_SOFT_CAP ? `${totalStr}/226` : `+${totalStr - STAT_SOFT_CAP} DR` },
                      { label: 'Ability 226 Soft Cap Efficiency', met: effectiveAbi <= STAT_SOFT_CAP, status: effectiveAbi <= STAT_SOFT_CAP ? `${effectiveAbi}/226` : `+${effectiveAbi - STAT_SOFT_CAP} DR` }
                    ].map((c) => (
                      <div key={c.label} className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-[#0d0f13] border border-[#1e222b] text-xs">
                        <span>{c.label}</span>
                        <span className={`font-mono text-[10px] px-2 py-0.5 rounded border ${c.met ? 'bg-emerald-400/10 border-emerald-400/30 text-emerald-400' : 'bg-white/5 border-[#252a35] text-[#8b94a5]'}`}>
                          {c.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                <div className="space-y-4">
                  <section className="rounded-xl bg-[#15181e] border border-[#1e222b] p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h2 className="text-base font-medium text-white">Formatted Build Summary</h2>
                        <p className="text-xs text-[#8b94a5]">Ready for Discord or PNG/PDF export.</p>
                      </div>
                      <div className="flex gap-1.5 flex-wrap">
                        <button type="button" onClick={downloadBuildAsPng} className="px-2.5 py-1 rounded text-[11px] font-mono bg-[#f5df18]/10 border border-[#f5df18]/35 text-[#f5df18]">
                          Save PNG
                        </button>
                        <button type="button" onClick={exportBuildAsPdf} className="px-2.5 py-1 rounded text-[11px] font-mono bg-[#0d0f13] border border-[#252a35] text-white">
                          Save PDF
                        </button>
                        <button type="button" onClick={handleCopySummary} className="px-2.5 py-1 rounded text-[11px] font-mono bg-[#f5df18] text-[#0c0e12] font-semibold">
                          Copy Text
                        </button>
                      </div>
                    </div>
                    <pre className="font-mono text-[11px] leading-relaxed p-3 rounded-lg bg-[#0d0f13] border border-[#1e222b] text-[#cbd5e1] whitespace-pre-wrap overflow-x-auto">{summaryText}</pre>
                  </section>

                  <section className="rounded-xl bg-[#15181e] border border-[#1e222b] p-5 space-y-3">
                    <h3 className="text-base font-medium text-white">Save / Load Browser Slots</h3>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={telemetrySaveName}
                        onChange={(e) => setTelemetrySaveName(e.target.value)}
                        placeholder="Loadout label..."
                        className="flex-1 px-2.5 py-1.5 rounded-md bg-[#0d0f13] border border-[#252a35] text-xs text-white focus:outline-none focus:border-[#f5df18]/40"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          handleSaveBuild(telemetrySaveName);
                          setTelemetrySaveName('');
                        }}
                        className="px-3 py-1.5 rounded-md bg-[#f5df18] text-[#0c0e12] text-xs font-medium"
                      >
                        Save Loadout
                      </button>
                    </div>
                    <div className="space-y-2">{renderSavedList()}</div>
                  </section>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* VIEW 5: UPD 2.0 WIKI & RAIDS                                      */}
          {/* ================================================================= */}
          {activeView === 'guides' && (
            <div className="space-y-5">
              <div className="pb-5 border-b border-[#1e222b]">
                <div className="flex items-center gap-1.5 text-xs text-[#646d7e] mb-3">
                  <button type="button" onClick={() => switchView('home')} className="text-[#f5df18] hover:underline">
                    Stat Out
                  </button>
                  <span>/</span>
                  <span>Guides &amp; Updates</span>
                  <span>/</span>
                  <span className="text-white">UPD 2.0 Wiki &amp; Raids</span>
                </div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f5df18] block mb-1">GUIDES &amp; UPDATES • PATCH 2.0</span>
                <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-2">Update 2.0 Raids, Accessories &amp; Gardening</h1>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <article className="rounded-xl bg-[#15181e] border border-[#1e222b] p-5 space-y-2">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f5df18]">Update 2.0 Patch Highlights</span>
                  <h3 className="text-base font-medium text-white">New Content, Level 100 &amp; 226 Soft Cap</h3>
                  <ul className="list-disc pl-4 text-xs text-[#cbd5e1] space-y-1.5 leading-relaxed">
                    <li><strong>Level Cap 100 &amp; 226 Stat Soft Cap:</strong> Level cap raised from 75 to 100 (300 total SP at 3 SP/level), with a <strong>226 soft cap</strong> before diminishing returns kick in.</li>
                    <li><strong>New Stands &amp; Raids:</strong> Added WEATHER REPORT, WHITE ALBUM, MANHATTAN TRANSFER, Tropic Underworld, and Dio&apos;s Castle.</li>
                    <li><strong>Part 3 DIO &amp; Jotaro Nerf:</strong> Outfit flat stats reduced by <strong>35%</strong>; Part 1 Dio&apos;s Jacket &amp; Pants added to 77 Rings Raid.</li>
                    <li><strong>Archive Stat Check:</strong> Open Phone (Z) → Archive to inspect live stats on all new and rebalanced items.</li>
                  </ul>
                </article>

                <article className="rounded-xl bg-[#15181e] border border-[#1e222b] p-5 space-y-2">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f5df18]">Nijimura House Raid</span>
                  <h3 className="text-base font-medium text-white">Bosses &amp; Solo Strategy</h3>
                  <ul className="list-disc pl-4 text-xs text-[#cbd5e1] space-y-1.5 leading-relaxed">
                    <li><strong>Same Bosses, Higher Scaling:</strong> Both difficulties feature Okuyasu (outdoors) and Keicho Nijimura (attic), with Hard mode scaling HP and patrol density.</li>
                    <li><strong>Stealth Phase (C Crouch):</strong> Reveals Bad Company vision cones while collecting keys and Keicho&apos;s bow.</li>
                    <li><strong>Soloing With THE LOCK:</strong> Open with Schrodinger&apos;s Cat (+50 Guilt), bait heavy swipes with Guilt Trip, and sustain with Vampire/Caesar Hamon.</li>
                  </ul>
                </article>

                <article className="rounded-xl bg-[#15181e] border border-[#1e222b] p-5 space-y-2">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f5df18]">Private Server Gardening</span>
                  <h3 className="text-base font-medium text-white">Rokakaka Growth &amp; Multipliers</h3>
                  <ul className="list-disc pl-4 text-xs text-[#cbd5e1] space-y-1.5 leading-relaxed">
                    <li><strong>0.5x Private Server Speed:</strong> 36–50 minutes for a standard Rokakaka vs. 18–25 min in public servers.</li>
                    <li><strong>Gang Base Restriction:</strong> The 3x Rokakaka Room bonus is restricted to public servers.</li>
                    <li><strong>Speed Boosters:</strong> Equip FSA Hat (+10%), use Mysterious Fertilizer (+35%), hydrate with Ice Water, and catch Lāhainā Noon (5x weather).</li>
                  </ul>
                </article>

                <article className="rounded-xl bg-[#15181e] border border-[#1e222b] p-5 space-y-2">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f5df18]">Inventory &amp; Trading Rules</span>
                  <h3 className="text-base font-medium text-white">Conditions for (Bound) Items</h3>
                  <ul className="list-disc pl-4 text-xs text-[#cbd5e1] space-y-1.5 leading-relaxed">
                    <li><strong>Story &amp; Quest Rewards:</strong> Items earned directly from quests or daily NPCs spawn permanently (Bound).</li>
                    <li><strong>Promo Codes &amp; Gift App:</strong> Redeemed codes (e.g. WEATHERREPORT) and Gifts app rewards are bound.</li>
                    <li><strong>Gang Stash Withdrawals:</strong> Withdrawing a tradeable item from a Gang Stash locks it as (Bound).</li>
                  </ul>
                </article>
              </div>
            </div>
          )}
        </main>

        <footer className="border-t border-[#1e222b] bg-[#0c0e12] px-4 sm:px-7 py-4 mt-auto print:hidden">
          <div className="max-w-[1120px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-[#646d7e]">
            <div>
              <strong className="text-white font-medium">STAT OUT — STAND OUT Stat Spread Maker &amp; Calculator (UPD 2.0)</strong>
              <span className="ml-2 font-light">React + Tailwind Single-File Build</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Quick Search Command Modal (⌘K) */}
      {cmdOpen && (
        <div onClick={(e) => e.target === e.currentTarget && setCmdOpen(false)} className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4 print:hidden">
          <div className="w-full max-w-lg rounded-xl bg-[#15181e] border border-[#252a35] overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2.5 px-3.5 py-3 border-b border-[#1e222b]">
              <Search className="w-4 h-4 text-[#8b94a5]" />
              <input
                ref={cmdInputRef}
                type="text"
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Search any Stand, accessory, or module..."
                className="flex-1 bg-transparent text-sm text-white outline-none"
              />
              <button type="button" onClick={() => setCmdOpen(false)} className="px-1.5 py-0.5 rounded font-mono text-[10px] bg-[#0d0f13] border border-[#252a35] text-[#8b94a5]">
                ESC
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {cmdItems.length === 0 ? (
                <div className="p-4 text-center text-xs text-[#8b94a5]">No results found.</div>
              ) : (
                cmdItems.map((it) => (
                  <button
                    key={`${it.type}-${it.id}`}
                    type="button"
                    onClick={() => {
                      setCmdOpen(false);
                      if (it.type === 'view') switchView(it.id);
                      else if (it.type === 'stand') applyStandTemplate(it.id, true, 'recommended');
                      else {
                        toggleAccessoryEquip(it.id);
                        switchView('builder');
                      }
                    }}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-md hover:bg-[#1b1f27] text-xs text-left transition"
                  >
                    <span className="font-medium" style={{ color: it.color || '#cbd5e1' }}>
                      {it.label}
                    </span>
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#0d0f13] border border-[#252a35] text-[#646d7e]">{it.tag}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Hidden SVG source for crisp Stand Icon serialization onto PNG Canvas */}
      <div ref={standExportIconRef} className="hidden" aria-hidden="true">
        <StandTarotIcon standKey={activeStand} color={activeTpl.auraColor || activeTheme.accent} width={72} height={72} className="" />
      </div>

      {/* Root-Level JoJo Color Preset Selector (immune to backdrop-filter fixed positioning traps on mobile) */}
      {themeMenuOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setThemeMenuOpen(false);
          }}
          className="fixed inset-0 z-[75] bg-black/55 lg:bg-transparent backdrop-blur-[2px] lg:backdrop-blur-none print:hidden"
        >
          <div
            role="menu"
            aria-label="JoJo Theme Presets"
            className="fixed top-[72px] right-3 left-3 max-w-xs ml-auto sm:left-auto sm:right-4 sm:w-64 lg:top-auto lg:bottom-8 lg:left-[96px] lg:right-auto lg:w-60 p-2 rounded-2xl border shadow-[0_24px_60px_rgba(0,0,0,0.8)] space-y-1 backdrop-blur-xl"
            style={{ backgroundColor: `${activeTheme.bgSurface}f8`, borderColor: `${activeTheme.accent}55` }}
          >
            <div className="flex items-center justify-between px-2.5 pt-1 pb-1.5 border-b border-white/10">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: activeTheme.accent }}>
                JoJo Theme Presets
              </span>
              <button
                type="button"
                onClick={() => setThemeMenuOpen(false)}
                aria-label="Close color presets"
                className="p-1 rounded-md text-[#8b94a5] hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            {Object.values(JOJO_COLOR_PRESETS).map((p) => {
              const isSelected = colorPreset === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectTheme(p.id)}
                  className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2.5 lg:py-2 rounded-xl text-left text-xs transition active:scale-[0.98] border ${
                    isSelected ? 'bg-white/[0.1] border-white/25 text-white' : 'bg-transparent border-transparent text-[#cbd5e1] hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="flex items-center -space-x-1 shrink-0">
                      <span className="w-3.5 h-3.5 rounded-full ring-1 ring-black/60" style={{ backgroundColor: p.accent }} />
                      <span className="w-2.5 h-2.5 rounded-full ring-1 ring-black/60" style={{ backgroundColor: p.secondary }} />
                    </span>
                    <span className="truncate font-medium">{p.label}</span>
                  </span>
                  {isSelected && <Check className="w-4 h-4 shrink-0" style={{ color: p.accent }} />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Mobile-Friendly PNG Build Card Save / Share Sheet */}
      {pngModal && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) closePngModal();
          }}
          className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 print:hidden"
        >
          <div
            className="w-full max-w-lg rounded-2xl border p-4 space-y-3.5 shadow-2xl"
            style={{ backgroundColor: activeTheme.bgSurface, borderColor: `${activeTheme.accent}55` }}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: activeTheme.accent }}>
                  PNG Build Card Ready
                </div>
                <div className="text-sm font-semibold text-white truncate">{activeTpl.name} • Lv.{level}</div>
              </div>
              <button
                type="button"
                onClick={closePngModal}
                aria-label="Close PNG preview"
                className="p-1.5 rounded-lg bg-[#0d0f13] border border-[#252a35] text-[#8b94a5] hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden border border-white/15 bg-[#090b0f]">
              <img
                src={pngModal.dataUrl}
                alt={`${activeTpl.name} build card`}
                className="w-full h-auto block select-auto"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              {pngModal.canShareFile && pngModal.file && (
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.share({
                        files: [pngModal.file],
                        title: `STAT OUT — ${activeTpl.name} (Lv.${level})`
                      });
                    } catch {
                      // User cancelled share sheet
                    }
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-mono font-semibold text-[#0c0e12] active:scale-[0.98] transition"
                  style={{ backgroundColor: activeTheme.accent }}
                >
                  <Download className="w-3.5 h-3.5" />
                  Share / Save to Photos
                </button>
              )}
              <a
                href={pngModal.blobUrl}
                download={pngModal.filename}
                onClick={() => showToast('Downloading PNG build card...')}
                className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-mono font-semibold active:scale-[0.98] transition border ${
                  pngModal.canShareFile
                    ? 'bg-[#0d0f13] text-white border-[#252a35] hover:border-white/30'
                    : 'text-[#0c0e12] border-transparent'
                }`}
                style={!pngModal.canShareFile ? { backgroundColor: activeTheme.accent } : undefined}
              >
                <Download className="w-3.5 h-3.5" />
                Download PNG File
              </a>
            </div>

            <p className="text-[11px] text-[#8b94a5] text-center leading-relaxed">
              Tip: You can also <strong>touch &amp; hold</strong> the image above and tap <strong>Save to Photos</strong>.
            </p>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      <div
        className={`fixed bottom-5 right-5 z-50 px-3.5 py-2 rounded-md bg-[#15181e] border border-[#f5df18]/35 text-[#f5df18] text-xs shadow-xl flex items-center gap-2 transition-all duration-200 pointer-events-none print:hidden ${
          toastMsg ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
      >
        <Check className="w-3.5 h-3.5" />
        <span>{toastMsg}</span>
      </div>
    </div>

    {/* Dedicated Single-Page Print / PDF Build Dossier (Identical Crisp Layout on Mobile & Desktop) */}
    <div className="stat-out-print-only">
      <div
        style={{
          width: '100%',
          boxSizing: 'border-box',
          padding: '4px',
          color: '#0f172a'
        }}
      >
        {/* Top Banner */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            padding: '12px 16px',
            borderRadius: '12px',
            backgroundColor: '#0f172a',
            color: '#f8fafc',
            marginBottom: '12px',
            breakInside: 'avoid'
          }}
        >
          <div>
            <div style={{ fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.14em', color: activeTheme.accent, textTransform: 'uppercase' }}>
              STAT OUT • STAND OUT BUILD DOSSIER • UPD 2.0
            </div>
            <div style={{ fontSize: '22px', fontWeight: 800, color: '#ffffff', marginTop: '2px' }}>
              {activeTpl.name}
            </div>
            <div style={{ fontSize: '11px', color: '#cbd5e1', marginTop: '2px' }}>
              {activePresetObj.label} • {activeTpl.archetype}
            </div>
          </div>
          <div style={{ textAlign: 'right', fontFamily: 'monospace' }}>
            <div
              style={{
                display: 'inline-block',
                padding: '4px 10px',
                borderRadius: '6px',
                backgroundColor: '#1e293b',
                border: '1px solid #334155',
                color: '#f8fafc',
                fontSize: '11px',
                fontWeight: 700
              }}
            >
              LV.{level} • {allocated}/{budget} SP
            </div>
            <div style={{ fontSize: '10px', color: activeTheme.accent, marginTop: '6px', fontWeight: 700 }}>
              PvP Tier: {activeTpl.pvpTier} | PvE Tier: {activeTpl.pveTier} • 226 Soft Cap
            </div>
          </div>
        </div>

        {/* Main Two-Column Grid (Fixed columns so mobile PDF never collapses into a tall 1-col stack) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '215px minmax(0, 1fr)',
            gap: '12px',
            alignItems: 'stretch',
            marginBottom: '12px',
            breakInside: 'avoid'
          }}
        >
          {/* Left: Vector Stat Constellation with Stand Centerpiece */}
          <div
            style={{
              borderRadius: '12px',
              border: '1px solid #cbd5e1',
              backgroundColor: '#0c0e14',
              padding: '10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <svg viewBox="0 0 420 420" style={{ width: '195px', height: '195px', display: 'block' }}>
              <rect x="0" y="0" width="420" height="420" rx="22" fill="#0c0e14" />
              <circle cx="210" cy="210" r="180" fill="none" stroke={activeTheme.accent} strokeOpacity="0.22" strokeWidth="1.2" />
              <circle cx="210" cy="210" r="148" fill="none" stroke={activeTheme.accent} strokeOpacity="0.32" strokeWidth="1.2" strokeDasharray="4 7" />
              <circle cx="210" cy="210" r="106" fill="none" stroke={activeTpl.auraColor} strokeOpacity="0.26" strokeWidth="1" />
              <polygon points="210,74 92,278 328,278" fill="rgba(255,255,255,0.03)" stroke={activeTheme.accent} strokeOpacity="0.85" strokeWidth="2.2" />
              <polygon points={triRadarPoints} fill={`${activeTpl.auraColor}44`} stroke={activeTpl.auraColor} strokeWidth="2.4" />

              <g transform="translate(210, 210)">
                <circle cx="0" cy="0" r="36" fill="none" stroke={activeTheme.accent} strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="6 4" />
                <circle cx="0" cy="0" r="31" fill="#0b0d13" stroke={activeTpl.auraColor} strokeWidth="2" />
                <StandTarotIcon standKey={activeStand} color={activeTpl.auraColor} x={-19} y={-19} width={38} height={38} className="" />
              </g>

              <g transform="translate(210, 74)">
                <circle cx="0" cy="0" r="31" fill="#0d0f14" stroke="#38bdf8" strokeWidth="2.4" />
                <text x="0" y="-6" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace" fontWeight="700">ABI</text>
                <text x="0" y="11" textAnchor="middle" fill="#ffffff" fontSize="15" fontFamily="monospace" fontWeight="700">{effectiveAbi}</text>
              </g>
              <g transform="translate(92, 278)">
                <circle cx="0" cy="0" r="31" fill="#0d0f14" stroke="#34d399" strokeWidth="2.4" />
                <text x="0" y="-6" textAnchor="middle" fill="#34d399" fontSize="8" fontFamily="monospace" fontWeight="700">HP</text>
                <text x="0" y="11" textAnchor="middle" fill="#ffffff" fontSize="15" fontFamily="monospace" fontWeight="700">{totalHp}</text>
              </g>
              <g transform="translate(328, 278)">
                <circle cx="0" cy="0" r="31" fill="#0d0f14" stroke="#fb7185" strokeWidth="2.4" />
                <text x="0" y="-6" textAnchor="middle" fill="#fb7185" fontSize="8" fontFamily="monospace" fontWeight="700">STR</text>
                <text x="0" y="11" textAnchor="middle" fill="#ffffff" fontSize="15" fontFamily="monospace" fontWeight="700">{totalStr}</text>
              </g>
            </svg>
            <div style={{ fontFamily: 'monospace', fontSize: '9.5px', color: '#cbd5e1', marginTop: '6px', textAlign: 'center' }}>
              TOTAL ACTIVE: <strong style={{ color: '#ffffff' }}>{totalHp + totalStr + effectiveAbi}</strong> ({invSum} SP + {gearSum} Gear)
            </div>
          </div>

          {/* Right: Stat Cards, Scaling Multipliers & Equipped Accessories */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' }}>
              {[
                { label: 'ACTIVE HEALTH', val: totalHp, detail: `${invHp} Inv ${formatSignedStat(acc.hp, 'Gear')}`, accentColor: '#059669', bgColor: '#ecfdf5', borderColor: '#a7f3d0' },
                { label: 'ACTIVE STRENGTH', val: totalStr, detail: `${invStr} Inv ${formatSignedStat(acc.str, 'Gear')}`, accentColor: '#e11d48', bgColor: '#fff1f2', borderColor: '#fecdd3' },
                { label: 'ACTIVE ABILITY', val: effectiveAbi, detail: `${invAbi} Inv ${formatSignedStat(acc.abi, 'Gear')}${acc.dioMult ? ' ×1.2' : ''}`, accentColor: '#0284c7', bgColor: '#f0f9ff', borderColor: '#bae6fd' }
              ].map((sc) => (
                <div
                  key={sc.label}
                  style={{
                    padding: '9px 11px',
                    borderRadius: '10px',
                    backgroundColor: sc.bgColor,
                    border: `1px solid ${sc.borderColor}`
                  }}
                >
                  <div style={{ fontFamily: 'monospace', fontSize: '9.5px', fontWeight: 700, color: sc.accentColor }}>
                    {sc.label}
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', lineHeight: 1.15, marginTop: '2px' }}>
                    {sc.val}
                  </div>
                  <div style={{ fontFamily: 'monospace', fontSize: '9.5px', color: '#475569', marginTop: '2px' }}>
                    {sc.detail}
                  </div>
                  <div style={{ fontFamily: 'monospace', fontSize: '9px', color: sc.val > STAT_SOFT_CAP ? '#e11d48' : '#059669', marginTop: '2px', fontWeight: 600 }}>
                    {sc.val > STAT_SOFT_CAP ? `+${sc.val - STAT_SOFT_CAP} over 226 cap` : `${Math.round((sc.val / STAT_SOFT_CAP) * 100)}% of 226 cap`}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
                gap: '8px',
                padding: '9px 12px',
                borderRadius: '10px',
                backgroundColor: '#f8fafc',
                border: '1px solid #cbd5e1'
              }}
            >
              {[
                { k: 'Est. Max HP', v: `${estMaxHp} HP`, c: '#059669' },
                { k: 'Guard Bonus', v: `+${guardBonusPct}%`, c: '#0f172a' },
                { k: 'STR Mult', v: `${strMult.toFixed(2)}×`, c: '#e11d48' },
                { k: 'ABI Mult', v: `${abiMult.toFixed(2)}×`, c: '#0284c7' },
                { k: '226 Cap Check', v: overCap ? 'DR Active' : 'Optimal', c: overCap ? '#e11d48' : '#059669' }
              ].map((m) => (
                <div key={m.k}>
                  <div style={{ fontSize: '9.5px', color: '#64748b' }}>{m.k}</div>
                  <div style={{ fontFamily: 'monospace', fontSize: '13px', fontWeight: 700, color: m.c, marginTop: '2px' }}>{m.v}</div>
                </div>
              ))}
            </div>

            <div
              style={{
                flex: 1,
                padding: '10px 12px',
                borderRadius: '10px',
                backgroundColor: '#f8fafc',
                border: '1px solid #cbd5e1',
                fontSize: '10.5px',
                lineHeight: 1.45
              }}
            >
              <div style={{ fontFamily: 'monospace', fontSize: '9.5px', fontWeight: 700, color: '#334155', textTransform: 'uppercase', marginBottom: '3px' }}>
                {accMode === 'select' ? `Equipped Accessories (${equippedAccessories.length})` : 'Custom Accessory Bonuses'}
              </div>
              <div style={{ color: '#0f172a', fontWeight: 600 }}>
                {accMode === 'select'
                  ? equippedAccessories.length > 0
                    ? equippedAccessories.map((id) => ACCESSORY_DATABASE.find((a) => a.id === id)?.name).filter(Boolean).join(' • ')
                    : 'None Equipped'
                  : `${formatSignedStat(acc.hp, 'HP')} • ${formatSignedStat(acc.str, 'STR')} • ${formatSignedStat(acc.abi, 'ABI')}`}
              </div>
              {acc.activeSets.length > 0 && (
                <div style={{ color: '#0369a1', marginTop: '3px', fontWeight: 600 }}>
                  Active Set Bonus: {acc.activeSets.map((s) => `${s.pairLabel} (${s.bonusText})`).join(' | ')}
                </div>
              )}
              <div style={{ color: '#475569', marginTop: '4px' }}>
                <strong>Recommended Loadout:</strong> {activeTpl.gearSummary}
              </div>
            </div>
          </div>
        </div>

        {/* Combat Telemetry & Move Scaling Table */}
        <div
          style={{
            borderRadius: '12px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
            overflow: 'hidden',
            breakInside: 'avoid'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 12px',
              backgroundColor: '#f1f5f9',
              borderBottom: '1px solid #cbd5e1'
            }}
          >
            <span style={{ fontFamily: 'monospace', fontSize: '10px', fontWeight: 700, color: '#0f172a', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Combat Telemetry • {useUniversalDmg ? 'Universal Baseline Kit' : `${activeTpl.name} Signature Kit`}
            </span>
            <span style={{ fontFamily: 'monospace', fontSize: '10px', color: '#334155' }}>
              Top Hit: <strong>{topMoveDmg.toFixed(1)}</strong> ({topMoveName}) • Full Kit Sum: <strong>{totalComboDmg.toFixed(1)} DMG</strong>
            </span>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '10.5px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', textAlign: 'left' }}>
                <th style={{ padding: '6px 12px', color: '#475569', fontWeight: 700 }}>Move / Ability</th>
                <th style={{ padding: '6px 12px', color: '#475569', fontWeight: 700 }}>Scaling</th>
                <th style={{ padding: '6px 12px', color: '#475569', fontWeight: 700, textAlign: 'right' }}>Estimated Output</th>
              </tr>
            </thead>
            <tbody>
              {moves.map((m, idx) => {
                const valText = m.isUtility
                  ? m.getUtility(totalHp, totalStr, effectiveAbi)
                  : `${(m.baseDmg * (m.strRatio * strMult + m.abiRatio * abiMult)).toFixed(1)} DMG`;
                const scaleText = m.isUtility
                  ? 'Utility / Duration'
                  : `${m.baseDmg} Base (${Math.round(m.strRatio * 100)}% STR / ${Math.round(m.abiRatio * 100)}% ABI)`;
                return (
                  <tr key={m.name} style={{ borderTop: idx > 0 ? '1px solid #f1f5f9' : 'none' }}>
                    <td style={{ padding: '6px 12px', fontWeight: 600, color: '#0f172a' }}>{m.name}</td>
                    <td style={{ padding: '6px 12px', fontFamily: 'monospace', fontSize: '9.5px', color: '#64748b' }}>{scaleText}</td>
                    <td style={{ padding: '6px 12px', fontFamily: 'monospace', fontWeight: 700, color: m.isUtility ? '#0284c7' : '#0f172a', textAlign: 'right' }}>
                      {valText}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Print Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '8px',	
            fontFamily: 'monospace',
            fontSize: '9px',
            color: '#64748b'
          }}
        >
          <span>STAT OUT — Stand Out Stat Spread Maker &amp; Calculator (UPD 2.0)</span>
          <span>Theme: {activeTheme.label} • SP Remaining: {remaining}</span>
        </div>
      </div>
    </div>
    </>
  );
}