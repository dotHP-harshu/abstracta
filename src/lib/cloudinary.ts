import "dotenv/config";

const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;
const API_KEY = process.env.CLOUDINARY_API_KEY;
const API_SECRET = process.env.CLOUDINARY_API_SECRET;

const UPLOAD_PRESET_CONFIGURED = Boolean(
  CLOUD_NAME && API_KEY && API_SECRET,
);

/**
 * Uploads a base64/inlined image (e.g. "data:image/png;base64,....") to
 * Cloudinary and returns the secure URL. Returns the original string unchanged
 * if it is already a remote URL, Cloudinary is not configured, or the upload
 * fails for any reason (network timeout, bad credentials, etc.) so saving
 * never breaks.
 */
export async function uploadImageToCloudinary(
  image: string | undefined | null,
): Promise<string | undefined> {
  if (!image) return undefined;

  // Already a remote URL (e.g. previously uploaded) — leave as-is.
  if (!image.startsWith("data:")) return image;

  if (!UPLOAD_PRESET_CONFIGURED) {
    // No Cloudinary config: keep the base64 so the app still works locally.
    return image;
  }

  try {
    const base64Data = image.includes(",") ? image.split(",")[1] : image;

    const timestamp = Math.floor(Date.now() / 1000);

    const crypto = await import("node:crypto");
    const signature = crypto
      .createHash("sha1")
      .update(`folder=abstracta&timestamp=${timestamp}${API_SECRET}`)
      .digest("hex");

    const formData = new URLSearchParams();
    formData.append("file", `data:image/png;base64,${base64Data}`);
    formData.append("api_key", API_KEY as string);
    formData.append("timestamp", String(timestamp));
    formData.append("folder", "abstracta");
    formData.append("signature", signature);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString(),
      },
    );

    if (!response.ok) {
      console.error("Cloudinary upload returned non-ok status");
      return image; // fall back to base64
    }

    const data = (await response.json()) as { secure_url?: string };
    if (!data.secure_url) {
      console.error("Cloudinary upload returned no secure_url");
      return image; // fall back to base64
    }
    return data.secure_url;
  } catch (error) {
    // Network timeout / unreachable / bad creds — never block the save.
    console.error(
      "Cloudinary upload failed, falling back to base64 image:",
      error instanceof Error ? error.message : error,
    );
    return image;
  }
}

/**
 * Extracts the Cloudinary public_id from a secure URL.
 * e.g. https://res.cloudinary.com/<cloud>/image/upload/v123/abstracta/abc.png
 *      -> "abstracta/abc"
 */
export function cloudinaryPublicId(url: string | undefined | null): string | null {
  if (!url || !url.includes("res.cloudinary.com")) return null;
  const match = url.match(/\/upload\/(?:v\d+\/)?(.+?)(?:\.[a-zA-Z0-9]+)?$/);
  return match ? match[1] : null;
}

/**
 * Deletes an image from Cloudinary by its secure URL. Best-effort: any failure
 * is logged but never blocks the caller (the DB row is already gone).
 */
export async function deleteImageFromCloudinary(
  url: string | undefined | null,
): Promise<void> {
  const publicId = cloudinaryPublicId(url);
  if (!publicId || !UPLOAD_PRESET_CONFIGURED) return;

  try {
    const timestamp = Math.floor(Date.now() / 1000);
    const crypto = await import("node:crypto");
    const signature = crypto
      .createHash("sha1")
      .update(`public_id=${publicId}&timestamp=${timestamp}${API_SECRET}`)
      .digest("hex");

    const formData = new URLSearchParams();
    formData.append("public_id", publicId);
    formData.append("api_key", API_KEY as string);
    formData.append("timestamp", String(timestamp));
    formData.append("signature", signature);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/destroy`,
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString(),
      },
    );

    if (!response.ok) {
      console.error("Cloudinary destroy returned non-ok status");
    }
  } catch (error) {
    console.error(
      "Cloudinary destroy failed (image may remain):",
      error instanceof Error ? error.message : error,
    );
  }
}
