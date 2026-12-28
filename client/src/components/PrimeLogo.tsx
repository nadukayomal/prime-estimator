import React from "react";

interface PrimeLogoProps {
  variant?: "dark" | "light";
  animated?: boolean;
  className?: string;
}

export function PrimeLogoMark({
  variant = "dark",
  className = "w-9 h-9",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const primary = variant === "light" ? "#FFFFFF" : "#082537";
  const gold = "#E7B650";

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 82 L100 18 L182 82"
        fill="none"
        stroke={primary}
        strokeWidth="18"
      />
      <rect x="36" y="88" width="24" height="98" fill={gold} />
      <path
        fill={primary}
        fillRule="evenodd"
        d="M72 92H128C170 92 170 156 128 156H102V186H72Z M102 115V133H125C138 133 138 115 125 115Z"
      />
      <rect x="87" y="52" width="11" height="11" fill={gold} />
      <rect x="102" y="52" width="11" height="11" fill={gold} />
      <rect x="87" y="67" width="11" height="11" fill={gold} />
      <rect x="102" y="67" width="11" height="11" fill={gold} />
    </svg>
  );
}

export function PrimeLogoFull({
  variant = "dark",
  animated = true,
  className = "",
}: PrimeLogoProps) {
  const primary = variant === "light" ? "#FFFFFF" : "#082537";
  const gold = "#E7B650";
  const anim = animated ? "prime-anim" : "";

  return (
    <div
      className={`inline-flex items-center gap-4 sm:gap-6 select-none ${className}`}
      style={{ fontFamily: "var(--font-montserrat), sans-serif", color: primary }}
    >
      <svg
        viewBox="0 0 200 200"
        className="w-14 h-14 sm:w-20 sm:h-20 shrink-0"
        aria-hidden="true"
      >
        <path
          className={animated ? `${anim} prime-roof` : ""}
          d="M18 82 L100 18 L182 82"
          fill="none"
          stroke={primary}
          strokeWidth="18"
        />
        <rect
          className={animated ? `${anim} prime-bar` : ""}
          x="36"
          y="88"
          width="24"
          height="98"
          fill={gold}
        />
        <path
          className={animated ? `${anim} prime-p` : ""}
          fill={primary}
          fillRule="evenodd"
          d="M72 92H128C170 92 170 156 128 156H102V186H72Z M102 115V133H125C138 133 138 115 125 115Z"
        />
        <rect
          className={animated ? `${anim} prime-win` : ""}
          style={animated ? { animationDelay: "0s" } : undefined}
          x="87"
          y="52"
          width="11"
          height="11"
          fill={gold}
        />
        <rect
          className={animated ? `${anim} prime-win` : ""}
          style={animated ? { animationDelay: "0.1s" } : undefined}
          x="102"
          y="52"
          width="11"
          height="11"
          fill={gold}
        />
        <rect
          className={animated ? `${anim} prime-win` : ""}
          style={animated ? { animationDelay: "0.2s" } : undefined}
          x="87"
          y="67"
          width="11"
          height="11"
          fill={gold}
        />
        <rect
          className={animated ? `${anim} prime-win` : ""}
          style={animated ? { animationDelay: "0.3s" } : undefined}
          x="102"
          y="67"
          width="11"
          height="11"
          fill={gold}
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
            animated ? `${anim} prime-t1` : ""
          }`}
        >
          PRIME
        </span>
        <span
          className={`text-base sm:text-xl font-extrabold tracking-wide ${
            animated ? `${anim} prime-t2` : ""
          }`}
          style={{ color: gold }}
        >
          ESTIMATOR
        </span>
        <span
          className={`text-[9px] sm:text-[10px] font-semibold tracking-[0.18em] uppercase mt-1.5 opacity-80 ${
            animated ? `${anim} prime-tag` : ""
          }`}
        >
          ACCURATE ESTIMATES | SMARTER BUILDS
        </span>
      </div>
    </div>
  );
}
