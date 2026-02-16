"use client";

import { Header, Footer } from "@/components/layout";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// FadeInUp Animation Component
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

// 3D Icons
function MissionIcon() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="missionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="60" cy="108" rx="30" ry="8" fill="#0EA5E9" opacity="0.15" />
      {/* Flag pole */}
      <rect x="30" y="20" width="6" height="80" rx="3" fill="#64748B" />
      {/* Flag */}
      <path d="M36 20C36 20 50 28 70 20C90 12 90 45 70 50C50 55 36 45 36 45V20Z" fill="url(#missionGrad)" />
      <path d="M36 25C36 25 48 32 65 26C82 20 82 42 65 46C48 50 36 42 36 42V25Z" fill="#38BDF8" opacity="0.5" />
      {/* Star on flag */}
      <path d="M55 32L57 37L62 37L58 40L60 45L55 42L50 45L52 40L48 37L53 37L55 32Z" fill="white" />
    </svg>
  );
}

function VisionIcon() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="visionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="60" cy="105" rx="35" ry="8" fill="#8B5CF6" opacity="0.15" />
      {/* Eye outer */}
      <ellipse cx="60" cy="55" rx="40" ry="30" fill="url(#visionGrad)" />
      {/* Eye white */}
      <ellipse cx="60" cy="55" rx="32" ry="24" fill="white" />
      {/* Iris */}
      <circle cx="60" cy="55" r="18" fill="url(#visionGrad)" />
      {/* Pupil */}
      <circle cx="60" cy="55" r="10" fill="#1E1B4B" />
      {/* Highlight */}
      <circle cx="54" cy="50" r="5" fill="white" opacity="0.8" />
      <circle cx="66" cy="58" r="3" fill="white" opacity="0.5" />
      {/* Sparkles */}
      <path d="M95 35L97 40L102 40L98 43L100 48L95 45L90 48L92 43L88 40L93 40L95 35Z" fill="#8B5CF6" opacity="0.6" />
      <path d="M25 70L27 74L31 74L28 76L29 80L25 78L21 80L22 76L19 74L23 74L25 70Z" fill="#8B5CF6" opacity="0.4" />
    </svg>
  );
}

function ValueIcon1() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="value1Grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="40" cy="72" rx="22" ry="5" fill="#0EA5E9" opacity="0.2" />
      {/* Circular arrows (reproducibility) */}
      <circle cx="40" cy="38" r="24" stroke="url(#value1Grad)" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray="100 30" />
      <path d="M58 20L64 26L58 32" stroke="url(#value1Grad)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Center dot */}
      <circle cx="40" cy="38" r="8" fill="url(#value1Grad)" />
      <circle cx="40" cy="38" r="4" fill="white" />
    </svg>
  );
}

function ValueIcon2() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="value2Grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="40" cy="72" rx="22" ry="5" fill="#10B981" opacity="0.2" />
      {/* Speedometer */}
      <path d="M16 50C16 32 26 16 40 16C54 16 64 32 64 50" stroke="url(#value2Grad)" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* Needle */}
      <path d="M40 50L55 30" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
      <circle cx="40" cy="50" r="6" fill="url(#value2Grad)" />
      <circle cx="40" cy="50" r="3" fill="white" />
      {/* Speed marks */}
      <circle cx="22" cy="42" r="3" fill="#10B981" opacity="0.5" />
      <circle cx="30" cy="28" r="3" fill="#10B981" opacity="0.6" />
      <circle cx="40" cy="22" r="3" fill="#10B981" opacity="0.7" />
      <circle cx="50" cy="28" r="3" fill="#10B981" opacity="0.8" />
      <circle cx="58" cy="42" r="3" fill="#10B981" />
    </svg>
  );
}

