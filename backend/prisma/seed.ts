import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Criar usuário moderador
  const hashedPassword = await bcrypt.hash('moderador123', 10);
  
  const moderator = await prisma.user.upsert({
    where: { email: 'moderador@gmail.com' },
    update: {},
    create: {
      email: 'moderador@gmail.com',
      password: hashedPassword,
      name: 'Moderador FIESC',
      role: 'moderator',
    },
  });

  console.log('✅ Usuário moderador criado:', moderator);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });