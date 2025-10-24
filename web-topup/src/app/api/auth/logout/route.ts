import { NextResponse } from "next/server";
import { lucia, validateRequest } from "@/lib/auth";

export async function POST(req: Request) {
  const { session } = await validateRequest();
  if (session) {
    await lucia.invalidateSession(session.id);
  }
  const res = NextResponse.redirect(new URL("/", req.url));
  const blank = lucia.createBlankSessionCookie();
  res.cookies.set(blank.name, blank.value, blank.attributes);
  return res;
}
