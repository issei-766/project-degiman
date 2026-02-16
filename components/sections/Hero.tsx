"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Animated Hero Illustration
function HeroIllustration() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="relative w-full aspect-square max-w-xl xl:max-w-2xl">
      {/* Glow effects */}
      <div
        className="absolute inset-0 rounded-full blur-3xl transition-opacity duration-1000"
        style={{
          background: "radial-gradient(circle, rgba(14,165,233,0.15) 0%, rgba(139,92,246,0.1) 50%, transparent 70%)",
          opacity: isLoaded ? 1 : 0,
        }}
      />

      <svg
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        style={{
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? "scale(1)" : "scale(0.9)",
          transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
        }}
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="heroMainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id="heroPurpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id="heroGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <linearGradient id="heroOrangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id="heroCenterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>

          {/* Filters */}
          <filter id="heroShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#0EA5E9" floodOpacity="0.3" />
          </filter>
          <filter id="heroPurpleShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#8B5CF6" floodOpacity="0.3" />
          </filter>
          <filter id="heroGreenShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#10B981" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* Background circles */}
        <circle cx="250" cy="250" r="200" fill="url(#heroCenterGrad)" opacity="0.05" />
        <circle cx="250" cy="250" r="150" fill="url(#heroCenterGrad)" opacity="0.05" />
        <circle cx="250" cy="250" r="100" fill="url(#heroCenterGrad)" opacity="0.05" />

        {/* Orbit rings */}
        <circle cx="250" cy="250" r="180" stroke="url(#heroMainGrad)" strokeWidth="1" fill="none" opacity="0.2" strokeDasharray="8 4">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 250 250"
            to="360 250 250"
            dur="60s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="250" cy="250" r="140" stroke="url(#heroPurpleGrad)" strokeWidth="1" fill="none" opacity="0.2" strokeDasharray="6 6">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="360 250 250"
            to="0 250 250"
            dur="45s"
            repeatCount="indefinite"
          />
        </circle>

        {/* Central Hub - DigiMan Logo */}
        <g filter="url(#heroShadow)">
          <circle cx="250" cy="250" r="60" fill="url(#heroMainGrad)" />
          <circle cx="250" cy="250" r="50" fill="white" opacity="0.1" />
          <circle cx="250" cy="250" r="40" fill="white" opacity="0.1" />
          {/* D letter */}
          <text x="250" y="258" textAnchor="middle" fill="white" fontSize="42" fontWeight="bold" fontFamily="system-ui">D</text>
          {/* SALES label */}
          <text x="250" y="278" textAnchor="middle" fill="white" fontSize="10" fontWeight="600" fontFamily="system-ui" letterSpacing="2">SALES</text>
        </g>

        {/* Orbiting Service Icons */}

        {/* Top - Rocket (Sales Outsourcing) */}
        <g filter="url(#heroShadow)">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 250 250"
            to="360 250 250"
            dur="30s"
            repeatCount="indefinite"
          />
          <g transform="translate(250, 70)">
            <circle cx="0" cy="0" r="35" fill="url(#heroMainGrad)" />
            {/* Rocket shape */}
            <path d="M0 -15L-8 10L0 5L8 10L0 -15Z" fill="white" />
            <circle cx="0" cy="-2" r="4" fill="#BAE6FD" />
            {/* Flame */}
            <path d="M-4 10L0 18L4 10" fill="#F97316" opacity="0.8">
              <animate attributeName="opacity" values="0.8;0.4;0.8" dur="0.5s" repeatCount="indefinite" />
            </path>
          </g>
        </g>

        {/* Right - Chart (Sales Consulting) */}
        <g filter="url(#heroPurpleShadow)">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="90 250 250"
            to="450 250 250"
            dur="30s"
            repeatCount="indefinite"
          />
          <g transform="translate(250, 70)">
            <circle cx="0" cy="0" r="35" fill="url(#heroPurpleGrad)" />
            {/* Bar chart */}
            <rect x="-12" y="-2" width="6" height="14" rx="1" fill="white" />
            <rect x="-3" y="-8" width="6" height="20" rx="1" fill="white" />
            <rect x="6" y="-14" width="6" height="26" rx="1" fill="white" />
          </g>
        </g>

        {/* Bottom - Cloud (Salesforce) */}
        <g filter="url(#heroShadow)">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="180 250 250"
            to="540 250 250"
            dur="30s"
            repeatCount="indefinite"
          />
          <g transform="translate(250, 70)">
            <circle cx="0" cy="0" r="35" fill="url(#heroMainGrad)" />
            {/* Cloud shape */}
            <path d="M-12 5C-16 5 -18 2 -18 -1C-18 -4 -16 -7 -12 -7C-11.7 -10 -9 -13 -5 -13C-2 -13 0 -11 1 -9C2 -12 5 -14 9 -14C14 -14 18 -11 18 -7C18.5 -7 20 -7 20 -7C23 -7 25 -4 25 -1C25 2 23 5 20 5H-12Z" fill="white" transform="translate(-3, 2)" />
          </g>
        </g>

        {/* Left - Brain (Sales AI) */}
        <g filter="url(#heroGreenShadow)">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="270 250 250"
            to="630 250 250"
            dur="30s"
            repeatCount="indefinite"
          />
          <g transform="translate(250, 70)">
            <circle cx="0" cy="0" r="35" fill="url(#heroGreenGrad)" />
            {/* Brain/AI icon */}
            <ellipse cx="0" cy="0" rx="16" ry="14" fill="white" opacity="0.3" />
            <circle cx="-6" cy="-4" r="4" fill="white" />
            <circle cx="6" cy="-4" r="4" fill="white" />
            <circle cx="0" cy="6" r="3" fill="white" />
            <line x1="-6" y1="-4" x2="0" y2="6" stroke="white" strokeWidth="2" />
            <line x1="6" y1="-4" x2="0" y2="6" stroke="white" strokeWidth="2" />
            <line x1="-6" y1="-4" x2="6" y2="-4" stroke="white" strokeWidth="2" />
          </g>
        </g>

        {/* Floating decorative elements */}
        <g opacity="0.6">
          {/* Small dots */}
          <circle cx="150" cy="120" r="4" fill="#0EA5E9">
            <animate attributeName="cy" values="120;115;120" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="350" cy="100" r="3" fill="#8B5CF6">
            <animate attributeName="cy" values="100;105;100" dur="2.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="380" cy="320" r="5" fill="#10B981">
            <animate attributeName="cy" values="320;315;320" dur="4s" repeatCount="indefinite" />
          </circle>
          <circle cx="120" cy="350" r="4" fill="#0EA5E9">
            <animate attributeName="cy" values="350;355;350" dur="3.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="320" cy="420" r="3" fill="#8B5CF6">
            <animate attributeName="cy" values="420;415;420" dur="2.8s" repeatCount="indefinite" />
          </circle>
          <circle cx="180" cy="400" r="4" fill="#10B981">
            <animate attributeName="cy" values="400;405;400" dur="3.2s" repeatCount="indefinite" />
          </circle>

          {/* Larger floating shapes */}
          <rect x="100" cy="200" width="12" height="12" rx="3" fill="#0EA5E9" opacity="0.3" transform="rotate(45 106 206)">
            <animate attributeName="y" values="200;195;200" dur="4s" repeatCount="indefinite" />
          </rect>
          <rect x="400" cy="250" width="10" height="10" rx="2" fill="#8B5CF6" opacity="0.3" transform="rotate(30 405 255)">
            <animate attributeName="y" values="250;255;250" dur="3.5s" repeatCount="indefinite" />
          </rect>

          {/* Sales-related floating icons */}
          {/* Phone icon */}
          <g transform="translate(90, 280)" opacity="0.8">
            <animate attributeName="transform" type="translate" values="90,280;90,275;90,280" dur="3.5s" repeatCount="indefinite" />
            <rect x="0" y="0" width="16" height="16" rx="3" fill="#0EA5E9" opacity="0.2" />
            <path d="M4 3h2l1 3-1.5 1a7 7 0 003.5 3.5l1-1.5 3 1v2a1 1 0 01-1 1A10 10 0 013 4a1 1 0 011-1z" fill="#0EA5E9" transform="scale(0.8)" />
          </g>
          {/* Handshake icon */}
          <g transform="translate(400, 380)" opacity="0.8">
            <animate attributeName="transform" type="translate" values="400,380;400,385;400,380" dur="4s" repeatCount="indefinite" />
            <circle cx="8" cy="8" r="10" fill="#10B981" opacity="0.2" />
            <path d="M3 8h2l2 2 3-3 2 2h2" stroke="#10B981" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* Yen sign */}
          <g transform="translate(130, 430)" opacity="0.7">
            <animate attributeName="transform" type="translate" values="130,430;130,425;130,430" dur="3.2s" repeatCount="indefinite" />
            <circle cx="8" cy="8" r="8" fill="#F97316" opacity="0.2" />
            <text x="8" y="12" textAnchor="middle" fill="#F97316" fontSize="10" fontWeight="bold">¥</text>
          </g>
        </g>

        {/* Connection lines from center to orbiting icons */}
        <g opacity="0.3">
          <line x1="250" y1="190" x2="250" y2="105" stroke="url(#heroMainGrad)" strokeWidth="2" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" values="0;8" dur="1s" repeatCount="indefinite" />
          </line>
          <line x1="310" y1="250" x2="395" y2="250" stroke="url(#heroPurpleGrad)" strokeWidth="2" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" values="0;8" dur="1s" repeatCount="indefinite" />
          </line>
          <line x1="250" y1="310" x2="250" y2="395" stroke="url(#heroMainGrad)" strokeWidth="2" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" values="0;8" dur="1s" repeatCount="indefinite" />
          </line>
          <line x1="190" y1="250" x2="105" y2="250" stroke="url(#heroGreenGrad)" strokeWidth="2" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" values="0;8" dur="1s" repeatCount="indefinite" />
          </line>
        </g>

        {/* Data flow particles */}
        <g>
          <circle r="3" fill="#0EA5E9">
            <animateMotion dur="3s" repeatCount="indefinite" path="M250,190 L250,105" />
          </circle>
          <circle r="3" fill="#8B5CF6">
            <animateMotion dur="3s" repeatCount="indefinite" path="M310,250 L395,250" />
          </circle>
          <circle r="3" fill="#0EA5E9">
            <animateMotion dur="3s" repeatCount="indefinite" path="M250,310 L250,395" />
          </circle>
          <circle r="3" fill="#10B981">
            <animateMotion dur="3s" repeatCount="indefinite" path="M190,250 L105,250" />
          </circle>
        </g>
      </svg>

      {/* Additional floating elements outside SVG */}
      <div
        className="absolute top-10 right-10 w-3 h-3 bg-blue-400 rounded-full"
        style={{
          animation: "float 3s ease-in-out infinite",
          opacity: isLoaded ? 0.6 : 0,
          transition: "opacity 0.8s ease-out 0.3s",
        }}
      />
      <div
        className="absolute bottom-20 left-5 w-4 h-4 bg-purple-400 rounded-full"
        style={{
          animation: "float 4s ease-in-out infinite 0.5s",
          opacity: isLoaded ? 0.5 : 0,
          transition: "opacity 0.8s ease-out 0.4s",
        }}
      />
      <div
        className="absolute top-1/3 right-0 w-2 h-2 bg-green-400 rounded-full"
        style={{
          animation: "float 3.5s ease-in-out infinite 1s",
          opacity: isLoaded ? 0.6 : 0,
          transition: "opacity 0.8s ease-out 0.5s",
        }}
      />

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative pt-[72px]">
      {/* Hero Main Area */}
      <div className="relative min-h-[calc(100vh-72px)] bg-gradient-to-br from-white via-blue-50/30 to-purple-50/20 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-green-400/10 to-blue-400/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-blue-400/5 to-purple-400/5 rounded-full blur-3xl" />
        </div>

        {/* Content Container */}
        <div className="container relative z-10 min-h-[calc(100vh-72px)] py-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center min-h-[calc(100vh-72px-128px)]">
            {/* Left Content */}
            <div>
              {/* Main Heading */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.1] mb-6">
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 50%, #7DD3FC 100%)",
                  }}
                >
                  Sales Design
                </span>
                <br />
                <span className="text-[var(--neutral-800)]">Company</span>
              </h1>

              {/* Subtitle */}
              <p className="text-lg md:text-xl text-[var(--neutral-600)] mb-10">
                実績で磨かれた営業メソッドで組織の売上げを伸ばします。
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full font-medium text-base text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5"
                  style={{
                    backgroundImage: "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)",
                  }}
                >
                  資料をダウンロード
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full font-medium text-base bg-transparent text-[#0EA5E9] border border-[#0EA5E9] hover:bg-[#0EA5E9]/10 transition-all duration-300 hover:-translate-y-0.5"
                >
                  お問い合わせ
                </Link>
              </div>

              {/* White Paper Banner */}
              <div className="mt-8">
                <Link
                  href="/whitepaper/inside-sales-talk"
                  className="group flex items-center gap-4 bg-gradient-to-r from-[#F0F9FF] to-white border border-[#BAE6FD] rounded-xl p-4 hover:shadow-lg hover:border-[#0EA5E9] transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-[#0EA5E9] to-[#38BDF8] flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                      <line x1="12" y1="19" x2="12" y2="23" />
                      <line x1="8" y1="23" x2="16" y2="23" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#0EA5E9] font-medium mb-1">無料ホワイトペーパー</p>
                    <p className="text-sm md:text-base font-bold text-[var(--neutral-800)] truncate">
                      音声付きで学べるインサイドセールスの教科書
                    </p>
                  </div>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#0EA5E9]/10 flex items-center justify-center group-hover:bg-[#0EA5E9] transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-white transition-colors">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              </div>
            </div>

            {/* Right Illustration */}
            <div className="hidden lg:flex justify-center items-center">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
