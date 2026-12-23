import { readFile } from "fs/promises";
import { NextResponse } from "next/server";
import path from "path";
import { uploadDirectories } from "@/lib/uploads";

const types: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  mp4: "video/mp4",
  webm: "video/webm",
};

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!/^[a-zA-Z0-9._-]+$/.test(name)) return new NextResponse("Not found", { status: 404 });
  const type = types[name.split(".").pop()?.toLowerCase() || ""];
  if (!type) return new NextResponse("Not found", { status: 404 });

  for (const directory of uploadDirectories()) {
    try {
      const bytes = await readFile(path.join(directory, name));
      return new NextResponse(bytes, {
        headers: {
          "content-type": type,
          "cache-control": "public, max-age=86400",
        },
      });
    } catch {
      // The photo may have been saved in another copy of the site folder.
    }
  }
  return new NextResponse("Not found", { status: 404 });
}
