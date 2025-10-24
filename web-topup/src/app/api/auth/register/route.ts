import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { lucia } from "@/lib/auth";
import { z } from "zod";
import { v4 as uuid } from "uuid";

const RegisterSchema = z.object({
  email: z.string().email(),
  username: z.string().min(3).max(24).regex(/^[a-zA-Z0-9_]+$/),
  password: z.string().min(6).max(72),
  referralCode: z.string().optional(),
  displayName: z.string().min(1).max(50).optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, username, password, referralCode, displayName } = RegisterSchema.parse(body);

    const exists = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
      select: { id: true },
    });
    if (exists) {
      return NextResponse.json({ error: "Email atau username sudah terdaftar" }, { status: 400 });
    }

    const hashedPassword = await hashPassword(password);

    const referredBy = referralCode
      ? await prisma.user.findUnique({ where: { referralCode } })
      : null;

    const newReferralCode = uuid().slice(0, 8).toUpperCase();

    const user = await prisma.$transaction(async (tx) => {
      const created = await tx.user.create({
        data: {
          email,
          username,
          displayName: displayName ?? username,
          hashedPassword,
          role: "USER",
          perks: "MEMBER",
          referralCode: newReferralCode,
          referredById: referredBy?.id ?? null,
        },
      });
      if (referredBy) {
        await tx.user.update({ where: { id: referredBy.id }, data: { credits: { increment: 5000 } } });
      }
      return created;
    });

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
    return NextResponse.json({ error: "Gagal mendaftar" }, { status: 500 });
  }
}
