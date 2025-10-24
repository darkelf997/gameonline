import "dotenv/config";
import { prisma } from "@/lib/prisma";
import { nanoid } from "nanoid";

async function main() {
  // Create games
  const games = [
    { name: "Mobile Legends", slug: "mobile-legends", playerIdLabel: "User ID (MLBB)", requiresServer: true },
    { name: "Free Fire", slug: "free-fire", playerIdLabel: "User ID (Free Fire)" },
    { name: "Genshin Impact", slug: "genshin-impact", playerIdLabel: "UID", requiresServer: true },
    { name: "PUBG Mobile", slug: "pubg-mobile", playerIdLabel: "Character ID" },
    { name: "Call of Duty Mobile", slug: "cod-mobile", playerIdLabel: "UID" },
    { name: "Minecraft", slug: "minecraft", playerIdLabel: "Username" },
    { name: "Valorant", slug: "valorant", playerIdLabel: "Riot ID", requiresServer: true },
    { name: "Roblox", slug: "roblox", playerIdLabel: "Username" },
  ];

  for (const g of games) {
    await prisma.game.upsert({
      where: { slug: g.slug },
      update: { name: g.name, playerIdLabel: g.playerIdLabel, requiresServer: !!g.requiresServer },
      create: { name: g.name, slug: g.slug, playerIdLabel: g.playerIdLabel, requiresServer: !!g.requiresServer },
    });
  }

  // Servers for some games
  const ml = await prisma.game.findUnique({ where: { slug: "mobile-legends" } });
  const gi = await prisma.game.findUnique({ where: { slug: "genshin-impact" } });
  const val = await prisma.game.findUnique({ where: { slug: "valorant" } });

  if (ml) {
    const servers = [
      { name: "Server 1001", code: "1001" },
      { name: "Server 2002", code: "2002" },
    ];
    for (const s of servers) {
      await prisma.server.upsert({
        where: { id: `${ml.id}-${s.code}` },
        update: { name: s.name },
        create: { id: `${ml.id}-${s.code}`, gameId: ml.id, name: s.name, code: s.code ?? undefined },
      });
    }
  }

  if (gi) {
    const servers = [
      { name: "America", code: "NA" },
      { name: "Asia", code: "ASIA" },
      { name: "Europe", code: "EU" },
    ];
    for (const s of servers) {
      await prisma.server.upsert({
        where: { id: `${gi.id}-${s.code}` },
        update: { name: s.name },
        create: { id: `${gi.id}-${s.code}`, gameId: gi.id, name: s.name, code: s.code ?? undefined },
      });
    }
  }

  if (val) {
    const servers = [
      { name: "APAC", code: "APAC" },
      { name: "KR", code: "KR" },
      { name: "EU", code: "EU" },
    ];
    for (const s of servers) {
      await prisma.server.upsert({
        where: { id: `${val.id}-${s.code}` },
        update: { name: s.name },
        create: { id: `${val.id}-${s.code}`, gameId: val.id, name: s.name, code: s.code ?? undefined },
      });
    }
  }

  // Items packages
  const itemsByGame: Record<string, Array<{ name: string; qty: number; basePrice: number }>> = {
    "mobile-legends": [
      { name: "11 Diamonds", qty: 11, basePrice: 3000 },
      { name: "86 Diamonds", qty: 86, basePrice: 21000 },
      { name: "172 Diamonds", qty: 172, basePrice: 41000 },
    ],
    "free-fire": [
      { name: "50 Diamonds", qty: 50, basePrice: 9000 },
      { name: "140 Diamonds", qty: 140, basePrice: 24000 },
    ],
    "genshin-impact": [
      { name: "60 Genesis Crystals", qty: 60, basePrice: 12000 },
      { name: "330 Genesis Crystals", qty: 330, basePrice: 60000 },
    ],
    "pubg-mobile": [
      { name: "60 UC", qty: 60, basePrice: 12000 },
      { name: "325 UC", qty: 325, basePrice: 60000 },
    ],
    "cod-mobile": [
      { name: "80 CP", qty: 80, basePrice: 15000 },
      { name: "420 CP", qty: 420, basePrice: 70000 },
    ],
    "minecraft": [
      { name: "320 Minecoins", qty: 320, basePrice: 55000 },
      { name: "1020 Minecoins", qty: 1020, basePrice: 150000 },
    ],
    "valorant": [
      { name: "125 VP", qty: 125, basePrice: 16000 },
      { name: "380 VP", qty: 380, basePrice: 49000 },
    ],
    "roblox": [
      { name: "80 Robux", qty: 80, basePrice: 15000 },
      { name: "400 Robux", qty: 400, basePrice: 75000 },
    ],
  };

  for (const [slug, items] of Object.entries(itemsByGame)) {
    const game = await prisma.game.findUnique({ where: { slug } });
    if (!game) continue;
    for (const it of items) {
      await prisma.item.upsert({
        where: { id: `${game.id}-${it.qty}` },
        update: { name: it.name, quantity: it.qty, basePrice: it.basePrice, priceToday: it.basePrice },
        create: {
          id: `${game.id}-${it.qty}`,
          gameId: game.id,
          name: it.name,
          quantity: it.qty,
          basePrice: it.basePrice,
          priceToday: it.basePrice,
        },
      });
    }
  }

  // Monthly pass items
  const monthlyPasses = [
    { slug: "mobile-legends", name: "Starlight Membership", basePrice: 149000 },
    { slug: "genshin-impact", name: "Blessing of the Welkin Moon", basePrice: 75000 },
  ];
  for (const mp of monthlyPasses) {
    const game = await prisma.game.findUnique({ where: { slug: mp.slug } });
    if (!game) continue;
    await prisma.item.upsert({
      where: { id: `${game.id}-monthly-pass` },
      update: { name: mp.name, type: "MONTHLY_PASS", monthlyPass: true, basePrice: mp.basePrice, priceToday: mp.basePrice },
      create: {
        id: `${game.id}-monthly-pass`,
        gameId: game.id,
        name: mp.name,
        type: "MONTHLY_PASS",
        monthlyPass: true,
        basePrice: mp.basePrice,
        priceToday: mp.basePrice,
      },
    });
  }

  // Pulsa operators
  const operators = [
    { code: "TSEL", name: "Telkomsel" },
    { code: "XL", name: "XL Axiata" },
    { code: "ISAT", name: "Indosat" },
    { code: "SMART", name: "Smartfren" },
    { code: "TRI", name: "3 (Tri)" },
    { code: "AXIS", name: "Axis" },
  ];
  for (const op of operators) {
    await prisma.operator.upsert({
      where: { code: op.code },
      update: { name: op.name },
      create: { code: op.code, name: op.name },
    });
  }
  const nominalList = [5000, 10000, 20000, 25000, 50000, 100000];
  for (const op of operators) {
    const operator = await prisma.operator.findUnique({ where: { code: op.code } });
    if (!operator) continue;
    for (const nominal of nominalList) {
      await prisma.pulsaProduct.upsert({
        where: { id: `${operator.id}-${nominal}` },
        update: { price: nominal },
        create: { id: `${operator.id}-${nominal}`, operatorId: operator.id, nominal, price: nominal },
      });
    }
  }

  console.log("Seeded games, servers, items, operators, pulsa products.");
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
