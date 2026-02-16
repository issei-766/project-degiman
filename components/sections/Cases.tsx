import Link from "next/link";

const cases = [
  {
    id: 1,
    company: "アズビル株式会社",
    category: "営業代行",
    description: "記事の内容を要約したようなタイトルをここに",
    employees: "従業員数：100名以上",
    logo: "azbil",
  },
  {
    id: 2,
    company: "フリー株式会社",
    category: "営業代行",
    description: "記事の内容を要約したようなタイトルをここに",
    employees: "従業員数：100名以上",
    logo: "freee",
  },
  {
    id: 3,
    company: "Sansan株式会社",
    category: "営業代行",
    description: "記事の内容を要約したようなタイトルをここに",
    employees: "従業員数：100名以上",
    logo: "sansan",
  },
];

export default function Cases() {
  return (
    <section className="section bg-white">
      <div className="container">
        {/* Case Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {cases.map((caseItem) => (
            <div
              key={caseItem.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Card Image */}
              <div className="relative h-48 bg-gradient-to-br from-[var(--neutral-100)] to-[var(--neutral-200)]">
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <span className="bg-white px-3 py-1 rounded text-xs font-medium text-[var(--neutral-600)]">
                    {caseItem.logo}
                  </span>
                  <span className="bg-[var(--primary-500)] text-white px-3 py-1 rounded text-xs">
                    DigiMan
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <span className="text-xs text-[var(--primary-500)] font-medium">
                  {caseItem.category}
                </span>
                <h3 className="text-lg font-bold text-[var(--neutral-900)] mt-1 mb-2">
                  {caseItem.company}
                </h3>
                <p className="text-sm text-[var(--neutral-600)] mb-4">
                  {caseItem.description}
                </p>
                <p className="text-xs text-[var(--neutral-400)]">
                  {caseItem.employees}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/cases" className="btn btn-primary">
            事例をもっと見る
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            まずは相談する
          </Link>
        </div>
      </div>
    </section>
  );
}
