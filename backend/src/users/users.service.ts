import { Injectable, NotFoundException } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { Prisma } from '../generated/prisma/client.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UsersRepository } from './users.repository.js';

@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async create(data: CreateUserDto) {
    const password = await this.passwordHasher.hash(data.password);
    return this.usersRepository.create({
      email: data.email,
      password,
      role: data.role,
    });
  }

  findAll() {
    return this.usersRepository.findAll();
  }

  async findById(id: string) {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return user;
  }

  async update(id: string, data: UpdateUserDto) {
    const { password, passwordConfirmation: _, ...rest } = data;
    const updateData: { email?: string; password?: string; role?: string } = {
      ...rest,
    };

    if (password !== undefined) {
      updateData.password = await this.passwordHasher.hash(password);
    }

    try {
      return await this.usersRepository.update(id, updateData);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`User with id ${id} not found`);
      }

      throw error;
    }
  }

  async delete(id: string) {
    try {
      await this.usersRepository.delete(id);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`User with id ${id} not found`);
      }

      throw error;
    }
  }
}
