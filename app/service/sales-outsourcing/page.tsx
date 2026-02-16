"use client";

import { Header, Footer } from "@/components/layout";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Metadata would need to be in a separate file or use generateMetadata for client components

// ================== 3D Icons ==================

function RocketIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="108" rx="25" ry="6" fill="url(#rocketShadow)" />

      {/* Flame */}
      <path
        d="M52 85 C52 95, 60 105, 60 105 C60 105, 68 95, 68 85"
        fill="url(#flameGradient)"
      />
      <path
        d="M55 82 C55 90, 60 98, 60 98 C60 98, 65 90, 65 82"
        fill="#FCD34D"
      />

      {/* Rocket body */}
      <path
        d="M45 70 L45 45 C45 30, 60 15, 60 15 C60 15, 75 30, 75 45 L75 70 Z"
        fill="url(#rocketBody)"
      />

      {/* Window */}
      <circle cx="60" cy="42" r="10" fill="url(#windowGradient)" />
      <circle cx="60" cy="42" r="7" fill="#E0F2FE" />
      <circle cx="57" cy="40" r="2" fill="white" opacity="0.8" />

      {/* Fins */}
      <path d="M45 65 L32 80 L45 75 Z" fill="url(#finGradient)" />
      <path d="M75 65 L88 80 L75 75 Z" fill="url(#finGradient)" />

      {/* Highlight */}
      <path
        d="M50 45 C50 32, 58 22, 58 22 L58 70 L50 70 Z"
        fill="white"
        opacity="0.2"
      />

      <defs>
        <linearGradient id="rocketBody" x1="45" y1="15" x2="75" y2="70" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="windowGradient" x1="50" y1="32" x2="70" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="finGradient" x1="32" y1="65" x2="45" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="flameGradient" x1="60" y1="85" x2="60" y2="105" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F97316" />
          <stop offset="1" stopColor="#DC2626" />
        </linearGradient>
        <radialGradient id="rocketShadow" cx="60" cy="108" rx="25" ry="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" stopOpacity="0.3" />
          <stop offset="1" stopColor="#0EA5E9" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function TargetIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="30" ry="8" fill="url(#targetShadow)" />

      {/* Base stand */}
      <path d="M55 90 L55 100 L65 100 L65 90" fill="url(#standGradient)" />
      <ellipse cx="60" cy="100" rx="12" ry="4" fill="#0369A1" />

      {/* Target board - 3D effect */}
      <ellipse cx="60" cy="55" rx="38" ry="38" fill="url(#targetRing3)" />
      <ellipse cx="60" cy="55" rx="30" ry="30" fill="#F0F9FF" />
      <ellipse cx="60" cy="55" rx="22" ry="22" fill="url(#targetRing2)" />
      <ellipse cx="60" cy="55" rx="14" ry="14" fill="#F0F9FF" />
      <ellipse cx="60" cy="55" rx="7" ry="7" fill="url(#targetCenter)" />

      {/* Arrow */}
      <g transform="rotate(-45, 60, 55)">
        <path d="M60 20 L60 60" stroke="url(#arrowGradient)" strokeWidth="3" strokeLinecap="round" />
        <path d="M55 25 L60 15 L65 25" fill="#0EA5E9" />
        <path d="M57 58 L60 62 L63 58" fill="#92400E" />
        <ellipse cx="60" cy="60" rx="4" ry="2" fill="#B45309" />
      </g>

      {/* Highlight */}
      <path
        d="M35 40 Q45 25, 70 30"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.4"
        fill="none"
      />

      <defs>
        <linearGradient id="targetRing3" x1="22" y1="17" x2="98" y2="93" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="targetRing2" x1="38" y1="33" x2="82" y2="77" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="targetCenter" x1="53" y1="48" x2="67" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F97316" />
          <stop offset="1" stopColor="#DC2626" />
        </linearGradient>
        <linearGradient id="standGradient" x1="55" y1="90" x2="65" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="arrowGradient" x1="60" y1="20" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#78716C" />
        </linearGradient>
        <radialGradient id="targetShadow" cx="60" cy="105" rx="30" ry="8" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" stopOpacity="0.25" />
          <stop offset="1" stopColor="#0EA5E9" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function TeamIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="40" ry="8" fill="url(#teamShadow)" />

      {/* Back person */}
      <g transform="translate(70, 30)">
        <circle cx="12" cy="12" r="12" fill="url(#personGradient2)" />
        <path d="M0 45 Q0 30, 12 28 Q24 30, 24 45 L24 60 L0 60 Z" fill="url(#bodyGradient2)" />
        <circle cx="9" cy="10" r="1.5" fill="white" opacity="0.6" />
      </g>

      {/* Front left person */}
      <g transform="translate(15, 35)">
        <circle cx="15" cy="15" r="15" fill="url(#personGradient1)" />
        <path d="M0 55 Q0 35, 15 32 Q30 35, 30 55 L30 75 L0 75 Z" fill="url(#bodyGradient1)" />
        <circle cx="11" cy="12" r="2" fill="white" opacity="0.6" />
      </g>

      {/* Front right person (main) */}
      <g transform="translate(50, 32)">
        <circle cx="17" cy="17" r="17" fill="url(#personGradient3)" />
        <path d="M0 60 Q0 38, 17 35 Q34 38, 34 60 L34 80 L0 80 Z" fill="url(#bodyGradient3)" />
        <circle cx="12" cy="14" r="2.5" fill="white" opacity="0.6" />
        {/* Tie */}
        <path d="M17 60 L14 68 L17 80 L20 68 Z" fill="#0369A1" />
      </g>

      {/* Connection lines */}
      <path d="M45 60 Q60 50, 75 58" stroke="#7DD3FC" strokeWidth="2" strokeDasharray="4 2" opacity="0.6" />
      <path d="M82 50 Q70 55, 67 65" stroke="#7DD3FC" strokeWidth="2" strokeDasharray="4 2" opacity="0.6" />

      <defs>
        <linearGradient id="personGradient1" x1="0" y1="0" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE68A" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="bodyGradient1" x1="0" y1="35" x2="30" y2="75" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="personGradient2" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE68A" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="bodyGradient2" x1="0" y1="28" x2="24" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A5B4FC" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
        <linearGradient id="personGradient3" x1="0" y1="0" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE68A" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="bodyGradient3" x1="0" y1="35" x2="34" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0369A1" />
        </linearGradient>
        <radialGradient id="teamShadow" cx="60" cy="105" rx="40" ry="8" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" stopOpacity="0.2" />
          <stop offset="1" stopColor="#0EA5E9" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function ChartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="35" ry="7" fill="url(#chartShadow)" />

      {/* Base */}
      <rect x="20" y="25" width="80" height="70" rx="8" fill="url(#chartBg)" />
      <rect x="20" y="25" width="80" height="70" rx="8" fill="white" fillOpacity="0.1" />

      {/* Chart bars */}
      <rect x="32" y="65" width="12" height="22" rx="2" fill="url(#bar1)" />
      <rect x="50" y="50" width="12" height="37" rx="2" fill="url(#bar2)" />
      <rect x="68" y="55" width="12" height="32" rx="2" fill="url(#bar3)" />
      <rect x="86" y="38" width="12" height="49" rx="2" fill="url(#bar4)" />

      {/* Trend line */}
      <path
        d="M38 60 Q55 52, 75 48 T98 32"
        stroke="#FCD34D"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="98" cy="32" r="5" fill="#FCD34D" />
      <circle cx="98" cy="32" r="3" fill="white" />

      {/* Highlight */}
      <path d="M24 30 Q30 28, 95 28" stroke="white" strokeWidth="2" opacity="0.3" strokeLinecap="round" />

      {/* Arrow indicator */}
      <g transform="translate(85, 18)">
        <path d="M0 12 L8 0 L16 12" fill="#10B981" />
        <rect x="5" y="10" width="6" height="8" fill="#10B981" />
      </g>

      <defs>
        <linearGradient id="chartBg" x1="20" y1="25" x2="100" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1E3A5F" />
          <stop offset="1" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="bar1" x1="38" y1="65" x2="38" y2="87" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="bar2" x1="56" y1="50" x2="56" y2="87" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="bar3" x1="74" y1="55" x2="74" y2="87" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="bar4" x1="92" y1="38" x2="92" y2="87" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <radialGradient id="chartShadow" cx="60" cy="105" rx="35" ry="7" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" stopOpacity="0.25" />
          <stop offset="1" stopColor="#0EA5E9" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function DataIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="108" rx="32" ry="6" fill="url(#dataShadow)" />

      {/* Database cylinders stacked */}
      <g transform="translate(25, 20)">
        {/* Bottom cylinder */}
        <ellipse cx="35" cy="75" rx="30" ry="8" fill="#0369A1" />
        <rect x="5" y="60" width="60" height="15" fill="url(#dbGradient1)" />
        <ellipse cx="35" cy="60" rx="30" ry="8" fill="url(#dbTop1)" />

        {/* Middle cylinder */}
        <ellipse cx="35" cy="55" rx="30" ry="8" fill="#0369A1" />
        <rect x="5" y="40" width="60" height="15" fill="url(#dbGradient2)" />
        <ellipse cx="35" cy="40" rx="30" ry="8" fill="url(#dbTop2)" />

        {/* Top cylinder */}
        <ellipse cx="35" cy="35" rx="30" ry="8" fill="#0369A1" />
        <rect x="5" y="20" width="60" height="15" fill="url(#dbGradient3)" />
        <ellipse cx="35" cy="20" rx="30" ry="8" fill="url(#dbTop3)" />
      </g>

      {/* Data streams */}
      <g opacity="0.8">
        <circle cx="30" cy="45" r="3" fill="#7DD3FC" />
        <circle cx="90" cy="55" r="3" fill="#7DD3FC" />
        <circle cx="25" cy="70" r="2" fill="#38BDF8" />
        <circle cx="95" cy="75" r="2" fill="#38BDF8" />
      </g>

      {/* Highlight */}
      <path d="M35 25 Q50 18, 80 22" stroke="white" strokeWidth="2" opacity="0.4" strokeLinecap="round" fill="none" />

      <defs>
        <linearGradient id="dbGradient1" x1="5" y1="60" x2="65" y2="75" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0284C7" />
          <stop offset="1" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="dbTop1" x1="5" y1="52" x2="65" y2="68" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="dbGradient2" x1="5" y1="40" x2="65" y2="55" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0284C7" />
          <stop offset="1" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="dbTop2" x1="5" y1="32" x2="65" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="dbGradient3" x1="5" y1="20" x2="65" y2="35" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0284C7" />
          <stop offset="1" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="dbTop3" x1="5" y1="12" x2="65" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7DD3FC" />
          <stop offset="1" stopColor="#38BDF8" />
        </linearGradient>
        <radialGradient id="dataShadow" cx="60" cy="108" rx="32" ry="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" stopOpacity="0.25" />
          <stop offset="1" stopColor="#0EA5E9" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function CoinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="35" ry="8" fill="url(#coinShadow)" />

      {/* Stack of coins */}
      <g transform="translate(22, 25)">
        {/* Bottom coins */}
        <ellipse cx="38" cy="70" rx="35" ry="10" fill="#B45309" />
        <rect x="3" y="62" width="70" height="8" fill="url(#coinEdge1)" />
        <ellipse cx="38" cy="62" rx="35" ry="10" fill="url(#coinTop1)" />

        {/* Middle coins */}
        <ellipse cx="38" cy="55" rx="35" ry="10" fill="#B45309" />
        <rect x="3" y="47" width="70" height="8" fill="url(#coinEdge2)" />
        <ellipse cx="38" cy="47" rx="35" ry="10" fill="url(#coinTop2)" />

        {/* Top coin */}
        <ellipse cx="38" cy="40" rx="35" ry="10" fill="#B45309" />
        <rect x="3" y="28" width="70" height="12" fill="url(#coinEdge3)" />
        <ellipse cx="38" cy="28" rx="35" ry="10" fill="url(#coinTop3)" />

        {/* Yen symbol on top coin */}
        <text x="38" y="34" textAnchor="middle" fill="#B45309" fontSize="18" fontWeight="bold">¥</text>
      </g>

      {/* Sparkles */}
      <g fill="#FCD34D">
        <path d="M25 35 L27 40 L25 45 L23 40 Z" />
        <path d="M95 45 L97 50 L95 55 L93 50 Z" />
        <circle cx="20" cy="55" r="2" />
        <circle cx="100" cy="60" r="2" />
      </g>

      {/* Highlight */}
      <path d="M35 35 Q55 25, 85 30" stroke="white" strokeWidth="2" opacity="0.5" strokeLinecap="round" fill="none" />

      <defs>
        <linearGradient id="coinEdge1" x1="3" y1="62" x2="73" y2="70" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D97706" />
          <stop offset="1" stopColor="#92400E" />
        </linearGradient>
        <linearGradient id="coinTop1" x1="3" y1="52" x2="73" y2="72" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBBF24" />
          <stop offset="1" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="coinEdge2" x1="3" y1="47" x2="73" y2="55" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D97706" />
          <stop offset="1" stopColor="#92400E" />
        </linearGradient>
        <linearGradient id="coinTop2" x1="3" y1="37" x2="73" y2="57" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FCD34D" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="coinEdge3" x1="3" y1="28" x2="73" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F59E0B" />
          <stop offset="1" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id="coinTop3" x1="3" y1="18" x2="73" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE68A" />
          <stop offset="1" stopColor="#FBBF24" />
        </linearGradient>
        <radialGradient id="coinShadow" cx="60" cy="105" rx="35" ry="8" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F59E0B" stopOpacity="0.3" />
          <stop offset="1" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function PuzzleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="35" ry="7" fill="url(#puzzleShadow)" />

      {/* Puzzle pieces */}
      {/* Top left piece */}
      <path
        d="M25 35 L25 50 Q35 50, 35 55 Q35 60, 25 60 L25 75 L50 75 Q50 65, 55 65 Q60 65, 60 75 L60 75 L60 55 Q50 55, 50 50 Q50 45, 60 45 L60 35 Z"
        fill="url(#piece1)"
      />

      {/* Top right piece */}
      <path
        d="M60 35 L60 45 Q70 45, 70 50 Q70 55, 60 55 L60 75 L75 75 Q75 65, 80 65 Q85 65, 85 75 L95 75 L95 50 Q85 50, 85 45 Q85 40, 95 40 L95 35 Z"
        fill="url(#piece2)"
      />

      {/* Bottom left piece */}
      <path
        d="M25 75 L25 95 L50 95 L50 85 Q40 85, 40 80 Q40 75, 50 75 L50 75 Q50 85, 55 85 Q60 85, 60 75 L60 95 L60 75 L25 75 Z"
        fill="url(#piece3)"
      />

      {/* Bottom right piece */}
      <path
        d="M60 75 L60 85 Q70 85, 70 80 Q70 75, 60 75 M60 75 Q60 85, 65 85 Q70 85, 70 75 L85 75 Q85 85, 90 85 Q95 85, 95 75 L95 95 L60 95 Z"
        fill="url(#piece4)"
      />

      {/* Highlights */}
      <path d="M30 40 L45 40" stroke="white" strokeWidth="2" opacity="0.4" strokeLinecap="round" />
      <path d="M65 40 L80 40" stroke="white" strokeWidth="2" opacity="0.4" strokeLinecap="round" />

      <defs>
        <linearGradient id="piece1" x1="25" y1="35" x2="60" y2="75" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="piece2" x1="60" y1="35" x2="95" y2="75" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="piece3" x1="25" y1="75" x2="60" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="piece4" x1="60" y1="75" x2="95" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBBF24" />
          <stop offset="1" stopColor="#D97706" />
        </linearGradient>
        <radialGradient id="puzzleShadow" cx="60" cy="105" rx="35" ry="7" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" stopOpacity="0.2" />
          <stop offset="1" stopColor="#0EA5E9" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

