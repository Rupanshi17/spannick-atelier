import { useEffect, useState } from "react";
import heroVideo from "@/assets/hero-video.mp4.asset.json";

/**
 * Two-act cinematic welcome.
 *  Act I  — gold hairlines draw outward, brand promise fades in.
 *  Act II — stylish "SD" monogram cascades in, then curtains part.
 *
 *  Hidden <video preload="auto"> warms the hero video cache during the
 *  ~5s animation so the homepage hero plays instantly on reveal.
 */
export function WelcomeIntro() {
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 80);
    const t2 = setTimeout(() => setStage(2), 2300);
    const t3 = setTimeout(() => setStage(3), 4300);
    const t4 = setTimeout(() => setGone(true), 5300);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  if (gone) return null;

  return (
    <div aria-hidden className="fixed inset-0 z-[100] overflow-hidden pointer-events-none">
      {/* Preload hero video silently during the welcome animation */}
      <video
        src={heroVideo.url}
        preload="auto"
        muted
        playsInline
        className="absolute w-px h-px opacity-0 pointer-events-none"
      />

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

      {/* Center column */}
      <div className="absolute inset-0 grid place-items-center px-6">
        <div className="relative flex flex-col items-center justify-center w-full max-w-md">
          {/* Top hairline */}
          <div className="h-px w-full overflow-hidden">
            <div
              className="h-full bg-gold mx-auto transition-[width] duration-[1400ms] ease-[cubic-bezier(0.77,0,0.175,1)]"
              style={{ width: stage >= 1 ? "100%" : "0%" }}
            />
          </div>

          {/* Stage area */}
          <div className="relative w-full h-[280px] sm:h-[320px] flex items-center justify-center my-6">
            {/* ACT I — Brand promise */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center text-center transition-all duration-700 ease-out"
              style={{
                opacity: stage === 1 ? 1 : 0,
                transform: `scale(${stage === 1 ? 1 : 0.96})`,
              }}
            >
              <p className="text-gold text-[10px] tracking-[0.55em] uppercase mb-5">
                A House of Luthras · Since MCMXCIV
              </p>
              <p
                className="font-serif text-paper italic leading-[1.15] tracking-tight"
                style={{ fontSize: "clamp(22px, 5.6vw, 36px)" }}
              >
                Tailored for the men<br />
                who shape the room.
              </p>
              <p className="text-paper/55 text-[10px] tracking-[0.4em] uppercase mt-5">
                Jaipur · By Appointment
              </p>
            </div>

            {/* ACT II — SD Monogram */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-700"
              style={{ opacity: stage >= 2 ? 1 : 0 }}
            >
              {/* Stylish SD monogram */}
              <div
                className="relative transition-all duration-[1400ms] ease-[cubic-bezier(0.19,1,0.22,1)]"
                style={{
                  transform: stage >= 2 ? "scale(1)" : "scale(1.2)",
                }}
              >
                <svg
                  viewBox="0 0 200 140"
                  className="text-gold"
                  style={{ width: "clamp(160px, 38vw, 230px)", height: "auto" }}
                  fill="none"
                  stroke="currentColor"
                >
                  {/* Outer rule */}
                  <line x1="10" y1="6" x2="190" y2="6" strokeWidth="0.5" />
                  <line x1="10" y1="134" x2="190" y2="134" strokeWidth="0.5" />
                  {/* S — flowing serif */}
                  <path
                    d="M 92 30 C 72 30, 56 36, 56 52 C 56 66, 72 70, 88 74 C 104 78, 118 82, 118 96 C 118 112, 102 118, 82 118"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {/* Interlocking D */}
                  <path
                    d="M 108 30 L 108 118 L 132 118 C 156 118, 168 100, 168 74 C 168 48, 156 30, 132 30 Z"
                    strokeWidth="2.2"
                    fill="none"
                  />
                  {/* Crown crest above */}
                  <path
                    d="M 96 22 L 100 14 L 104 22 M 100 14 L 100 8"
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                  <circle cx="100" cy="6" r="1.5" fill="currentColor" />
                </svg>
              </div>

              <div className="overflow-hidden leading-none mt-5">
                <div
                  className="font-serif text-paper whitespace-nowrap"
                  style={{
                    fontSize: "clamp(20px, 5.6vw, 34px)",
                    letterSpacing: "0.22em",
                  }}
                >
                  {"SPANNICK".split("").map((ch, i) => (
                    <span
                      key={i}
                      className="inline-block"
                      style={{
                        transition: "transform 900ms cubic-bezier(0.19,1,0.22,1), opacity 900ms",
                        transitionDelay: `${stage >= 2 ? 250 + i * 55 : 0}ms`,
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
                  transitionDelay: "900ms",
                }}
              >
                Designers · by Luthras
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
