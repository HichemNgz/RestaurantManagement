import { config } from 'dotenv';
import { resolve } from 'node:path';
import { PasswordHasher } from '@nestjs/authentication';
import { PrismaNeon } from '@prisma/adapter-neon';
import { PrismaClient } from '../src/generated/prisma/client.js';

config({
  path: [
    resolve(import.meta.dirname, '../.env.local'),
    resolve(import.meta.dirname, '../.env'),
  ],
});

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is not set. Run `neon deploy` from the repo root.');
}

const prisma = new PrismaClient({
  adapter: new PrismaNeon({ connectionString }),
});
const passwordHasher = new PasswordHasher();

const users = [
  {
    email: 'admin@restaurant.com',
    password: 'password123',
    role: 'admin',
  },
  {
    email: 'manager@restaurant.com',
    password: 'password123',
    role: 'manager',
  },
  {
    email: 'waiter@restaurant.com',
    password: 'password123',
    role: 'waiter',
  },
  {
    email: 'chef@restaurant.com',
    password: 'password123',
    role: 'chef',
  },
];

async function main() {
  for (const user of users) {
    const password = await passwordHasher.hash(user.password);
    await prisma.user.upsert({
      where: { email: user.email },
      update: { password, role: user.role },
      create: {
        email: user.email,
        password,
        role: user.role,
      },
    });
  }
}

main()
  .then(async () => {
    console.log(`Seeded ${users.length} users`);
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
