"use client";

import { Header, Footer } from "@/components/layout";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// ================== 3D Icons ==================

function CloudIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="40" ry="7" fill="url(#cloudShadow)" />

      {/* Main cloud */}
      <g transform="translate(10, 20)">
        {/* Back cloud layer */}
        <ellipse cx="70" cy="50" rx="25" ry="20" fill="#BAE6FD" />

        {/* Main cloud body */}
        <ellipse cx="50" cy="55" rx="35" ry="25" fill="url(#cloudMain)" />
        <ellipse cx="25" cy="50" rx="20" ry="18" fill="url(#cloudMain)" />
        <ellipse cx="75" cy="45" rx="22" ry="20" fill="url(#cloudMain)" />
        <ellipse cx="50" cy="35" rx="25" ry="18" fill="url(#cloudTop)" />

        {/* Highlight */}
        <ellipse cx="35" cy="35" rx="15" ry="10" fill="white" opacity="0.5" />
      </g>

      {/* Salesforce-style arrow/connection */}
      <g transform="translate(45, 65)">
        <circle cx="15" cy="15" r="15" fill="url(#sfGradient)" />
        <path d="M10 15 L15 20 L22 10" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Data flow lines */}
      <g stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" opacity="0.6">
        <path d="M25 85 Q30 80, 40 82" />
        <path d="M80 85 Q75 80, 65 82" />
      </g>

      {/* Sparkles */}
      <circle cx="95" cy="35" r="3" fill="#38BDF8" />
      <circle cx="20" cy="45" r="2" fill="#7DD3FC" />
      <path d="M100 55 L102 60 L100 65 L98 60 Z" fill="#0EA5E9" />

      <defs>
        <linearGradient id="cloudMain" x1="15" y1="30" x2="85" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F0F9FF" />
          <stop offset="1" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id="cloudTop" x1="25" y1="17" x2="75" y2="53" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="#F0F9FF" />
        </linearGradient>
        <linearGradient id="sfGradient" x1="0" y1="0" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <radialGradient id="cloudShadow" cx="60" cy="105" rx="40" ry="7" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" stopOpacity="0.2" />
          <stop offset="1" stopColor="#0EA5E9" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function DashboardIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="38" ry="6" fill="url(#dashShadow)" />

      {/* Main screen */}
      <rect x="15" y="15" width="90" height="65" rx="6" fill="url(#screenGradient)" />
      <rect x="19" y="19" width="82" height="57" rx="4" fill="#0F172A" />

      {/* Dashboard content */}
      <g transform="translate(24, 24)">
        {/* Top row - KPI cards */}
        <rect x="0" y="0" width="22" height="14" rx="2" fill="url(#card1)" />
        <rect x="25" y="0" width="22" height="14" rx="2" fill="url(#card2)" />
        <rect x="50" y="0" width="22" height="14" rx="2" fill="url(#card3)" />

        {/* Chart area */}
        <rect x="0" y="18" width="48" height="28" rx="2" fill="#1E293B" />

        {/* Bar chart */}
        <rect x="5" y="36" width="6" height="8" rx="1" fill="#38BDF8" />
        <rect x="13" y="30" width="6" height="14" rx="1" fill="#0EA5E9" />
        <rect x="21" y="33" width="6" height="11" rx="1" fill="#38BDF8" />
        <rect x="29" y="26" width="6" height="18" rx="1" fill="#0EA5E9" />
        <rect x="37" y="22" width="6" height="22" rx="1" fill="#7DD3FC" />

        {/* Side panel */}
        <rect x="52" y="18" width="20" height="28" rx="2" fill="#1E293B" />
        <circle cx="62" cy="28" r="6" fill="url(#pieGradient)" />
        <rect x="55" y="38" width="14" height="2" rx="1" fill="#475569" />
        <rect x="55" y="42" width="10" height="2" rx="1" fill="#334155" />
      </g>

      {/* Stand */}
      <path d="M50 80 L50 92 L70 92 L70 80" fill="url(#standGrad)" />
      <ellipse cx="60" cy="92" rx="16" ry="4" fill="#0369A1" />

      {/* Screen reflection */}
      <path d="M22 22 Q35 18, 95 20" stroke="white" strokeWidth="1" opacity="0.15" strokeLinecap="round" fill="none" />

      {/* Status indicator */}
      <circle cx="95" cy="22" r="4" fill="#10B981" />

      <defs>
        <linearGradient id="screenGradient" x1="15" y1="15" x2="105" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="card1" x1="0" y1="0" x2="22" y2="14" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="card2" x1="25" y1="0" x2="47" y2="14" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="card3" x1="50" y1="0" x2="72" y2="14" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F59E0B" />
          <stop offset="1" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="pieGradient" x1="56" y1="22" x2="68" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="standGrad" x1="50" y1="80" x2="70" y2="92" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0369A1" />
        </linearGradient>
        <radialGradient id="dashShadow" cx="60" cy="105" rx="38" ry="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" stopOpacity="0.3" />
          <stop offset="1" stopColor="#0EA5E9" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function IntegrationIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="35" ry="6" fill="url(#intShadow)" />

      {/* Center hub */}
      <circle cx="60" cy="55" r="20" fill="url(#hubGradient)" />
      <circle cx="60" cy="55" r="12" fill="#E0F2FE" />
      <circle cx="60" cy="55" r="6" fill="url(#innerHub)" />

      {/* Connection lines */}
      <g stroke="url(#lineGradient)" strokeWidth="3" strokeLinecap="round">
        <line x1="60" y1="35" x2="60" y2="18" />
        <line x1="78" y1="65" x2="92" y2="75" />
        <line x1="42" y1="65" x2="28" y2="75" />
        <line x1="75" y1="45" x2="88" y2="35" />
        <line x1="45" y1="45" x2="32" y2="35" />
      </g>

      {/* Connected nodes */}
      {/* Top */}
      <circle cx="60" cy="15" r="10" fill="url(#node1)" />
      <rect x="56" y="11" width="8" height="8" rx="1" fill="white" opacity="0.8" />

      {/* Top right */}
      <circle cx="92" cy="32" r="10" fill="url(#node2)" />
      <path d="M88 32 L92 36 L96 28" stroke="white" strokeWidth="2" strokeLinecap="round" />

      {/* Top left */}
      <circle cx="28" cy="32" r="10" fill="url(#node3)" />
      <circle cx="28" cy="32" r="4" fill="white" opacity="0.8" />

      {/* Bottom right */}
      <circle cx="95" cy="78" r="10" fill="url(#node4)" />
      <path d="M91 78 L95 82 L99 74" stroke="white" strokeWidth="2" strokeLinecap="round" />

      {/* Bottom left */}
      <circle cx="25" cy="78" r="10" fill="url(#node5)" />
      <rect x="22" y="75" width="6" height="6" rx="1" fill="white" opacity="0.8" />

      {/* Pulse effects */}
      <circle cx="60" cy="55" r="25" stroke="#0EA5E9" strokeWidth="1" opacity="0.3" />
      <circle cx="60" cy="55" r="32" stroke="#0EA5E9" strokeWidth="1" opacity="0.15" />

      {/* Sparkles */}
      <circle cx="75" cy="20" r="2" fill="#38BDF8" />
      <circle cx="45" cy="85" r="2" fill="#7DD3FC" />

      <defs>
        <linearGradient id="hubGradient" x1="40" y1="35" x2="80" y2="75" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="innerHub" x1="54" y1="49" x2="66" y2="61" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0EA5E9" />
        </linearGradient>
        <linearGradient id="lineGradient" x1="30" y1="20" x2="90" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7DD3FC" />
          <stop offset="1" stopColor="#0EA5E9" />
        </linearGradient>
        <linearGradient id="node1" x1="50" y1="5" x2="70" y2="25" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="node2" x1="82" y1="22" x2="102" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="node3" x1="18" y1="22" x2="38" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F59E0B" />
          <stop offset="1" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="node4" x1="85" y1="68" x2="105" y2="88" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="node5" x1="15" y1="68" x2="35" y2="88" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EC4899" />
          <stop offset="1" stopColor="#DB2777" />
        </linearGradient>
        <radialGradient id="intShadow" cx="60" cy="105" rx="35" ry="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" stopOpacity="0.25" />
          <stop offset="1" stopColor="#0EA5E9" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function SupportIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="35" ry="6" fill="url(#supportShadow)" />

      {/* Headset band */}
      <path
        d="M25 55 Q25 25, 60 22 Q95 25, 95 55"
        stroke="url(#bandGradient)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Left ear cup */}
      <g transform="translate(15, 45)">
        <rect x="0" y="0" width="22" height="35" rx="8" fill="url(#earGradient)" />
        <rect x="4" y="5" width="14" height="25" rx="5" fill="#0F172A" />
        <ellipse cx="11" cy="17" rx="5" ry="8" fill="#1E293B" />
      </g>

      {/* Right ear cup */}
      <g transform="translate(83, 45)">
        <rect x="0" y="0" width="22" height="35" rx="8" fill="url(#earGradient)" />
        <rect x="4" y="5" width="14" height="25" rx="5" fill="#0F172A" />
        <ellipse cx="11" cy="17" rx="5" ry="8" fill="#1E293B" />
      </g>

      {/* Microphone arm */}
      <path
        d="M30 75 Q25 85, 45 90"
        stroke="url(#micArmGradient)"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Microphone */}
      <ellipse cx="48" cy="92" rx="8" ry="6" fill="url(#micGradient)" />
      <ellipse cx="48" cy="92" rx="4" ry="3" fill="#0F172A" />

      {/* Person silhouette hint */}
      <circle cx="60" cy="60" r="15" fill="url(#personGradient)" opacity="0.3" />

      {/* Sound waves */}
      <g stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" opacity="0.6">
        <path d="M55 88 Q52 85, 55 82" fill="none" />
        <path d="M58 90 Q53 85, 58 80" fill="none" />
      </g>

      {/* Sparkles */}
      <circle cx="70" cy="30" r="2" fill="#38BDF8" />
      <circle cx="50" cy="35" r="2" fill="#7DD3FC" />
      <path d="M85 40 L87 45 L85 50 L83 45 Z" fill="#0EA5E9" />

      <defs>
        <linearGradient id="bandGradient" x1="25" y1="22" x2="95" y2="55" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="earGradient" x1="0" y1="0" x2="22" y2="35" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="micArmGradient" x1="25" y1="75" x2="45" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="#64748B" />
          <stop offset="1" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="micGradient" x1="40" y1="86" x2="56" y2="98" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="personGradient" x1="45" y1="45" x2="75" y2="75" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <radialGradient id="supportShadow" cx="60" cy="105" rx="35" ry="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" stopOpacity="0.25" />
          <stop offset="1" stopColor="#0EA5E9" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function OnboardingIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="35" ry="6" fill="url(#onboardShadow)" />

      {/* Graduation cap */}
      <g transform="translate(20, 20)">
        {/* Cap base */}
        <path d="M40 35 L0 55 L40 75 L80 55 Z" fill="url(#capGradient)" />

        {/* Cap top */}
        <path d="M40 35 L0 55 L40 50 L80 55 Z" fill="url(#capTopGradient)" />

        {/* Button */}
        <circle cx="40" cy="50" r="5" fill="#FBBF24" />

        {/* Tassel */}
        <line x1="80" y1="55" x2="85" y2="65" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
        <circle cx="85" cy="70" r="5" fill="url(#tasselGradient)" />
        <line x1="85" y1="75" x2="85" y2="85" stroke="#F59E0B" strokeWidth="2" />
        <line x1="85" y1="85" x2="82" y2="88" stroke="#F59E0B" strokeWidth="2" />
        <line x1="85" y1="85" x2="88" y2="88" stroke="#F59E0B" strokeWidth="2" />
      </g>

      {/* Progress path */}
      <g transform="translate(25, 75)">
        <line x1="0" y1="10" x2="70" y2="10" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />
        <line x1="0" y1="10" x2="50" y2="10" stroke="url(#progressGradient)" strokeWidth="4" strokeLinecap="round" />

        {/* Checkpoints */}
        <circle cx="0" cy="10" r="6" fill="#10B981" />
        <circle cx="25" cy="10" r="6" fill="#10B981" />
        <circle cx="50" cy="10" r="6" fill="#0EA5E9" />
        <circle cx="70" cy="10" r="6" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="2" />

        {/* Check marks */}
        <path d="M-2 10 L0 12 L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23 10 L25 12 L28 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Stars */}
      <g fill="#FBBF24">
        <path d="M95 30 L97 35 L102 35 L98 38 L100 43 L95 40 L90 43 L92 38 L88 35 L93 35 Z" />
        <path d="M20 40 L21 43 L24 43 L22 45 L23 48 L20 46 L17 48 L18 45 L16 43 L19 43 Z" transform="scale(0.7) translate(15, 30)" />
      </g>

      {/* Sparkles */}
      <circle cx="15" cy="55" r="2" fill="#38BDF8" />
      <circle cx="105" cy="50" r="2" fill="#7DD3FC" />

      <defs>
        <linearGradient id="capGradient" x1="0" y1="35" x2="80" y2="75" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="capTopGradient" x1="0" y1="35" x2="80" y2="55" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0EA5E9" />
        </linearGradient>
        <linearGradient id="tasselGradient" x1="80" y1="65" x2="90" y2="75" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FCD34D" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="progressGradient" x1="0" y1="10" x2="50" y2="10" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" />
          <stop offset="1" stopColor="#0EA5E9" />
        </linearGradient>
        <radialGradient id="onboardShadow" cx="60" cy="105" rx="35" ry="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" stopOpacity="0.25" />
          <stop offset="1" stopColor="#0EA5E9" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function ToolboxIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="38" ry="6" fill="url(#toolShadow)" />

      {/* Toolbox body */}
      <rect x="18" y="45" width="84" height="50" rx="6" fill="url(#boxGradient)" />
      <rect x="18" y="45" width="84" height="12" rx="4" fill="url(#boxTopGradient)" />

      {/* Handle */}
      <path d="M45 45 L45 35 Q45 30, 50 30 L70 30 Q75 30, 75 35 L75 45" stroke="url(#handleGradient)" strokeWidth="6" strokeLinecap="round" fill="none" />

      {/* Latch */}
      <rect x="55" y="50" width="10" height="6" rx="2" fill="#FCD34D" />

      {/* Tools peeking out */}
      <g transform="translate(25, 60)">
        {/* Wrench */}
        <rect x="5" y="0" width="8" height="25" rx="2" fill="#64748B" />
        <circle cx="9" cy="5" r="4" fill="#475569" />

        {/* Screwdriver */}
        <rect x="22" y="5" width="6" height="20" rx="1" fill="#F59E0B" />
        <rect x="23" y="0" width="4" height="8" rx="1" fill="#94A3B8" />

        {/* Hammer */}
        <rect x="38" y="8" width="5" height="17" rx="1" fill="#92400E" />
        <rect x="35" y="3" width="12" height="8" rx="2" fill="#64748B" />
      </g>

      {/* Decorative elements */}
      <rect x="22" y="70" width="76" height="3" rx="1" fill="#0369A1" opacity="0.5" />
      <rect x="22" y="80" width="76" height="3" rx="1" fill="#0369A1" opacity="0.3" />

      {/* Highlight */}
      <path d="M25 48 Q40 46, 90 48" stroke="white" strokeWidth="1.5" opacity="0.3" strokeLinecap="round" fill="none" />

      {/* Sparkles */}
      <circle cx="100" cy="40" r="2" fill="#38BDF8" />
      <circle cx="15" cy="60" r="2" fill="#7DD3FC" />
      <path d="M105 55 L107 60 L105 65 L103 60 Z" fill="#0EA5E9" />

      <defs>
        <linearGradient id="boxGradient" x1="18" y1="45" x2="102" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="boxTopGradient" x1="18" y1="45" x2="102" y2="57" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0EA5E9" />
        </linearGradient>
        <linearGradient id="handleGradient" x1="45" y1="30" x2="75" y2="45" gradientUnits="userSpaceOnUse">
          <stop stopColor="#64748B" />
          <stop offset="1" stopColor="#475569" />
        </linearGradient>
        <radialGradient id="toolShadow" cx="60" cy="105" rx="38" ry="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" stopOpacity="0.3" />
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
  "CRMを導入したものの、形骸化してしまっている",
  "SFA/CRMが定着せず、利用しているメンバーが限定的",
  "売上向上の為に導入したが、効果が出ない",
  "改修を行いたいがやり方が分からず、止まってしまっている",
  "営業業務や経営業務が忙しく、改修のためのリソースが割けない",
  "蓄積したデータを基にPDCAを回していきたい",
];

