import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { StorageService } from '../storage/storage.service.js';

@Controller('health')
export class HealthController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storage: StorageService,
  ) {}

  @Get()
  async check() {
    const [db, storage] = await Promise.all([
      this.checkDatabase(),
      this.checkStorage(),
    ]);

    return {
      ok: db.ok && storage.ok,
      postgres: db,
      objectStorage: storage,
    };
  }

  @Get('db')
  async checkDatabase() {
    try {
      const [versionRow] = await this.prisma.$queryRaw<{ version: string }[]>`
        SELECT version()
      `;

      const probe = await this.prisma.neonHealthProbe.create({
        data: { note: `health-${Date.now()}` },
      });

      const found = await this.prisma.neonHealthProbe.findUnique({
        where: { id: probe.id },
      });

      await this.prisma.neonHealthProbe.delete({ where: { id: probe.id } });

      return {
        ok: found?.id === probe.id,
        postgresVersion: versionRow.version,
        branch: process.env.NEON_BRANCH ?? null,
        wroteAndReadProbe: found?.id === probe.id,
      };
    } catch (error) {
      throw new ServiceUnavailableException({
        ok: false,
        service: 'postgres',
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  @Get('storage')
  async checkStorage() {
    try {
      const result = await this.storage.probeRoundTrip();
      if (!result.ok) {
        throw new Error('Uploaded object content did not match on download');
      }
      return result;
    } catch (error) {
      throw new ServiceUnavailableException({
        ok: false,
        service: 'object-storage',
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }
}