function ValueIcon3() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="value3Grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="40" cy="72" rx="22" ry="5" fill="#F59E0B" opacity="0.2" />
      {/* Trophy */}
      <path d="M24 18H56V26C56 36 50 44 40 48C30 44 24 36 24 26V18Z" fill="url(#value3Grad)" />
      {/* Trophy shine */}
      <path d="M28 22H36V28C36 34 34 38 32 40C30 38 28 34 28 28V22Z" fill="#FCD34D" opacity="0.4" />
      {/* Handles */}
      <path d="M24 22H20C18 22 16 24 16 26C16 30 18 34 22 34H24" stroke="url(#value3Grad)" strokeWidth="4" fill="none" />
      <path d="M56 22H60C62 22 64 24 64 26C64 30 62 34 58 34H56" stroke="url(#value3Grad)" strokeWidth="4" fill="none" />
      {/* Base */}
      <rect x="34" y="48" width="12" height="8" fill="#D97706" />
      <rect x="28" y="56" width="24" height="6" rx="2" fill="url(#value3Grad)" />
      {/* Star */}
      <path d="M40 26L42 31L47 31L43 34L45 39L40 36L35 39L37 34L33 31L38 31L40 26Z" fill="white" />
    </svg>
  );
}

function HeroIllustration() {
  return (
    <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto max-w-md">
      <defs>
        <linearGradient id="aboutHeroGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="aboutHeroGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="aboutHeroGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="rocketGrad" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>

      {/* Background circles */}
      <circle cx="200" cy="200" r="180" fill="url(#aboutHeroGrad1)" opacity="0.05" />
      <circle cx="200" cy="200" r="140" fill="url(#aboutHeroGrad2)" opacity="0.05" />
      <circle cx="200" cy="200" r="100" fill="url(#aboutHeroGrad3)" opacity="0.05" />

      {/* Central Rocket - New Standard Symbol */}
      <g transform="translate(140, 80)">
        {/* Rocket trail */}
        <ellipse cx="60" cy="260" rx="25" ry="10" fill="#F59E0B" opacity="0.3" />
        <path d="M50 240C50 240 45 260 35 280C35 280 60 275 60 275C60 275 85 280 85 280C75 260 70 240 70 240" fill="#F59E0B" opacity="0.6" />
        <path d="M55 235C55 235 52 250 45 265C45 265 60 262 60 262C60 262 75 265 75 265C68 250 65 235 65 235" fill="#FCD34D" opacity="0.8" />

        {/* Rocket body */}
        <path d="M60 40C60 40 90 70 90 140C90 180 85 210 60 240C35 210 30 180 30 140C30 70 60 40 60 40Z" fill="url(#rocketGrad)" />

        {/* Rocket window */}
        <circle cx="60" cy="120" r="20" fill="#1E3A5F" />
        <circle cx="60" cy="120" r="15" fill="#0EA5E9" opacity="0.3" />
        <circle cx="54" cy="114" r="5" fill="white" opacity="0.6" />

        {/* Rocket nose */}
        <path d="M60 40C60 40 75 60 75 80C75 80 60 70 60 70C60 70 45 80 45 80C45 60 60 40 60 40Z" fill="#0284C7" />

        {/* Rocket fins */}
        <path d="M30 180L15 220L30 200Z" fill="#0284C7" />
        <path d="M90 180L105 220L90 200Z" fill="#0284C7" />

        {/* Rocket details */}
        <rect x="50" y="160" width="20" height="4" rx="2" fill="white" opacity="0.5" />
        <rect x="50" y="170" width="20" height="4" rx="2" fill="white" opacity="0.5" />
      </g>

      {/* Growing Chart - Left */}
      <g transform="translate(40, 200)">
        <circle cx="40" cy="40" r="45" fill="url(#aboutHeroGrad3)" opacity="0.9" />
        {/* Chart bars growing */}
        <rect x="18" y="50" width="12" height="20" rx="2" fill="white" opacity="0.9" />
        <rect x="34" y="38" width="12" height="32" rx="2" fill="white" opacity="0.9" />
        <rect x="50" y="24" width="12" height="46" rx="2" fill="white" opacity="0.9" />
        {/* Upward arrow */}
        <path d="M56 18L56 12L50 18L56 18Z" fill="white" />
        <path d="M56 18L56 12L62 18L56 18Z" fill="white" />
      </g>

      {/* AI/Tech Symbol - Right */}
      <g transform="translate(280, 180)">
        <circle cx="40" cy="40" r="45" fill="url(#aboutHeroGrad2)" opacity="0.9" />
        {/* Brain/AI circuit */}
        <circle cx="40" cy="35" r="18" stroke="white" strokeWidth="2.5" fill="none" />
        <circle cx="40" cy="35" r="8" fill="white" opacity="0.9" />
        {/* Circuit lines */}
        <line x1="40" y1="53" x2="40" y2="65" stroke="white" strokeWidth="2" />
        <line x1="25" y1="45" x2="18" y2="55" stroke="white" strokeWidth="2" />
        <line x1="55" y1="45" x2="62" y2="55" stroke="white" strokeWidth="2" />
        {/* Data points */}
        <circle cx="40" cy="65" r="3" fill="white" />
        <circle cx="18" cy="55" r="3" fill="white" />
        <circle cx="62" cy="55" r="3" fill="white" />
      </g>

      {/* Handshake/Partnership - Top Left */}
      <g transform="translate(60, 80)">
        <circle cx="35" cy="35" r="38" fill="url(#aboutHeroGrad1)" opacity="0.9" />
        {/* Simplified handshake */}
        <path d="M20 35C20 35 30 28 40 28C50 28 55 35 55 35" stroke="white" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M25 42C25 42 35 48 45 42" stroke="white" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Hands */}
        <circle cx="20" cy="35" r="5" fill="white" />
        <circle cx="55" cy="35" r="5" fill="white" />
      </g>

      {/* Target/Goal - Bottom Right */}
      <g transform="translate(290, 290)">
        <circle cx="35" cy="35" r="38" fill="url(#aboutHeroGrad1)" opacity="0.9" />
        {/* Target rings */}
        <circle cx="35" cy="35" r="25" stroke="white" strokeWidth="2.5" fill="none" />
        <circle cx="35" cy="35" r="15" stroke="white" strokeWidth="2.5" fill="none" />
        <circle cx="35" cy="35" r="5" fill="white" />
        {/* Arrow hitting target */}
        <line x1="10" y1="10" x2="30" y2="30" stroke="#FCD34D" strokeWidth="3" strokeLinecap="round" />
        <path d="M8 5L10 15L20 13Z" fill="#FCD34D" />
      </g>

      {/* Connection lines */}
      <g opacity="0.4">
        <line x1="130" y1="130" x2="150" y2="160" stroke="#0EA5E9" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="270" y1="130" x2="250" y2="160" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="120" y1="260" x2="145" y2="240" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="280" y1="260" x2="255" y2="240" stroke="#0EA5E9" strokeWidth="2" strokeDasharray="4 4" />
      </g>

      {/* Floating particles */}
      <circle cx="100" cy="160" r="4" fill="#0EA5E9" opacity="0.6">
        <animate attributeName="cy" values="160;155;160" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="320" cy="140" r="3" fill="#8B5CF6" opacity="0.6">
        <animate attributeName="cy" values="140;145;140" dur="2.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="350" cy="260" r="4" fill="#10B981" opacity="0.6">
        <animate attributeName="cy" values="260;255;260" dur="3.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="50" cy="300" r="3" fill="#F59E0B" opacity="0.6">
        <animate attributeName="cy" values="300;305;300" dur="2.8s" repeatCount="indefinite" />
      </circle>

      {/* Stars/sparkles */}
      <g fill="#FCD34D">
        <path d="M340 100L342 105L347 105L343 108L345 113L340 110L335 113L337 108L333 105L338 105Z" opacity="0.7">
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
        </path>
        <path d="M70 350L72 354L76 354L73 356L74 360L70 358L66 360L67 356L64 354L68 354Z" opacity="0.6">
          <animate attributeName="opacity" values="0.6;0.9;0.6" dur="2.5s" repeatCount="indefinite" />
        </path>
      </g>
    </svg>
  );
}

