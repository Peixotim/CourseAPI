import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class UsersCreateDTO {
  @ApiProperty({
    description: 'The full name of the user.',
    example: 'Pedro Peixoto',
    maxLength: 255,
  })
  @IsString({ message: 'Name must be a text string.' })
  @IsNotEmpty({ message: 'Name is required.' })
  @MaxLength(255, {
    message: 'Name is too long. Maximum length is 255 characters.',
  })
  name: string;

  @ApiProperty({
    description: 'The user email address. Must be unique.',
    example: 'pedro.peixoto@example.com',
    maxLength: 255,
  })
  @IsEmail({}, { message: 'Please provide a valid email address.' })
  @IsNotEmpty({ message: 'Email is required.' })
  @MaxLength(255, {
    message: 'Email is too long. Maximum length is 255 characters.',
  })
  mail: string;

  @ApiProperty({
    description: 'The password for the account.',
    example: 'StrongP@ssw0rd!',
    minLength: 6,
    maxLength: 255,
  })
  @IsString({ message: 'Password must be a text string.' })
  @IsNotEmpty({ message: 'Password is required.' })
  @MinLength(6, { message: 'Password must be at least 6 characters long.' })
  @MaxLength(255, { message: 'Password is too long.' })
  password: string;
}
