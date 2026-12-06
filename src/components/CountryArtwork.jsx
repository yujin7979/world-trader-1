import React from 'react';

/**
 * 나라별 국기 SVG (외부 이미지 없이 100% 안정적으로 렌더링)
 */
export function CountryFlag({ countryId, size = 44 }) {
  const flags = {
    sun: (
      <svg width={size} height={size * 0.72} viewBox="0 0 64 46" aria-hidden="true">
        <rect width="64" height="46" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
        <rect y="30" width="64" height="16" rx="4" fill="#FDE68A" />
        <circle cx="32" cy="21" r="10" fill="#F59E0B" />
        <circle cx="32" cy="21" r="6" fill="#FBBF24" />
      </svg>
    ),
    snow: (
      <svg width={size} height={size * 0.72} viewBox="0 0 64 46" aria-hidden="true">
        <rect width="64" height="46" rx="8" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
        <path d="M0 34 Q16 26 32 34 T64 34 L64 46 L0 46 Z" fill="#FFFFFF" />
        <text x="32" y="25" textAnchor="middle" fontSize="18">❄️</text>
      </svg>
    ),
    sea: (
      <svg width={size} height={size * 0.72} viewBox="0 0 64 46" aria-hidden="true">
        <rect width="64" height="46" rx="8" fill="#CCFBF1" stroke="#14B8A6" strokeWidth="2" />
        <path d="M0 28 Q16 20 32 28 T64 28 L64 46 L0 46 Z" fill="#2DD4BF" />
        <circle cx="48" cy="13" r="6" fill="#FDE047" />
      </svg>
    ),
    forest: (
      <svg width={size} height={size * 0.72} viewBox="0 0 64 46" aria-hidden="true">
        <rect width="64" height="46" rx="8" fill="#DCFCE7" stroke="#22C55E" strokeWidth="2" />
        <polygon points="32,8 20,30 44,30" fill="#16A34A" />
        <rect x="29" y="30" width="6" height="8" fill="#92400E" />
      </svg>
    ),
    ga: (
      <svg width={size} height={size * 0.72} viewBox="0 0 64 46" aria-hidden="true">
        <rect width="64" height="46" rx="8" fill="#EEF2FF" stroke="#6366F1" strokeWidth="2" />
        <rect x="14" y="20" width="36" height="18" rx="3" fill="#818CF8" />
        <rect x="20" y="10" width="8" height="12" fill="#6366F1" />
        <text x="32" y="33" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="bold">가</text>
      </svg>
    ),
    na: (
      <svg width={size} height={size * 0.72} viewBox="0 0 64 46" aria-hidden="true">
        <rect width="64" height="46" rx="8" fill="#FEFCE8" stroke="#EAB308" strokeWidth="2" />
        <path d="M0 30 Q32 22 64 30 L64 46 L0 46 Z" fill="#86EFAC" />
        <text x="32" y="25" textAnchor="middle" fontSize="16">🌾</text>
      </svg>
    ),
  };

  return flags[countryId] || flags.sun;
}

/**
 * 귀여운 나라 마스코트 캐릭터 SVG
 */
