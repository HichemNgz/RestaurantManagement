import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsString,
  MinLength,
  ValidateBy,
  ValidationArguments,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    example: 'chef@restaurant.com',
    description: 'Unique email address',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'password123',
    minLength: 8,
    writeOnly: true,
    description: 'Plaintext password (hashed before storage; never returned)',
  })
  @IsString()
  @MinLength(8)
  password: string;

  @ApiProperty({
    example: 'password123',
    minLength: 8,
    writeOnly: true,
    description: 'Must match password',
  })
  @IsString()
  @MinLength(8)
  @ValidateBy({
    name: 'matchPassword',
    validator: {
      validate: (value: string, args: ValidationArguments) =>
        value === (args.object as CreateUserDto).password,
      defaultMessage: () => 'password confirmation must match password',
    },
  })
  passwordConfirmation: string;

  @ApiProperty({
    example: 'chef',
    description: 'User role',
  })
  @IsString()
  role: string;
}
