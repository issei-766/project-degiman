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

// 3D Icons for each service
function SalesOutsourcingIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Rocket Body */}
      <defs>
        <linearGradient id="rocketGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="flameGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="40" cy="72" rx="16" ry="4" fill="#0EA5E9" opacity="0.2" />
      {/* Rocket */}
      <path d="M40 8C40 8 28 24 28 44C28 56 33 64 40 68C47 64 52 56 52 44C52 24 40 8 40 8Z" fill="url(#rocketGradient)" />
      {/* Window */}
      <circle cx="40" cy="36" r="8" fill="#BAE6FD" />
      <circle cx="40" cy="36" r="5" fill="#E0F2FE" />
      {/* Fins */}
      <path d="M28 52L20 60L28 56V52Z" fill="#0284C7" />
      <path d="M52 52L60 60L52 56V52Z" fill="#0284C7" />
      {/* Flame */}
      <path d="M36 68C36 68 38 76 40 76C42 76 44 68 44 68C44 68 42 72 40 72C38 72 36 68 36 68Z" fill="url(#flameGradient)" />
    </svg>
  );
}

function SalesConsultingIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="chessGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="40" cy="72" rx="20" ry="5" fill="#8B5CF6" opacity="0.2" />
      {/* Base */}
      <path d="M24 64H56V68C56 70 54 72 52 72H28C26 72 24 70 24 68V64Z" fill="#7C3AED" />
      <rect x="22" y="60" width="36" height="6" rx="2" fill="url(#chessGradient)" />
      {/* Body */}
      <path d="M28 60V48C28 44 32 40 32 40L28 32C28 32 32 28 40 28C48 28 52 32 52 32L48 40C48 40 52 44 52 48V60H28Z" fill="url(#chessGradient)" />
      {/* Head */}
      <ellipse cx="40" cy="20" rx="10" ry="10" fill="url(#chessGradient)" />
      <path d="M34 16C34 16 36 20 40 20C44 20 46 16 46 16" stroke="#DDD6FE" strokeWidth="2" strokeLinecap="round" />
      {/* Ear */}
      <path d="M46 14L54 10L52 18L46 14Z" fill="#7C3AED" />
      {/* Highlight */}
      <ellipse cx="36" cy="16" rx="2" ry="3" fill="#DDD6FE" opacity="0.5" />
    </svg>
  );
}

function SalesforceIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="cloudHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="40" cy="68" rx="28" ry="6" fill="#0EA5E9" opacity="0.2" />
      {/* Main Cloud */}
      <path d="M64 44C68.4 44 72 40.4 72 36C72 31.6 68.4 28 64 28C63.6 28 63.2 28 62.8 28.1C61.6 21.2 55.6 16 48 16C42.4 16 37.6 19 35.2 23.4C33.8 22.5 32.2 22 30.4 22C25.2 22 21 26.2 21 31.4C21 31.8 21 32.2 21.1 32.6C15.8 33.8 12 38.4 12 44C12 50.6 17.4 56 24 56H64C68.4 56 72 52.4 72 48C72 45.2 70.4 42.8 68 41.6" fill="url(#cloudGradient)" />
      {/* Cloud highlight */}
      <ellipse cx="36" cy="36" rx="12" ry="8" fill="url(#cloudHighlight)" opacity="0.3" />
      {/* Gear inside cloud */}
      <circle cx="40" cy="40" r="8" fill="#E0F2FE" />
      <circle cx="40" cy="40" r="4" fill="#0284C7" />
      {/* Gear teeth */}
      <rect x="38" y="30" width="4" height="4" rx="1" fill="#E0F2FE" />
      <rect x="38" y="46" width="4" height="4" rx="1" fill="#E0F2FE" />
      <rect x="30" y="38" width="4" height="4" rx="1" fill="#E0F2FE" />
      <rect x="46" y="38" width="4" height="4" rx="1" fill="#E0F2FE" />
    </svg>
  );
}

function SalesAIIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="brainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="circuitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="40" cy="70" rx="22" ry="5" fill="#10B981" opacity="0.2" />
      {/* Brain base */}
      <ellipse cx="40" cy="38" rx="24" ry="22" fill="url(#brainGradient)" />
      {/* Brain folds left */}
      <path d="M20 32C20 32 24 28 28 32C32 36 28 44 24 44C20 44 18 40 20 32Z" fill="#059669" />
      <path d="M24 48C24 48 28 46 32 50C36 54 32 58 28 58C24 58 22 54 24 48Z" fill="#059669" />
      {/* Brain folds right */}
      <path d="M60 32C60 32 56 28 52 32C48 36 52 44 56 44C60 44 62 40 60 32Z" fill="#059669" />
      <path d="M56 48C56 48 52 46 48 50C44 54 48 58 52 58C56 58 58 54 56 48Z" fill="#059669" />
      {/* Center line */}
      <path d="M40 18V58" stroke="#6EE7B7" strokeWidth="2" strokeDasharray="4 2" />
      {/* Circuit nodes */}
      <circle cx="32" cy="32" r="4" fill="url(#circuitGradient)" />
      <circle cx="48" cy="32" r="4" fill="url(#circuitGradient)" />
      <circle cx="36" cy="44" r="3" fill="url(#circuitGradient)" />
      <circle cx="44" cy="44" r="3" fill="url(#circuitGradient)" />
      <circle cx="40" cy="26" r="3" fill="url(#circuitGradient)" />
      {/* Connection lines */}
      <path d="M32 32L36 44M48 32L44 44M40 26L32 32M40 26L48 32" stroke="#6EE7B7" strokeWidth="1.5" />
      {/* Glow effect */}
      <circle cx="40" cy="38" r="6" fill="#6EE7B7" opacity="0.3" />
    </svg>
  );
}

// Hero illustration
function HeroIllustration() {
  return (
    <svg width="400" height="300" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      <defs>
        <linearGradient id="heroGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient id="heroGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
      </defs>

      {/* Background shapes */}
      <circle cx="200" cy="150" r="120" fill="url(#heroGrad1)" opacity="0.1" />
      <circle cx="200" cy="150" r="80" fill="url(#heroGrad2)" opacity="0.1" />

      {/* Central hub */}
      <circle cx="200" cy="150" r="40" fill="url(#heroGrad1)" />
      <circle cx="200" cy="150" r="30" fill="white" opacity="0.2" />
      <text x="200" y="158" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold">D</text>

      {/* Orbiting elements */}
      <g>
        {/* Top - Rocket */}
        <circle cx="200" cy="50" r="28" fill="#0EA5E9" />
        <path d="M200 35L192 55L200 50L208 55L200 35Z" fill="white" />
        <line x1="200" y1="78" x2="200" y2="110" stroke="#0EA5E9" strokeWidth="2" strokeDasharray="4 2" />
      </g>

      <g>
        {/* Right - Chart */}
        <circle cx="300" cy="150" r="28" fill="#8B5CF6" />
        <rect x="288" y="145" width="6" height="15" fill="white" />
        <rect x="297" y="140" width="6" height="20" fill="white" />
        <rect x="306" y="135" width="6" height="25" fill="white" />
        <line x1="272" y1="150" x2="240" y2="150" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="4 2" />
      </g>

      <g>
        {/* Bottom - Cloud */}
        <circle cx="200" cy="250" r="28" fill="#0EA5E9" />
        <path d="M188 255C185 255 183 253 183 250C183 247 185 245 188 245C188.3 243 190 241 193 241C195 241 197 242 198 243C199 241 202 240 205 240C209 240 212 242 213 245C213.3 245 214 245 214 245C217 245 219 247 219 250C219 253 217 255 214 255H188Z" fill="white" />
        <line x1="200" y1="222" x2="200" y2="190" stroke="#0EA5E9" strokeWidth="2" strokeDasharray="4 2" />
      </g>

      <g>
        {/* Left - AI Brain */}
        <circle cx="100" cy="150" r="28" fill="#10B981" />
        <ellipse cx="100" cy="150" rx="14" ry="12" fill="white" opacity="0.3" />
        <circle cx="95" cy="147" r="3" fill="white" />
        <circle cx="105" cy="147" r="3" fill="white" />
        <circle cx="100" cy="155" r="2" fill="white" />
        <line x1="95" y1="147" x2="100" y2="155" stroke="white" strokeWidth="1" />
        <line x1="105" y1="147" x2="100" y2="155" stroke="white" strokeWidth="1" />
        <line x1="128" y1="150" x2="160" y2="150" stroke="#10B981" strokeWidth="2" strokeDasharray="4 2" />
      </g>

      {/* Decorative dots */}
      <circle cx="150" cy="80" r="4" fill="#0EA5E9" opacity="0.5" />
      <circle cx="250" cy="80" r="4" fill="#8B5CF6" opacity="0.5" />
      <circle cx="320" cy="200" r="4" fill="#8B5CF6" opacity="0.5" />
      <circle cx="80" cy="200" r="4" fill="#10B981" opacity="0.5" />
      <circle cx="150" cy="220" r="4" fill="#0EA5E9" opacity="0.5" />
      <circle cx="250" cy="220" r="4" fill="#10B981" opacity="0.5" />
    </svg>
  );
}

