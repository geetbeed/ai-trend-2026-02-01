type ScoreGaugeProps = {
  score: number;
};

export default function ScoreGauge({ score }: ScoreGaugeProps) {
  const clamped = Math.min(100, Math.max(0, score));
  const ring = `conic-gradient(#1ee88b ${clamped * 3.6}deg, rgba(255,255,255,0.1) 0deg)`;

  return (
    <div className="glass rounded-2xl p-6 flex items-center gap-6">
      <div
        className="h-24 w-24 rounded-full grid place-items-center"
        style={{ background: ring }}
      >
        <div className="h-16 w-16 rounded-full bg-ink grid place-items-center text-xl font-display">
          {clamped}
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.4em] text-white/50">
          Health score
        </p>
        <p className="font-display text-2xl text-white">
          {clamped >= 70
            ? "Healthy signals"
            : clamped >= 40
              ? "Mixed signals"
              : "High risk"}
        </p>
        <p className="text-sm text-white/70">
          0 means severe concern, 100 means consistently healthy dynamics.
        </p>
      </div>
    </div>
  );
}
