import { NextRequest, NextResponse } from "next/server";
import { deleteEntry, getEntry } from "@/src/lib/db";
import { deleteImageFromCloudinary } from "@/src/lib/cloudinary";

export const dynamic = "force-dynamic";

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!id) {
    return NextResponse.json({ error: "Missing entry id" }, { status: 400 });
  }

  try {
    // Fetch before deleting so we can remove the associated images.
    const entry = await getEntry(id);

    // Best-effort: remove the Cloudinary assets (reference + physical sketch).
    if (entry) {
      await Promise.all([
        deleteImageFromCloudinary(entry.reference_image_url),
        deleteImageFromCloudinary(entry.user_image_url),
      ]);
    }

    await deleteEntry(id);
    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("Failed to delete entry:", error);
    return NextResponse.json(
      { error: "Could not delete exercise." },
      { status: 500 },
    );
  }
}
