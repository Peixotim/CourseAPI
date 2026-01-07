import { ApiProperty } from '@nestjs/swagger';

export class UserPayloadDTO {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  id: string;

  @ApiProperty({ example: 'John Doe' })
  name: string;

  @ApiProperty({ example: 'john.doe@example.com' })
  mail: string;
}

export class LoginResponseDTO {
  @ApiProperty({
    description: 'JWT Access Token used to access protected routes.',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  access_token: string;

  @ApiProperty({
    description: 'User basic information.',
    type: UserPayloadDTO,
  })
  user: UserPayloadDTO;
}
