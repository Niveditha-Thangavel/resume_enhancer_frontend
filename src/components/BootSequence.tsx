import { useEffect, useState } from "react";

interface BootSequenceProps {
  onComplete: () => void;
}

const BootSequence = ({ onComplete }: BootSequenceProps) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 150),     // atmosphere
      setTimeout(() => setPhase(2), 800),     // rings expand
      setTimeout(() => setPhase(3), 1600),    // title resolves
      setTimeout(() => setPhase(4), 2400),    // subtitle + bar
      setTimeout(() => setPhase(5), 3600),    // fade out
      setTimeout(onComplete, 4300),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-background">
      {/* Atmosphere layer */}
      <div
        className="absolute inset-0 transition-opacity"
        style={{
          opacity: phase >= 1 ? 1 : 0,
          transitionDuration: "1400ms",
        }}
      >
        <div className="boot-glow absolute inset-0" />
        <div className="noise-overlay absolute inset-0" />
      </div>

      {/* === Everything centered in one flex column === */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Expanding rings */}
        <div className="relative mb-10 flex h-40 w-40 items-center justify-center">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute rounded-full border border-primary/20"
              style={{
                width: phase >= 2 ? `${10 + i * 3.5}rem` : "0rem",
                height: phase >= 2 ? `${10 + i * 3.5}rem` : "0rem",
                opacity: phase >= 2 && phase < 5 ? 0.6 - i * 0.15 : 0,
                transition: `all 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${i * 120}ms`,
                boxShadow:
                  i === 0
                    ? "0 0 60px hsl(var(--primary) / 0.08), inset 0 0 60px hsl(var(--primary) / 0.04)"
                    : "none",
              }}
            />
          ))}

          {/* Core dot */}
          <div
            className="relative z-10 rounded-full bg-primary"
            style={{
              width: phase >= 2 ? "14px" : "0px",
              height: phase >= 2 ? "14px" : "0px",
              boxShadow:
                "0 0 30px hsl(var(--primary) / 0.7), 0 0 80px hsl(var(--primary) / 0.3)",
              transition: "all 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              animation: phase >= 2 ? "corePulse 2.4s ease-in-out infinite" : "none",
            }}
          />

          {/* Scan sweep */}
          <div
            className="absolute left-1/2 top-1/2 h-px w-full -translate-x-1/2 -translate-y-1/2"
            style={{
              opacity: phase >= 2 && phase < 4 ? 1 : 0,
              transition: "opacity 600ms ease",
            }}
          >
            <div
              className="h-full w-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent 10%, hsl(var(--primary) / 0.5) 50%, transparent 90%)",
                animation: phase >= 2 ? "sweepLine 2s cubic-bezier(0.22, 1, 0.36, 1) infinite" : "none",
              }}
            />
          </div>
        </div>

        {/* Title */}
        <h1
          className="font-heading text-5xl font-bold tracking-tight md:text-6xl"
          style={{
            opacity: phase >= 3 ? 1 : 0,
            filter: phase >= 3 ? "blur(0px)" : "blur(20px)",
            transform: phase >= 3 ? "translateY(0) scale(1)" : "translateY(16px) scale(0.92)",
            transition: "all 900ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <span className="text-gradient">ResumeAI</span>
        </h1>

        {/* Subtitle with flanking lines */}
        <div
          className="mt-5 flex items-center gap-3"
          style={{
            opacity: phase >= 4 ? 1 : 0,
            transform: phase >= 4 ? "translateY(0)" : "translateY(10px)",
            transition: "all 700ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <div
            className="h-px bg-gradient-to-r from-transparent to-primary/40"
            style={{
              width: phase >= 4 ? "2.5rem" : "0",
              transition: "width 800ms cubic-bezier(0.22, 1, 0.36, 1) 200ms",
            }}
          />
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.3em] text-muted-foreground">
            Intelligence Activated
          </p>
          <div
            className="h-px bg-gradient-to-l from-transparent to-primary/40"
            style={{
              width: phase >= 4 ? "2.5rem" : "0",
              transition: "width 800ms cubic-bezier(0.22, 1, 0.36, 1) 200ms",
            }}
          />
        </div>

        {/* Progress bar */}
        <div
          className="mt-8 overflow-hidden rounded-full"
          style={{
            width: "12rem",
            height: "2px",
            background: "hsl(var(--border) / 0.4)",
            opacity: phase >= 4 ? 1 : 0,
            transition: "opacity 500ms ease 300ms",
          }}
        >
          <div
            className="h-full rounded-full"
            style={{
              background:
                "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)))",
              width: phase >= 5 ? "100%" : phase >= 4 ? "45%" : "0%",
              transition: "width 1.4s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
        </div>
      </div>

      {/* Fade-out overlay */}
      <div
        className="absolute inset-0 z-20 bg-background"
        style={{
          opacity: phase >= 5 ? 1 : 0,
          pointerEvents: phase >= 5 ? "auto" : "none",
          transition: "opacity 650ms ease",
        }}
      />

      <style>{`
        .boot-glow {
          background:
            radial-gradient(circle at 50% 40%, hsl(var(--primary) / 0.15) 0%, transparent 45%),
            radial-gradient(circle at 30% 60%, hsl(var(--accent) / 0.08) 0%, transparent 40%),
            radial-gradient(circle at 70% 55%, hsl(var(--primary) / 0.06) 0%, transparent 35%);
          animation: glowDrift 10s ease-in-out infinite alternate;
        }
        @keyframes glowDrift {
          0% { transform: scale(1) translate3d(0,0,0); }
          100% { transform: scale(1.06) translate3d(-1%,-2%,0); }
        }
        @keyframes corePulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.35); opacity: 0.7; }
        }
        @keyframes sweepLine {
          0% { transform: scaleX(0.3) translateX(-120%); opacity: 0; }
          30% { opacity: 1; }
          100% { transform: scaleX(0.3) translateX(120%); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default BootSequence;
