import { PrismaClient } from "../src/generated/prisma/client";
const prisma = new PrismaClient();

async function main() {
  // Create default admin
  const adminEmail = "admin@example.com";
  const exists = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (!exists) {
    await prisma.user.create({
      data: {
        email: adminEmail,
        username: "admin",
        displayName: "Administrator",
        hashedPassword: "$2a$10$5GxIxr9mUQKyfBqJcT8aUuKpH3VOpAAvk6oYmbx7r8z2cK5dQqG6W", // bcrypt hash for "admin123"
        role: "ADMIN",
        perks: "SULTAN",
        referralCode: "ADMINREF",
      },
    });
  }
  // Games
  const games = [
    { slug: "mobile-legends", name: "Mobile Legends", type: "DIAMOND" },
    { slug: "free-fire", name: "Free Fire", type: "DIAMOND" },
    { slug: "genshin-impact", name: "Genshin Impact", type: "CRYSTAL" },
    { slug: "pubg", name: "PUBG", type: "UC" },
    { slug: "codm", name: "Call of Duty Mobile", type: "CP" },
    { slug: "minecraft", name: "Minecraft", type: "COIN" },
    { slug: "valorant", name: "Valorant", type: "VP" },
    { slug: "roblox", name: "Roblox", type: "ROBUX" },
    { slug: "pulsa", name: "Pulsa", type: "PULSA" },
  ] as const;

  for (const g of games) {
    const game = await prisma.game.upsert({
      where: { slug: g.slug },
      create: { slug: g.slug, name: g.name },
      update: {},
    });

    // Servers placeholder for ML, FF, Genshin (example)
    if (["mobile-legends", "free-fire", "genshin-impact"].includes(g.slug)) {
      await prisma.gameServer.create({
        data: { name: "Global", gameId: game.id },
      }).catch(() => {});
    }

    // Items/denomination examples
    const denominations: Array<{ name: string; price: number }> = (() => {
      switch (g.type) {
        case "DIAMOND":
          return [
            { name: "14 Diamonds", price: 4000 },
            { name: "86 Diamonds", price: 21000 },
            { name: "172 Diamonds", price: 41000 },
            { name: "344 Diamonds", price: 81000 },
            { name: "Starlight Pass (Bulanan)", price: 150000 },
          ];
        case "CRYSTAL":
          return [
            { name: "60 Genesis Crystals", price: 15000 },
            { name: "330 Genesis Crystals", price: 75000 },
            { name: "1980 Genesis Crystals", price: 420000 },
            { name: "Blessing of the Welkin Moon (Bulanan)", price: 74000 },
          ];
        case "UC":
          return [
            { name: "60 UC", price: 15000 },
            { name: "300 UC", price: 75000 },
            { name: "600 UC", price: 150000 },
          ];
        case "CP":
          return [
            { name: "80 CP", price: 14000 },
            { name: "420 CP", price: 70000 },
          ];
        case "COIN":
          return [
            { name: "320 Minecoins", price: 60000 },
            { name: "1020 Minecoins", price: 160000 },
          ];
        case "VP":
          return [
            { name: "125 VP", price: 18000 },
            { name: "420 VP", price: 60000 },
          ];
        case "ROBUX":
          return [
            { name: "80 Robux", price: 15000 },
            { name: "400 Robux", price: 75000 },
          ];
        case "PULSA":
          return [];
        default:
          return [];
      }
    })();

    for (const d of denominations) {
      await prisma.item.upsert({
        where: { sku: `${g.slug}:${d.name}` },
        create: {
          sku: `${g.slug}:${d.name}`,
          name: d.name,
          gameId: game.id,
          basePriceCents: d.price * 100,
          type: g.type as any,
        },
        update: {},
      });
    }
  }

  // Pulsa operators
  const operators = [
    "Telkomsel",
    "Indosat",
    "XL",
    "Axis",
    "Tri",
    "Smartfren",
    "By.U",
  ];
  for (const name of operators) {
    await prisma.operator.upsert({ where: { name }, create: { name }, update: {} });
  }

  // Create pulsa items under pulsa game
  const pulsaGame = await prisma.game.findUnique({ where: { slug: "pulsa" } });
  if (pulsaGame) {
    const denomList = [10000, 25000, 50000];
    for (const op of operators) {
      for (const d of denomList) {
        const n = `${op} ${d / 1000}K`;
        await prisma.item.upsert({
          where: { sku: `pulsa:${op}:${d}` },
          create: {
            sku: `pulsa:${op}:${d}`,
            name: n,
            gameId: pulsaGame.id,
            basePriceCents: Math.round(d * 1.05),
            type: "PULSA" as any,
          },
          update: {},
        });
      }
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
