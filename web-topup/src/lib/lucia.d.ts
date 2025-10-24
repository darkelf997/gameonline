/// <reference types="lucia" />

declare namespace Lucia {
  type Auth = import("../lib/auth").Auth;
  type DatabaseUserAttributes = {
    username: string;
    displayName: string;
    role: "ADMIN" | "USER" | "VIP" | "RESELLER";
    perks: "MEMBER" | "VIP" | "SULTAN";
    credits: number;
  };
}
