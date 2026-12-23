import { randomBytes } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import path from "path";
import { isValidSession, sessionCookie } from "@/lib/session";
import { uploadDirectories } from "@/lib/uploads";

const types: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "video/mp4": "mp4",
  "video/webm": "webm",
};

export async function POST(request: Request) {
  const jar = await cookies();
  if (!(await isValidSession(jar.get(sessionCookie.name)?.value))) {
    return NextResponse.json({ error: "Sign in again." }, { status: 401 });
  }

  const declared = Number(request.headers.get("content-length") || "0");
  if (declared > 42 * 1024 * 1024) {
    return NextResponse.json({ error: "This file is too large to save." }, { status: 413 });
  }

  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Choose a photo or a video." }, { status: 400 });
  }
  const extension = types[file.type];
  if (!extension) {
    return NextResponse.json({ error: "Use a JPG, PNG, WebP, MP4, or WebM file." }, { status: 400 });
  }
  const video = extension === "mp4" || extension === "webm";
  if (file.size > (video ? 40 : 8) * 1024 * 1024) {
    return NextResponse.json({ error: video ? "Keep the video under 40 MB." : "Keep the image under 8 MB." }, { status: 400 });
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const name = `${Date.now()}-${randomBytes(4).toString("hex")}.${extension}`;
  await Promise.all(
    uploadDirectories().map(async (directory) => {
      await mkdir(directory, { recursive: true });
      await writeFile(path.join(directory, name), bytes);
    }),
  );
  return NextResponse.json({ url: `/uploads/${name}` });
}
