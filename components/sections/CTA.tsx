import Link from "next/link";

export default function CTA() {
  return (
    <section
      className="py-20"
      style={{
        background: "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 50%, #7DD3FC 100%)",
      }}
    >
      <div className="container text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
          営業の課題、一緒に解決しませんか？
        </h2>
        <p className="text-white/80 mb-8 max-w-2xl mx-auto">
          まずはお気軽にご相談ください。貴社の営業課題をヒアリングし、
          最適なソリューションをご提案いたします。
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="btn bg-white text-[#0EA5E9] hover:bg-[var(--neutral-100)]"
          >
            まずは相談する
          </Link>
          <Link
            href="/contact"
            className="btn bg-white/20 backdrop-blur-sm text-white border-2 border-white hover:bg-white hover:text-[#0EA5E9] transition-all"
          >
            資料請求
          </Link>
        </div>
      </div>
    </section>
  );
}
