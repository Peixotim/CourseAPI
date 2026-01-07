import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class LoginDTO {
  @ApiProperty({
    description: 'The user registered email address.',
    example: 'pedro.peixoto@example.com',
    format: 'email',
    maxLength: 255,
  })
  @IsNotEmpty({ message: 'Email is required.' })
  @IsEmail({}, { message: 'Please provide a valid email address.' })
  @MaxLength(255, {
    message: 'Email is too long. Maximum length is 255 characters.',
  })
  mail: string;

  @ApiProperty({
    description: 'The user password.',
    example: 'StrongP@ssw0rd!',
    maxLength: 255,
  })
  @IsNotEmpty({ message: 'Password is required.' })
  @IsString({ message: 'Password must be a text string.' })
  @MaxLength(255, { message: 'Password is too long.' })
  password: string;
}
