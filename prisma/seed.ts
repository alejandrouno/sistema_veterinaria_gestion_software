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

  // Datos de ejemplo: solo si todavía no hay propietarios registrados.
  if ((await prisma.propietario.count()) === 0) {
    await prisma.propietario.create({
      data: {
        nombre: "María Fernández",
        telefono: "71234567",
        email: "maria.fernandez@correo.com",
        direccion: "Av. Las Américas 123",
        mascotas: {
          create: [
            { nombre: "Firulais", especie: "Perro", raza: "Labrador", edad: 4, peso: 28.5 },
            { nombre: "Misha", especie: "Gato", raza: "Siamés", edad: 2, peso: 4.2 },
          ],
        },
      },
    });
    await prisma.propietario.create({
      data: {
        nombre: "Carlos Rojas",
        telefono: "76543210",
        direccion: "Calle Sucre 45",
        mascotas: {
          create: [{ nombre: "Rocky", especie: "Perro", raza: "Bulldog", edad: 6, peso: 22 }],
        },
      },
    });
    console.log("Datos de ejemplo creados: 2 propietarios y 3 mascotas.");
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
