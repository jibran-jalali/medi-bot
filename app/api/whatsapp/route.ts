import Groq from "groq-sdk";
import { NextResponse } from "next/server";
import { clinicData } from "@/lib/clinicData";
import { buildSystemPrompt } from "@/lib/systemPrompt";

export const runtime = "nodejs";

interface WhatsAppMessage {
  from?: string;
  text?: {
    body?: string;
  };
  type?: string;
}

interface WhatsAppPayload {
  entry?: Array<{
    changes?: Array<{
      value?: {
        messages?: WhatsAppMessage[];
      };
    }>;
  }>;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === process.env.WHATSAPP_VERIFY_TOKEN && challenge) {
    return new Response(challenge, { status: 200 });
  }

  return NextResponse.json({ error: "Webhook verification failed" }, { status: 403 });
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as WhatsAppPayload;
    const message = payload.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
    const from = message?.from;
    const text = message?.text?.body?.trim();

    if (!from || !text) {
      return NextResponse.json({ received: true });
    }

    const groqKey = process.env.GROQ_API_KEY;
    const whatsappToken = process.env.WHATSAPP_ACCESS_TOKEN;
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

    if (!groqKey || !whatsappToken || !phoneNumberId) {
      return NextResponse.json({ error: "Missing WhatsApp or Groq environment variables" }, { status: 500 });
    }

    const groq = new Groq({ apiKey: groqKey });
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.5,
      max_tokens: 420,
      messages: [
        { role: "system", content: `${buildSystemPrompt(clinicData)}\n\nChannel: WhatsApp. Keep formatting plain and mobile friendly.` },
        { role: "user", content: text }
      ]
    });

    const reply =
      completion.choices[0]?.message?.content?.trim() ??
      "Thanks for messaging Kareem Medical Center. Please call 021-3580-XXXX for direct assistance.";

    await fetch(`https://graph.facebook.com/v20.0/${phoneNumberId}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${whatsappToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: from,
        type: "text",
        text: { body: reply }
      })
    });

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "WhatsApp webhook failed" }, { status: 500 });
  }
}
