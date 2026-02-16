"use client";

import Link from "next/link";
import Image from "next/image";

const links = [
  {
    href: "/about",
    label: "Company",
    title: "会社案内",
    icon: "building",
    bgColor: "from-[#0EA5E9] to-[#0284C7]",
    image: "/company-card.png",
  },
  {
    href: "/service",
    label: "Service",
    title: "事業内容",
    icon: "briefcase",
    bgColor: "from-[#8B5CF6] to-[#7C3AED]",
    image: "/service-card.png",
  },
];

function BuildingIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3 21h18" />
      <path d="M5 21V7l8-4v18" />
      <path d="M19 21V11l-6-4" />
      <path d="M9 9v.01" />
      <path d="M9 12v.01" />
      <path d="M9 15v.01" />
      <path d="M9 18v.01" />
    </svg>
  );
}

function BriefcaseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      <path d="M6 12h4" />
      <path d="M14 12h4" />
    </svg>
  );
}

export default function LinkCards() {
  return (
    <section className="section bg-[var(--neutral-100)]">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative rounded-2xl overflow-hidden h-64 flex flex-col justify-end p-8 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02]"
            >
              {/* Background Image */}
              <Image
                src={link.image}
                alt={link.title}
                fill
                className="object-cover"
                priority
              />

              {/* Animated background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/0 group-hover:from-white/10 group-hover:to-white/20 transition-all duration-500" />

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

              {/* Floating Icon */}
              <div className="absolute top-6 right-6 w-16 h-16 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:bg-white/20 transition-all duration-500">
                {link.icon === "building" ? (
                  <BuildingIcon className="w-8 h-8 text-white/80 group-hover:text-white transition-colors duration-300" />
                ) : (
                  <BriefcaseIcon className="w-8 h-8 text-white/80 group-hover:text-white transition-colors duration-300" />
                )}
              </div>

              {/* Decorative animated circles */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-white/5 group-hover:scale-150 group-hover:border-white/10 transition-all duration-700" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-white/5 group-hover:scale-125 group-hover:border-white/5 transition-all duration-1000" />

              {/* Content */}
              <div className="relative z-10">
                <p className="text-sm text-white/80 mb-1 group-hover:text-white transition-colors duration-300">
                  {link.label}
                </p>
                <h3 className="text-2xl font-bold text-white group-hover:translate-x-2 transition-transform duration-300">
                  {link.title}
                </h3>
              </div>

              {/* Arrow Button with animation */}
              <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300 overflow-hidden">
                <div className="relative flex items-center justify-center">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transform group-hover:translate-x-6 transition-transform duration-300"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="absolute transform -translate-x-6 group-hover:translate-x-0 transition-transform duration-300"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
