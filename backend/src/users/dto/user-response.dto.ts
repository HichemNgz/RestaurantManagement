import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty({
    example: 'clx1a2b3c4d5e6f7g8h9i0j1',
    description: 'User unique identifier (cuid)',
  })
  id: string;

  @ApiProperty({
    example: 'admin@restaurant.com',
    description: 'User email address',
  })
  email: string;

  @ApiProperty({
    example: 'admin',
    description: 'User role',
  })
  role: string;

  @ApiProperty({
    example: '2026-12-02T14:33:48.000Z',
    description: 'Creation timestamp',
  })
  createdAt: Date;

  @ApiProperty({
    example: '2026-12-02T14:33:48.000Z',
    description: 'Last update timestamp',
  })
  updatedAt: Date;
}
