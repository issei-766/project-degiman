import Link from "next/link";

export default function AboutSection() {
  return (
    <section className="pt-12 pb-24 md:pt-16 md:pb-32 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--neutral-900)] mb-4">
            デジマンとは？
          </h2>
          <p className="text-sm md:text-base font-medium tracking-widest text-[#0EA5E9] uppercase mb-4">
            WHO WE ARE
          </p>
          <div className="w-12 h-1 bg-[#0EA5E9] mx-auto rounded-full" />
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-[var(--neutral-900)] mb-8">
            営業組織を変革する{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)",
              }}
            >
              New Standard Producer
            </span>
          </h3>

          <p className="text-base md:text-lg text-[var(--neutral-600)] leading-relaxed mb-12">
            株式会社DigiManはキーエンスとSalesforce出身のメンバーにより設立された営業のプロ集団です。
            <br className="hidden md:block" />
            <span className="font-semibold text-[var(--neutral-800)]">Digital(Technology)</span>
            {" "}と{" "}
            <span className="font-semibold text-[var(--neutral-800)]">Human(営業マン)</span>
            {" "}の力を掛け合わせ、営業組織の"目標達成"にコミットします。
          </p>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-base border-2 border-[#0EA5E9] text-[#0EA5E9] hover:bg-[#0EA5E9] hover:text-white transition-colors"
          >
            About Us
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
