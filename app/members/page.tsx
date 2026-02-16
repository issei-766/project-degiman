"use client";

import { Header, Footer } from "@/components/layout";
import Link from "next/link";
import Image from "next/image";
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

// Member type
interface Member {
  id: string;
  name: string;
  nameEn: string;
  position: string;
  officialImage: string;
  privateImage: string;
  career: string;
}

// Members data
const members: Member[] = [
  {
    id: "adachi",
    name: "安達 昭典",
    nameEn: "Akinori Adachi",
    position: "CEO・代表取締役社長",
    officialImage: "/img/member/adachi-official.webp",
    privateImage: "/img/member/adachi.webp",
    career: "2016年 キーエンス 入社、マイクロスコープ事業部で6半期連続目標・過去最高売上達成。2020年 Salesforce 入社、100社以上の営業組織支援。2022年2Q部門MVP選出。2022年10月 DigiMan 創業"
  },
  {
    id: "ebine",
    name: "海老根 涼太",
    nameEn: "Ryota Ebine",
    position: "取締役COO",
    officialImage: "/img/member/ebine-official.webp",
    privateImage: "/img/member/ebine.webp",
    career: "2019年 キーエンス 入社、マイクロスコープ事業部で6半期連続目標・過去最高売上達成。3年半営業従事。2022年10月 DigiMan 創業、Salesコンサルから実務代行まで支援"
  },
  {
    id: "tsuneda",
    name: "常田 夏生",
    nameEn: "Natsuki Tsuneda",
    position: "GM",
    officialImage: "/img/member/tsuneda-official.webp",
    privateImage: "/img/member/tsuneda.webp",
    career: "2017年4月 NEC グループ企業新卒入社、通信インフラ・音声系営業約5年従事。2022年1月 Salesforce 入社、スタートアップ中心にFS従事。2023年8月 DigiMan 参画"
  },
  {
    id: "masuya",
    name: "増谷 大輔",
    nameEn: "Daisuke Masuya",
    position: "GM",
    officialImage: "/img/member/masuya-official.webp",
    privateImage: "/img/member/masuya.webp",
    career: "2014年 新卒で不動産会社入社、都心ハイグレードビル活用したB2Bアセットマネジメント。2017年 外資系コンサルティング会社入社、最年少マネージャーとして人事コンサルティング"
  },
  {
    id: "kikuchi",
    name: "菊池 幸平",
    nameEn: "Kohei Kikuchi",
    position: "GM",
    officialImage: "/img/member/kikuchi-official.webp",
    privateImage: "/img/member/kikuchi.webp",
    career: "2019年 キーエンス 入社、5期過去最高売上達成。マイクロスコープ担当として5年従事。新入社員育成担当。2024年3月 DigiMan 参画"
  },
  {
    id: "kokabu",
    name: "小甲 陽平",
    nameEn: "Yohei Kokabu",
    position: "MGR",
    officialImage: "/img/member/kokabu-official.webp",
    privateImage: "/img/member/kokabu.webp",
    career: "2016年 建築コンサルティング最大手企業入社、7年間住宅専門コンサルタント。建築・不動産事業者への受注支援ノウハウ販売、IS からFS まで営業従事。2023年11月 DigiMan 参画"
  },
  {
    id: "akimoto",
    name: "秋元 崇利",
    nameEn: "Takatoshi Akimoto",
    position: "Leader",
    officialImage: "/img/member/akimoto-official.webp",
    privateImage: "/img/member/akimoto.webp",
    career: "都内で2年間病院経営従事、プログラミングスクール通学。ラクスにフロントエンドエンジニア入社、大手通信・通販業界システム担当2年。多くの人と関わりたくDigiMan 入社"
  },
  {
    id: "okabe",
    name: "岡部 りさ",
    nameEn: "Risa Okabe",
    position: "MGR",
    officialImage: "/img/member/okabe-official.webp",
    privateImage: "/img/member/okabe.webp",
    career: "新卒でコールセンター事務入社。総務職志望で転職。総務を3年経験後 DigiMan 入社。経理未経験で入社も現在は月次PL会議で予測を立てる業務も担当"
  },
  {
    id: "miyoshi",
    name: "三善 一樹",
    nameEn: "Kazuki Miyoshi",
    position: "MGR",
    officialImage: "/img/member/miyoshi-official.webp",
    privateImage: "/img/member/miyoshi.webp",
    career: "2023年 リクルート 入社、リクルートエージェントでベンチャー~エンプラまで人材課題解決従事。IS~CS一気通貫担当。2024年1月 DigiMan 参画"
  },
  {
    id: "sakai",
    name: "堺 敏寿",
    nameEn: "Toshihisa Sakai",
    position: "Leader",
    officialImage: "/img/member/sakai-official.webp",
    privateImage: "/img/member/sakai.webp",
    career: "アパレル販売から営業転職。未経験で営業スタート、入社後5ヶ月目で社内売上実績2位達成"
  },
  {
    id: "todoroki",
    name: "轟 玲音",
    nameEn: "Reon Todoroki",
    position: "",
    officialImage: "/img/member/todoroki-official.webp",
    privateImage: "/img/member/todoroki.webp",
    career: "IT 専門学校卒業後、SES 営業でSNS 活用し多くのBP 獲得。オーストラリア1年半滞在しAI 活用して英語習得。帰国後DigiMan 入社、6ヶ月で社内売上1位達成"
  },
  {
    id: "matsui",
    name: "松居 和樹",
    nameEn: "Kazuki Matsui",
    position: "",
    officialImage: "/img/member/matsui-official.webp",
    privateImage: "/img/member/matsui.webp",
    career: "スポーツ量販店販売後、営業会社で5年従事。営業推進部門着任、最優秀賞受賞。営業学び直したくDigiMan 入社"
  },
  {
    id: "kawano",
    name: "川野 透也",
    nameEn: "Toya Kawano",
    position: "",
    officialImage: "/img/member/kawano-official.webp",
    privateImage: "/img/member/kawano.webp",
    career: "不動産会社集客部門マーケター新卒入社、SNS 領域で国内No1達成。6ヶ国海外展開、英語圏・中国語圏でNo1達成。多角的スキル習得目指しDigiMan 参画"
  },
  {
    id: "ikeda",
    name: "池田 愛",
    nameEn: "Ai Ikeda",
    position: "",
    officialImage: "/img/member/ikeda-official.webp",
    privateImage: "/img/member/ikeda.webp",
    career: "商業ビルデベロッパーでテナントリーシング営業従事、入社3ヶ月で第一四期契約数社内1位達成。長期キャリア形成のため営業を学びDigiMan 入社"
  },
  {
    id: "tsuboi",
    name: "坪井 秀斗",
    nameEn: "Shuto Tsuboi",
    position: "",
    officialImage: "/img/member/tsuboi-official.webp",
    privateImage: "/img/member/tsuboi.webp",
    career: "新卒で製造業グループ会社入社後転職。成長と新環境求めて2025年5月 DigiMan 入社"
  },
  {
    id: "nakamura",
    name: "中村 凌",
    nameEn: "Ryo Nakamura",
    position: "",
    officialImage: "/img/member/nakamura-official.webp",
    privateImage: "/img/member/nakamura.webp",
    career: "新卒でガリバー中古車販売入社。広い視野で営業スキル磨くため転職、社会人2年目の夏にDigiMan 参画"
  },
  {
    id: "yamauchi",
    name: "山内 菜海",
    nameEn: "Nami Yamauchi",
    position: "",
    officialImage: "/img/member/yamauchi-official.webp",
    privateImage: "/img/member/yamauchi.webp",
    career: "美容専門学校卒業後アイリスト入社。事務職転職志望、日鉄グループ企業で事務3年経験。事務職として求められる人材になるべくDigiMan 入社"
  },
  {
    id: "ohmichi",
    name: "大道 紘子",
    nameEn: "Hiroko Ohmichi",
    position: "",
    officialImage: "/img/member/ohmichi-official.webp",
    privateImage: "/img/member/ohmichi.webp",
    career: "新卒で大手美容外科カウンセラー入社。医療特化型人材紹介会社でRA・CA 経験、採用業務に魅力を感じDigiMan 入社"
  },
  {
    id: "miyagi",
    name: "宮城 啓生",
    nameEn: "Keisho Miyagi",
    position: "",
    officialImage: "/img/member/miyagi-official.webp",
    privateImage: "/img/member/miyagi.webp",
    career: "4年制大学卒業後、投資用不動産販売・リサイクル訪問営業で2社勤務。美容業で起業、IS 業務委託従事。30歳節目に社員として学び直したくDigiMan 入社"
  },
  {
    id: "namai",
    name: "生井 響",
    nameEn: "Hibiki Namai",
    position: "",
    officialImage: "/img/member/namai-official.webp",
    privateImage: "/img/member/namai.webp",
    career: "イギリスの大学進学、約4年間経営学専攻。新卒としてDigiMan 入社"
  },
  {
    id: "shimizu",
    name: "清水 陸斗",
    nameEn: "Rikuto Shimizu",
    position: "",
    officialImage: "/img/member/shimizu-official.webp",
    privateImage: "/img/member/shimizu.webp",
    career: "建築資材メーカー新卒入社、1年半営業従事。商社へのルート訪問営業担当。顧客信頼関係構築と体系的営業手法習得目指しDigiMan 入社"
  },
];

