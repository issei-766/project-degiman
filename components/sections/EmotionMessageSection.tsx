"use client";

import { useEffect, useRef, useState } from "react";

interface BlurFadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

function BlurFadeIn({ children, delay = 0, className = "" }: BlurFadeInProps) {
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
        filter: isVisible ? "blur(0px)" : "blur(8px)",
        transform: isVisible ? "translateY(0)" : "translateY(10px)",
        transition: "opacity 700ms cubic-bezier(0.16, 1, 0.3, 1), filter 700ms cubic-bezier(0.16, 1, 0.3, 1), transform 700ms cubic-bezier(0.16, 1, 0.3, 1)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function ZapIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

export default function EmotionMessageSection() {
  return (
    <section className="relative pt-8 pb-12 md:pt-10 md:pb-16 overflow-hidden bg-[#F0F9FF]">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-[#E0F2FE] to-transparent rounded-full blur-3xl -z-10 opacity-60" />

      <div className="container relative z-10">
        <div className="flex flex-col items-center max-w-4xl mx-auto">
          {/* Top Line */}
          <BlurFadeIn className="flex flex-col items-center">
            <div className="w-px h-24 bg-gradient-to-b from-transparent via-[#7DD3FC] to-[#0EA5E9]" />
          </BlurFadeIn>

          {/* Zap Icon */}
          <BlurFadeIn delay={100} className="relative my-6">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-[#E0F2FE] rounded-full blur-xl animate-pulse" />
            <ZapIcon className="relative z-10 text-[#0EA5E9] w-10 h-10" />
          </BlurFadeIn>

          {/* Main Heading */}
          <BlurFadeIn delay={200} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--neutral-900)] leading-tight">
              営業はボトルネックではなく、
              <br />
              価値を解き放つ
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)",
                }}
              >
                "推進力"
              </span>
              となる。
            </h2>
          </BlurFadeIn>

          {/* Feature Cards */}
          <BlurFadeIn delay={350} className="w-full">
            <div className="grid md:grid-cols-2 gap-6 md:gap-8 mt-4">
              {/* Breakthrough Card */}
              <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-[var(--neutral-200)] shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-bold text-[var(--neutral-800)] mb-4 flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0EA5E9]" />
                  Breakthrough
                </h3>
                <p className="text-[var(--neutral-600)] leading-relaxed">
                  どれだけ良いモノをつくっても、知られなければ世界は変わらない。市場の壁を突破し、プロダクトの真価を正しく届ける。
                </p>
              </div>

              {/* Sustainable Growth Card */}
              <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-[var(--neutral-200)] shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-bold text-[var(--neutral-800)] mb-4 flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0EA5E9]" />
                  Sustainable Growth
                </h3>
                <p className="text-[var(--neutral-600)] leading-relaxed">
                  営業の「再現性」と「質」を底上げすることで、企業の挑戦を持続可能なサイクルへと転換していきます。
                </p>
              </div>
            </div>
          </BlurFadeIn>

          {/* Bottom Line */}
          <BlurFadeIn delay={500} className="flex flex-col items-center mt-12">
            <div className="w-px h-32 bg-gradient-to-b from-[#0EA5E9] via-[#7DD3FC] to-[var(--neutral-200)]" />
          </BlurFadeIn>
        </div>
      </div>
    </section>
  );
}
