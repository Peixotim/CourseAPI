import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RequestUpdateEnterpriseDTO {
  @ApiProperty({ description: 'New status for the enterprise', example: true })
  @IsBoolean()
  @IsNotEmpty()
  isActive: boolean;
}

export class UpdateEnterpriseDTO {
  @ApiProperty({
    description: 'The legal name of the enterprise.',
    example: 'Tech Solutions Ltda',
    maxLength: 255,
  })
  @IsString({ message: 'Name must be a text string.' })
  @IsNotEmpty({ message: 'Name is required.' })
  @MaxLength(255, {
    message: 'Name is too long. Maximum length is 255 characters.',
  })
  name: string;

  @ApiPropertyOptional({
    description: 'The CNPJ (Brazilian Tax ID). This field is optional.',
    example: '12.345.678/0001-90',
    maxLength: 18,
  })
  @IsOptional()
  @IsString({ message: 'CNPJ must be a text string.' })
  @MaxLength(18, {
    message: 'CNPJ is too long. Maximum length is 18 characters.',
  })
  cnpj?: string;

  @ApiProperty({
    description: 'Status of the enterprise (active or inactive).',
    example: true,
    default: true,
  })
  @IsBoolean({ message: 'isActive must be a boolean value (true or false).' })
  @IsNotEmpty({ message: 'isActive status is required.' })
  isActive: boolean;
}
