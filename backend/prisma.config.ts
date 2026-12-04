import { config } from 'dotenv';
import { resolve } from 'node:path';
import { defineConfig, env } from 'prisma/config';

// neon deploy writes .env.local next to neon.ts in this backend package
config({
  path: [
    resolve(import.meta.dirname, '.env.local'),
    resolve(import.meta.dirname, '.env'),
  ],
});

export default defineConfig({
  schema: 'prisma/',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },
  datasource: {
    // Migrations need the direct (non-pooled) connection
    url: env('DATABASE_URL_UNPOOLED'),
  },
});
