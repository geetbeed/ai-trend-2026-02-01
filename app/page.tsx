"use client";

import { useMemo, useState } from "react";
import Results from "../components/Results";
import type { AnalysisResult } from "../lib/types";

const sampleConvo = `A: I felt hurt when you ignored my text last night.\nB: You're overreacting, you're always so dramatic. If you trusted me, you wouldn't keep asking.\nA: I just want to understand.\nB: I already told you, drop it. Also, I love you, we're soulmates. Move in with me next week.`;

export default function HomePage() {
  const [conversation, setConversation] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const canAnalyze = conversation.trim().length > 12 && !loading;

  const shareText = useMemo(() => {
    if (!result) return "";
    const red = result.redFlags.map((flag) => `🚩 ${flag.label}`).join("\n");
    const green = result.greenFlags.map((flag) => `🟢 ${flag.label}`).join("\n");
    return `Red Flag Detector\nHealth Score: ${result.healthScore}/100\n\nRed Flags:\n${red || "None"}\n\nGreen Flags:\n${green || "None"}\n\nSummary:\n${result.summary}`;
  }, [result]);

  const handleAnalyze = async () => {
    setLoading(true);
    setError(null);
    setCopied(false);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversation })
      });

      if (!response.ok) {
        const message = await response.json();
        throw new Error(message.error ?? "Analysis failed.");
      }

      const data = (await response.json()) as AnalysisResult;
      setResult(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Analysis failed.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!shareText) return;
    await navigator.clipboard.writeText(shareText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-hero-grid">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <header className="flex flex-col gap-6 float-in">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.4em] text-white/60">
            Red Flag Detector
          </div>
          <div className="space-y-4">
            <h1 className="font-display text-4xl md:text-6xl text-shadow">
              Read between the lines.
              <span className="block text-red-300">Spot warning signs fast.</span>
            </h1>
            <p className="max-w-2xl text-lg text-white/70 leading-relaxed">
              Paste a conversation and get a clear read on red flags and green flags. Use it to stay grounded, set boundaries, and understand the emotional tone.
            </p>
          </div>
        </header>

        <section className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="glass rounded-3xl p-6 md:p-8 space-y-6 pulse-glow">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl">Conversation input</h2>
              <button
                className="text-xs uppercase tracking-[0.35em] text-white/60 hover:text-white transition"
                type="button"
                onClick={() => setConversation(sampleConvo)}
              >
                Load sample
              </button>
            </div>

            <textarea
              className="min-h-[220px] w-full resize-none rounded-2xl bg-black/40 p-4 text-sm text-white/90 outline-none ring-1 ring-white/10 focus:ring-2 focus:ring-red-500/70"
              placeholder="Paste the conversation here..."
              value={conversation}
              onChange={(event) => setConversation(event.target.value)}
            />

            {error ? (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {error}
              </div>
            ) : null}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={!canAnalyze}
                className="rounded-full bg-red-500 px-6 py-3 text-sm font-display uppercase tracking-[0.3em] text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {loading ? "Analyzing..." : "Analyze"}
              </button>
              <p className="text-xs text-white/50">
                Tip: remove names or sensitive details before sharing.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass rounded-3xl p-6 md:p-8">
              <h3 className="font-display text-xl">What you'll get</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li>🚩 Red flags with short explanations.</li>
                <li>🟢 Green flags that signal safety.</li>
                <li>0-100 health score with guidance.</li>
                <li>Shareable summary you can copy.</li>
              </ul>
            </div>
            <div className="glass rounded-3xl p-6 md:p-8">
              <h3 className="font-display text-xl">Signals we scan for</h3>
              <div className="mt-4 grid gap-3 text-sm">
                <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-200">
                  Gaslighting, manipulation, love bombing, control.
                </div>
                <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-emerald-200">
                  Respect, accountability, calm repair, healthy communication.
                </div>
              </div>
            </div>
          </div>
        </section>

        {result ? (
          <section className="mt-12 float-in space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-display text-3xl">Your analysis</h2>
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/70 transition hover:border-white/40 hover:text-white"
              >
                {copied ? "Copied" : "Copy summary"}
              </button>
            </div>
            <Results result={result} />
          </section>
        ) : null}
      </div>
    </main>
  );
}
