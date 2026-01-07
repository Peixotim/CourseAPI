import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiBearerAuth,
  ApiNotFoundResponse,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { LeadsService } from './leads.service';
import { CreateLead } from './dtos/create.leads.dto';
import { LeadsResponseDTO } from './dtos/response.leads.dto';
@ApiTags('Leads')
@Controller('leads')
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Post()
  @ApiOperation({
    summary: 'Register a new lead',
    description: 'Creates a new lead entry linked to an enterprise.',
  })
  @ApiResponse({
    status: 201,
    description: 'The lead has been successfully created.',
    type: LeadsResponseDTO,
  })
  public async create(@Body() request: CreateLead): Promise<LeadsResponseDTO> {
    return await this.leadsService.create(request);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'List all leads',
    description:
      'Returns a list of all registered leads. Requires authentication.',
  })
  @ApiResponse({
    status: 200,
    description: 'List of leads retrieved successfully.',
    type: [LeadsResponseDTO],
  })
  @ApiUnauthorizedResponse({
    description: 'Unauthorized. Token is missing or invalid.',
  })
  public async getAll(): Promise<LeadsResponseDTO[]> {
    return await this.leadsService.getAll();
  }

  @Get('/enterprise/:uuid')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'List leads by Enterprise',
    description:
      'Returns all leads associated with a specific Enterprise UUID.',
  })
  @ApiParam({
    name: 'uuid',
    description: 'The UUID of the Enterprise to filter leads.',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'List of leads for the enterprise found.',
    type: [LeadsResponseDTO], // Retorna Array
  })
  @ApiNotFoundResponse({
    description: 'Enterprise not found.',
  })
  @ApiUnauthorizedResponse({ description: 'Unauthorized.' })
  public async findByEnterprise(
    @Param('uuid') uuid: string,
  ): Promise<LeadsResponseDTO[]> {
    return await this.leadsService.findByEnterprise(uuid);
  }
}