const services = [
  {
    href: "/service/sales-outsourcing",
    title: "営業代行事業",
    subtitle: "Sales Outsourcing",
    description: "完全成果報酬型で、BtoB新規開拓を支援。AIで全チャネルを最適化し、高精度なリードを創出します。",
    icon: SalesOutsourcingIcon,
    color: "#0EA5E9",
    features: ["成果報酬型", "AI活用", "BtoB特化"],
  },
  {
    href: "/service/sales-consulting",
    title: "営業コンサル事業",
    subtitle: "Sales Consulting",
    description: "最新の営業組織変革を、AI×営業マン×仕組みで実現。営業組織のあらゆる課題をワンストップで支援します。",
    icon: SalesConsultingIcon,
    color: "#8B5CF6",
    features: ["組織変革", "戦略立案", "ワンストップ"],
  },
  {
    href: "/service/salesforce",
    title: "Salesforce導入事業",
    subtitle: "Salesforce Implementation",
    description: "初期導入で終わらせない。現場にフィットする設計で、営業の仕組みを成果につなげます。",
    icon: SalesforceIcon,
    color: "#0EA5E9",
    features: ["導入支援", "定着化", "現場フィット"],
  },
  {
    href: "/service/sales-ai",
    title: "Sales AI構築支援事業",
    subtitle: "Sales AI Implementation",
    description: "生成AIを営業現場に実装し、営業×AIが共創する新しいスタンダードを構築します。",
    icon: SalesAIIcon,
    color: "#10B981",
    features: ["生成AI", "業務実装", "営業DX"],
  },
];