const supportFeatures = [
  {
    icon: SupportIcon,
    title: "幅広い知見、バックグラウンドを持つメンバーが対応",
    description: "スタートアップ、大手コンサルティングファーム、Salesforce出身者が在籍",
  },
  {
    icon: IntegrationIcon,
    title: "徹底的な定着化へのコミット体制",
    description: "運用と改修を並行して行う定例支援",
  },
  {
    icon: ToolboxIcon,
    title: "営業のエッセンスを組み合わせた中長期支援",
    description: "キーエンス出身者を交えた現場営業に特化した仕組み作り",
  },
];

const digimanFeatures = [
  {
    icon: DashboardIcon,
    number: "01",
    title: "自社で実践しているベストCRMの提供",
    description: "Salesforceの特徴の1つはカスタマイズ性ですが、逆に自由度が高すぎてしまい、どのように設計すべきなのか決めかねるケースが出てきます。そのため、弊社ではSalesforce出身者の知見と合せ、弊社環境をことこと使いこなし、ベストな活用方法をご提供させて頂きます。",
  },
  {
    icon: IntegrationIcon,
    number: "02",
    title: "定量的管理体制の構築",
    description: "CRM/SFAは溜めたデータを可視化することが求められますが、CRM内だけで留まらせるのが正解ではありません。ツール連携を図り、活動/予実管理、営業数字予実管理など、資産となっているデータの価値を高めるご提案をさせて頂きます。",
  },
  {
    icon: OnboardingIcon,
    number: "03",
    title: "お客様へのオンボーディング",
    description: "全ての改修を外部ベンダーに発注するのは理想的な体制ではなく、いかに自社と外部の最適配置を定めることが重要なポイントです。弊社ではお客様担当者が立ち上がり、自走できる為のオンボーディングも実施させて頂きます。",
  },
];

