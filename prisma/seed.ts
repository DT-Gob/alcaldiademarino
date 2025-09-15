// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = 'prensa@nuevaesparta.gob.ve';
  const password = 'GBNE2025*';

  // Hashear la contraseña
  const hashedPassword = await bcrypt.hash(password, 10);

  // Eliminar usuario existente si lo hubiera
  const existingUser = await prisma.usuario.findUnique({
    where: { email },
  });

  if (existingUser) {
    await prisma.usuario.delete({
      where: { email },
    });
    console.log(`Usuario existente ${email} eliminado.`);
  }

  // Crear el nuevo usuario
  const user = await prisma.usuario.create({
    data: {
      email: email,
      password: hashedPassword,
      nombre: 'Prensa GBNE',
      rol: 'ADMIN', // O el rol que corresponda
    },
  });

  console.log(`Usuario ${user.email} creado con éxito.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
