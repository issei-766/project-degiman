"use client";

import { Header, Footer } from "@/components/layout";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// ================== 3D Icons ==================

function AIBrainIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="108" rx="35" ry="6" fill="url(#brainShadow)" />

      {/* Brain outline */}
      <g transform="translate(20, 15)">
        {/* Left hemisphere */}
        <path
          d="M40 10 Q15 15, 10 40 Q5 55, 15 65 Q8 75, 20 80 Q25 90, 40 85"
          fill="url(#brainLeft)"
          stroke="#10B981"
          strokeWidth="2"
        />

        {/* Right hemisphere */}
        <path
          d="M40 10 Q65 15, 70 40 Q75 55, 65 65 Q72 75, 60 80 Q55 90, 40 85"
          fill="url(#brainRight)"
          stroke="#059669"
          strokeWidth="2"
        />

        {/* Neural connections */}
        <g stroke="#34D399" strokeWidth="1.5" opacity="0.7">
          <line x1="25" y1="35" x2="35" y2="45" />
          <line x1="35" y1="45" x2="30" y2="60" />
          <line x1="30" y1="60" x2="40" y2="70" />
          <line x1="45" y1="45" x2="55" y2="35" />
          <line x1="55" y1="35" x2="50" y2="55" />
          <line x1="50" y1="55" x2="40" y2="70" />
        </g>

        {/* Neural nodes */}
        <g fill="#10B981">
          <circle cx="25" cy="35" r="4" />
          <circle cx="35" cy="45" r="3" />
          <circle cx="30" cy="60" r="4" />
          <circle cx="40" cy="70" r="5" fill="url(#nodeCenter)" />
          <circle cx="55" cy="35" r="4" />
          <circle cx="45" cy="45" r="3" />
          <circle cx="50" cy="55" r="4" />
        </g>

        {/* AI circuit patterns */}
        <g stroke="#6EE7B7" strokeWidth="1" opacity="0.5">
          <path d="M20 45 L15 45 L15 55 L20 55" fill="none" />
          <path d="M60 45 L65 45 L65 55 L60 55" fill="none" />
        </g>
      </g>

      {/* Glowing particles */}
      <g fill="#34D399">
        <circle cx="25" cy="35" r="2" opacity="0.8">
          <animate attributeName="opacity" values="0.8;0.3;0.8" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="95" cy="45" r="2" opacity="0.6">
          <animate attributeName="opacity" values="0.6;0.2;0.6" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="30" cy="80" r="2" opacity="0.7">
          <animate attributeName="opacity" values="0.7;0.2;0.7" dur="1.8s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* Electric sparks */}
      <g stroke="#10B981" strokeWidth="2" strokeLinecap="round">
        <path d="M15 55 L10 58 L15 61" fill="none" opacity="0.6" />
        <path d="M105 55 L110 58 L105 61" fill="none" opacity="0.6" />
      </g>

      <defs>
        <linearGradient id="brainLeft" x1="5" y1="10" x2="40" y2="85" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6EE7B7" />
          <stop offset="1" stopColor="#10B981" />
        </linearGradient>
        <linearGradient id="brainRight" x1="40" y1="10" x2="75" y2="85" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <radialGradient id="nodeCenter" cx="40" cy="70" r="5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6EE7B7" />
          <stop offset="1" stopColor="#10B981" />
        </radialGradient>
        <radialGradient id="brainShadow" cx="60" cy="108" rx="35" ry="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" stopOpacity="0.3" />
          <stop offset="1" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function WorkflowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="38" ry="6" fill="url(#workflowShadow)" />

      {/* Flow lines */}
      <g stroke="url(#flowGradient)" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M30 35 L50 35 L50 55 L70 55 L70 35 L90 35" />
        <path d="M30 75 L50 75 L50 55" strokeDasharray="5 3" opacity="0.6" />
        <path d="M90 75 L70 75 L70 55" strokeDasharray="5 3" opacity="0.6" />
      </g>

      {/* Nodes */}
      {/* Input node */}
      <g transform="translate(15, 25)">
        <rect x="0" y="0" width="30" height="20" rx="4" fill="url(#nodeGrad1)" />
        <rect x="4" y="5" width="22" height="10" rx="2" fill="#064E3B" opacity="0.3" />
        <rect x="6" y="7" width="8" height="2" rx="1" fill="#6EE7B7" />
        <rect x="6" y="11" width="12" height="2" rx="1" fill="#6EE7B7" opacity="0.6" />
      </g>

      {/* AI Process node */}
      <g transform="translate(45, 45)">
        <rect x="0" y="0" width="30" height="20" rx="4" fill="url(#nodeGrad2)" />
        <circle cx="15" cy="10" r="6" fill="#064E3B" opacity="0.3" />
        <path d="M12 10 L15 13 L18 7" stroke="#6EE7B7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Output node */}
      <g transform="translate(75, 25)">
        <rect x="0" y="0" width="30" height="20" rx="4" fill="url(#nodeGrad3)" />
        <path d="M10 10 L15 6 L20 10 L15 14 Z" fill="#6EE7B7" />
      </g>

      {/* Secondary nodes */}
      <g transform="translate(15, 65)">
        <rect x="0" y="0" width="30" height="20" rx="4" fill="url(#nodeGrad1)" opacity="0.7" />
        <rect x="6" y="7" width="10" height="2" rx="1" fill="#6EE7B7" />
        <rect x="6" y="11" width="6" height="2" rx="1" fill="#6EE7B7" opacity="0.6" />
      </g>

      <g transform="translate(75, 65)">
        <rect x="0" y="0" width="30" height="20" rx="4" fill="url(#nodeGrad3)" opacity="0.7" />
        <circle cx="15" cy="10" r="4" fill="#6EE7B7" opacity="0.5" />
      </g>

      {/* Arrows */}
      <g fill="#10B981">
        <path d="M48 35 L52 32 L52 38 Z" />
        <path d="M68 55 L72 52 L72 58 Z" transform="rotate(90 70 55)" />
        <path d="M88 35 L92 32 L92 38 Z" />
      </g>

      {/* Sparkles */}
      <circle cx="60" cy="30" r="2" fill="#34D399" />
      <circle cx="100" cy="55" r="2" fill="#6EE7B7" />
      <path d="M20 55 L22 60 L20 65 L18 60 Z" fill="#10B981" />

      <defs>
        <linearGradient id="flowGradient" x1="30" y1="35" x2="90" y2="75" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6EE7B7" />
          <stop offset="1" stopColor="#10B981" />
        </linearGradient>
        <linearGradient id="nodeGrad1" x1="0" y1="0" x2="30" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="nodeGrad2" x1="0" y1="0" x2="30" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#10B981" />
        </linearGradient>
        <linearGradient id="nodeGrad3" x1="0" y1="0" x2="30" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6EE7B7" />
          <stop offset="1" stopColor="#34D399" />
        </linearGradient>
        <radialGradient id="workflowShadow" cx="60" cy="105" rx="38" ry="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" stopOpacity="0.25" />
          <stop offset="1" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function RoadmapIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="35" ry="6" fill="url(#roadmapShadow)" />

      {/* Map background */}
      <rect x="20" y="20" width="80" height="70" rx="8" fill="url(#mapBg)" />

      {/* Grid pattern */}
      <g stroke="#064E3B" strokeWidth="0.5" opacity="0.3">
        <line x1="20" y1="35" x2="100" y2="35" />
        <line x1="20" y1="50" x2="100" y2="50" />
        <line x1="20" y1="65" x2="100" y2="65" />
        <line x1="40" y1="20" x2="40" y2="90" />
        <line x1="60" y1="20" x2="60" y2="90" />
        <line x1="80" y1="20" x2="80" y2="90" />
      </g>

      {/* Route path */}
      <path
        d="M30 75 Q45 60, 50 55 Q55 50, 60 55 Q70 65, 75 45 Q80 30, 90 35"
        stroke="url(#routeGradient)"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Waypoints */}
      <g>
        <circle cx="30" cy="75" r="6" fill="#10B981" />
        <circle cx="30" cy="75" r="3" fill="white" />

        <circle cx="50" cy="55" r="5" fill="#34D399" />
        <circle cx="50" cy="55" r="2.5" fill="white" />

        <circle cx="75" cy="45" r="5" fill="#34D399" />
        <circle cx="75" cy="45" r="2.5" fill="white" />

        <circle cx="90" cy="35" r="7" fill="url(#destGradient)" />
        <path d="M87 35 L90 38 L93 32" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Flag at destination */}
      <g transform="translate(88, 22)">
        <line x1="2" y1="0" x2="2" y2="15" stroke="#059669" strokeWidth="2" />
        <path d="M2 0 L12 4 L2 8 Z" fill="#10B981" />
      </g>

      {/* Compass indicator */}
      <g transform="translate(25, 25)">
        <circle cx="0" cy="0" r="8" fill="white" stroke="#10B981" strokeWidth="1.5" />
        <path d="M0 -5 L2 2 L0 0 L-2 2 Z" fill="#10B981" />
        <path d="M0 5 L2 -2 L0 0 L-2 -2 Z" fill="#6EE7B7" />
      </g>

      {/* Highlight */}
      <path d="M25 23 Q50 18, 95 22" stroke="white" strokeWidth="1.5" opacity="0.3" strokeLinecap="round" fill="none" />

      <defs>
        <linearGradient id="mapBg" x1="20" y1="20" x2="100" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0F172A" />
          <stop offset="1" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id="routeGradient" x1="30" y1="75" x2="90" y2="35" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" />
          <stop offset="1" stopColor="#6EE7B7" />
        </linearGradient>
        <linearGradient id="destGradient" x1="83" y1="28" x2="97" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#10B981" />
        </linearGradient>
        <radialGradient id="roadmapShadow" cx="60" cy="105" rx="35" ry="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" stopOpacity="0.25" />
          <stop offset="1" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function AutomationIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="35" ry="6" fill="url(#autoShadow)" />

      {/* Rotating gears */}
      <g transform="translate(35, 30)">
        {/* Large gear */}
        <g>
          <circle cx="25" cy="25" r="22" fill="url(#gearLarge)" />
          <circle cx="25" cy="25" r="12" fill="#064E3B" />
          <circle cx="25" cy="25" r="6" fill="url(#gearCenter)" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <rect
              key={i}
              x="22"
              y="0"
              width="6"
              height="10"
              rx="2"
              fill="url(#gearLarge)"
              transform={`rotate(${angle}, 25, 25)`}
            />
          ))}
        </g>
      </g>

      <g transform="translate(62, 55)">
        {/* Small gear */}
        <g>
          <circle cx="15" cy="15" r="14" fill="url(#gearSmall)" />
          <circle cx="15" cy="15" r="7" fill="#064E3B" />
          <circle cx="15" cy="15" r="3" fill="url(#gearCenterSm)" />
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <rect
              key={i}
              x="13"
              y="0"
              width="4"
              height="6"
              rx="1"
              fill="url(#gearSmall)"
              transform={`rotate(${angle}, 15, 15)`}
            />
          ))}
        </g>
      </g>

      {/* Lightning bolt - automation symbol */}
      <g transform="translate(25, 50)">
        <path d="M12 0 L6 12 L10 12 L8 22 L16 8 L12 8 L16 0 Z" fill="url(#boltGradient)" />
      </g>

      {/* Loop arrows */}
      <g stroke="#34D399" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M85 40 Q95 50, 85 60" />
        <path d="M88 38 L85 40 L88 42" />
        <path d="M88 58 L85 60 L88 62" />
      </g>

      {/* Data dots flowing */}
      <g fill="#6EE7B7">
        <circle cx="20" cy="35" r="2" opacity="0.8" />
        <circle cx="95" cy="50" r="2" opacity="0.6" />
        <circle cx="50" cy="85" r="2" opacity="0.7" />
      </g>

      {/* Motion lines */}
      <g stroke="#10B981" strokeWidth="1" opacity="0.5">
        <path d="M30 70 Q25 75, 30 80" fill="none" />
        <path d="M90 30 Q95 35, 90 40" fill="none" />
      </g>

      <defs>
        <linearGradient id="gearLarge" x1="3" y1="3" x2="47" y2="47" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="gearSmall" x1="1" y1="1" x2="29" y2="29" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#10B981" />
        </linearGradient>
        <radialGradient id="gearCenter" cx="25" cy="25" r="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6EE7B7" />
          <stop offset="1" stopColor="#34D399" />
        </radialGradient>
        <radialGradient id="gearCenterSm" cx="15" cy="15" r="3" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6EE7B7" />
          <stop offset="1" stopColor="#34D399" />
        </radialGradient>
        <linearGradient id="boltGradient" x1="8" y1="0" x2="16" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FCD34D" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
        <radialGradient id="autoShadow" cx="60" cy="105" rx="35" ry="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" stopOpacity="0.25" />
          <stop offset="1" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function KnowledgeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="35" ry="6" fill="url(#knowShadow)" />

      {/* Book stack */}
      <g transform="translate(25, 35)">
        {/* Bottom book */}
        <rect x="0" y="50" width="70" height="12" rx="2" fill="#059669" />
        <rect x="2" y="52" width="4" height="8" rx="1" fill="#064E3B" />

        {/* Middle book */}
        <rect x="5" y="38" width="60" height="12" rx="2" fill="#10B981" />
        <rect x="7" y="40" width="4" height="8" rx="1" fill="#064E3B" />

        {/* Top book - open */}
        <path d="M10 38 L10 20 Q35 15, 35 20 L35 38" fill="url(#bookLeft)" />
        <path d="M35 38 L35 20 Q60 15, 60 20 L60 38" fill="url(#bookRight)" />

        {/* Pages */}
        <g fill="#E2E8F0" opacity="0.8">
          <rect x="14" y="24" width="16" height="2" rx="1" />
          <rect x="14" y="28" width="12" height="2" rx="1" />
          <rect x="14" y="32" width="14" height="2" rx="1" />
          <rect x="40" y="24" width="14" height="2" rx="1" />
          <rect x="40" y="28" width="16" height="2" rx="1" />
          <rect x="40" y="32" width="10" height="2" rx="1" />
        </g>

        {/* Bookmark */}
        <path d="M55 15 L55 28 L58 25 L61 28 L61 15" fill="#F59E0B" />
      </g>

      {/* Light bulb / idea */}
      <g transform="translate(70, 20)">
        <circle cx="15" cy="15" r="12" fill="url(#ideaGlow)" />
        <path d="M12 20 Q12 12, 15 10 Q18 12, 18 20" fill="#FEF3C7" />
        <rect x="11" y="20" width="8" height="3" rx="1" fill="#F59E0B" />
        <rect x="12" y="23" width="6" height="2" rx="1" fill="#D97706" />
      </g>

      {/* Knowledge sparkles */}
      <g fill="#6EE7B7">
        <circle cx="30" cy="30" r="2" />
        <circle cx="90" cy="50" r="2" />
        <path d="M20 60 L22 65 L20 70 L18 65 Z" />
      </g>

      {/* Connecting dots - knowledge network */}
      <g stroke="#34D399" strokeWidth="1" strokeDasharray="3 2" opacity="0.5">
        <line x1="75" y1="35" x2="60" y2="50" />
        <line x1="85" y1="35" x2="95" y2="55" />
      </g>

      <defs>
        <linearGradient id="bookLeft" x1="10" y1="15" x2="35" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#10B981" />
        </linearGradient>
        <linearGradient id="bookRight" x1="35" y1="15" x2="60" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6EE7B7" />
          <stop offset="1" stopColor="#34D399" />
        </linearGradient>
        <radialGradient id="ideaGlow" cx="15" cy="15" r="12" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEF3C7" />
          <stop offset="1" stopColor="#FDE68A" />
        </radialGradient>
        <radialGradient id="knowShadow" cx="60" cy="105" rx="35" ry="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" stopOpacity="0.25" />
          <stop offset="1" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function HandshakeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Shadow */}
      <ellipse cx="60" cy="100" rx="40" ry="6" fill="url(#handShadow)" />

      {/* Left arm */}
      <path
        d="M15 50 Q20 45, 35 50 L50 60"
        stroke="url(#armLeft)"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />

      {/* Right arm */}
      <path
        d="M105 50 Q100 45, 85 50 L70 60"
        stroke="url(#armRight)"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />

      {/* Handshake */}
      <g transform="translate(40, 50)">
        {/* Left hand */}
        <path
          d="M0 15 Q5 10, 15 12 L25 18 Q30 20, 28 25 Q26 30, 20 28 L10 22 Q5 20, 5 25 Q5 30, 10 30 L22 32"
          fill="url(#handGrad1)"
          stroke="#059669"
          strokeWidth="1"
        />

        {/* Right hand */}
        <path
          d="M40 15 Q35 10, 25 12 L15 18 Q10 20, 12 25 Q14 30, 20 28 L30 22 Q35 20, 35 25 Q35 30, 30 30 L18 32"
          fill="url(#handGrad2)"
          stroke="#047857"
          strokeWidth="1"
        />

        {/* Clasp highlight */}
        <ellipse cx="20" cy="22" rx="8" ry="5" fill="url(#claspGlow)" opacity="0.4" />
      </g>

      {/* Partnership sparkles */}
      <g>
        <circle cx="60" cy="35" r="3" fill="#6EE7B7" />
        <circle cx="45" cy="42" r="2" fill="#34D399" />
        <circle cx="75" cy="42" r="2" fill="#34D399" />
        <path d="M60 28 L62 33 L60 38 L58 33 Z" fill="#FCD34D" />
      </g>

      {/* Trust circles */}
      <circle cx="60" cy="65" r="20" stroke="#10B981" strokeWidth="1" opacity="0.3" fill="none" />
      <circle cx="60" cy="65" r="28" stroke="#10B981" strokeWidth="1" opacity="0.15" fill="none" />

      <defs>
        <linearGradient id="armLeft" x1="15" y1="45" x2="50" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="armRight" x1="105" y1="45" x2="70" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="handGrad1" x1="0" y1="10" x2="30" y2="35" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6EE7B7" />
          <stop offset="1" stopColor="#34D399" />
        </linearGradient>
        <linearGradient id="handGrad2" x1="40" y1="10" x2="10" y2="35" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#10B981" />
        </linearGradient>
        <radialGradient id="claspGlow" cx="20" cy="22" rx="8" ry="5" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="handShadow" cx="60" cy="100" rx="40" ry="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" stopOpacity="0.2" />
          <stop offset="1" stopColor="#10B981" stopOpacity="0" />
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
  "AIを活用したいが、どこから手をつければいいか分からない",
  "AIツールを導入したが、現場で使いこなせていない",
  "営業データは蓄積しているが、活用できていない",
  "競合がAIを活用し始め、差をつけられている",
  "AI導入のROIが見えず、投資判断ができない",
  "社内にAI人材がおらず、外部に丸投げするしかない",
];