// ================== Main Component ==================

export default function SalesforcePage() {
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
                    Salesforce導入支援
                  </span>
                </FadeInUp>

                <FadeInUp delay={100}>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--neutral-900)] leading-[1.15] mb-6">
                    初期導入で終わらせない。
                    <br />
                    <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)" }}>
                      現場にフィット
                    </span>
                    する設計
                  </h1>
                </FadeInUp>

                <FadeInUp delay={200}>
                  <p className="text-lg md:text-xl text-[var(--neutral-600)] leading-relaxed mb-8 max-w-xl">
                    営業の仕組みを成果につなげます。ツール導入で終わらせず、貴社にFITしたSFA/CRMの本質的な運用改革を支援致します。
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
                  <CloudIcon className="relative w-72 h-72 md:w-96 md:h-96 drop-shadow-2xl" />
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
                  <DashboardIcon className="relative w-64 h-64 md:w-80 md:h-80" />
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
                    <FadeInUp key={index} delay={100 + index * 80}>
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
                経営層〜現場まで、全社が活用できる仕組みの構築
              </h2>
              <p className="text-[var(--neutral-600)] max-w-2xl mx-auto">
                Salesforce認定パートナーとして、貴社に最適なCRM/SFA運用を実現します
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
                          <rect x="3" y="3" width="7" height="7" />
                          <rect x="14" y="3" width="7" height="7" />
                          <rect x="14" y="14" width="7" height="7" />
                          <rect x="3" y="14" width="7" height="7" />
                        </svg>
                      </div>
                      <h3 className="text-2xl font-bold text-[var(--neutral-900)]">「トップセールスの集合知」CRM/SFA構築</h3>
                    </div>
                    <p className="text-[var(--neutral-600)] leading-relaxed mb-4">
                      SFA/CRMのツール導入における最も重要なポイントはいかに自社にフィットしているかどうかです。自社の製品や社内体制、営業手法によって、活用方法は千差万別です。
                    </p>
                    <p className="text-[var(--neutral-600)] leading-relaxed">
                      弊社ではお客様のビジネスを正確に把握した上で、現場〜経営まで無駄の無い、使いやすい仕組みを構築することともに、キーエンスをはじめ様々なバックグラウンドを持つ弊社メンバーの知見やエッセンスをお届けさせて頂きます。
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
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M23 21v-2a4 4 0 0 0-3-3.87m-4-12a4 4 0 0 1 0 7.75" />
                        </svg>
                      </div>
                      <h3 className="text-2xl font-bold text-[var(--neutral-900)]">伴奏運用サポート支援</h3>
                    </div>
                    <p className="text-[var(--neutral-600)] leading-relaxed mb-4">
                      構築、運用を自社にフィットさせるためには、利用していく上での目的を綿密に設計することが重要となります。
                    </p>
                    <p className="text-[var(--neutral-600)] leading-relaxed">
                      定例ミーティングを設けることで、目線がズレることなく、効率よく改修〜運用できるスタイルを共創して構築させて頂きます。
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
                  <div className={`grid lg:grid-cols-2 gap-12 items-center`}>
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
                Salesforceを
                <br />
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)" }}>
                  最大限活用
                </span>
                しませんか？
              </h2>
              <p className="text-lg text-[var(--neutral-600)] mb-10 max-w-2xl mx-auto">
                Salesforce認定パートナーとして、導入から運用定着まで
                一貫してサポートします。まずはお気軽にご相談ください。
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