export default function ServicePage() {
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
                  One-stop Sales Solution
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                  営業の
                  <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 bg-clip-text text-transparent">
                    すべて
                  </span>
                  を、
                  <br />
                  ワンストップで
                </h1>

                <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
                  営業代行から、コンサルティング、Salesforce導入、AI構築支援まで。
                  貴社の営業課題を、最適なソリューションで解決します。
                </p>

                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold px-8 py-4 rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    まずは相談する
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-white text-slate-700 font-semibold px-8 py-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                  >
                    資料請求
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                    </svg>
                  </Link>
                </div>
              </FadeInUp>

              <FadeInUp delay={200} className="hidden lg:block">
                <div className="relative">
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-green-500/20 rounded-full blur-3xl"
                    style={{ animation: "pulse 4s ease-in-out infinite" }}
                  />
                  <HeroIllustration />
                </div>
              </FadeInUp>
            </div>
          </div>
        </section>

        {/* Services Overview Section */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container">
            <FadeInUp className="text-center mb-16">
              <span className="inline-block text-blue-500 font-semibold text-sm tracking-wider uppercase mb-4">Our Services</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                4つの事業で、営業課題を解決
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                それぞれの事業が連携し、貴社の営業組織を包括的に支援します。
                単体でのご利用はもちろん、複数サービスの組み合わせも可能です。
              </p>
            </FadeInUp>

            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <FadeInUp key={service.href} delay={index * 100}>
                    <Link
                      href={service.href}
                      className="group relative bg-white border border-slate-200 rounded-3xl p-8 hover:border-transparent hover:shadow-2xl transition-all duration-500 block overflow-hidden"
                      style={{
                        ["--service-color" as string]: service.color,
                      }}
                    >
                      {/* Hover gradient background */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background: `linear-gradient(135deg, ${service.color}08 0%, ${service.color}03 100%)`,
                        }}
                      />

                      <div className="relative flex gap-6">
                        <div
                          className="flex-shrink-0 w-20 h-20 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                          style={{
                            background: `linear-gradient(135deg, ${service.color}15 0%, ${service.color}05 100%)`,
                          }}
                        >
                          <IconComponent />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <h3
                              className="text-xl font-bold text-slate-900 group-hover:text-[var(--service-color)] transition-colors"
                              style={{ ["--service-color" as string]: service.color }}
                            >
                              {service.title}
                            </h3>
                          </div>
                          <p className="text-xs text-slate-400 font-medium tracking-wider uppercase mb-3">
                            {service.subtitle}
                          </p>
                          <p className="text-slate-600 mb-4 line-clamp-2">
                            {service.description}
                          </p>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {service.features.map((feature) => (
                              <span
                                key={feature}
                                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium"
                                style={{
                                  backgroundColor: `${service.color}10`,
                                  color: service.color,
                                }}
                              >
                                {feature}
                              </span>
                            ))}
                          </div>

                          <div
                            className="inline-flex items-center gap-2 font-semibold transition-all group-hover:gap-3"
                            style={{ color: service.color }}
                          >
                            <span>詳しく見る</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover:translate-x-1">
                              <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </FadeInUp>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white">
          <div className="container">
            <FadeInUp className="text-center mb-16">
              <span className="inline-block text-blue-500 font-semibold text-sm tracking-wider uppercase mb-4">Why DigiMan</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                DigiManが選ばれる理由
              </h2>
            </FadeInUp>

            <div className="grid md:grid-cols-3 gap-8">
              <FadeInUp delay={0}>
                <div className="text-center p-8">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/25">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">ワンストップ対応</h3>
                  <p className="text-slate-600">
                    営業のあらゆる課題に対応。複数のベンダーに依頼する必要がなく、一貫したサポートを受けられます。
                  </p>
                </div>
              </FadeInUp>

              <FadeInUp delay={100}>
                <div className="text-center p-8">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/25">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">AI×人の最適解</h3>
                  <p className="text-slate-600">
                    最新のAI技術と、経験豊富な営業のプロフェッショナルが連携。テクノロジーと人の強みを活かします。
                  </p>
                </div>
              </FadeInUp>

              <FadeInUp delay={200}>
                <div className="text-center p-8">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white shadow-lg shadow-green-500/25">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">成果にコミット</h3>
                  <p className="text-slate-600">
                    成果報酬型のサービス設計で、貴社の成功に真剣にコミット。結果を出すことに全力を注ぎます。
                  </p>
                </div>
              </FadeInUp>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-20 md:py-28 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(135deg, #0EA5E9 0%, #8B5CF6 50%, #10B981 100%)",
            }}
          />
          <div className="absolute inset-0 bg-black/10" />

          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
            <div className="absolute top-10 left-10 w-32 h-32 border border-white/20 rounded-full" />
            <div className="absolute bottom-10 right-10 w-48 h-48 border border-white/20 rounded-full" />
            <div className="absolute top-1/2 left-1/4 w-24 h-24 border border-white/10 rounded-full" />
          </div>

          <div className="container relative">
            <FadeInUp className="text-center">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                営業の課題、
                <br className="md:hidden" />
                一緒に解決しませんか？
              </h2>
              <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
                まずはお気軽にご相談ください。
                貴社の営業課題をヒアリングし、最適なソリューションをご提案いたします。
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white text-slate-900 font-semibold px-8 py-4 rounded-xl hover:bg-slate-100 transition-all duration-300 hover:-translate-y-0.5 shadow-lg"
                >
                  まずは相談する
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-transparent text-white font-semibold px-8 py-4 rounded-xl border-2 border-white/50 hover:bg-white/10 hover:border-white transition-all duration-300 hover:-translate-y-0.5"
                >
                  資料請求
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                  </svg>
                </Link>
              </div>
            </FadeInUp>
          </div>
        </section>
      </main>
      <Footer />

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
      `}</style>
    </>
  );
}
