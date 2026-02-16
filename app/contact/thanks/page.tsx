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

export default function ThanksPage() {
  return (
    <>
      <Header />
      <main className="pt-[72px]">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 py-16 md:py-20">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-green-400/10 to-blue-400/10 rounded-full blur-3xl" />
          </div>

          <div className="container relative">
            <FadeInUp className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-slate-600 mb-6 border border-slate-200/50 shadow-sm">
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                Complete
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                  送信完了
                </span>
              </h1>
            </FadeInUp>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-2xl">
            <FadeInUp delay={100}>
              <div className="text-center">
                {/* Success Icon */}
                <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/25">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">
                  お問い合わせありがとうございます
                </h2>

                <div className="bg-slate-50 rounded-2xl p-8 mb-10">
                  <p className="text-slate-600 leading-relaxed mb-4">
                    お問い合わせを受け付けました。
                  </p>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    内容を確認の上、担当者より折り返しご連絡させていただきます。
                    <br />
                    通常、2〜3営業日以内にご返信いたします。
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    お急ぎの場合は、お電話にてお問い合わせください。
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold px-8 py-4 rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                    トップページへ
                  </Link>
                  <Link
                    href="/service"
                    className="inline-flex items-center justify-center gap-2 bg-white text-slate-700 font-semibold px-8 py-4 rounded-xl border border-slate-300 hover:border-blue-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                  >
                    サービス一覧を見る
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </FadeInUp>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