const capabilities = [
  {
    icon: RoadmapIcon,
    title: "AI導入戦略設計",
    description: "経営・営業・マーケティングの各層に対し、Salesforce/CRMデータとの統合を見据えた導入計画に基づき、営業プロセスの最大効果点を「可視化」するAI活用ロードマップを策定します。",
  },
  {
    icon: WorkflowIcon,
    title: "AI×Salesforce連携構築支援",
    description: "リードスコアリングや案件確度予測モデルの構築に加え、商談履歴・通話データのAI解析によるナレッジ化、自動レポーティングやアクション提案機能の設計・実装を支援します。",
  },
  {
    icon: AutomationIcon,
    title: "営業オペレーションAI化支援",
    description: "架電・メール・フォーム送信などの自動化フロー設計、テンプレート生成AIや会話アシスタントの導入、さらにAIを活用した営業トレーニング・フィードバック体制の設計までを支援し、オペレーションを最適化します。",
  },
  {
    icon: KnowledgeIcon,
    title: "現場定着・ナレッジ内製化支援",
    description: "社内教育・運用マニュアル・プロンプト設計の支援を通じて、PoCから全社導入へのスケールを実現し、「人×AI」で継続的に成果を出す運用文化の構築をサポートします。",
  },
];

const digimanFeatures = [
  {
    icon: HandshakeIcon,
    number: "01",
    title: "AI×現場実装力",
    description: "戦略を練るコンサルティングと、現場で成果を出すハンズオン支援の両輪でサポート。データ基盤構築から運用文化の定着まで一貫してコミットし、成果創出が続くAI運用を実現します。",
  },
  {
    icon: WorkflowIcon,
    number: "02",
    title: "Salesforce構築ノウハウ",
    description: "SalesforceやCRMデータ基盤を徹底的に整備。AIが迅速かつ正確に学習し、質の高い提案を生み出せるよう、データ構造からシステム連携まで最適な環境を設計・構築します。",
  },
  {
    icon: AIBrainIcon,
    number: "03",
    title: "プロダクト開発知見",
    description: "常にAI開発の最前線に立ち、実証済みの最新技術を即座にソリューションへ反映。市場の進化に合わせた機能拡張と、最も効果的な活用方法をお客様へ提供します。",
  },
  {
    icon: RoadmapIcon,
    number: "04",
    title: "ソリューションセールス実績",
    description: "業界を横断したBtoB営業支援で培った実践的な成功パターンを保有。この確かな知見をAIの学習モデルと設計に組み込み、組織に成果を直結させる「勝てる営業AI」を提供します。",
  },
];