// ================== Animation Components ==================

function FadeInUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          observer.unobserve(element);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {children}
    </div>
  );
}

// ================== Data ==================

const painPoints = [
  "案件を増加させたいがリソースが足りなく上手くいかない",
  "営業代行会社に依頼しても期待しているアポの供給がされない",
  "他の営業代行会社に稼働報酬で1人月依頼しているが満足した結果を得れない",
  "営業のフリーランスに発注したが、実際の営業現場のインサイトがフィードバックされない",
];

const supportFeatures = [
  {
    icon: TeamIcon,
    title: "高品質な人材の提供が可能",
    description: "キーエンス、Salesforceを中心にそれぞれの会社での表彰経験者がご支援",
  },
  {
    icon: PuzzleIcon,
    title: "幅広い業種への即時対応が可能",
    description: "様々な業種の営業経験者によるご支援が可能",
  },
  {
    icon: ChartIcon,
    title: "代行業務だけでない内製化に繋がる支援が可能",
    description: "様々なコンサル経験からセールス業務の上流から下流までの支援が可能",
  },
];

const digimanFeatures = [
  {
    icon: TeamIcon,
    number: "01",
    title: "正社員対応のフル出社の営業組織が貴社の営業を支援します",
    description: "弊社では、すべての営業活動を全員正社員がフル出社体制で対応します。契約開始前にはテストセールスを実施し、戦略設計・架電スケジュール・トークスクリプトを構築。顧客価値の高さを定性的/データを言語化し、貴社のPDCA起点から内部に定着させる循環体制を構築します。プロジェクト期間は約6ヶ月を計画し最短2週間で立ち上げも可能です。",
  },
  {
    icon: PuzzleIcon,
    number: "02",
    title: "代行だけでない付加価値の提供",
    description: "営業だけでなくコンサルの経験/実績からなる代行営業をするだけではない付加価値をご提供します。例えばマーケティングやオペレーション、商材のプライシングのご支援なども可能です。",
  },
  {
    icon: CoinIcon,
    number: "03",
    title: "成果報酬だからできる価格の最適化",
    description: "弊社では、成果報酬型を採用しているため、貴社のKPIや受注単価に応じて価格を調整することが可能です。最初から高いコストを払わずに、成果に直結する高品質なアポイント供給を受けることが可能です。",
  },
];

