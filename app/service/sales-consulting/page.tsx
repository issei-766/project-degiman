"use client";

import { Header, Footer } from "@/components/layout";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// ================== 3D Icons ==================

function StrategyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="108" rx="30" ry="6" fill="url(#strategyShadow)" />

      {/* Chess piece - Knight */}
      <g transform="translate(30, 15)">
        {/* Base */}
        <ellipse cx="30" cy="85" rx="25" ry="6" fill="#7C3AED" />
        <rect x="5" y="78" width="50" height="7" fill="url(#baseGradient)" />
        <ellipse cx="30" cy="78" rx="25" ry="6" fill="url(#baseTop)" />

        {/* Body */}
        <path d="M15 78 L15 55 Q15 45, 25 40 L25 35 Q15 30, 20 20 Q25 10, 40 15 Q55 20, 50 35 L50 40 Q55 45, 55 55 L55 78 Z" fill="url(#bodyGradient)" />

        {/* Knight head shape */}
        <path d="M20 35 Q15 25, 25 18 Q35 10, 45 20 Q50 28, 45 35 L40 40 Q35 42, 30 40 L25 38 Z" fill="url(#headGradient)" />

        {/* Eye */}
        <circle cx="35" cy="25" r="3" fill="#1E1B4B" />
        <circle cx="34" cy="24" r="1" fill="white" />

        {/* Mane detail */}
        <path d="M25 35 Q22 30, 28 25 Q32 22, 30 28" stroke="#6D28D9" strokeWidth="2" fill="none" />
      </g>

      {/* Sparkles */}
      <circle cx="25" cy="35" r="2" fill="#A78BFA" />
      <circle cx="95" cy="45" r="2" fill="#A78BFA" />
      <path d="M90 30 L92 35 L90 40 L88 35 Z" fill="#C4B5FD" />

      {/* Highlight */}
      <path d="M45 30 Q55 20, 70 25" stroke="white" strokeWidth="2" opacity="0.4" strokeLinecap="round" fill="none" />

      <defs>
        <linearGradient id="baseGradient" x1="5" y1="78" x2="55" y2="85" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id="baseTop" x1="5" y1="72" x2="55" y2="84" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient id="bodyGradient" x1="15" y1="20" x2="55" y2="78" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="headGradient" x1="20" y1="10" x2="45" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C4B5FD" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
        <radialGradient id="strategyShadow" cx="60" cy="108" rx="30" ry="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity="0.3" />
          <stop offset="1" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function LightbulbIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="108" rx="25" ry="5" fill="url(#bulbShadow)" />

      {/* Rays */}
      <g stroke="#FCD34D" strokeWidth="3" strokeLinecap="round" opacity="0.8">
        <line x1="60" y1="5" x2="60" y2="15" />
        <line x1="25" y1="25" x2="32" y2="32" />
        <line x1="95" y1="25" x2="88" y2="32" />
        <line x1="15" y1="55" x2="25" y2="55" />
        <line x1="105" y1="55" x2="95" y2="55" />
      </g>

      {/* Bulb */}
      <path
        d="M40 60 Q40 30, 60 25 Q80 30, 80 60 Q80 75, 70 80 L70 90 L50 90 L50 80 Q40 75, 40 60 Z"
        fill="url(#bulbGradient)"
      />

      {/* Glass highlight */}
      <path
        d="M48 45 Q50 35, 58 33"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.6"
        fill="none"
      />

      {/* Base */}
      <rect x="48" y="88" width="24" height="4" rx="1" fill="#94A3B8" />
      <rect x="48" y="93" width="24" height="4" rx="1" fill="#64748B" />
      <rect x="50" y="98" width="20" height="3" rx="1" fill="#475569" />

      {/* Filament */}
      <path d="M55 65 Q58 55, 60 65 Q62 75, 65 65" stroke="#F59E0B" strokeWidth="2" fill="none" />

      {/* Glow effect */}
      <circle cx="60" cy="55" r="25" fill="url(#glowGradient)" opacity="0.5" />

      <defs>
        <linearGradient id="bulbGradient" x1="40" y1="25" x2="80" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEF3C7" />
          <stop offset="0.5" stopColor="#FDE68A" />
          <stop offset="1" stopColor="#FBBF24" />
        </linearGradient>
        <radialGradient id="glowGradient" cx="60" cy="55" r="25" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEF3C7" />
          <stop offset="1" stopColor="#FEF3C7" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bulbShadow" cx="60" cy="108" rx="25" ry="5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F59E0B" stopOpacity="0.3" />
          <stop offset="1" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function GearIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="35" ry="7" fill="url(#gearShadow)" />

      {/* Back gear */}
      <g transform="translate(55, 25) rotate(15)">
        <circle cx="25" cy="25" r="20" fill="url(#gear2Gradient)" />
        <circle cx="25" cy="25" r="10" fill="#4B5563" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <rect
            key={i}
            x="21"
            y="2"
            width="8"
            height="10"
            rx="2"
            fill="url(#gear2Gradient)"
            transform={`rotate(${angle}, 25, 25)`}
          />
        ))}
      </g>

      {/* Front gear */}
      <g transform="translate(20, 35)">
        <circle cx="30" cy="30" r="28" fill="url(#gear1Gradient)" />
        <circle cx="30" cy="30" r="14" fill="#1E3A5F" />
        <circle cx="30" cy="30" r="8" fill="url(#gear1Center)" />
        {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((angle, i) => (
          <rect
            key={i}
            x="25"
            y="0"
            width="10"
            height="12"
            rx="2"
            fill="url(#gear1Gradient)"
            transform={`rotate(${angle}, 30, 30)`}
          />
        ))}
        {/* Highlight */}
        <path d="M18 20 Q25 12, 40 18" stroke="white" strokeWidth="2" opacity="0.3" strokeLinecap="round" fill="none" />
      </g>

      {/* Motion lines */}
      <path d="M95 45 Q100 50, 95 55" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
      <path d="M98 48 Q103 53, 98 58" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4" />

      <defs>
        <linearGradient id="gear1Gradient" x1="2" y1="2" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id="gear1Center" x1="22" y1="22" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="gear2Gradient" x1="5" y1="5" x2="45" y2="45" gradientUnits="userSpaceOnUse">
          <stop stopColor="#64748B" />
          <stop offset="1" stopColor="#475569" />
        </linearGradient>
        <radialGradient id="gearShadow" cx="60" cy="105" rx="35" ry="7" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity="0.25" />
          <stop offset="1" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function ClipboardIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="108" rx="28" ry="5" fill="url(#clipShadow)" />

      {/* Clipboard board */}
      <rect x="28" y="25" width="64" height="80" rx="6" fill="url(#boardGradient)" />
      <rect x="32" y="35" width="56" height="66" rx="3" fill="white" />

      {/* Clip */}
      <rect x="42" y="18" width="36" height="18" rx="4" fill="url(#clipGradient)" />
      <rect x="48" y="22" width="24" height="10" rx="3" fill="#E2E8F0" />

      {/* Checklist items */}
      <g>
        {/* Item 1 - checked */}
        <rect x="40" y="45" width="12" height="12" rx="2" fill="url(#checkGradient)" />
        <path d="M43 51 L46 54 L50 48" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="58" y="47" width="24" height="4" rx="2" fill="#CBD5E1" />
        <rect x="58" y="53" width="16" height="3" rx="1.5" fill="#E2E8F0" />

        {/* Item 2 - checked */}
        <rect x="40" y="65" width="12" height="12" rx="2" fill="url(#checkGradient)" />
        <path d="M43 71 L46 74 L50 68" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="58" y="67" width="20" height="4" rx="2" fill="#CBD5E1" />
        <rect x="58" y="73" width="26" height="3" rx="1.5" fill="#E2E8F0" />

        {/* Item 3 - unchecked */}
        <rect x="40" y="85" width="12" height="12" rx="2" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1" />
        <rect x="58" y="87" width="28" height="4" rx="2" fill="#CBD5E1" />
        <rect x="58" y="93" width="18" height="3" rx="1.5" fill="#E2E8F0" />
      </g>

      {/* Highlight */}
      <path d="M35 30 Q40 26, 60 26" stroke="white" strokeWidth="2" opacity="0.4" strokeLinecap="round" fill="none" />

      {/* Pencil */}
      <g transform="translate(75, 75) rotate(25)">
        <rect x="0" y="0" width="8" height="35" rx="1" fill="url(#pencilGradient)" />
        <path d="M0 35 L4 42 L8 35 Z" fill="#FCD34D" />
        <rect x="0" y="0" width="8" height="6" fill="#F472B6" />
      </g>

      <defs>
        <linearGradient id="boardGradient" x1="28" y1="25" x2="92" y2="105" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="clipGradient" x1="42" y1="18" x2="78" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#64748B" />
          <stop offset="1" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="checkGradient" x1="40" y1="45" x2="52" y2="57" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="pencilGradient" x1="0" y1="0" x2="8" y2="35" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBBF24" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
        <radialGradient id="clipShadow" cx="60" cy="108" rx="28" ry="5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity="0.3" />
          <stop offset="1" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function TeamWorkIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="40" ry="8" fill="url(#teamWorkShadow)" />

      {/* Connection circle */}
      <circle cx="60" cy="55" r="35" stroke="url(#circleStroke)" strokeWidth="3" strokeDasharray="8 4" fill="none" />

      {/* Person 1 - Top */}
      <g transform="translate(48, 12)">
        <circle cx="12" cy="12" r="12" fill="url(#person1Head)" />
        <path d="M0 38 Q0 25, 12 22 Q24 25, 24 38 L24 48 L0 48 Z" fill="url(#person1Body)" />
        <circle cx="9" cy="10" r="1.5" fill="white" opacity="0.6" />
      </g>

      {/* Person 2 - Bottom Left */}
      <g transform="translate(15, 58)">
        <circle cx="12" cy="12" r="12" fill="url(#person2Head)" />
        <path d="M0 38 Q0 25, 12 22 Q24 25, 24 38 L24 48 L0 48 Z" fill="url(#person2Body)" />
        <circle cx="9" cy="10" r="1.5" fill="white" opacity="0.6" />
      </g>

      {/* Person 3 - Bottom Right */}
      <g transform="translate(81, 58)">
        <circle cx="12" cy="12" r="12" fill="url(#person3Head)" />
        <path d="M0 38 Q0 25, 12 22 Q24 25, 24 38 L24 48 L0 48 Z" fill="url(#person3Body)" />
        <circle cx="9" cy="10" r="1.5" fill="white" opacity="0.6" />
      </g>

      {/* Center icon */}
      <circle cx="60" cy="55" r="12" fill="url(#centerGradient)" />
      <path d="M55 55 L58 58 L65 51" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Sparkles */}
      <circle cx="95" cy="30" r="2" fill="#A78BFA" />
      <circle cx="25" cy="40" r="2" fill="#8B5CF6" />

      <defs>
        <linearGradient id="circleStroke" x1="25" y1="20" x2="95" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="person1Head" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE68A" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="person1Body" x1="0" y1="22" x2="24" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id="person2Head" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE68A" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="person2Body" x1="0" y1="22" x2="24" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="person3Head" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE68A" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="person3Body" x1="0" y1="22" x2="24" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="centerGradient" x1="48" y1="43" x2="72" y2="67" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <radialGradient id="teamWorkShadow" cx="60" cy="105" rx="40" ry="8" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity="0.2" />
          <stop offset="1" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function AnalyticsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="35" ry="6" fill="url(#analyticsShadow)" />

      {/* Screen */}
      <rect x="18" y="20" width="84" height="60" rx="6" fill="url(#screenFrame)" />
      <rect x="22" y="24" width="76" height="52" rx="3" fill="#0F172A" />

      {/* Chart content */}
      <g transform="translate(28, 30)">
        {/* Grid lines */}
        <line x1="0" y1="40" x2="64" y2="40" stroke="#334155" strokeWidth="1" />
        <line x1="0" y1="28" x2="64" y2="28" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="0" y1="16" x2="64" y2="16" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />

        {/* Bars */}
        <rect x="4" y="28" width="8" height="12" rx="1" fill="url(#bar1Gradient)" />
        <rect x="16" y="20" width="8" height="20" rx="1" fill="url(#bar2Gradient)" />
        <rect x="28" y="24" width="8" height="16" rx="1" fill="url(#bar3Gradient)" />
        <rect x="40" y="12" width="8" height="28" rx="1" fill="url(#bar4Gradient)" />
        <rect x="52" y="6" width="8" height="34" rx="1" fill="url(#bar5Gradient)" />

        {/* Trend line */}
        <path d="M8 26 L20 18 L32 22 L44 10 L56 4" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="56" cy="4" r="3" fill="#FCD34D" />
      </g>

      {/* Stand */}
      <path d="M50 80 L50 95 L70 95 L70 80" fill="url(#standGradient2)" />
      <ellipse cx="60" cy="95" rx="18" ry="4" fill="url(#baseGradient2)" />

      {/* Reflection */}
      <path d="M25 28 Q35 24, 90 26" stroke="white" strokeWidth="1.5" opacity="0.2" strokeLinecap="round" fill="none" />

      {/* Arrow up */}
      <g transform="translate(88, 15)">
        <circle cx="10" cy="10" r="10" fill="#10B981" />
        <path d="M10 14 L10 6 M6 10 L10 6 L14 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <defs>
        <linearGradient id="screenFrame" x1="18" y1="20" x2="102" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="bar1Gradient" x1="4" y1="28" x2="12" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient id="bar2Gradient" x1="16" y1="20" x2="24" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient id="bar3Gradient" x1="28" y1="24" x2="36" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient id="bar4Gradient" x1="40" y1="12" x2="48" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C4B5FD" />
          <stop offset="1" stopColor="#A78BFA" />
        </linearGradient>
        <linearGradient id="bar5Gradient" x1="52" y1="6" x2="60" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DDD6FE" />
          <stop offset="1" stopColor="#C4B5FD" />
        </linearGradient>
        <linearGradient id="standGradient2" x1="50" y1="80" x2="70" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id="baseGradient2" x1="42" y1="91" x2="78" y2="99" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7C3AED" />
          <stop offset="1" stopColor="#5B21B6" />
        </linearGradient>
        <radialGradient id="analyticsShadow" cx="60" cy="105" rx="35" ry="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity="0.3" />
          <stop offset="1" stopColor="#8B5CF6" stopOpacity="0" />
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
  "営業組織を「誰でも70点を出せる状態」に平準化したい",
  "現場の営業同行を通じて課題を特定してほしい",
  "成果に繋がる\"商品やサービスの魅せ方\"に改善したい",
  "営業組織のどこに課題があるか分からず、打つべき施策が定まらない",
];

