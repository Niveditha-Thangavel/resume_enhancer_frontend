import { useEffect, useState } from "react";

interface BootSequenceProps {
  onComplete: () => void;
}

const BootSequence = ({ onComplete }: BootSequenceProps) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 100),    // Ambient reveal
      setTimeout(() => setPhase(2), 800),    // Signal formation
      setTimeout(() => setPhase(3), 1600),   // Identity lock
      setTimeout(() => setPhase(4), 2200),   // Interface materialization
      setTimeout(() => onComplete(), 3200),  // Done
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-background">
      {/* Gradient mesh - phase 1 */}
      <div
        className="absolute inset-0 transition-opacity duration-[800ms]"
        style={{ opacity: phase >= 1 ? 1 : 0 }}
      >
        <div className="absolute inset-0 gradient-mesh" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      {/* Converging lines - phase 2 */}
      <div
        className="absolute inset-0 flex items-center justify-center transition-opacity duration-500"
        style={{ opacity: phase >= 2 && phase < 4 ? 1 : 0 }}
      >
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            style={{
              width: phase >= 2 ? "200px" : "0px",
              transform: `rotate(${i * 30}deg)`,
              transition: `width 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.05}s`,
            }}
          />
        ))}
        <div
          className="h-2 w-2 rounded-full bg-primary transition-all duration-500"
          style={{
            opacity: phase >= 2 ? 1 : 0,
            transform: phase >= 2 ? "scale(1)" : "scale(0)",
            boxShadow: "0 0 20px rgba(59,130,246,0.5)",
          }}
        />
      </div>

      {/* Title - phase 3 */}
      <div className="relative z-10 text-center">
        <h1
          className="font-heading text-5xl font-bold tracking-tight transition-all duration-[600ms]"
          style={{
            opacity: phase >= 3 ? 1 : 0,
            filter: phase >= 3 ? "blur(0)" : "blur(12px)",
            transform: phase >= 3 ? "translateY(0)" : "translateY(8px)",
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <span className="text-gradient">ResumeAI</span>
        </h1>
        <p
          className="mt-3 text-sm tracking-widest uppercase text-muted-foreground transition-all duration-500"
          style={{
            opacity: phase >= 3 ? 1 : 0,
            transform: phase >= 3 ? "translateY(0)" : "translateY(12px)",
            transitionDelay: "200ms",
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          Intelligence Activated
        </p>
      </div>

      {/* Fade out overlay - phase 4 */}
      <div
        className="absolute inset-0 z-20 bg-background transition-opacity duration-500"
        style={{ 
          opacity: phase >= 4 ? 1 : 0,
          pointerEvents: phase >= 4 ? "auto" : "none",
        }}
      />
    </div>
  );
};

export default BootSequence;
