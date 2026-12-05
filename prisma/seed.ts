// Datos iniciales: crea el usuario administrador para poder ingresar al sistema.
// Se ejecuta con: npx prisma db seed
import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({
    url: process.env.DATABASE_URL ?? "file:./prisma/dev.db",
  }),
});

async function main() {
  const password = await bcrypt.hash("Admin123!", 10);

  const admin = await prisma.usuario.upsert({
    where: { email: "admin@vetcare.com" },
    update: {},
    create: {
      nombre: "Administrador",
      email: "admin@vetcare.com",
      password,
      rol: "ADMIN",
    },
  });

  console.log(`Usuario listo: ${admin.email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