// ================== Main Component ==================

export default function SalesAIPage() {
  return (
    <>
      <Header />
      <main className="pt-[72px] overflow-hidden">
        {/* ========== Hero Section ========== */}
        <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-[#ECFDF5] via-white to-[#D1FAE5]">
          {/* Background decorations */}
          <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#6EE7B7]/20 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#10B981]/10 to-transparent rounded-full blur-3xl" />

          <div className="container relative z-10 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left content */}
              <div>
                <FadeInUp>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#10B981]/10 text-[#059669] text-sm font-medium mb-6">
                    <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                    AI営業支援
                  </span>
                </FadeInUp>

                <FadeInUp delay={100}>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--neutral-900)] leading-[1.15] mb-6">
                    生成AIを営業現場に実装し、
                    <br />
                    <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #10B981 0%, #34D399 100%)" }}>
                      営業×AI
                    </span>
                    が共創する
                    <br />
                    新しいスタンダード
                  </h1>
                </FadeInUp>

                <FadeInUp delay={200}>
                  <p className="text-lg md:text-xl text-[var(--neutral-600)] leading-relaxed mb-8 max-w-xl">
                    AIとSalesforceの経験知を統合し、「現場が本当に使いこなせるSalesAI」の企画・実装から、成果を生む内製化支援までを一気通貫で提供します。
                  </p>
                </FadeInUp>

                <FadeInUp delay={300}>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-white transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#10B981]/25"
                      style={{ backgroundImage: "linear-gradient(135deg, #10B981 0%, #059669 100%)" }}
                    >
                      資料をダウンロード
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                      </svg>
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-[#10B981] border-2 border-[#10B981] bg-white hover:bg-[#10B981] hover:text-white transition-all"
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
                  <div className="absolute inset-0 bg-gradient-to-br from-[#10B981]/20 to-[#34D399]/10 rounded-full blur-3xl scale-110" />
                  <AIBrainIcon className="relative w-72 h-72 md:w-96 md:h-96 drop-shadow-2xl" />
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
                  <WorkflowIcon className="relative w-64 h-64 md:w-80 md:h-80" />
                </div>
              </FadeInUp>

              {/* Content */}
              <div className="order-1 lg:order-2">
                <FadeInUp>
                  <span className="text-sm font-medium text-[#10B981] tracking-widest uppercase mb-4 block">Pain Points</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)] mb-8">
                    こんなお悩みは
                    <br />
                    ありませんか？
                  </h2>
                </FadeInUp>

                <div className="space-y-4">
                  {painPoints.map((point, index) => (
                    <FadeInUp key={index} delay={100 + index * 80}>
                      <div className="flex items-start gap-4 p-4 rounded-2xl bg-[var(--neutral-50)] hover:bg-[#ECFDF5] transition-colors group">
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

        {/* ========== Capabilities Section ========== */}
        <section className="py-24 md:py-32 bg-gradient-to-b from-[#ECFDF5] to-white relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#10B981]/5 to-transparent rounded-full blur-3xl" />

          <div className="container relative z-10">
            <FadeInUp className="text-center mb-16">
              <span className="text-sm font-medium text-[#10B981] tracking-widest uppercase mb-4 block">What We Do</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)] mb-4">
                DigiManにできること
              </h2>
              <p className="text-[var(--neutral-600)] max-w-2xl mx-auto">
                AIとSalesforceの専門知識を組み合わせ、貴社の営業組織にAIを実装します
              </p>
            </FadeInUp>

            <div className="grid md:grid-cols-2 gap-8">
              {capabilities.map((capability, index) => (
                <FadeInUp key={index} delay={index * 100}>
                  <div className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-[var(--neutral-100)] hover:border-[#10B981]/20">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#10B981]/5 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div className="relative flex gap-6">
                      <capability.icon className="w-20 h-20 flex-shrink-0" />
                      <div>
                        <h3 className="text-xl font-bold text-[var(--neutral-900)] mb-3">{capability.title}</h3>
                        <p className="text-[var(--neutral-600)] leading-relaxed">{capability.description}</p>
                      </div>
                    </div>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>
        </section>

        {/* ========== Features Section ========== */}
        <section className="py-24 md:py-32 bg-[#064E3B] text-white relative overflow-hidden">
          {/* Background decorations */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#10B981]/20 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#6EE7B7]/10 to-transparent rounded-full blur-3xl" />

          <div className="container relative z-10">
            <FadeInUp className="text-center mb-20">
              <span className="text-sm font-medium text-[#6EE7B7] tracking-widest uppercase mb-4 block">Features</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #34D399 0%, #6EE7B7 100%)" }}>
                  DigiMan
                </span>
                の特徴
              </h2>
            </FadeInUp>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {digimanFeatures.map((feature, index) => (
                <FadeInUp key={index} delay={index * 100}>
                  <div className="relative bg-[#065F46]/50 backdrop-blur-sm rounded-3xl p-8 border border-[#10B981]/20 hover:border-[#10B981]/40 transition-all duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#10B981]/20 to-transparent rounded-full blur-2xl opacity-50" />

                    <div className="relative">
                      {/* Icon and Number */}
                      <div className="flex items-start gap-4 mb-6">
                        <feature.icon className="w-16 h-16 flex-shrink-0" />
                        <span className="text-5xl font-bold text-[#10B981]/30">{feature.number}</span>
                      </div>

                      {/* Content */}
                      <h3 className="text-xl md:text-2xl font-bold mb-4 leading-tight">{feature.title}</h3>
                      <p className="text-[#A7F3D0] leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>
        </section>

        {/* ========== CTA Section ========== */}
        <section className="py-24 md:py-32 bg-gradient-to-br from-[#ECFDF5] via-white to-[#D1FAE5] relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-[#10B981]/10 to-[#6EE7B7]/5 rounded-full blur-3xl" />

          <div className="container relative z-10">
            <FadeInUp className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--neutral-900)] mb-6">
                営業組織に
                <br />
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #10B981 0%, #34D399 100%)" }}>
                  AIを実装
                </span>
                しませんか？
              </h2>
              <p className="text-lg text-[var(--neutral-600)] mb-10 max-w-2xl mx-auto">
                AIの導入から定着まで、営業現場を知り尽くしたプロが
                伴走支援します。まずはお気軽にご相談ください。
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-10 py-5 rounded-full font-medium text-white text-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-[#10B981]/25"
                  style={{ backgroundImage: "linear-gradient(135deg, #10B981 0%, #059669 100%)" }}
                >
                  無料で相談する
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-10 py-5 rounded-full font-medium text-[var(--neutral-700)] text-lg border-2 border-[var(--neutral-200)] bg-white hover:border-[#10B981] hover:text-[#10B981] transition-all"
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
                className="group relative bg-gradient-to-br from-[#064E3B] to-[#065F46] rounded-3xl overflow-hidden h-56 flex flex-col justify-end p-8 transition-all hover:scale-[1.02] hover:shadow-2xl"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#10B981]/20 to-transparent rounded-full blur-2xl" />
                <div className="relative z-10">
                  <p className="text-sm text-[#6EE7B7] mb-2 tracking-widest uppercase">Company</p>
                  <h3 className="text-2xl font-bold text-white">会社案内</h3>
                </div>
                <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-[#10B981] flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>

              <Link
                href="/service"
                className="group relative bg-gradient-to-br from-[#10B981] to-[#059669] rounded-3xl overflow-hidden h-56 flex flex-col justify-end p-8 transition-all hover:scale-[1.02] hover:shadow-2xl"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-white/20 to-transparent rounded-full blur-2xl" />
                <div className="relative z-10">
                  <p className="text-sm text-[#D1FAE5] mb-2 tracking-widest uppercase">Service</p>
                  <h3 className="text-2xl font-bold text-white">事業内容</h3>
                </div>
                <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#10B981] group-hover:scale-110 transition-transform">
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
