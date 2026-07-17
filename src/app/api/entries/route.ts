import { NextRequest, NextResponse } from "next/server";
import { listEntries, insertEntry, type EntryRow } from "@/src/lib/db";
import { uploadImageToCloudinary } from "@/src/lib/cloudinary";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rows = await listEntries();
    const entries = rows.map(rowToEntry);
    return NextResponse.json({ entries });
  } catch (error) {
    console.error("Failed to list entries:", error);
    return NextResponse.json(
      { error: "Could not load saved exercises." },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  let body: SaveEntryPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body?.exercise?.title) {
    return NextResponse.json(
      { error: "An exercise with a title is required." },
      { status: 400 },
    );
  }

  try {
    const [referenceImageUrl, userImageUrl] = await Promise.all([
      uploadImageToCloudinary(body.exercise.image_url),
      uploadImageToCloudinary(body.user_image_url),
    ]);

    const completedAt = new Date().toISOString();
    const row: EntryRow = {
      id: body.exercise.id || Math.random().toString(36).substring(2, 11),
      title: body.exercise.title,
      difficulty: body.exercise.difficulty,
      estimated_time: body.exercise.estimated_time,
      drawing_rule: body.exercise.drawing_rule,
      steps: JSON.stringify(body.exercise.steps || []),
      image_prompt: body.exercise.image_prompt,
      negative_prompt: body.exercise.negative_prompt,
      style_preset: body.exercise.style_preset,
      reference_image_url: referenceImageUrl,
      user_image_url: userImageUrl,
      notes: body.notes,
      rating: body.rating,
      duration_spent: body.duration_spent,
      completed_at: completedAt,
      created_at: new Date().toISOString(),
    };

    await insertEntry(row);
    return NextResponse.json({ entry: rowToEntry(row) }, { status: 201 });
  } catch (error) {
    console.error("Failed to save entry:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not save exercise." },
      { status: 500 },
    );
  }
}

interface SaveExercisePayload {
  id?: string;
  title: string;
  difficulty: string;
  estimated_time: string;
  drawing_rule: string;
  steps: string[];
  image_prompt: string;
  negative_prompt?: string;
  style_preset?: string;
  image_url?: string;
}

interface SaveEntryPayload {
  exercise: SaveExercisePayload;
  user_image_url?: string;
  notes?: string;
  rating?: number;
  duration_spent?: number;
}

export interface SavedEntry {
  id: string;
  exercise: {
    id: string;
    title: string;
    difficulty: string;
    estimated_time: string;
    drawing_rule: string;
    steps: string[];
    image_prompt: string;
    negative_prompt?: string;
    style_preset?: string;
    image_url?: string;
  };
  user_image_url?: string;
  notes?: string;
  rating?: number;
  duration_spent?: number;
  completed_at: string;
}

function rowToEntry(row: EntryRow): SavedEntry {
  return {
    id: row.id,
    exercise: {
      id: row.id,
      title: row.title,
      difficulty: row.difficulty as SavedEntry["exercise"]["difficulty"],
      estimated_time: row.estimated_time,
      drawing_rule: row.drawing_rule,
      steps: safeParseSteps(row.steps),
      image_prompt: row.image_prompt,
      negative_prompt: row.negative_prompt ?? undefined,
      style_preset: row.style_preset ?? undefined,
      image_url: row.reference_image_url ?? undefined,
    },
    user_image_url: row.user_image_url ?? undefined,
    notes: row.notes ?? undefined,
    rating: row.rating ?? undefined,
    duration_spent: row.duration_spent ?? undefined,
    completed_at: row.completed_at,
  };
}

function safeParseSteps(steps: string): string[] {
  try {
    const parsed = JSON.parse(steps);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
