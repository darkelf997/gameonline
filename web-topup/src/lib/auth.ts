import { PrismaAdapter } from "@lucia-auth/adapter-prisma";
import { Lucia, TimeSpan } from "lucia";
import { prisma } from "./db";
import { cookies } from "next/headers";

const adapter = new PrismaAdapter(prisma.session, prisma.user);

export const lucia = new Lucia(adapter, {
  sessionExpiresIn: new TimeSpan(30, "d"),
  getUserAttributes: (user: any) => ({
    username: user.username,
    displayName: user.displayName,
    role: user.role,
    perks: user.perks,
    credits: user.credits,
  }),
});

export async function validateRequest() {
  const store = await cookies();
  const sessionId = store.get(lucia.sessionCookieName)?.value ?? null;
  if (!sessionId) return { user: null, session: null } as const;
  const result = await lucia.validateSession(sessionId);
  if (result.session && result.session.fresh) {
    const sessionCookie = lucia.createSessionCookie(result.session.id);
    store.set(sessionCookie.name, sessionCookie.value, sessionCookie.attributes);
  }
  if (!result.session) {
    const blankCookie = lucia.createBlankSessionCookie();
    store.set(blankCookie.name, blankCookie.value, blankCookie.attributes);
  }
  return result;
}

export type Auth = typeof lucia;
