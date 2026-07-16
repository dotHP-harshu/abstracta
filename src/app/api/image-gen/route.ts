import { NextRequest, NextResponse } from "next/server";
import { getAIClient, withTimeout } from "@/src/lib/gemini";
import { getFallbackExercise } from "@/src/lib/fallbacks";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  let body: { image_prompt?: string; negative_prompt?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { image_prompt, negative_prompt } = body;

  if (!image_prompt) {
    return NextResponse.json({ error: "image_prompt is required" }, { status: 400 });
  }

  // Refine prompt for a clean, hand-drawn sketchbook aesthetic
  const promptText = `A clean, minimalist black fineliner ink pen drawing on a bright white paper background. Simple elegant linework, beautiful repeating pattern, relaxing sketchbook doodle aesthetic. Minimalist composition with balanced negative space. Clear white paper texture. ONLY black ink, no colors, no grey shading, no 3D volume, no realism. Easy for a beginner to draw. Pattern: ${image_prompt}`;

  try {
    const ai = getAIClient();
    if (!ai) {
      throw new Error("GEMINI_API_KEY is not configured or offline");
    }

    const response = await withTimeout(
      ai.models.generateContent({
        model: "gemini-2.5-flash-image",
        contents: {
          parts: [
            {
              text: promptText,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1",
            imageSize: "512px", // Quick and lightweight
          },
        },
      }),
      25000
    );

    let base64Image = "";
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
          base64Image = part.inlineData.data;
          break;
        }
      }
    }

    if (!base64Image) {
      throw new Error("No image data returned from model parts");
    }

    return NextResponse.json({
      image_url: `data:image/png;base64,${base64Image}`,
    });
  } catch (error) {
    console.warn("Gemini image-gen failed, falling back to a curated reference image. Error:", error);

    // Provide a curated reference drawing so the app is always highly functional
    const fallback = getFallbackExercise(
      (body as { style?: string }).style ?? "any",
      (body as { difficulty?: string }).difficulty ?? "any",
    );
    return NextResponse.json({
      image_url: fallback.image_url,
      is_fallback: true,
      error_message: error instanceof Error ? error.message : String(error),
    });
  }
}
