import Groq from "groq-sdk";
import { NextResponse } from "next/server";
import { clinicData } from "@/lib/clinicData";
import { buildSystemPrompt } from "@/lib/systemPrompt";
import type { ApiMessage } from "@/lib/types";

export const runtime = "nodejs";

interface ChatRequest {
  messages: ApiMessage[];
  stage: string;
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "GROQ_API_KEY is missing. Add it to .env.local before using live AI chat." },
        { status: 500 }
      );
    }

    const body = (await request.json()) as ChatRequest;
    const groq = new Groq({ apiKey });

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      stream: true,
      temperature: 0.55,
      max_tokens: 500,
      messages: [
        { role: "system", content: `${buildSystemPrompt(clinicData)}\n\nCurrent guided stage: ${body.stage}` },
        ...body.messages.map((message) => ({ role: message.role, content: message.content }))
      ]
    });

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of completion) {
            const text = chunk.choices[0]?.delta?.content ?? "";
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      }
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive"
      }
    });
  } catch (error) {
    const status = typeof error === "object" && error !== null && "status" in error ? Number(error.status) : 500;
    const message =
      status === 429
        ? "MediAssist is receiving too many requests right now. Please try again in a moment."
        : "MediAssist could not reach the AI service. Please try again.";

    return NextResponse.json({ error: message }, { status });
  }
}
