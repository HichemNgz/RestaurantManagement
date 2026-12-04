import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ErrorResponseDto {
  @ApiProperty({ example: 400, description: 'HTTP status code' })
  statusCode: number;

  @ApiProperty({
    description: 'Error message or list of validation messages',
    oneOf: [
      { type: 'string', example: 'User with id abc not found' },
      {
        type: 'array',
        items: { type: 'string' },
        example: ['email must be an email', 'password must be longer than or equal to 8 characters'],
      },
    ],
  })
  message: string | string[];

  @ApiPropertyOptional({
    example: 'Bad Request',
    description: 'HTTP error name',
  })
  error?: string;
}
