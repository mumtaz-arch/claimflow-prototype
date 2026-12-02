import React from "react";

interface LogoProps {
  variant?: "dark" | "light" | "mono-black" | "mono-white";
  size?: number;
  className?: string;
}

export function ClaimFlowSymbol({
  variant = "light",
  size = 32,
  className,
}: LogoProps) {
  const cFill =
    variant === "dark" || variant === "mono-white"
      ? "#FFFFFF"
      : variant === "mono-black"
        ? "#000000"
        : "#172B3D";
  const topBarFill =
    variant === "dark"
      ? "#CBD5E1"
      : variant === "mono-white"
        ? "#FFFFFF"
        : variant === "mono-black"
          ? "#000000"
          : "#34495E";
  const accentFill =
    variant === "mono-white"
      ? "#FFFFFF"
      : variant === "mono-black"
        ? "#000000"
        : "#18A999";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M34 11.5H19C13.753 11.5 9.5 15.753 9.5 21V27C9.5 32.247 13.753 36.5 19 36.5H34V30.5H19.5C17.291 30.5 15.5 28.709 15.5 26.5V21.5C15.5 19.291 17.291 17.5 19.5 17.5H34V11.5Z"
        fill={cFill}
      />
      <rect x="20" y="21" width="18" height="4.5" rx="1.25" fill={topBarFill} />
      <rect x="20" y="27.25" width="12.5" height="4.25" rx="1.25" fill={accentFill} />
    </svg>
  );
}
