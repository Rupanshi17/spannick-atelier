import { useEffect, useState } from "react";

/**
 * Two-act cinematic welcome animation.
 * Act I  (0.0s – 2.2s): Gold hairline draws across, crest reveals, "EST. MCMXXIV" fades in.
 * Act II (2.2s – 4.6s): Crest dissolves, monogram "S" expands, wordmark "SPANNICK" reveals,
 *                       black curtains part vertically to unveil the site.
 */
export function WelcomeIntro() {
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("spannick-intro") === "1") {
      setGone(true);
      return;
    }
    const t1 = setTimeout(() => setStage(1), 60);     // start Act I
    const t2 = setTimeout(() => setStage(2), 2200);   // start Act II
    const t3 = setTimeout(() => setStage(3), 4200);   // curtains part
    const t4 = setTimeout(() => {
      setGone(true);
      sessionStorage.setItem("spannick-intro", "1");
    }, 5200);
    return () => {
      [t1, t2, t3, t4].forEach(clearTimeout);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
    >
      {/* Curtains (split vertically in Act II finale) */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 bg-midnight transition-transform duration-[1100ms] ease-[cubic-bezier(0.77,0,0.175,1)]"
        style={{ transform: stage >= 3 ? "translateX(-101%)" : "translateX(0)" }}
      />
      <div
        className="absolute inset-y-0 right-0 w-1/2 bg-midnight transition-transform duration-[1100ms] ease-[cubic-bezier(0.77,0,0.175,1)]"
        style={{ transform: stage >= 3 ? "translateX(101%)" : "translateX(0)" }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.6)_100%)]" />

      {/* Center stage */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
        {/* Hairline gold rule – draws in */}
        <div className="relative h-px w-[72vw] max-w-xl overflow-hidden mb-8">
          <div
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 bg-gold transition-all duration-[1400ms] ease-[cubic-bezier(0.77,0,0.175,1)]"
            style={{ width: stage >= 1 ? "100%" : "0%" }}
          />
        </div>

        {/* ACT I — Crest */}
        <div
          className="absolute flex flex-col items-center transition-all duration-1000"
          style={{
            opacity: stage === 1 ? 1 : 0,
            transform: `translateY(${stage === 1 ? "0" : "8px"}) scale(${stage === 1 ? 1 : 0.96})`,
          }}
        >
          <svg width="64" height="64" viewBox="0 0 64 64" className="text-gold mb-5">
            <g fill="none" stroke="currentColor" strokeWidth="0.75">
              <path d="M32 4 L56 16 V36 C56 48 44 56 32 60 C20 56 8 48 8 36 V16 Z" />
              <path d="M32 14 L46 22 V36 C46 44 39 50 32 52 C25 50 18 44 18 36 V22 Z" />
              <path d="M32 24 V44 M24 34 H40" />
            </g>
          </svg>
          <p className="text-gold text-[10px] tracking-[0.5em] uppercase">
            Est · MCMXXIV
          </p>
          <p className="text-paper/60 font-serif italic text-xs mt-3 tracking-wide">
            Jaipur
          </p>
        </div>

        {/* ACT II — Wordmark */}
        <div
          className="absolute flex flex-col items-center transition-all duration-[1200ms] ease-out"
          style={{
            opacity: stage >= 2 ? 1 : 0,
            transform: `translateY(${stage >= 2 ? "0" : "16px"})`,
          }}
        >
          {/* Monogram S — scales in */}
          <div
            className="font-serif text-paper leading-none mb-4 transition-all duration-[1400ms] ease-[cubic-bezier(0.19,1,0.22,1)]"
            style={{
              fontSize: "clamp(72px, 18vw, 140px)",
              letterSpacing: "-0.04em",
              transform: stage >= 2 ? "scale(1)" : "scale(1.25)",
              opacity: stage >= 2 ? 1 : 0,
            }}
          >
            S
          </div>

          {/* Wordmark — letters cascade */}
          <div className="overflow-hidden">
            <h1
              className="font-serif text-paper text-center"
              style={{
                fontSize: "clamp(28px, 7vw, 44px)",
                letterSpacing: "0.18em",
              }}
            >
              {"SPANNICK".split("").map((ch, i) => (
                <span
                  key={i}
                  className="inline-block transition-all"
                  style={{
                    transitionDuration: "900ms",
                    transitionTimingFunction: "cubic-bezier(0.19,1,0.22,1)",
                    transitionDelay: `${stage >= 2 ? 200 + i * 60 : 0}ms`,
                    opacity: stage >= 2 ? 1 : 0,
                    transform: stage >= 2 ? "translateY(0)" : "translateY(110%)",
                  }}
                >
                  {ch}
                </span>
              ))}
            </h1>
          </div>

          <p
            className="text-gold text-[9px] tracking-[0.55em] uppercase mt-4 transition-opacity duration-700"
            style={{
              opacity: stage >= 2 ? 1 : 0,
              transitionDelay: "900ms",
            }}
          >
            by Luthras
          </p>
        </div>

        {/* Lower hairline */}
        <div className="relative h-px w-[72vw] max-w-xl overflow-hidden mt-8">
          <div
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 bg-gold transition-all duration-[1400ms] ease-[cubic-bezier(0.77,0,0.175,1)]"
            style={{ width: stage >= 1 ? "100%" : "0%" }}
          />
        </div>
      </div>

      {/* Film grain */}
      <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay texture-overlay" />
    </div>
  );
}
