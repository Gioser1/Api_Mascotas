import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed de base de datos...");

  // Eliminar datos previos
  await prisma.descripcion.deleteMany();
  await prisma.mascota.deleteMany();
  await prisma.dueno.deleteMany();

  console.log("🧹 Datos previos eliminados.");

  // -------------------------
  // 👤 Dueños
  // -------------------------
  const duenos = await prisma.dueno.createMany({
    data: [
      { nombre: "Juan Pérez", correo: "juan@gmail.com", telefono: "3001234567" },
      { nombre: "Laura Gómez", correo: "laura@gmail.com", telefono: "3019876543" },
      { nombre: "Andrés Torres", correo: "andres@gmail.com", telefono: "3025556677" },
      { nombre: "Carolina Ruiz", correo: "carolina@gmail.com", telefono: "3004448899" },
      { nombre: "Miguel López", correo: "miguel@gmail.com", telefono: "3031239988" },
      { nombre: "Sofía Hernández", correo: "sofia@gmail.com", telefono: "3042223344" },
      { nombre: "Camilo Rojas", correo: "camilo@gmail.com", telefono: "3057778899" },
      { nombre: "Daniela Castro", correo: "daniela@gmail.com", telefono: "3061112233" },
      { nombre: "Felipe Ortiz", correo: "felipe@gmail.com", telefono: "3073334455" },
      { nombre: "Valentina Giraldo", correo: "valentina@gmail.com", telefono: "3088887766" },
      { nombre: "Esteban Morales", correo: "esteban@gmail.com", telefono: "3092223344" },
      { nombre: "Ana María Díaz", correo: "ana@gmail.com", telefono: "3101234567" },
      { nombre: "Santiago Restrepo", correo: "santiago@gmail.com", telefono: "3119876543" },
      { nombre: "Paula Fernández", correo: "paula@gmail.com", telefono: "3123334455" },
      { nombre: "Julián Vargas", correo: "julian@gmail.com", telefono: "3136667788" },
    ],
  });

  console.log("✅ 15 dueños insertados correctamente.");

  // -------------------------
  // 🐾 Mascotas
  // -------------------------
  const mascotas = await prisma.mascota.createMany({
    data: [
      { nombre: "Firulais", tipo: "perro", edad: 4, id_dueno: 1 },
      { nombre: "Michi", tipo: "gato", edad: 2, id_dueno: 2 },
      { nombre: "Rocky", tipo: "perro", edad: 3, id_dueno: 3 },
      { nombre: "Luna", tipo: "gato", edad: 1, id_dueno: 4 },
      { nombre: "Toby", tipo: "perro", edad: 5, id_dueno: 5 },
      { nombre: "Nala", tipo: "gato", edad: 2, id_dueno: 6 },
      { nombre: "Max", tipo: "perro", edad: 6, id_dueno: 7 },
      { nombre: "Coco", tipo: "loro", edad: 3, id_dueno: 8 },
      { nombre: "Bunny", tipo: "conejo", edad: 1, id_dueno: 9 },
      { nombre: "Tigre", tipo: "gato", edad: 4, id_dueno: 10 },
      { nombre: "Zeus", tipo: "perro", edad: 2, id_dueno: 11 },
      { nombre: "Chispa", tipo: "hamster", edad: 1, id_dueno: 12 },
      { nombre: "Rex", tipo: "perro", edad: 7, id_dueno: 13 },
      { nombre: "Mimi", tipo: "gato", edad: 5, id_dueno: 14 },
      { nombre: "Kira", tipo: "perro", edad: 3, id_dueno: 15 },
    ],
  });

  console.log("✅ 15 mascotas insertadas correctamente.");

  // -------------------------
  // 📝 Descripciones
  // -------------------------
  const descripciones = await prisma.descripcion.createMany({
    data: [
      { id_mascota: 1, descripcion: "Firulais es un perro leal y protector, ama correr tras la pelota." },
      { id_mascota: 2, descripcion: "Michi es una gata traviesa que disfruta dormir al sol." },
      { id_mascota: 3, descripcion: "Rocky es enérgico y siempre está buscando aventuras." },
      { id_mascota: 4, descripcion: "Luna es una gata elegante y cariñosa, le encantan las caricias." },
      { id_mascota: 5, descripcion: "Toby es muy amigable, siempre saluda moviendo la cola." },
      { id_mascota: 6, descripcion: "Nala es juguetona y le encanta trepar muebles." },
      { id_mascota: 7, descripcion: "Max es un perro fuerte y obediente, ideal para caminatas largas." },
      { id_mascota: 8, descripcion: "Coco es un loro parlanchín que repite palabras divertidas." },
      { id_mascota: 9, descripcion: "Bunny es un conejo curioso que ama las zanahorias." },
      { id_mascota: 10, descripcion: "Tigre es un gato tranquilo que disfruta dormir sobre almohadas." },
      { id_mascota: 11, descripcion: "Zeus es un perro protector y muy fiel con su dueño." },
      { id_mascota: 12, descripcion: "Chispa es un pequeño hamster muy activo, corre sin parar." },
      { id_mascota: 13, descripcion: "Rex es un perro mayor pero con el corazón de un cachorro." },
      { id_mascota: 14, descripcion: "Mimi es una gata elegante y un poco presumida." },
      { id_mascota: 15, descripcion: "Kira es una perra juguetona que adora el agua." },
    ],
  });

  console.log("✅ 15 descripciones insertadas correctamente.");
  console.log("🌿 Seed completado con éxito.");
}

main()
  .catch((e) => {
    console.error("❌ Error en el seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
// To run this seed file, use the command: npx prisma db seed