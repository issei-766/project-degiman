"use client";

import Image from "next/image";

// Company logo files from img/company folder
const logoRow1 = [
  "Clip path group.png",
  "Clip path group (1).png",
  "Clip path group (2).png",
  "Clip path group (3).png",
  "Clip path group (4).png",
  "Clip path group (5).png",
  "Clip path group (6).png",
  "Clip path group (7).png",
];

const logoRow2 = [
  "Clip path group (8).png",
  "Clip path group (9).png",
  "Clip path group (10).png",
  "Clip path group (11).png",
  "Clip path group (12).png",
  "Clip path group (13).png",
  "Clip path group (14).png",
  "Clip path group (15).png",
];

const logoRow3 = [
  "Clip path group (16).png",
  "Clip path group (17).png",
  "Clip path group (18).png",
  "Group.png",
  "Clip path group (19).png",
  "Clip path group (20).png",
  "Clip path group (21).png",
  "Clip path group (22).png",
];

interface LogoSliderProps {
  logos: string[];
  direction: "left" | "right";
  duration?: number;
}

function LogoSlider({ logos, direction, duration = 30 }: LogoSliderProps) {
  // Double the logos for seamless infinite scroll
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className="relative overflow-hidden py-4">
      <div
        className="flex gap-8 items-center"
        style={{
          animation: `scroll-${direction} ${duration}s linear infinite`,
          width: "max-content",
        }}
      >
        {duplicatedLogos.map((logo, index) => (
          <div
            key={`${logo}-${index}`}
            className="flex-shrink-0 w-32 h-16 bg-white rounded-lg shadow-sm border border-[var(--neutral-100)] flex items-center justify-center p-3 hover:shadow-md transition-shadow"
          >
            <Image
              src={`/img/company/${logo}`}
              alt="支援企業ロゴ"
              width={100}
              height={40}
              className="w-auto h-auto max-w-full max-h-full object-contain"
            />
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes scroll-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}

export default function Achievements() {
  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--neutral-900)] mb-4">
            支援実績
          </h2>
          <p className="text-sm md:text-base font-medium tracking-widest text-[#0EA5E9] uppercase mb-4">
            ACHIEVEMENTS
          </p>
          <div className="w-12 h-1 bg-[#0EA5E9] mx-auto rounded-full" />
        </div>

        <p className="text-center text-[var(--neutral-600)] mb-12 max-w-2xl mx-auto">
          スタートアップから大手まで、営業の立ち上げから加速までを一気通貫で伴走。
          <br />
          100社120サービス以上の支援実績があります。
        </p>

        {/* Logo Sliders */}
        <div className="space-y-2">
          {/* Row 1 - Left to Right */}
          <LogoSlider logos={logoRow1} direction="left" duration={60} />

          {/* Row 2 - Right to Left */}
          <LogoSlider logos={logoRow2} direction="right" duration={70} />

          {/* Row 3 - Left to Right */}
          <LogoSlider logos={logoRow3} direction="left" duration={65} />
        </div>
      </div>
    </section>
  );
}
