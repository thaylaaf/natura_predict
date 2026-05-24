import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const adminCount = await prisma.admins.count();
  if (adminCount === 0) {
    const email = 'admin@natura.predict';
    const password = 'Admin@123';
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await prisma.admins.create({
      data: {
        email,
        nome: 'Super Admin 00',
        senha: hashedPassword,
        nivel: 'super_administrador',
        mudar_senha: true,
      },
    });

    console.log('--------------------------------------------------');
    console.log('Super Admin 00 criado com sucesso!');
    console.log(`E-mail: ${email}`);
    console.log(`Senha: ${password}`);
    console.log('--------------------------------------------------');
  } else {
    console.log('Banco de dados já possui administradores cadastrados. Seed ignorado.');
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
