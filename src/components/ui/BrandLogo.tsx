import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

/** Official Blakcofi Aperture Cup logo lockup. */
export function BrandLogo({ variant = "dark", className = "" }: BrandLogoProps) {
  const boxFill = variant === "dark" ? "#0E0D0C" : "#F5F2EC";
  const cupFill = variant === "dark" ? "#F5F2EC" : "#0E0D0C";
  const textFill = variant === "dark" ? "#0E0D0C" : "#F5F2EC";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="0" y="0" width="48" height="48" rx="12" fill={boxFill} />
        <path
          d="M14 14H34L30 30C29.4 32.4 27.2 34 24.7 34H23.3C20.8 34 18.6 32.4 18 30L14 14Z"
          fill={cupFill}
        />
        <path
          d="M34 17H37C38.7 17 40 18.3 40 20V22C40 23.7 38.7 25 37 25H32.5"
          stroke="#C85A32"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="24" cy="9" r="2.2" fill="#C85A32" />
      </svg>
      <span
        className="text-xl font-extrabold tracking-tight leading-none"
        style={{ color: textFill }}
      >
        blakcofi<span style={{ color: "#C85A32" }}>.</span>
      </span>
    </span>
  );
}
