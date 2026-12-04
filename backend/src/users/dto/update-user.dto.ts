import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsOptional,
  IsString,
  MinLength,
  ValidateBy,
  ValidateIf,
  ValidationArguments,
} from 'class-validator';

export class UpdateUserDto {
  @ApiPropertyOptional({
    example: 'chef@restaurant.com',
    description: 'Unique email address',
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({
    example: 'password123',
    minLength: 8,
    writeOnly: true,
    description:
      'New plaintext password. When provided, passwordConfirmation is required and must match. Omitted fields keep the existing password.',
  })
  @ValidateIf(
    (o: UpdateUserDto) =>
      o.password !== undefined || o.passwordConfirmation !== undefined,
  )
  @IsString()
  @MinLength(8)
  password?: string;

  @ApiPropertyOptional({
    example: 'password123',
    minLength: 8,
    writeOnly: true,
    description: 'Required when password is provided; must match password',
  })
  @ValidateIf(
    (o: UpdateUserDto) =>
      o.password !== undefined || o.passwordConfirmation !== undefined,
  )
  @IsString()
  @MinLength(8)
  @ValidateBy({
    name: 'matchPassword',
    validator: {
      validate: (value: string, args: ValidationArguments) =>
        value === (args.object as UpdateUserDto).password,
      defaultMessage: () => 'password confirmation must match password',
    },
  })
  passwordConfirmation?: string;

  @ApiPropertyOptional({
    example: 'manager',
    description: 'User role',
  })
  @IsOptional()
  @IsString()
  role?: string;
}
