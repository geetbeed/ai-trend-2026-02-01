import type { AnalysisResult } from "../lib/types";
import FlagList from "./FlagList";
import ScoreGauge from "./ScoreGauge";

type ResultsProps = {
  result: AnalysisResult;
};

export default function Results({ result }: ResultsProps) {
  return (
    <section className="space-y-6">
      <ScoreGauge score={result.healthScore} />
      <div className="glass rounded-2xl p-6">
        <p className="text-xs uppercase tracking-[0.35em] text-white/50">
          Summary
        </p>
        <p className="mt-3 text-lg text-white/90 leading-relaxed">
          {result.summary}
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <FlagList title="Red Flags" items={result.redFlags} tone="red" />
        <FlagList title="Green Flags" items={result.greenFlags} tone="green" />
      </div>
    </section>
  );
}
