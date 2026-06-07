import { useEffect, useState } from "react";

/**
 * Two-act cinematic welcome.
 *  Act I  — gold hairlines draw outward, crest + "Est · MCMXXIV" fade in.
 *  Act II — crest dissolves, monogram "S" scales down, "SPANNICK" letters
 *           rise in cascade, "by Luthras" surfaces, then curtains part.
 *
 *  Everything is centered by a single absolute layer (inset-0 + flex) so the
 *  two acts stack on the exact same optical axis.
 */
export function WelcomeIntro() {
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 80);   // Act I in
    const t2 = setTimeout(() => setStage(2), 2200); // Act II in
    const t3 = setTimeout(() => setStage(3), 4200); // curtains part
    const t4 = setTimeout(() => setGone(true), 5300);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  if (gone) return null;

  return (
    <div aria-hidden className="fixed inset-0 z-[100] overflow-hidden pointer-events-none">
      {/* Curtains */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 bg-midnight transition-transform duration-[1100ms] ease-[cubic-bezier(0.77,0,0.175,1)] will-change-transform"
        style={{ transform: stage >= 3 ? "translateX(-101%)" : "translateX(0)" }}
      />
      <div
        className="absolute inset-y-0 right-0 w-1/2 bg-midnight transition-transform duration-[1100ms] ease-[cubic-bezier(0.77,0,0.175,1)] will-change-transform"
        style={{ transform: stage >= 3 ? "translateX(101%)" : "translateX(0)" }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.55)_100%)]" />

      {/* Center column — fixed grid keeps every element on the same axis */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative flex flex-col items-center justify-center w-[80vw] max-w-md">
          {/* Top hairline */}
          <div className="h-px w-full overflow-hidden">
            <div
              className="h-full bg-gold mx-auto transition-[width] duration-[1400ms] ease-[cubic-bezier(0.77,0,0.175,1)]"
              style={{ width: stage >= 1 ? "100%" : "0%" }}
            />
          </div>

          {/* Stage area — fixed height so acts overlay perfectly */}
          <div className="relative w-full h-[260px] sm:h-[300px] flex items-center justify-center my-6">
            {/* ACT I — Crest */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ease-out"
              style={{
                opacity: stage === 1 ? 1 : 0,
                transform: `scale(${stage === 1 ? 1 : 0.94})`,
              }}
            >
              <svg width="56" height="56" viewBox="0 0 64 64" className="text-gold mb-4">
                <g fill="none" stroke="currentColor" strokeWidth="0.75">
                  <path d="M32 4 L56 16 V36 C56 48 44 56 32 60 C20 56 8 48 8 36 V16 Z" />
                  <path d="M32 14 L46 22 V36 C46 44 39 50 32 52 C25 50 18 44 18 36 V22 Z" />
                  <path d="M32 24 V44 M24 34 H40" />
                </g>
              </svg>
              <p className="text-gold text-[10px] tracking-[0.5em] uppercase">
                Est · MCMXXIV
              </p>
              <p className="text-paper/60 font-serif italic text-xs mt-2 tracking-wide">
                Jaipur
              </p>
            </div>

            {/* ACT II — Wordmark */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-700"
              style={{ opacity: stage >= 2 ? 1 : 0 }}
            >
              <div
                className="font-serif text-paper leading-none mb-3 transition-all duration-[1400ms] ease-[cubic-bezier(0.19,1,0.22,1)]"
                style={{
                  fontSize: "clamp(64px, 16vw, 120px)",
                  letterSpacing: "-0.04em",
                  transform: stage >= 2 ? "scale(1)" : "scale(1.25)",
                }}
              >
                S
              </div>
              <div className="overflow-hidden leading-none">
                <div
                  className="font-serif text-paper whitespace-nowrap"
                  style={{
                    fontSize: "clamp(22px, 6.2vw, 38px)",
                    letterSpacing: "0.18em",
                  }}
                >
                  {"SPANNICK".split("").map((ch, i) => (
                    <span
                      key={i}
                      className="inline-block"
                      style={{
                        transition: "transform 900ms cubic-bezier(0.19,1,0.22,1), opacity 900ms",
                        transitionDelay: `${stage >= 2 ? 200 + i * 55 : 0}ms`,
                        opacity: stage >= 2 ? 1 : 0,
                        transform: stage >= 2 ? "translateY(0)" : "translateY(110%)",
                      }}
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              </div>
              <p
                className="text-gold text-[9px] tracking-[0.55em] uppercase mt-3 transition-opacity duration-700"
                style={{
                  opacity: stage >= 2 ? 1 : 0,
                  transitionDelay: "850ms",
                }}
              >
                by Luthras
              </p>
            </div>
          </div>

          {/* Bottom hairline */}
          <div className="h-px w-full overflow-hidden">
            <div
              className="h-full bg-gold mx-auto transition-[width] duration-[1400ms] ease-[cubic-bezier(0.77,0,0.175,1)]"
              style={{ width: stage >= 1 ? "100%" : "0%" }}
            />
          </div>
        </div>
      </div>

      {/* Grain */}
      <div className="absolute inset-0 opacity-[0.05] mix-blend-overlay texture-overlay" />
    </div>
  );
}
