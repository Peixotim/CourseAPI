import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { LeadsResponseDTO } from 'src/leads/dtos/response.leads.dto';

export class ResponseEnterpriseDTO {
  @ApiProperty({
    description: 'The unique UUID of the enterprise.',
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid',
  })
  uuid: string;

  @ApiProperty({
    description: 'The legal name of the enterprise.',
    example: 'Tech Solutions Ltda',
  })
  name: string;

  @ApiPropertyOptional({
    description: 'The CNPJ (Tax ID). Can be null if not provided.',
    example: '12.345.678/0001-90',
  })
  cnpj?: string;

  @ApiProperty({
    description: 'Indicates if the enterprise is currently active.',
    example: true,
  })
  isActive: boolean;

  @ApiProperty({
    description: 'List of leads associated with this enterprise.',
    type: () => [LeadsResponseDTO],
    nullable: true,
  })
  leads: LeadsResponseDTO[];
}
