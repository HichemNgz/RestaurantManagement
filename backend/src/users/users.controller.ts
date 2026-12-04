import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { ErrorResponseDto } from '../common/dto/error-response.dto.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UserResponseDto } from './dto/user-response.dto.js';
import { UsersService } from './users.service.js';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({
    summary: 'Create a user',
    description:
      'Creates a user with a hashed password. Password and passwordConfirmation must match and are never returned.',
  })
  @ApiCreatedResponse({
    description: 'User created',
    type: UserResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Validation failed (invalid body or password mismatch)',
    type: ErrorResponseDto,
  })
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @ApiOperation({
    summary: 'List users',
    description: 'Returns all users. Password hashes are never included.',
  })
  @ApiOkResponse({
    description: 'List of users',
    type: UserResponseDto,
    isArray: true,
  })
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get a user by id',
    description: 'Returns a single user by cuid. Password hashes are never included.',
  })
  @ApiParam({
    name: 'id',
    description: 'User unique identifier (cuid)',
    example: 'clx1a2b3c4d5e6f7g8h9i0j1',
  })
  @ApiOkResponse({
    description: 'User found',
    type: UserResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'User not found',
    type: ErrorResponseDto,
  })
  findById(@Param('id') id: string) {
    return this.usersService.findById(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Update a user',
    description:
      'Partially updates a user. If password is provided, passwordConfirmation is required and must match. Omitted password fields leave the existing password unchanged.',
  })
  @ApiParam({
    name: 'id',
    description: 'User unique identifier (cuid)',
    example: 'clx1a2b3c4d5e6f7g8h9i0j1',
  })
  @ApiOkResponse({
    description: 'User updated',
    type: UserResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Validation failed (invalid body or password mismatch)',
    type: ErrorResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'User not found',
    type: ErrorResponseDto,
  })
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({
    summary: 'Delete a user',
    description: 'Permanently deletes a user by cuid.',
  })
  @ApiParam({
    name: 'id',
    description: 'User unique identifier (cuid)',
    example: 'clx1a2b3c4d5e6f7g8h9i0j1',
  })
  @ApiNoContentResponse({
    description: 'User deleted',
  })
  @ApiNotFoundResponse({
    description: 'User not found',
    type: ErrorResponseDto,
  })
  delete(@Param('id') id: string) {
    return this.usersService.delete(id);
  }
}
