import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyPassword } from "@/lib/password";
import { lucia } from "@/lib/auth";
import { z } from "zod";

const LoginSchema = z.object({
  identifier: z.string().min(3).max(100), // email atau username
  password: z.string().min(6).max(72),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { identifier, password } = LoginSchema.parse(body);

    const user = await prisma.user.findFirst({
      where: {
        OR: [{ email: identifier }, { username: identifier }],
      },
    });

    if (!user || !(await verifyPassword(password, user.hashedPassword))) {
      return NextResponse.json({ error: "Kredensial salah" }, { status: 401 });
    }

    const session = await lucia.createSession(user.id, {});
    const sessionCookie = lucia.createSessionCookie(session.id);
    const res = NextResponse.redirect(new URL("/", req.url));
    res.cookies.set(sessionCookie.name, sessionCookie.value, sessionCookie.attributes);
    return res;
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: "Data tidak valid", details: err.flatten() }, { status: 400 });
    }
    console.error(err);
    return NextResponse.json({ error: "Gagal login" }, { status: 500 });
  }
}
