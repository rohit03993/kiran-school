import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { adminSignedIn } from "@/lib/admin-session";
import { getPrisma } from "@/lib/prisma";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function GET() {
  if (!(await adminSignedIn())) {
    return NextResponse.json({ error: "Sign in again." }, { status: 401 });
  }
  const accounts = await getPrisma().admin.findMany({ orderBy: { email: "asc" }, select: { id: true, email: true } });
  return NextResponse.json({ accounts });
}

export async function POST(request: Request) {
  if (!(await adminSignedIn())) {
    return NextResponse.json({ error: "Sign in again." }, { status: 401 });
  }
  const body = (await request.json().catch(() => null)) as { email?: string; password?: string } | null;
  const email = body?.email?.trim().toLowerCase() ?? "";
  const password = body?.password ?? "";
  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: "Enter a real email address." }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json({ error: "Use a password of at least 8 characters." }, { status: 400 });
  }
  try {
    await getPrisma().admin.create({ data: { email, passwordHash: await bcrypt.hash(password, 12) } });
  } catch {
    return NextResponse.json({ error: "That email is already an account." }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
