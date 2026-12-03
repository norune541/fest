import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcrypt';
import { env } from '../config/env.js';

const adapter = new PrismaPg({
  connectionString: env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const defaultPasswordHash = await bcrypt.hash('password', 10);

  const users = Array.from({ length: 20 }, (_, index) => {
    const number = index + 1;

    return {
      email: `name${number}@example.com`,
      firstName: `Name${number}`,
      lastName: 'Example',
      passwordHash: defaultPasswordHash,
    };
  });

  await Promise.all(
    users.map((user) =>
      prisma.user.upsert({
        where: { email: user.email },
        update: {
          firstName: user.firstName,
          lastName: user.lastName,
          passwordHash: user.passwordHash,
        },
        create: user,
      }),
    ),
  );

  console.log('Successfully seeded 20 users');
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
