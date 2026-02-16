"use client";

import { Header, Footer } from "@/components/layout";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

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

interface FormData {
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  message: string;
  privacyAgreed: boolean;
}

interface FormErrors {
  companyName?: string;
  contactName?: string;
  phone?: string;
  email?: string;
  message?: string;
  privacyAgreed?: string;
}

export default function ContactPage() {
  const router = useRouter();
  const [step, setStep] = useState<"input" | "confirm">("input");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    companyName: "",
    contactName: "",
    phone: "",
    email: "",
    message: "",
    privacyAgreed: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.companyName.trim()) {
      newErrors.companyName = "会社名を入力してください";
    }

    if (!formData.contactName.trim()) {
      newErrors.contactName = "ご担当者名を入力してください";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "電話番号を入力してください";
    } else if (!/^[\d\-\+\(\)\s]+$/.test(formData.phone)) {
      newErrors.phone = "有効な電話番号を入力してください";
    }

    if (!formData.email.trim()) {
      newErrors.email = "メールアドレスを入力してください";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "有効なメールアドレスを入力してください";
    }

    if (!formData.message.trim()) {
      newErrors.message = "メッセージ内容を入力してください";
    }

    if (!formData.privacyAgreed) {
      newErrors.privacyAgreed = "プライバシーポリシーに同意してください";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setStep("confirm");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setStep("input");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Redirect to thanks page
    router.push("/contact/thanks");
  };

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
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                Contact Us
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                  お問い合わせ
                </span>
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed">
                ご質問やご相談がございましたら、お気軽にお問い合わせください。
                <br className="hidden md:block" />
                担当者より折り返しご連絡させていただきます。
              </p>
            </FadeInUp>
          </div>
        </section>

        {/* Form Section */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-3xl">
            {/* Step Indicator */}
            <FadeInUp className="mb-12">
              <div className="flex items-center justify-center gap-4">
                <div className={`flex items-center gap-2 ${step === "input" ? "text-blue-600" : "text-slate-400"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === "input" ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-500"}`}>
                    1
                  </div>
                  <span className="font-medium">入力</span>
                </div>
                <div className="w-12 h-0.5 bg-slate-200" />
                <div className={`flex items-center gap-2 ${step === "confirm" ? "text-blue-600" : "text-slate-400"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === "confirm" ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-500"}`}>
                    2
                  </div>
                  <span className="font-medium">確認</span>
                </div>
                <div className="w-12 h-0.5 bg-slate-200" />
                <div className="flex items-center gap-2 text-slate-400">
                  <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-sm font-bold text-slate-500">
                    3
                  </div>
                  <span className="font-medium">完了</span>
                </div>
              </div>
            </FadeInUp>

            {step === "input" ? (
              /* Input Form */
              <FadeInUp delay={100}>
                <form onSubmit={handleConfirm} className="bg-slate-50 rounded-3xl p-8 md:p-12">
                  <div className="space-y-6">
                    {/* Company Name */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        会社名 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.companyName ? "border-red-500 bg-red-50" : "border-slate-200 bg-white"} focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                        placeholder="株式会社〇〇"
                      />
                      {errors.companyName && (
                        <p className="mt-2 text-sm text-red-500">{errors.companyName}</p>
                      )}
                    </div>

                    {/* Contact Name */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        ご担当者名 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="contactName"
                        value={formData.contactName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.contactName ? "border-red-500 bg-red-50" : "border-slate-200 bg-white"} focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                        placeholder="山田 太郎"
                      />
                      {errors.contactName && (
                        <p className="mt-2 text-sm text-red-500">{errors.contactName}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        電話番号 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? "border-red-500 bg-red-50" : "border-slate-200 bg-white"} focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                        placeholder="03-1234-5678"
                      />
                      {errors.phone && (
                        <p className="mt-2 text-sm text-red-500">{errors.phone}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        メールアドレス <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.email ? "border-red-500 bg-red-50" : "border-slate-200 bg-white"} focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                        placeholder="example@company.co.jp"
                      />
                      {errors.email && (
                        <p className="mt-2 text-sm text-red-500">{errors.email}</p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        メッセージ内容 <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={6}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.message ? "border-red-500 bg-red-50" : "border-slate-200 bg-white"} focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none`}
                        placeholder="お問い合わせ内容をご記入ください"
                      />
                      {errors.message && (
                        <p className="mt-2 text-sm text-red-500">{errors.message}</p>
                      )}
                    </div>

                    {/* Privacy Agreement */}
                    <div className="bg-white rounded-xl p-6 border border-slate-200">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          name="privacyAgreed"
                          checked={formData.privacyAgreed}
                          onChange={handleInputChange}
                          className="mt-1 w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-600 leading-relaxed">
                          <span className="text-slate-700 hover:text-blue-600 cursor-pointer">プライバシーポリシー</span>
                          および
                          <span className="text-slate-700 hover:text-blue-600 cursor-pointer">情報セキュリティ方針</span>
                          に同意します
                        </span>
                      </label>
                      {errors.privacyAgreed && (
                        <p className="mt-2 text-sm text-red-500">{errors.privacyAgreed}</p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold py-4 px-8 rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5"
                      >
                        確認画面へ
                      </button>
                    </div>
                  </div>
                </form>
              </FadeInUp>
            ) : (
              /* Confirmation Screen */
              <FadeInUp delay={100}>
                <div className="bg-slate-50 rounded-3xl p-8 md:p-12">
                  <h2 className="text-xl font-bold text-slate-900 mb-8 text-center">入力内容のご確認</h2>

                  <div className="space-y-6 mb-8">
                    <div className="bg-white rounded-xl p-4 border border-slate-200">
                      <p className="text-sm text-slate-500 mb-1">会社名</p>
                      <p className="text-slate-900 font-medium">{formData.companyName}</p>
                    </div>

                    <div className="bg-white rounded-xl p-4 border border-slate-200">
                      <p className="text-sm text-slate-500 mb-1">ご担当者名</p>
                      <p className="text-slate-900 font-medium">{formData.contactName}</p>
                    </div>

                    <div className="bg-white rounded-xl p-4 border border-slate-200">
                      <p className="text-sm text-slate-500 mb-1">電話番号</p>
                      <p className="text-slate-900 font-medium">{formData.phone}</p>
                    </div>

                    <div className="bg-white rounded-xl p-4 border border-slate-200">
                      <p className="text-sm text-slate-500 mb-1">メールアドレス</p>
                      <p className="text-slate-900 font-medium">{formData.email}</p>
                    </div>

                    <div className="bg-white rounded-xl p-4 border border-slate-200">
                      <p className="text-sm text-slate-500 mb-1">メッセージ内容</p>
                      <p className="text-slate-900 font-medium whitespace-pre-wrap">{formData.message}</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="flex-1 bg-white text-slate-700 font-semibold py-4 px-8 rounded-xl border border-slate-300 hover:bg-slate-50 transition-all duration-300"
                    >
                      戻る
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold py-4 px-8 rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          送信中...
                        </span>
                      ) : (
                        "送信する"
                      )}
                    </button>
                  </div>
                </div>
              </FadeInUp>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