const values = [
  {
    number: "01",
    title: "再現性",
    description: "属人性を排除し、全員が最大パフォーマンスを創出できる仕組みづくりを目指す",
    icon: ValueIcon1,
    color: "#0EA5E9",
  },
  {
    number: "02",
    title: "効率化",
    description: "無駄を徹底的に排除し、複雑なものを簡素化することを目指す",
    icon: ValueIcon2,
    color: "#10B981",
  },
  {
    number: "03",
    title: "成果主義",
    description: "「仕組み」という絵に描いた餅にしないために、最終成果を創出するところまで追い続ける",
    icon: ValueIcon3,
    color: "#F59E0B",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-[72px]">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 py-20 md:py-28">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-green-400/10 to-blue-400/10 rounded-full blur-3xl" />
          </div>

          <div className="container relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <FadeInUp>
                <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-slate-600 mb-6 border border-slate-200/50 shadow-sm">
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                  About DigiMan
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                  営業の
                  <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                    New Standard
                  </span>
                  <br />
                  Producer
                </h1>

                <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
                  私たちは、営業という領域において「新しいスタンダードを創る」ことを使命としています。
                </p>

                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold px-8 py-4 rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    お問い合わせ
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-white text-slate-700 font-semibold px-8 py-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                  >
                    資料請求
                  </Link>
                </div>
              </FadeInUp>

              <FadeInUp delay={200} className="hidden lg:flex justify-center">
                <HeroIllustration />
              </FadeInUp>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-10 md:py-14 bg-white">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <FadeInUp className="order-2 lg:order-1 flex justify-center">
                <MissionIcon />
              </FadeInUp>

              <FadeInUp delay={100} className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 bg-blue-50 rounded-full px-4 py-2 text-sm text-blue-600 font-medium mb-6">
                  <span className="w-2 h-2 bg-blue-500 rounded-full" />
                  Mission
                </div>

                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                  営業のNew Standard Producer
                </h2>

                <div className="space-y-4 text-slate-600 leading-relaxed">
                  <p>
                    私たちは、営業という領域において「新しいスタンダードを創る」ことを使命としています。
                  </p>
                  <p>
                    属人的で、再現性が低く、効率が悪い
                    ——そんな従来の営業のあり方をアップデートし、仕組み・AI・データ・Salesforceといったテクノロジーを掛け合わせ、
                    人がより価値創造に集中できる"営業の新しい形"を社会に実装していきます。
                  </p>
                  <p>
                    DigiManは、「営業を科学し、再現し、進化させる」ことで、
                    企業の成長と人の可能性を同時に引き出すNew Standard Producerであり続けます。
                  </p>
                </div>
              </FadeInUp>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="py-10 md:py-14 bg-gradient-to-b from-slate-50 to-white">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <FadeInUp>
                <div className="inline-flex items-center gap-2 bg-purple-50 rounded-full px-4 py-2 text-sm text-purple-600 font-medium mb-6">
                  <span className="w-2 h-2 bg-purple-500 rounded-full" />
                  Vision
                </div>

                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                  営業のネガティブを
                  <br />
                  <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                    クリエイティブ
                  </span>
                  にする
                </h2>

                <div className="space-y-4 text-slate-600 leading-relaxed">
                  <p>
                    営業という仕事には、「断られる」「数字に追われる」「再現しづらい」など、多くの"ネガティブ"が存在します。
                  </p>
                  <p>
                    私たちは、それらをテクノロジーと人の創造力によってポジティブに転換し、挑戦が称賛される営業文化をつくります。
                    ミスも失敗も、仕組みに変えることで価値に変わる。
                    その積み重ねが、次の時代の営業を創ると信じています。
                  </p>
                  <p>
                    DigiManは、営業の"苦しさ"を"楽しさ"へ、そして"創造"へと変える組織です。
                  </p>
                </div>
              </FadeInUp>

              <FadeInUp delay={100} className="flex justify-center">
                <VisionIcon />
              </FadeInUp>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="py-10 md:py-14 bg-white">
          <div className="container">
            <FadeInUp className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-slate-100 rounded-full px-4 py-2 text-sm text-slate-600 font-medium mb-6">
                <span className="w-2 h-2 bg-slate-500 rounded-full" />
                Our Values
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                私たちが大切にしている考え方
              </h2>
            </FadeInUp>

            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <FadeInUp key={value.number} delay={index * 100} className="h-full">
                    <div className="group text-center p-8 rounded-3xl bg-white border border-slate-200 hover:border-transparent hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                      <div
                        className="w-24 h-24 mx-auto mb-6 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110"
                        style={{
                          background: `linear-gradient(135deg, ${value.color}15 0%, ${value.color}05 100%)`,
                        }}
                      >
                        <IconComponent />
                      </div>
                      <div
                        className="text-5xl font-bold mb-2 opacity-20"
                        style={{ color: value.color }}
                      >
                        {value.number}
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-4">
                        {value.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed flex-grow">
                        {value.description}
                      </p>
                    </div>
                  </FadeInUp>
                );
              })}
            </div>
          </div>
        </section>

        {/* Company Info Section */}
        <section className="py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white">
          <div className="container">
            <FadeInUp className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-blue-50 rounded-full px-4 py-2 text-sm text-blue-600 font-medium mb-6">
                <span className="w-2 h-2 bg-blue-500 rounded-full" />
                Introduction
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                会社紹介資料
              </h2>
            </FadeInUp>

            {/* Recruiting Deck Card */}
            <FadeInUp delay={100}>
              <div className="relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-10 md:p-14 mb-12 text-white max-w-2xl mx-auto shadow-2xl shadow-blue-500/25">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

                <div className="relative">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="text-lg font-bold">D</span>
                    </div>
                    <span className="font-bold text-lg">DigiMan</span>
                  </div>
                  <h3 className="text-4xl md:text-5xl font-bold mb-4">
                    Recruiting
                    <br />
                    Deck
                  </h3>
                  <p className="text-white/80 text-lg">株式会社DigiMan 採用ピッチ資料</p>
                </div>
              </div>
            </FadeInUp>

            {/* Link Cards */}
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <FadeInUp delay={200}>
                <Link
                  href="/about"
                  className="group relative rounded-3xl overflow-hidden h-56 flex flex-col justify-end p-8 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
                >
                  {/* Background SVG Illustration */}
                  <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full object-cover">
                    <defs>
                      <linearGradient id="companyBgAbout" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#0EA5E9" />
                        <stop offset="100%" stopColor="#0284C7" />
                      </linearGradient>
                    </defs>
                    <rect width="400" height="300" fill="url(#companyBgAbout)" />
                    <rect x="60" y="80" width="120" height="180" fill="white" opacity="0.15" rx="4" />
                    <rect x="70" y="100" width="20" height="20" fill="white" opacity="0.3" rx="2" />
                    <rect x="100" y="100" width="20" height="20" fill="white" opacity="0.3" rx="2" />
                    <rect x="130" y="100" width="20" height="20" fill="white" opacity="0.3" rx="2" />
                    <rect x="70" y="130" width="20" height="20" fill="white" opacity="0.3" rx="2" />
                    <rect x="100" y="130" width="20" height="20" fill="white" opacity="0.3" rx="2" />
                    <rect x="130" y="130" width="20" height="20" fill="white" opacity="0.3" rx="2" />
                    <rect x="70" y="160" width="20" height="20" fill="white" opacity="0.3" rx="2" />
                    <rect x="100" y="160" width="20" height="20" fill="white" opacity="0.3" rx="2" />
                    <rect x="130" y="160" width="20" height="20" fill="white" opacity="0.3" rx="2" />
                    <rect x="95" y="200" width="30" height="60" fill="white" opacity="0.4" rx="2" />
                    <rect x="200" y="120" width="80" height="140" fill="white" opacity="0.1" rx="4" />
                    <rect x="210" y="135" width="15" height="15" fill="white" opacity="0.25" rx="2" />
                    <rect x="235" y="135" width="15" height="15" fill="white" opacity="0.25" rx="2" />
                    <rect x="260" y="135" width="15" height="15" fill="white" opacity="0.25" rx="2" />
                    <rect x="300" y="100" width="70" height="160" fill="white" opacity="0.08" rx="4" />
                    <circle cx="320" cy="220" r="12" fill="white" opacity="0.2" />
                    <rect x="312" y="235" width="16" height="25" fill="white" opacity="0.2" rx="4" />
                    <circle cx="350" cy="225" r="10" fill="white" opacity="0.15" />
                    <circle cx="50" cy="50" r="30" fill="white" opacity="0.05" />
                    <circle cx="380" cy="70" r="40" fill="white" opacity="0.05" />
                  </svg>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                  <div className="relative z-10">
                    <p className="text-sm text-white/80 mb-2 font-medium tracking-wider uppercase">Company</p>
                    <h3 className="text-2xl font-bold text-white">会社案内</h3>
                  </div>
                  <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-white/30">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              </FadeInUp>

              <FadeInUp delay={300}>
                <Link
                  href="/service"
                  className="group relative rounded-3xl overflow-hidden h-56 flex flex-col justify-end p-8 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
                >
                  {/* Background SVG Illustration */}
                  <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full object-cover">
                    <defs>
                      <linearGradient id="serviceBgAbout" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8B5CF6" />
                        <stop offset="100%" stopColor="#7C3AED" />
                      </linearGradient>
                    </defs>
                    <rect width="400" height="300" fill="url(#serviceBgAbout)" />
                    <rect x="40" y="180" width="40" height="80" fill="white" opacity="0.2" rx="4" />
                    <rect x="90" y="140" width="40" height="120" fill="white" opacity="0.25" rx="4" />
                    <rect x="140" y="100" width="40" height="160" fill="white" opacity="0.3" rx="4" />
                    <rect x="190" y="120" width="40" height="140" fill="white" opacity="0.2" rx="4" />
                    <path d="M50 200 L170 80" stroke="white" strokeWidth="4" opacity="0.4" strokeLinecap="round" />
                    <polygon points="180,70 165,75 170,90" fill="white" opacity="0.4" />
                    <circle cx="300" cy="100" r="40" fill="white" opacity="0.1" />
                    <circle cx="300" cy="100" r="25" fill="white" opacity="0.15" />
                    <circle cx="300" cy="100" r="12" fill="white" opacity="0.1" />
                    <circle cx="280" cy="200" r="15" fill="white" opacity="0.2" />
                    <circle cx="340" cy="180" r="12" fill="white" opacity="0.15" />
                    <circle cx="320" cy="240" r="10" fill="white" opacity="0.1" />
                    <line x1="280" y1="200" x2="340" y2="180" stroke="white" strokeWidth="2" opacity="0.15" />
                    <line x1="280" y1="200" x2="320" y2="240" stroke="white" strokeWidth="2" opacity="0.15" />
                    <circle cx="60" cy="60" r="25" fill="white" opacity="0.05" />
                    <circle cx="370" cy="260" r="35" fill="white" opacity="0.05" />
                  </svg>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                  <div className="relative z-10">
                    <p className="text-sm text-white/80 mb-2 font-medium tracking-wider uppercase">Service</p>
                    <h3 className="text-2xl font-bold text-white">事業内容</h3>
                  </div>
                  <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-white/30">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              </FadeInUp>
            </div>
          </div>
        </section>

        {/* Recruitment CTA Section */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(135deg, #0EA5E9 0%, #8B5CF6 100%)",
            }}
          />
          <div className="absolute inset-0 bg-black/10" />

          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
            <div className="absolute top-10 left-10 w-32 h-32 border border-white/20 rounded-full" />
            <div className="absolute top-20 right-20 w-24 h-24 border border-white/15 rounded-full" />
            <div className="absolute bottom-10 right-10 w-48 h-48 border border-white/20 rounded-full" />
            <div className="absolute bottom-20 left-20 w-16 h-16 border border-white/10 rounded-full" />
          </div>

          <div className="container relative">
            <FadeInUp className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-5 py-2 text-sm text-white mb-8">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                JOIN OUR TEAM
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                一緒に営業の未来を
                <br />
                創りませんか？
              </h2>
              <p className="text-white/80 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                DigiManは、営業の新しいスタンダードを共に創る仲間を募集しています。
                <br className="hidden md:block" />
                あなたの経験を、次のステージで活かしてみませんか。
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  href="/careers"
                  className="inline-flex items-center justify-center gap-3 bg-white text-slate-900 font-bold px-10 py-5 rounded-2xl hover:bg-slate-100 transition-all duration-300 hover:-translate-y-1 shadow-2xl text-lg"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  採用サイトを見る
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  href="/members"
                  className="inline-flex items-center justify-center gap-2 bg-transparent text-white font-semibold px-10 py-5 rounded-2xl border-2 border-white/50 hover:bg-white/10 hover:border-white transition-all duration-300 hover:-translate-y-1 text-lg"
                >
                  メンバーを見る
                </Link>
              </div>
            </FadeInUp>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
