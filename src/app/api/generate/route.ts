import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { code } = body;

    if (!code) {
      return NextResponse.json(
        { error: "Code is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      console.error("GROQ_API_KEY is not set in environment variables");
      return NextResponse.json(
        { error: "Groq API key not configured" },
        { status: 500 }
      );
    }

    // Initialize Groq client inside the handler
    const groq = new Groq({ apiKey });

    const chatCompletion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content:
            "You are a senior Python developer passing on your work to the rest of the team. " +
            "Add high-quality, professional inline comments and comprehensive docstrings (PEP 257 / Google style) " +
            "to all functions, classes, and non-obvious logic. " +
            "Return ONLY the fully commented Python code as plain text. " +
            "Do NOT wrap it in Markdown code blocks (no ```python). Just raw Python text.",
        },
        {
          role: "user",
          content: `Add inline comments and docstrings to this Python code:\n\n${code}`,
        },
      ],
      temperature: 0.3,
      max_tokens: 4096,
    });

    const text = chatCompletion.choices[0]?.message?.content ?? "";
    return NextResponse.json({ commentedCode: text });
  } catch (error: unknown) {
    console.error("Error generating comments:", JSON.stringify(error, null, 2));
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { error: `Failed to generate comments: ${message}` },
      { status: 500 }
    );
  }
}
