import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";

const MAX_BYTES = 5 * 1024 * 1024;
const EXT_BY_MIME: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid multipart upload." }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Choose an image file to upload." }, { status: 400 });
  }

  const ext = EXT_BY_MIME[file.type];
  if (!ext) {
    return NextResponse.json({ error: "Only PNG, JPEG, WebP, AVIF, and GIF images are supported." }, { status: 400 });
  }

  if (file.size <= 0 || file.size > MAX_BYTES) {
    return NextResponse.json({ error: "Image must be 5 MB or smaller." }, { status: 400 });
  }

  const rawSlug = formData.get("slug");
  const folder =
    typeof rawSlug === "string" && /^[a-z0-9-]+$/.test(rawSlug.trim()) ? rawSlug.trim() : "posts";
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const buffer = new Uint8Array(await file.arrayBuffer());
  const { error } = await session.client.storage.from("blog-images").upload(path, buffer, {
    contentType: file.type,
    cacheControl: "31536000",
    upsert: false,
  });

  if (error) {
    const missingBucket = /bucket/i.test(error.message) && /not found|does not exist/i.test(error.message);
    return NextResponse.json(
      {
        error: missingBucket
          ? "Storage bucket 'blog-images' is not set up yet. Run supabase/migrations/0009_blog_images_bucket.sql in Supabase SQL Editor."
          : error.message || "Failed to upload image.",
      },
      { status: missingBucket ? 400 : 500 },
    );
  }

  const { data } = session.client.storage.from("blog-images").getPublicUrl(path);
  return NextResponse.json({ url: data.publicUrl }, { status: 200 });
}