const supportFeatures = [
  {
    icon: TeamWorkIcon,
    title: "PMとして高品質な人材の提供が可能",
    description: "キーエンス、Salesforceやスタートアップの役員などを中心にそれぞれの会社での表彰経験者で構成",
  },
  {
    icon: ClipboardIcon,
    title: "現場からのアプローチが可能",
    description: "御社の営業を一部代行し、現場感を持って課題をキャッチアップした上で営業課題の改善を支援",
  },
  {
    icon: AnalyticsIcon,
    title: "データに基づき営業の潜在的な課題にアプローチ",
    description: "エリア分析、行動分析、パイプライン分析を行い数値的観点でのアプローチ",
  },
];

const digimanFeatures = [
  {
    icon: ClipboardIcon,
    number: "01",
    title: "基本所作を重要視した上でのチューニング",
    description: "営業において商談の勝敗性のある要素は沢山ありますが、名刺交換から始まり、クロージングまで、一見当たり前のような営業の基本動作を大切にしています。また、この点から一方的に営業の方法を押し付けるのではなく、実際で実践する過程で構築します。",
  },
  {
    icon: LightbulbIcon,
    number: "02",
    title: "やりっぱなしの施策は打たない",
    description: "思いつきの営業施策を回し、営業で何を検証したいのか把握していない組織も少なくはないでしょう。仕組みや施策を設計するだけでなく、貴社の営業組織の属人や内部化ような習慣を身につけるところまで設計・支援させていただきます。",
  },
  {
    icon: GearIcon,
    number: "03",
    title: "営業のオペレーションを仕組み化しシステム化",
    description: "Salesforceの認定パートナーでもあるがゆえに、属人と仕組みを実現のオペレーションへと変革し、CRM/SFAを導入していない企業様には、弊社独自のスプレッドシート営業管理ツールを提供。さらに、DigiManが内製で営業現場のデータナレッジを基にAIワークフローを開発しています。",
  },
];

