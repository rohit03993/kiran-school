import { cookies } from "next/headers";
import { isValidSession, sessionCookie } from "./session";

export async function adminSignedIn() {
  const jar = await cookies();
  return isValidSession(jar.get(sessionCookie.name)?.value);
}
