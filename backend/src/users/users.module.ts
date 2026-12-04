import { Module } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { UsersController } from './users.controller.js';
import { UsersRepository } from './users.repository.js';
import { UsersService } from './users.service.js';

@Module({
  controllers: [UsersController],
  providers: [
    UsersRepository,
    UsersService,
    { provide: PasswordHasher, useValue: new PasswordHasher() },
  ],
  exports: [UsersRepository, UsersService],
})
export class UsersModule {}
