import React from "react";

interface AutheraLogoProps {
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
}

export function AutheraLogo({ showTagline = false, size = "md" }: AutheraLogoProps) {
  const dimensions = {
    sm: { box: "w-7 h-7", title: "text-base", sub: "text-[9px]" },
    md: { box: "w-9 h-9", title: "text-lg", sub: "text-[10px]" },
    lg: { box: "w-12 h-12", title: "text-2xl", sub: "text-xs" },
  }[size];

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Monograma oficial A + Check com gradiente Violeta (#8B5CF6) -> Ciano (#38BDF8) */}
      <div className={`${dimensions.box} relative shrink-0`}>
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_0_12px_rgba(139,92,246,0.45)]"
        >
          <defs>
            <linearGradient id="autheraBrandGrad" x1="8" y1="56" x2="56" y2="8" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          {/* Perna esquerda e ápice do A */}
          <path
            d="M32 8L11 54H20.5L32 27.5L38.2 41.5L45.5 34.5L32 8Z"
            fill="url(#autheraBrandGrad)"
          />
          {/* Perna direita inferior do A */}
          <path
            d="M42.5 47.5L45.5 54H54.5L48.5 41L42.5 47.5Z"
            fill="url(#autheraBrandGrad)"
          />
          {/* Check integrado cruzando o A */}
          <path
            d="M21 36.5L30.5 45.5L56 19.5L51.5 15L30.5 36.5L25.5 32L21 36.5Z"
            fill="url(#autheraBrandGrad)"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <div className={`font-display font-bold tracking-[0.14em] text-white ${dimensions.title}`}>
          AUTHERA<span className="font-normal tracking-normal text-zinc-400 ml-1.5 text-xs">LABS</span>
        </div>
        {showTagline && (
          <span className={`${dimensions.sub} font-sans tracking-[0.16em] text-zinc-400 mt-1`}>
            Identity, verified.
          </span>
        )}
      </div>
    </div>
  );
}