export function CountryMascot({ countryId, size = 64 }) {
  const mascots = {
    sun: (
      <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="#FEF3C7" />
        <circle cx="40" cy="40" r="24" fill="#FBBF24" />
        <circle cx="32" cy="37" r="3.2" fill="#451A03" />
        <circle cx="48" cy="37" r="3.2" fill="#451A03" />
        <circle cx="27" cy="43" r="4" fill="#FB7185" opacity="0.55" />
        <circle cx="53" cy="43" r="4" fill="#FB7185" opacity="0.55" />
        <path d="M34 45 Q40 51 46 45" stroke="#451A03" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      </svg>
    ),
    snow: (
      <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="#E0F2FE" />
        <circle cx="40" cy="43" r="22" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
        <rect x="26" y="16" width="28" height="10" rx="5" fill="#38BDF8" />
        <circle cx="33" cy="40" r="3" fill="#0F172A" />
        <circle cx="47" cy="40" r="3" fill="#0F172A" />
        <polygon points="40,42 46,45 40,47" fill="#FB923C" />
        <path d="M34 50 Q40 54 46 50" stroke="#0F172A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
    sea: (
      <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="#CCFBF1" />
        <ellipse cx="40" cy="43" rx="23" ry="19" fill="#2DD4BF" />
        <ellipse cx="40" cy="47" rx="14" ry="11" fill="#F0FDFA" />
        <circle cx="32" cy="38" r="3" fill="#0F172A" />
        <circle cx="48" cy="38" r="3" fill="#0F172A" />
        <path d="M35 46 Q40 50 45 46" stroke="#0F172A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
    forest: (
      <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="#DCFCE7" />
        <circle cx="25" cy="24" r="8" fill="#86EFAC" />
        <circle cx="55" cy="24" r="8" fill="#86EFAC" />
        <circle cx="40" cy="43" r="21" fill="#4ADE80" />
        <circle cx="33" cy="40" r="3" fill="#14532D" />
        <circle cx="47" cy="40" r="3" fill="#14532D" />
        <circle cx="28" cy="45" r="3.5" fill="#FDA4AF" opacity="0.7" />
        <circle cx="52" cy="45" r="3.5" fill="#FDA4AF" opacity="0.7" />
        <path d="M35 48 Q40 52 45 48" stroke="#14532D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
    ga: (
      <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="#EEF2FF" />
        <rect x="20" y="24" width="40" height="34" rx="12" fill="#818CF8" />
        <circle cx="32" cy="39" r="3.2" fill="#ffffff" />
        <circle cx="48" cy="39" r="3.2" fill="#ffffff" />
        <path d="M34 48 Q40 52 46 48" stroke="#ffffff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
    na: (
      <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="#FEFCE8" />
        <circle cx="40" cy="42" r="22" fill="#FDE047" />
        <circle cx="33" cy="39" r="3" fill="#713F12" />
        <circle cx="47" cy="39" r="3" fill="#713F12" />
        <path d="M34 47 Q40 52 46 47" stroke="#713F12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  };

  return mascots[countryId] || mascots.sun;
}

/**
 * 나라별 자연환경 풍경 일러스트 배너 SVG
 */
export function CountryLandscape({ countryId }) {
  const scenes = {
    sun: (
      <svg viewBox="0 0 320 96" className="landscape-svg" aria-hidden="true">
        <rect width="320" height="96" rx="14" fill="#FEF9C3" />
        <circle cx="268" cy="28" r="18" fill="#FBBF24" />
        <path d="M0 72 Q80 48 160 72 T320 68 L320 96 L0 96 Z" fill="#86EFAC" />
        <path d="M0 82 Q100 66 200 82 T320 78 L320 96 L0 96 Z" fill="#4ADE80" />
        <text x="42" y="68" fontSize="22">🌳</text>
        <text x="95" y="74" fontSize="20">🍎</text>
        <text x="190" y="72" fontSize="22">🌻</text>
      </svg>
    ),
    snow: (
      <svg viewBox="0 0 320 96" className="landscape-svg" aria-hidden="true">
        <rect width="320" height="96" rx="14" fill="#E0F2FE" />
        <polygon points="60,82 115,24 170,82" fill="#BAE6FD" />
        <polygon points="140,82 210,18 280,82" fill="#7DD3FC" />
        <path d="M0 72 Q80 62 160 74 T320 70 L320 96 L0 96 Z" fill="#FFFFFF" />
        <text x="46" y="34" fontSize="18">❄️</text>
        <text x="255" y="38" fontSize="18">❄️</text>
        <text x="152" y="74" fontSize="22">🐑</text>
      </svg>
    ),
    sea: (
      <svg viewBox="0 0 320 96" className="landscape-svg" aria-hidden="true">
        <rect width="320" height="96" rx="14" fill="#E0F2FE" />
        <circle cx="62" cy="28" r="15" fill="#FDE047" />
        <path d="M0 58 Q40 46 80 58 T160 58 T240 58 T320 58 L320 96 L0 96 Z" fill="#2DD4BF" />
        <path d="M0 72 Q40 62 80 72 T160 72 T240 72 T320 72 L320 96 L0 96 Z" fill="#14B8A6" />
        <text x="145" y="54" fontSize="24">⛵</text>
        <text x="230" y="80" fontSize="20">🐟</text>
      </svg>
    ),
    forest: (
      <svg viewBox="0 0 320 96" className="landscape-svg" aria-hidden="true">
        <rect width="320" height="96" rx="14" fill="#DCFCE7" />
        <path d="M0 68 Q90 50 180 68 T320 64 L320 96 L0 96 Z" fill="#86EFAC" />
        <path d="M0 80 Q110 66 220 80 T320 76 L320 96 L0 96 Z" fill="#4ADE80" />
        <text x="42" y="64" fontSize="26">🌲</text>
        <text x="90" y="70" fontSize="24">🌳</text>
        <text x="220" y="66" fontSize="26">🌲</text>
        <text x="155" y="76" fontSize="20">🏡</text>
      </svg>
    ),
    ga: (
      <svg viewBox="0 0 320 96" className="landscape-svg" aria-hidden="true">
        <rect width="320" height="96" rx="14" fill="#EEF2FF" />
        <path d="M0 72 Q160 58 320 72 L320 96 L0 96 Z" fill="#C7D2FE" />
        <text x="58" y="68" fontSize="28">🏭</text>
        <text x="145" y="72" fontSize="24">👕</text>
        <text x="230" y="68" fontSize="24">🚢</text>
      </svg>
    ),
    na: (
      <svg viewBox="0 0 320 96" className="landscape-svg" aria-hidden="true">
        <rect width="320" height="96" rx="14" fill="#FEFCE8" />
        <path d="M0 68 Q160 54 320 68 L320 96 L0 96 Z" fill="#BEF264" />
        <text x="55" y="68" fontSize="24">🌾</text>
        <text x="140" y="70" fontSize="24">🌾</text>
        <text x="225" y="68" fontSize="24">🚜</text>
      </svg>
    ),
  };

  return scenes[countryId] || scenes.sun;
}
