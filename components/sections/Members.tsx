import Link from "next/link";
import Image from "next/image";

const members = [
  { name: "足立", image: "/adachi.png", company: "キーエンス" },
  { name: "海老根", image: "/ebine.png", company: "キーエンス" },
  { name: "常田", image: "/tsuneda.png", company: "セールスフォース" },
  { name: "増谷", image: "/masuya.png", company: "外資コンサル" },
  { name: "菊池", image: "/kikuchi.png", company: "キーエンス" },
  { name: "三好", image: "/miyoshi.png", company: "リクルート" },
];

export default function Members() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-[#F0F9FF] to-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--neutral-900)] mb-4">
            メンバー
          </h2>
          <p className="text-sm md:text-base font-medium tracking-widest text-[#0EA5E9] uppercase mb-4">
            MEMBER
          </p>
          <div className="w-12 h-1 bg-[#0EA5E9] mx-auto rounded-full" />
        </div>

        <h3 className="text-xl md:text-2xl font-bold text-[var(--neutral-900)] text-center mb-4">
          営業の最前線で成果を出してきた精鋭メンバーが伴走支援
        </h3>
        <p className="text-[var(--neutral-600)] text-center mb-12">
          フル出社の自社メンバーのみで実行する"本気の営業支援"
        </p>

        {/* Members Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
          {members.map((member, index) => (
            <div key={index} className="text-center">
              {/* Avatar */}
              <div className="relative w-36 h-36 mx-auto mb-4">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={144}
                  height={144}
                  className="w-full h-full rounded-full object-cover border-4 border-[#0EA5E9]"
                />
              </div>

              {/* Company Badge */}
              <span
                className="inline-block text-white text-sm px-4 py-1.5 rounded-full"
                style={{
                  backgroundImage: "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)",
                }}
              >
                {member.company}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/members"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-base border-2 border-[#0EA5E9] text-[#0EA5E9] hover:bg-[#0EA5E9] hover:text-white transition-colors"
          >
            メンバー一覧を見る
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
