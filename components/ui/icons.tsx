import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 16, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };
}

export function ArrowRight({ size, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })}>
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}

export function ArrowLeft({ size, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })}>
      <path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5" />
    </svg>
  );
}

export function External({ size, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })}>
      <path d="M6.5 3.5h-3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-3" />
      <path d="M9.5 2.5h4v4M13.5 2.5 7.5 8.5" />
    </svg>
  );
}

export function Check({ size, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })}>
      <path d="m2.5 8.5 3.5 3.5 7.5-8" />
    </svg>
  );
}

export function Code({ size, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })}>
      <path d="m5.5 11.5-3.5-3.5 3.5-3.5M10.5 4.5 14 8l-3.5 3.5" />
    </svg>
  );
}

export function Monitor({ size, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })}>
      <rect x="1.5" y="2.5" width="13" height="9" rx="1" />
      <path d="M5.5 14.5h5M8 11.5v3" />
    </svg>
  );
}

export function Sun({ size, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })}>
      <circle cx="8" cy="8" r="3" />
      <path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1 1M12 12l1 1M13 3l-1 1M4 12l-1 1" />
    </svg>
  );
}

export function Moon({ size, ...props }: IconProps) {
  return (
    <svg {...base({ size, ...props })}>
      <path d="M13.5 9.5A6 6 0 0 1 6.5 2.5a6 6 0 1 0 7 7Z" />
    </svg>
  );
}
