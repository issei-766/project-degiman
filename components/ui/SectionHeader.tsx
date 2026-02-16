interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`mb-12 ${align === "center" ? "text-center" : "text-left"} ${className}`}
    >
      <h2 className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)] leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sm text-[var(--neutral-400)] tracking-widest uppercase">
          {subtitle}
        </p>
      )}
    </div>
  );
}
