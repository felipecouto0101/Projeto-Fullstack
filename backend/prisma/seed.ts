import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
 
  const hashedPassword = await bcrypt.hash('moderador123', 10);
  
  const moderator = await prisma.user.upsert({
    where: { email: 'moderador@gmail.com' },
    update: {
      name: 'Moderador',
      password: hashedPassword,
    },
    create: {
      email: 'moderador@gmail.com',
      password: hashedPassword,
      name: 'Moderador',
      role: 'moderator',
    },
  });

  console.log('✅ Usuário moderador criado:', {
    id: moderator.id,
    email: moderator.email,
    name: moderator.name,
    role: moderator.role
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });