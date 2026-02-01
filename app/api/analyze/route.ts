import { NextResponse } from "next/server";
import OpenAI from "openai";
import type { AnalysisResult } from "../../../lib/types";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const systemPrompt = `You are a relationship safety analyst. Review the conversation and detect red flags (gaslighting, manipulation, love bombing, controlling behavior) and green flags (healthy communication, respect, accountability). Provide actionable, concise explanations. Return JSON only.`;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const conversation = String(body?.conversation ?? "").trim();

    if (!conversation) {
      return NextResponse.json(
        { error: "Conversation is required." },
        { status: 400 }
      );
    }

    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      temperature: 0.3,
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: `Conversation:\n"""\n${conversation}\n"""\n\nReturn JSON with keys: redFlags (array of {label, explanation}), greenFlags (array of {label, explanation}), healthScore (0-100), summary (1-2 sentences).`
        }
      ],
      response_format: { type: "json_object" }
    });

    const content = response.choices[0]?.message?.content ?? "{}";
    const parsed = JSON.parse(content) as AnalysisResult;

    const safeResult: AnalysisResult = {
      redFlags: Array.isArray(parsed.redFlags) ? parsed.redFlags : [],
      greenFlags: Array.isArray(parsed.greenFlags) ? parsed.greenFlags : [],
      healthScore:
        typeof parsed.healthScore === "number"
          ? Math.min(100, Math.max(0, parsed.healthScore))
          : 50,
      summary: typeof parsed.summary === "string" ? parsed.summary : ""
    };

    return NextResponse.json(safeResult);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Unable to analyze right now." },
      { status: 500 }
    );
  }
}