// Modal Component - デスクトップ詳細ページ風のデザイン
function MemberModal({ member, isOpen, onClose }: { member: Member | null; isOpen: boolean; onClose: () => void }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !member) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Modal Content */}
      <div
        className="relative bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{
          animation: "modalSlideIn 0.3s ease-out",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center transition-all hover:scale-105"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#334155" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="grid md:grid-cols-2">
          {/* Left: Private Photo */}
          <div className="relative aspect-square md:aspect-auto md:min-h-[500px] bg-gradient-to-br from-slate-100 to-slate-200">
            <Image
              src={member.privateImage}
              alt={member.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Right: Info */}
          <div className="p-8 md:p-10 flex flex-col justify-center">
            {/* Position Badge */}
            {member.position && (
              <div className="mb-4">
                <span className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm font-semibold px-5 py-2 rounded-full shadow-lg shadow-blue-500/25">
                  {member.position}
                </span>
              </div>
            )}

            {/* Name */}
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              {member.name}
            </h2>
            <p className="text-slate-400 text-sm tracking-wider mb-8">{member.nameEn}</p>

            {/* Career */}
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-8 h-px bg-slate-300" />
                Career
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {member.career}
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

// Member Card Component - オフィシャル写真を使用
function MemberCard({ member, onClick, delay }: { member: Member; onClick: () => void; delay: number }) {
  return (
    <FadeInUp delay={delay}>
      <button
        onClick={onClick}
        className="group w-full text-left bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-transparent hover:shadow-2xl transition-all duration-500"
      >
        {/* Official Photo (Green Background) */}
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-emerald-400 to-teal-500">
          <Image
            src={member.officialImage}
            alt={member.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
            <span className="text-white font-medium flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              詳しく見る
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="p-5">
          {member.position && (
            <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-2">
              {member.position}
            </span>
          )}
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
            {member.name}
          </h3>
          <p className="text-sm text-slate-400">{member.nameEn}</p>
        </div>
      </button>
    </FadeInUp>
  );
}

export default function MembersPage() {
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (member: Member) => {
    setSelectedMember(member);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedMember(null), 300);
  };

  // Escape key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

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
            <FadeInUp className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-slate-600 mb-6 border border-slate-200/50 shadow-sm">
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                Our Team
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                  Member
                </span>
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed">
                DigiManを支える、多様なバックグラウンドを持つメンバーたち。
                <br className="hidden md:block" />
                それぞれの経験と専門性を活かし、営業の新しいスタンダードを創造しています。
              </p>
            </FadeInUp>
          </div>
        </section>

        {/* Members Grid Section */}
        <section className="py-10 md:py-14 bg-white">
          <div className="container">
            {/* Executive Members */}
            <FadeInUp className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Executive</h2>
              <p className="text-slate-500">経営陣</p>
            </FadeInUp>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-20">
              {members.slice(0, 2).map((member, index) => (
                <MemberCard
                  key={member.id}
                  member={member}
                  onClick={() => openModal(member)}
                  delay={index * 50}
                />
              ))}
            </div>

            {/* Management Members */}
            <FadeInUp className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Management</h2>
              <p className="text-slate-500">マネジメント</p>
            </FadeInUp>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-20">
              {members.slice(2, 10).map((member, index) => (
                <MemberCard
                  key={member.id}
                  member={member}
                  onClick={() => openModal(member)}
                  delay={index * 50}
                />
              ))}
            </div>

            {/* Other Members */}
            <FadeInUp className="mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Member</h2>
              <p className="text-slate-500">メンバー</p>
            </FadeInUp>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {members.slice(10).map((member, index) => (
                <MemberCard
                  key={member.id}
                  member={member}
                  onClick={() => openModal(member)}
                  delay={index * 50}
                />
              ))}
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
                一緒に働きませんか？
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
                  採用情報を見る
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-transparent text-white font-semibold px-10 py-5 rounded-2xl border-2 border-white/50 hover:bg-white/10 hover:border-white transition-all duration-300 hover:-translate-y-1 text-lg"
                >
                  お問い合わせ
                </Link>
              </div>
            </FadeInUp>
          </div>
        </section>
      </main>
      <Footer />

      {/* Modal */}
      <MemberModal
        member={selectedMember}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </>
  );
}