// ================== Main Component ==================

export default function SalesConsultingPage() {
  return (
    <>
      <Header />
      <main className="pt-[72px] overflow-hidden">
        {/* ========== Hero Section ========== */}
        <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-[#F5F3FF] via-white to-[#EDE9FE]">
          {/* Background decorations */}
          <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#C4B5FD]/20 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#8B5CF6]/10 to-transparent rounded-full blur-3xl" />

          <div className="container relative z-10 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left content */}
              <div>
                <FadeInUp>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8B5CF6]/10 text-[#7C3AED] text-sm font-medium mb-6">
                    <span className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" />
                    営業コンサルティング
                  </span>
                </FadeInUp>

                <FadeInUp delay={100}>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--neutral-900)] leading-[1.15] mb-6">
                    最新の営業組織変革を、
                    <br />
                    <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)" }}>
                      AI×営業マン×仕組み
                    </span>
                    <br />
                    で実現
                  </h1>
                </FadeInUp>

                <FadeInUp delay={200}>
                  <p className="text-lg md:text-xl text-[var(--neutral-600)] leading-relaxed mb-8 max-w-xl">
                    営業組織のあらゆる課題に対し、KPI設計・施策管理・現場課題の抽出から、AIと人が協業する"科学的営業"へのシフトまで、DigiManがワンストップで支援します。
                  </p>
                </FadeInUp>

                <FadeInUp delay={300}>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-white transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#8B5CF6]/25"
                      style={{ backgroundImage: "linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)" }}
                    >
                      資料をダウンロード
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                      </svg>
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-[#8B5CF6] border-2 border-[#8B5CF6] bg-white hover:bg-[#8B5CF6] hover:text-white transition-all"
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
                  <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/20 to-[#A78BFA]/10 rounded-full blur-3xl scale-110" />
                  <StrategyIcon className="relative w-72 h-72 md:w-96 md:h-96 drop-shadow-2xl" />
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
                  <LightbulbIcon className="relative w-64 h-64 md:w-80 md:h-80" />
                </div>
              </FadeInUp>

              {/* Content */}
              <div className="order-1 lg:order-2">
                <FadeInUp>
                  <span className="text-sm font-medium text-[#8B5CF6] tracking-widest uppercase mb-4 block">Pain Points</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)] mb-8">
                    こんなお悩みは
                    <br />
                    ありませんか？
                  </h2>
                </FadeInUp>

                <div className="space-y-4">
                  {painPoints.map((point, index) => (
                    <FadeInUp key={index} delay={100 + index * 100}>
                      <div className="flex items-start gap-4 p-4 rounded-2xl bg-[var(--neutral-50)] hover:bg-[#F5F3FF] transition-colors group">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#EDE9FE] flex items-center justify-center group-hover:bg-[#DDD6FE] transition-colors">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
        <section className="py-24 md:py-32 bg-gradient-to-b from-[#F5F3FF] to-white relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#8B5CF6]/5 to-transparent rounded-full blur-3xl" />

          <div className="container relative z-10">
            <FadeInUp className="text-center mb-16">
              <span className="text-sm font-medium text-[#8B5CF6] tracking-widest uppercase mb-4 block">Our Solution</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)] mb-4">
                強い営業組織の成功ナレッジを、貴社仕様に最適化
              </h2>
              <p className="text-[var(--neutral-600)] max-w-2xl mx-auto">
                DigiManは営業のプロ集団として、貴社の課題に最適なソリューションを提供します
              </p>
            </FadeInUp>

            <div className="grid md:grid-cols-3 gap-8">
              {supportFeatures.map((feature, index) => (
                <FadeInUp key={index} delay={index * 150}>
                  <div className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-[var(--neutral-100)] hover:border-[#8B5CF6]/20">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#8B5CF6]/5 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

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
              <span className="text-sm font-medium text-[#8B5CF6] tracking-widest uppercase mb-4 block">What We Do</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)]">
                DigiManにできること
              </h2>
            </FadeInUp>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Card 1 */}
              <FadeInUp delay={100}>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
                  <div className="relative bg-white rounded-3xl p-8 md:p-10 border border-[var(--neutral-100)] group-hover:border-transparent transition-colors shadow-sm group-hover:shadow-2xl">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] flex items-center justify-center">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="3" />
                          <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1" />
                        </svg>
                      </div>
                      <h3 className="text-2xl font-bold text-[var(--neutral-900)]">現場の課題を踏まえた戦略・施策設計</h3>
                    </div>
                    <p className="text-[var(--neutral-600)] leading-relaxed mb-4">
                      一般的な営業コンサルティング会社では、依頼を受けた後、現場を見ずにKPI管理や施策を考えるケースが多いです。しかし、弊社では営業の現場に焦点を当て、実際の営業現場で起こっている課題をリアルな訪問同行や架電代行を通じて把握させて頂きます。
                    </p>
                    <p className="text-[var(--neutral-600)] leading-relaxed">
                      その後、弊社独自のフレームワークにより、多くの営業の変数から追うべき指標をシンプルに1つか2つに絞り込み、施策を徹底的に実施し、営業課題のカイゼンの全面的なサポートを行います。
                    </p>
                  </div>
                </div>
              </FadeInUp>

              {/* Card 2 */}
              <FadeInUp delay={200}>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
                  <div className="relative bg-white rounded-3xl p-8 md:p-10 border border-[var(--neutral-100)] group-hover:border-transparent transition-colors shadow-sm group-hover:shadow-2xl">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] flex items-center justify-center">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M23 21v-2a4 4 0 0 0-3-3.87m-4-12a4 4 0 0 1 0 7.75" />
                        </svg>
                      </div>
                      <h3 className="text-2xl font-bold text-[var(--neutral-900)]">再現性のある営業・営業組織の構築</h3>
                    </div>
                    <p className="text-[var(--neutral-600)] leading-relaxed mb-4">
                      再現性を持たせた営業を構築し、組織全体として結果が出せる仕組み化を支援します。優秀な営業とそれ以外の実力差ができ、それを解消できていない企業が多くいらっしゃいます。
                    </p>
                    <p className="text-[var(--neutral-600)] leading-relaxed">
                      弊社では、優秀な営業の手法を一般化し、過去にご支援してきたノウハウを活用します。トークスクリプトの作成、営業の仕組み化、そしてスタッフの育成を通じて、全員が70点以上の営業力を持つ、個人に依存しない営業組織を構築します。
                    </p>
                  </div>
                </div>
              </FadeInUp>
            </div>
          </div>
        </section>

        {/* ========== Features Section ========== */}
        <section className="py-24 md:py-32 bg-[#1E1B4B] text-white relative overflow-hidden">
          {/* Background decorations */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#8B5CF6]/20 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#A78BFA]/10 to-transparent rounded-full blur-3xl" />

          <div className="container relative z-10">
            <FadeInUp className="text-center mb-20">
              <span className="text-sm font-medium text-[#C4B5FD] tracking-widest uppercase mb-4 block">Features</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #A78BFA 0%, #C4B5FD 100%)" }}>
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
                        <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/30 to-[#A78BFA]/10 rounded-full blur-3xl scale-125" />
                        <feature.icon className="relative w-48 h-48 md:w-64 md:h-64" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                      <div className="flex items-center gap-4 mb-6">
                        <span className="text-6xl md:text-7xl font-bold text-[#8B5CF6]/20">{feature.number}</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-6 leading-tight">{feature.title}</h3>
                      <p className="text-[#C4B5FD] text-lg leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>
        </section>

        {/* ========== CTA Section ========== */}
        <section className="py-24 md:py-32 bg-gradient-to-br from-[#F5F3FF] via-white to-[#EDE9FE] relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-[#8B5CF6]/10 to-[#A78BFA]/5 rounded-full blur-3xl" />

          <div className="container relative z-10">
            <FadeInUp className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--neutral-900)] mb-6">
                営業組織の変革を
                <br />
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)" }}>
                  プロフェッショナル
                </span>
                と共に
              </h2>
              <p className="text-lg text-[var(--neutral-600)] mb-10 max-w-2xl mx-auto">
                キーエンス・Salesforce出身のエキスパートが、
                貴社の営業課題を解決します。まずはお気軽にご相談ください。
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-10 py-5 rounded-full font-medium text-white text-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-[#8B5CF6]/25"
                  style={{ backgroundImage: "linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)" }}
                >
                  無料で相談する
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-10 py-5 rounded-full font-medium text-[var(--neutral-700)] text-lg border-2 border-[var(--neutral-200)] bg-white hover:border-[#8B5CF6] hover:text-[#8B5CF6] transition-all"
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
                className="group relative bg-gradient-to-br from-[#1E1B4B] to-[#312E81] rounded-3xl overflow-hidden h-56 flex flex-col justify-end p-8 transition-all hover:scale-[1.02] hover:shadow-2xl"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#8B5CF6]/20 to-transparent rounded-full blur-2xl" />
                <div className="relative z-10">
                  <p className="text-sm text-[#C4B5FD] mb-2 tracking-widest uppercase">Company</p>
                  <h3 className="text-2xl font-bold text-white">会社案内</h3>
                </div>
                <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-[#8B5CF6] flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>

              <Link
                href="/service"
                className="group relative bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] rounded-3xl overflow-hidden h-56 flex flex-col justify-end p-8 transition-all hover:scale-[1.02] hover:shadow-2xl"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-white/20 to-transparent rounded-full blur-2xl" />
                <div className="relative z-10">
                  <p className="text-sm text-[#EDE9FE] mb-2 tracking-widest uppercase">Service</p>
                  <h3 className="text-2xl font-bold text-white">事業内容</h3>
                </div>
                <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#8B5CF6] group-hover:scale-110 transition-transform">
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
