import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { adminSignedIn } from "@/lib/admin-session";
import { getPrisma } from "@/lib/prisma";

export async function POST(request: Request) {
  if (!(await adminSignedIn())) {
    return NextResponse.json({ error: "Sign in again." }, { status: 401 });
  }
  const body = (await request.json().catch(() => null)) as { currentPassword?: string; newPassword?: string } | null;
  const currentPassword = body?.currentPassword ?? "";
  const newPassword = body?.newPassword ?? "";
  if (newPassword.length < 8) {
    return NextResponse.json({ error: "Use a new password of at least 8 characters." }, { status: 400 });
  }
  const admins = await getPrisma().admin.findMany();
  let owner: { id: number } | null = null;
  for (const admin of admins) {
    if (await bcrypt.compare(currentPassword, admin.passwordHash)) {
      owner = admin;
      break;
    }
  }
  if (!owner) {
    return NextResponse.json({ error: "The current password is wrong." }, { status: 400 });
  }
  await getPrisma().admin.update({ where: { id: owner.id }, data: { passwordHash: await bcrypt.hash(newPassword, 12) } });
  return NextResponse.json({ ok: true });
}
