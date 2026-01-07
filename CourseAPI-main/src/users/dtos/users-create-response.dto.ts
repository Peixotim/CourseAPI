import { ApiProperty } from '@nestjs/swagger';

export class ResponseUsersDTO {
  @ApiProperty({
    description: 'The unique identifier of the user.',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id?: string;

  @ApiProperty({
    description: 'The full name of the user.',
    example: 'Pedro Peixoto',
  })
  name: string;

  @ApiProperty({
    description: 'The user email address.',
    example: 'pedro.peixoto@example.com',
  })
  mail: string;

  @ApiProperty({
    description: 'Timestamp when the user was created.',
    example: '2023-10-25T14:30:00.000Z',
  })
  createdAt: Date;
}
