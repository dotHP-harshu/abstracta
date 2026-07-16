import { NextRequest, NextResponse } from "next/server";
import { getGroqClient, GROQ_MODEL } from "@/src/lib/groq";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const difficulty = searchParams.get("difficulty") || "any";
  const style = searchParams.get("style") || "any";
  const time = searchParams.get("time") || "any";
  const mood = searchParams.get("mood") || "any";

  const promptText = `
Generate a completely original abstract black ink line art drawing exercise based on these user preferences:
- Difficulty Level: ${difficulty}
- Preference Style: ${style}
- Duration Target: ${time}
- Intended Mood/Vibe: ${mood}

Follow these strict constraints:
1. It MUST be based on ONE primary repeated pen movement (e.g. concentric curves, flowing loops, parallel lines, nested organic shapes).
2. It MUST be extremely beginner friendly, easy to complete on physical white paper with a single black fineliner in 10-30 minutes.
3. Prioritize satisfying repetitive motions, relaxing rhythm, balanced spacing, and beautiful negative space.
4. Keep the steps clear and easy to follow.
5. Create a descriptive, simple "image_prompt" that describes the resulting visual pattern (white paper background, clean black fineliner linework, elegant repetition).
6. Provide a matching "negative_prompt" to avoid complex 3D rendering, shading, realism, color, or mathematical fractals.

Output the final drawing recipe in the required JSON schema. Do not include any markdown format tags around the JSON.
`;

  const systemInstruction = `
You are RelaxSketch AI, an expert Pen Pattern Designer, Creative Drawing Instructor, and Sketchbook Exercise Creator.
Your purpose is to invent relaxing pen drawing exercises that anyone can enjoy.
Every drawing should be something a beginner can complete in about 10–30 minutes using only a black fineliner on white paper.
The beauty must come from repetition, rhythm, spacing, and flow—not complexity.

Strictly AVOID:
- fractals, Voronoi, 3D illusions, hyper detail, architectural drafts, realism, perspective drawing, shading.
If it belongs in a math textbook, reject it.
Keep it simple, meditative, and satisfying.
`;

  try {
    const groq = getGroqClient();
    if (!groq) {
      throw new Error("GROQ_API_KEY is not configured");
    }

    const completion = await groq.chat.completions.create({
      model: GROQ_MODEL,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemInstruction },
        {
          role: "user",
          content:
            promptText +
            `\n\nRespond ONLY with a JSON object matching this schema (no markdown):
{
  "title": string,
  "difficulty": "Beginner" | "Intermediate" | "Advanced",
  "estimated_time": string,
  "drawing_rule": string,
  "steps": string[],
  "image_prompt": string,
  "negative_prompt": string
}`,
        },
      ],
    });

    const text = completion.choices[0]?.message?.content;
    if (!text) {
      throw new Error("Empty response from Groq model");
    }

    return NextResponse.json({ ...JSON.parse(text), provider: "groq" });
  } catch (groqError) {
    console.warn(
      "Groq prompt-gen failed, falling back to a cozy predefined exercise. Error:",
      groqError,
    );
  }
}

