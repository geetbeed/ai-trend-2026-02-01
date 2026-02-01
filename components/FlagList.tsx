import type { FlagItem } from "../lib/types";

type FlagListProps = {
  title: string;
  items: FlagItem[];
  tone: "red" | "green";
};

export default function FlagList({ title, items, tone }: FlagListProps) {
  const accent = tone === "red" ? "text-red-400" : "text-emerald-300";
  const border = tone === "red" ? "border-red-500/30" : "border-emerald-400/30";

  return (
    <div className={`glass rounded-2xl p-5 border ${border}`}>
      <div className="flex items-center justify-between">
        <h3 className={`font-display text-lg ${accent}`}>{title}</h3>
        <span className="text-xs uppercase tracking-[0.3em] text-white/50">
          {items.length} flags
        </span>
      </div>
      <div className="mt-4 space-y-4">
        {items.length === 0 ? (
          <p className="text-sm text-white/60">No notable signals detected.</p>
        ) : (
          items.map((item, index) => (
            <div key={`${item.label}-${index}`} className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-lg">
                  {tone === "red" ? "🚩" : "🟢"}
                </span>
                <p className="font-display text-base text-white">{item.label}</p>
              </div>
              <p className="text-sm text-white/70 leading-relaxed">
                {item.explanation}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
