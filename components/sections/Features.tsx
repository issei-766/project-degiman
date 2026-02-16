import Link from "next/link";
import Image from "next/image";

export default function Features() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--neutral-900)] mb-4">
            サービスの特徴
          </h2>
          <p className="text-sm md:text-base font-medium tracking-widest text-[#0EA5E9] uppercase mb-4">
            FEATURES
          </p>
          <div className="w-12 h-1 bg-[#0EA5E9] mx-auto rounded-full" />
        </div>

        {/* Feature 01 */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span
              className="w-10 h-10 rounded-full text-white flex items-center justify-center font-bold"
              style={{
                backgroundImage: "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)",
              }}
            >
              01
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-bold text-[var(--neutral-900)] text-center mb-6">
            Salesの総合商社として営業を360°サポート
          </h3>

          {/* Sales 360 Image */}
          <div className="max-w-3xl mx-auto mb-6">
            <Image
              src="/sales360.png"
              alt="Sales 360° Support - DX支援・AI支援、営業代行、営業コンサルティング"
              width={800}
              height={400}
              className="w-full h-auto"
            />
          </div>

          <div className="text-center">
            <Link
              href="/service"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-base text-white transition-colors"
              style={{
                backgroundImage: "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)",
              }}
            >
              サービス概要をみる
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

        {/* Feature 02 */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span
              className="w-10 h-10 rounded-full text-white flex items-center justify-center font-bold"
              style={{
                backgroundImage: "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)",
              }}
            >
              02
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-bold text-[var(--neutral-900)] text-center mb-4">
            成果に直結する営業の"あたりまえ"を抜け漏れなく最高品質で提供
          </h3>
          <p className="text-[var(--neutral-600)] text-center mb-6 max-w-3xl mx-auto">
            商材理解から戦略設計、実行・改善、ナレッジ化までハンズオンで伴走します。
          </p>

          {/* Process Comparison - Editorial Style */}
          <div className="max-w-5xl mx-auto bg-[#F8FAFC] rounded-2xl p-6 md:p-8">
            {/* Header */}
            <div className="hidden md:grid grid-cols-12 text-xs font-bold text-[var(--neutral-400)] uppercase tracking-widest border-b border-[var(--neutral-200)] pb-3 mb-2 px-2">
              <div className="col-span-3">No.</div>
              <div className="col-span-9 grid grid-cols-2 gap-6">
                <div>Current Issues (Before)</div>
                <div className="text-[#0EA5E9]">DigiMan Solution (After)</div>
              </div>
            </div>

            {/* Row 01 */}
            <div className="group py-4 border-b border-[var(--neutral-200)] hover:bg-white/50 transition-colors px-2 -mx-2 rounded-xl">
              <div className="flex flex-col md:flex-row md:items-center">
                <div className="w-full md:w-3/12 flex items-center gap-3 mb-3 md:mb-0">
                  <span className="text-2xl font-bold text-[var(--neutral-200)] group-hover:text-[#0EA5E9] transition-colors">01</span>
                  <span className="font-bold text-[var(--neutral-700)] text-sm">キャッチアップ</span>
                </div>
                <div className="w-full md:w-9/12 grid md:grid-cols-2 gap-4 items-center">
                  <div className="text-xs text-[var(--neutral-400)] space-y-1">
                    <p className="flex items-start gap-2"><span className="text-[var(--neutral-300)]">✕</span> 商材理解が浅いまま営業開始</p>
                    <p className="flex items-start gap-2"><span className="text-[var(--neutral-300)]">✕</span> 市場・競合研究不足</p>
                  </div>
                  <div className="bg-gradient-to-r from-[#F0F9FF] to-white border-l-4 border-[#0EA5E9] rounded-r-lg p-3 shadow-sm">
                    <div className="text-sm font-bold text-[#0c4a6e] space-y-1">
                      <p className="flex items-start gap-2"><span className="text-[#0EA5E9]">✓</span> 商材・顧客・市場を本質的理解</p>
                      <p className="flex items-start gap-2"><span className="text-[#0EA5E9]">✓</span> 実証知から仮説を構築</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 02 */}
            <div className="group py-4 border-b border-[var(--neutral-200)] hover:bg-white/50 transition-colors px-2 -mx-2 rounded-xl">
              <div className="flex flex-col md:flex-row md:items-center">
                <div className="w-full md:w-3/12 flex items-center gap-3 mb-3 md:mb-0">
                  <span className="text-2xl font-bold text-[var(--neutral-200)] group-hover:text-[#0EA5E9] transition-colors">02</span>
                  <span className="font-bold text-[var(--neutral-700)] text-sm">戦略立案</span>
                </div>
                <div className="w-full md:w-9/12 grid md:grid-cols-2 gap-4 items-center">
                  <div className="text-xs text-[var(--neutral-400)] space-y-1">
                    <p className="flex items-start gap-2"><span className="text-[var(--neutral-300)]">✕</span> 課題解決より商品説明がメイン</p>
                    <p className="flex items-start gap-2"><span className="text-[var(--neutral-300)]">✕</span> KPI設計が弱い</p>
                  </div>
                  <div className="bg-gradient-to-r from-[#F0F9FF] to-white border-l-4 border-[#0EA5E9] rounded-r-lg p-3 shadow-sm">
                    <div className="text-sm font-bold text-[#0c4a6e] space-y-1">
                      <p className="flex items-start gap-2"><span className="text-[#0EA5E9]">✓</span> 定性・定量両面から戦略立案</p>
                      <p className="flex items-start gap-2"><span className="text-[#0EA5E9]">✓</span> 膨大なデータと良質リスト活用</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 03 */}
            <div className="group py-4 border-b border-[var(--neutral-200)] hover:bg-white/50 transition-colors px-2 -mx-2 rounded-xl">
              <div className="flex flex-col md:flex-row md:items-center">
                <div className="w-full md:w-3/12 flex items-center gap-3 mb-3 md:mb-0">
                  <span className="text-2xl font-bold text-[var(--neutral-200)] group-hover:text-[#0EA5E9] transition-colors">03</span>
                  <span className="font-bold text-[var(--neutral-700)] text-sm">施策実行</span>
                </div>
                <div className="w-full md:w-9/12 grid md:grid-cols-2 gap-4 items-center">
                  <div className="text-xs text-[var(--neutral-400)] space-y-1">
                    <p className="flex items-start gap-2"><span className="text-[var(--neutral-300)]">✕</span> 量重視で質が伴わない</p>
                    <p className="flex items-start gap-2"><span className="text-[var(--neutral-300)]">✕</span> 業務委託中心で責任感希薄</p>
                  </div>
                  <div className="bg-gradient-to-r from-[#F0F9FF] to-white border-l-4 border-[#0EA5E9] rounded-r-lg p-3 shadow-sm">
                    <div className="text-sm font-bold text-[#0c4a6e] space-y-1">
                      <p className="flex items-start gap-2"><span className="text-[#0EA5E9]">✓</span> フル出社の自社メンバー運営</p>
                      <p className="flex items-start gap-2"><span className="text-[#0EA5E9]">✓</span> 強いコミットと高速PDCA</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 04 */}
            <div className="group py-4 border-b border-[var(--neutral-200)] hover:bg-white/50 transition-colors px-2 -mx-2 rounded-xl">
              <div className="flex flex-col md:flex-row md:items-center">
                <div className="w-full md:w-3/12 flex items-center gap-3 mb-3 md:mb-0">
                  <span className="text-2xl font-bold text-[var(--neutral-200)] group-hover:text-[#0EA5E9] transition-colors">04</span>
                  <span className="font-bold text-[var(--neutral-700)] text-sm">効果検証</span>
                </div>
                <div className="w-full md:w-9/12 grid md:grid-cols-2 gap-4 items-center">
                  <div className="text-xs text-[var(--neutral-400)] space-y-1">
                    <p className="flex items-start gap-2"><span className="text-[var(--neutral-300)]">✕</span> 実行して終わり</p>
                    <p className="flex items-start gap-2"><span className="text-[var(--neutral-300)]">✕</span> 検証が曖昧</p>
                  </div>
                  <div className="bg-gradient-to-r from-[#F0F9FF] to-white border-l-4 border-[#0EA5E9] rounded-r-lg p-3 shadow-sm">
                    <div className="text-sm font-bold text-[#0c4a6e] space-y-1">
                      <p className="flex items-start gap-2"><span className="text-[#0EA5E9]">✓</span> 成功・失敗要因を精緻に分析</p>
                      <p className="flex items-start gap-2"><span className="text-[#0EA5E9]">✓</span> 感覚ではなくデータで判断</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 05 */}
            <div className="group py-4 hover:bg-white/50 transition-colors px-2 -mx-2 rounded-xl">
              <div className="flex flex-col md:flex-row md:items-center">
                <div className="w-full md:w-3/12 flex items-center gap-3 mb-3 md:mb-0">
                  <span className="text-2xl font-bold text-[var(--neutral-200)] group-hover:text-[#0EA5E9] transition-colors">05</span>
                  <span className="font-bold text-[var(--neutral-700)] text-sm">改善・ナレッジ化</span>
                </div>
                <div className="w-full md:w-9/12 grid md:grid-cols-2 gap-4 items-center">
                  <div className="text-xs text-[var(--neutral-400)] space-y-1">
                    <p className="flex items-start gap-2"><span className="text-[var(--neutral-300)]">✕</span> 再現性のない改善案</p>
                    <p className="flex items-start gap-2"><span className="text-[var(--neutral-300)]">✕</span> 稼働が資産にならない</p>
                  </div>
                  <div className="bg-gradient-to-r from-[#F0F9FF] to-white border-l-4 border-[#0EA5E9] rounded-r-lg p-3 shadow-sm">
                    <div className="text-sm font-bold text-[#0c4a6e] space-y-1">
                      <p className="flex items-start gap-2"><span className="text-[#0EA5E9]">✓</span> 再現性のあるノウハウへ転換</p>
                      <p className="flex items-start gap-2"><span className="text-[#0EA5E9]">✓</span> プロセスごとの仕組み化提案</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-12">
          <h4 className="text-xl font-bold text-center text-[var(--neutral-900)] mb-6">
            数値で見る成果改善
          </h4>
          <div className="max-w-4xl mx-auto">
            <Image
              src="/accomplishment.png"
              alt="数値で見る成果改善 - 業界SDR平均アポ率3%→6%、業界BDR平均アポ率1%→2.5%、商談受注率20%→30%"
              width={900}
              height={250}
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Feature 03 */}
        <div>
          <div className="flex items-center justify-center gap-2 mb-6">
            <span
              className="w-10 h-10 rounded-full text-white flex items-center justify-center font-bold"
              style={{
                backgroundImage: "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)",
              }}
            >
              03
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-bold text-[var(--neutral-900)] text-center mb-4">
            AIのフル活用で営業プロセスを仕組みごとアップグレード
          </h3>
          <p className="text-[var(--neutral-600)] text-center mb-6 max-w-3xl mx-auto">
            自社でAIを徹底活用して得た実践知を、代行支援にもそのまま応用。
          </p>

          <div className="grid md:grid-cols-2 gap-6 items-center max-w-5xl mx-auto">
            {/* Sales Process Image */}
            <div className="flex justify-center">
              <Image
                src="/sales-process.png"
                alt="営業プロセスへのAI活用"
                width={400}
                height={400}
                className="w-full max-w-sm h-auto"
              />
            </div>

            {/* Text */}
            <div>
              <h4 className="text-xl font-bold text-[var(--neutral-900)] mb-4">
                営業オペレーションへのAI活用から、
                <br />
                現場への定着まで。
              </h4>
              <p className="text-[var(--neutral-600)] leading-relaxed">
                "AI×人"で生産性と品質を、
                <br />
                両立する営業モデルを構築します。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
