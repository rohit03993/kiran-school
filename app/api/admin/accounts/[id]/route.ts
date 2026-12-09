import { NextResponse } from "next/server";
import { adminSignedIn } from "@/lib/admin-session";
import { getPrisma } from "@/lib/prisma";

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await adminSignedIn())) {
    return NextResponse.json({ error: "Sign in again." }, { status: 401 });
  }
  const id = Number((await params).id);
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: "That account was not found." }, { status: 400 });
  }
  const prisma = getPrisma();
  const count = await prisma.admin.count();
  if (count <= 1) {
    return NextResponse.json({ error: "Keep at least one account that can sign in." }, { status: 400 });
  }
  try {
    await prisma.admin.delete({ where: { id } });
  } catch {
    return NextResponse.json({ error: "That account was not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