// ================== Main Component ==================

export default function SalesOutsourcingPage() {
  return (
    <>
      <Header />
      <main className="pt-[72px] overflow-hidden">
        {/* ========== Hero Section ========== */}
        <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-[#F0F9FF] via-white to-[#E0F2FE]">
          {/* Background decorations */}
          <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#7DD3FC]/20 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#0EA5E9]/10 to-transparent rounded-full blur-3xl" />

          <div className="container relative z-10 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left content */}
              <div>
                <FadeInUp>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0EA5E9]/10 text-[#0284C7] text-sm font-medium mb-6">
                    <span className="w-2 h-2 rounded-full bg-[#0EA5E9] animate-pulse" />
                    営業代行
                  </span>
                </FadeInUp>

                <FadeInUp delay={100}>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--neutral-900)] leading-[1.15] mb-6">
                    完全成果報酬型で、
                    <br />
                    <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)" }}>
                      BtoB新規開拓
                    </span>
                    を支援
                  </h1>
                </FadeInUp>

                <FadeInUp delay={200}>
                  <p className="text-lg md:text-xl text-[var(--neutral-600)] leading-relaxed mb-8 max-w-xl">
                    AIで全チャネルを最適化し、高精度なリードを創出します。
                    <br />
                    1アポから提供可能な完全成果報酬型。ABMによるエンタープライズ開拓から、FS対応まで一気通貫で支援します。
                  </p>
                </FadeInUp>

                <FadeInUp delay={300}>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-white transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#0EA5E9]/25"
                      style={{ backgroundImage: "linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)" }}
                    >
                      資料をダウンロード
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                      </svg>
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-[#0EA5E9] border-2 border-[#0EA5E9] bg-white hover:bg-[#0EA5E9] hover:text-white transition-all"
                    >
                      お問い合わせ
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </FadeInUp>
              </div>

              {/* Right illustration */}
              <FadeInUp delay={400} className="flex justify-center lg:justify-end">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0EA5E9]/20 to-[#38BDF8]/10 rounded-full blur-3xl scale-110" />
                  <RocketIcon className="relative w-72 h-72 md:w-96 md:h-96 drop-shadow-2xl" />
                </div>
              </FadeInUp>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--neutral-400)]">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <div className="w-px h-8 bg-gradient-to-b from-[var(--neutral-300)] to-transparent" />
          </div>
        </section>

        {/* ========== Pain Points Section ========== */}
        <section className="py-24 md:py-32 bg-white relative">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Illustration */}
              <FadeInUp className="order-2 lg:order-1 flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A]/30 rounded-full blur-3xl scale-110" />
                  <TargetIcon className="relative w-64 h-64 md:w-80 md:h-80" />
                </div>
              </FadeInUp>

              {/* Content */}
              <div className="order-1 lg:order-2">
                <FadeInUp>
                  <span className="text-sm font-medium text-[#0EA5E9] tracking-widest uppercase mb-4 block">Pain Points</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)] mb-8">
                    こんなお悩みは
                    <br />
                    ありませんか？
                  </h2>
                </FadeInUp>

                <div className="space-y-4">
                  {painPoints.map((point, index) => (
                    <FadeInUp key={index} delay={100 + index * 100}>
                      <div className="flex items-start gap-4 p-4 rounded-2xl bg-[var(--neutral-50)] hover:bg-[#F0F9FF] transition-colors group">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#FEF3C7] flex items-center justify-center group-hover:bg-[#FDE68A] transition-colors">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 8v4M12 16h.01" />
                          </svg>
                        </div>
                        <p className="text-[var(--neutral-700)] leading-relaxed pt-1">{point}</p>
                      </div>
                    </FadeInUp>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========== Solution Section ========== */}
        <section className="py-24 md:py-32 bg-gradient-to-b from-[#F0F9FF] to-white relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#0EA5E9]/5 to-transparent rounded-full blur-3xl" />

          <div className="container relative z-10">
            <FadeInUp className="text-center mb-16">
              <span className="text-sm font-medium text-[#0EA5E9] tracking-widest uppercase mb-4 block">Our Solution</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)] mb-4">
                貴社の営業組織の最大化に向けた支援
              </h2>
              <p className="text-[var(--neutral-600)] max-w-2xl mx-auto">
                DigiManは営業のプロ集団として、貴社の課題に最適なソリューションを提供します
              </p>
            </FadeInUp>

            <div className="grid md:grid-cols-3 gap-8">
              {supportFeatures.map((feature, index) => (
                <FadeInUp key={index} delay={index * 150}>
                  <div className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-[var(--neutral-100)] hover:border-[#0EA5E9]/20">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#0EA5E9]/5 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div className="relative">
                      <feature.icon className="w-20 h-20 mb-6" />
                      <h3 className="text-xl font-bold text-[var(--neutral-900)] mb-3">{feature.title}</h3>
                      <p className="text-[var(--neutral-600)] leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>
        </section>

        {/* ========== What DigiMan Can Do Section ========== */}
        <section className="py-24 md:py-32 bg-white">
          <div className="container">
            <FadeInUp className="text-center mb-16">
              <span className="text-sm font-medium text-[#0EA5E9] tracking-widest uppercase mb-4 block">What We Do</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)]">
                DigiManにできること
              </h2>
            </FadeInUp>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Card 1 */}
              <FadeInUp delay={100}>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
                  <div className="relative bg-white rounded-3xl p-8 md:p-10 border border-[var(--neutral-100)] group-hover:border-transparent transition-colors shadow-sm group-hover:shadow-2xl">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] flex items-center justify-center">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                        </svg>
                      </div>
                      <h3 className="text-2xl font-bold text-[var(--neutral-900)]">本質的な営業代行</h3>
                    </div>
                    <p className="text-[var(--neutral-600)] leading-relaxed mb-4">
                      一般的な営業代行の会社の場合依頼を受けた数をこなすことに特化をしており、本質的に欲しい案件の供給をされないというお話をよく聞きます。
                    </p>
                    <p className="text-[var(--neutral-600)] leading-relaxed">
                      弊社ではむやみやたらに架電をするだけでなく、業種業界、サービスに合わせた戦略立案を入念にし、スクリプトなどの構築を1日単位でPDCAを回しデータを基にした分析を行います。
                      毎日、毎週改善を行い、より高い水準をキープすることで、最速かつ最短で高品質なアポ供給をし続けることが可能です。
                    </p>
                  </div>
                </div>
              </FadeInUp>

              {/* Card 2 */}
              <FadeInUp delay={200}>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
                  <div className="relative bg-white rounded-3xl p-8 md:p-10 border border-[var(--neutral-100)] group-hover:border-transparent transition-colors shadow-sm group-hover:shadow-2xl">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] flex items-center justify-center">
                        <DataIcon className="w-10 h-10" />
                      </div>
                      <h3 className="text-2xl font-bold text-[var(--neutral-900)]">架電戦略やデータの提供</h3>
                    </div>
                    <p className="text-[var(--neutral-600)] leading-relaxed mb-4">
                      営業を外注し続ける組織は永続しないと考えています。
                      そのため上述した代行支援だけでなく、実際に架電をした際に策定した戦略やデータを提供させていただきます。
                    </p>
                    <p className="text-[var(--neutral-600)] leading-relaxed">
                      そうすることで最終的に自社の営業組織を再現性の営業組織へと内製化する一助になると考えます。
                      また必要に応じて営業コンサルに入ることも可能なため、マニュアルから研修まで幅広く支援させていただくことも可能です。
                    </p>
                  </div>
                </div>
              </FadeInUp>
            </div>
          </div>
        </section>

        {/* ========== Features Section ========== */}
        <section className="py-24 md:py-32 bg-[#0F172A] text-white relative overflow-hidden">
          {/* Background decorations */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#0EA5E9]/20 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#7DD3FC]/10 to-transparent rounded-full blur-3xl" />

          <div className="container relative z-10">
            <FadeInUp className="text-center mb-20">
              <span className="text-sm font-medium text-[#7DD3FC] tracking-widest uppercase mb-4 block">Features</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #38BDF8 0%, #7DD3FC 100%)" }}>
                  DigiMan
                </span>
                の特徴
              </h2>
            </FadeInUp>

            <div className="space-y-24">
              {digimanFeatures.map((feature, index) => (
                <FadeInUp key={index} delay={index * 100}>
                  <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "" : ""}`}>
                    {/* Icon */}
                    <div className={`flex justify-center ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#0EA5E9]/30 to-[#7DD3FC]/10 rounded-full blur-3xl scale-125" />
                        <feature.icon className="relative w-48 h-48 md:w-64 md:h-64" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                      <div className="flex items-center gap-4 mb-6">
                        <span className="text-6xl md:text-7xl font-bold text-[#0EA5E9]/20">{feature.number}</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-6 leading-tight">{feature.title}</h3>
                      <p className="text-[#94A3B8] text-lg leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>
        </section>

        {/* ========== CTA Section ========== */}
        <section className="py-24 md:py-32 bg-gradient-to-br from-[#F0F9FF] via-white to-[#E0F2FE] relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-[#0EA5E9]/10 to-[#7DD3FC]/5 rounded-full blur-3xl" />

          <div className="container relative z-10">
            <FadeInUp className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--neutral-900)] mb-6">
                営業課題を解決する
                <br />
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)" }}>
                  最適なパートナー
                </span>
                をお探しですか？
              </h2>
              <p className="text-lg text-[var(--neutral-600)] mb-10 max-w-2xl mx-auto">
                完全成果報酬型だから、リスクを最小限に抑えながら
                高品質なアポイントを獲得できます。まずはお気軽にご相談ください。
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-10 py-5 rounded-full font-medium text-white text-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-[#0EA5E9]/25"
                  style={{ backgroundImage: "linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)" }}
                >
                  無料で相談する
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-10 py-5 rounded-full font-medium text-[var(--neutral-700)] text-lg border-2 border-[var(--neutral-200)] bg-white hover:border-[#0EA5E9] hover:text-[#0EA5E9] transition-all"
                >
                  資料をダウンロード
                </Link>
              </div>
            </FadeInUp>
          </div>
        </section>

        {/* ========== Navigation Cards Section ========== */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-6">
              <Link
                href="/about"
                className="group relative bg-gradient-to-br from-[#0F172A] to-[#1E293B] rounded-3xl overflow-hidden h-56 flex flex-col justify-end p-8 transition-all hover:scale-[1.02] hover:shadow-2xl"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#0EA5E9]/20 to-transparent rounded-full blur-2xl" />
                <div className="relative z-10">
                  <p className="text-sm text-[#7DD3FC] mb-2 tracking-widest uppercase">Company</p>
                  <h3 className="text-2xl font-bold text-white">会社案内</h3>
                </div>
                <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-[#0EA5E9] flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>

              <Link
                href="/service"
                className="group relative bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] rounded-3xl overflow-hidden h-56 flex flex-col justify-end p-8 transition-all hover:scale-[1.02] hover:shadow-2xl"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-white/20 to-transparent rounded-full blur-2xl" />
                <div className="relative z-10">
                  <p className="text-sm text-[#E0F2FE] mb-2 tracking-widest uppercase">Service</p>
                  <h3 className="text-2xl font-bold text-white">事業内容</h3>
                </div>
                <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#0EA5E9] group-hover:scale-110 transition-transform">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
