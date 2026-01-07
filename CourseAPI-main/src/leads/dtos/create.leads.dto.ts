import {
  IsEmail,
  IsNotEmpty,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateLead {
  @ApiProperty({
    description: 'The full name of the lead.',
    example: 'Pedro Peixoto',
    minLength: 3,
    maxLength: 80,
  })
  @IsString({ message: 'Name must be a text string.' })
  @IsNotEmpty({ message: 'Name is required.' })
  @MinLength(3, { message: 'Name must be at least 3 characters long.' })
  @MaxLength(80, { message: 'Name must be at most 80 characters long.' })
  name: string;

  @ApiProperty({
    description: 'The contact phone number (including formatting characters).',
    example: '+55 (31) 9 7361-3727',
    maxLength: 18,
  })
  @IsString({ message: 'Phone number must be a text string.' })
  @MaxLength(18, {
    message: 'Phone number is too long. Maximum length is 18 characters.',
  })
  @IsNotEmpty({ message: 'Phone is required.' })
  number: string;

  @ApiPropertyOptional({
    description: 'The email address of the lead. This field is optional.',
    example: 'pedro.peixoto@example.com',
    maxLength: 254,
  })
  @IsEmail({}, { message: 'Please provide a valid email address.' })
  @MaxLength(254, {
    message: 'Email is too long. Maximum length is 254 characters.',
  })
  mail?: string;

  @ApiProperty({
    description: 'The unique UUID of the Enterprise associated with this lead.',
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid',
  })
  @IsNotEmpty({ message: 'Enterprise ID is required.' })
  @IsUUID('4', { message: 'Enterprise ID must be a valid UUID.' })
  enterpriseId: string;
}
