import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiConflictResponse,
  ApiBody,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { EnterpriseService } from './enterprise.service';
import { CreateEnterpriseDTO } from './dtos/create.enterprise.dto';
import { EnterpriseResponseCreateDTO } from './dtos/response-create.dto';
import { ResponseEnterpriseDTO } from './dtos/enterprise-response.dto';
import {
  RequestUpdateEnterpriseDTO,
  UpdateEnterpriseDTO,
} from './dtos/update.enterprise.dto';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('Enterprises')
@Controller('enterprise')
export class EnterpriseController {
  constructor(private readonly enterpriseService: EnterpriseService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Create a new enterprise',
    description: 'Registers a new enterprise. CNPJ must be unique if provided.',
  })
  @ApiResponse({
    status: 201,
    description: 'The enterprise has been successfully created.',
    type: EnterpriseResponseCreateDTO,
  })
  @ApiBadRequestResponse({ description: 'Invalid input data.' })
  @ApiConflictResponse({ description: 'CNPJ already exists.' })
  public async create(
    @Body() request: CreateEnterpriseDTO,
  ): Promise<EnterpriseResponseCreateDTO> {
    const enterprise = await this.enterpriseService.create(request);
    return enterprise;
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'List all enterprises',
    description:
      'Returns a list of all registered enterprises and their leads.',
  })
  @ApiResponse({
    status: 200,
    description: 'List of enterprises retrieved successfully.',
    type: [ResponseEnterpriseDTO],
  })
  @ApiNotFoundResponse({ description: 'No enterprises found.' })
  public async getAll(): Promise<ResponseEnterpriseDTO[]> {
    return await this.enterpriseService.getAllEnterprises();
  }

  @Get('cnpj/:cnpj')
  @ApiOperation({
    summary: 'Find enterprise by CNPJ',
    description: 'Searches for a specific enterprise using its CNPJ.',
  })
  @ApiParam({
    name: 'cnpj',
    description: 'The CNPJ to search for',
    example: '12345678000199',
  })
  @ApiResponse({
    status: 200,
    description: 'Enterprise found.',
    type: ResponseEnterpriseDTO,
  })
  @ApiNotFoundResponse({ description: 'Enterprise not found.' })
  public async findByCnpj(
    @Param('cnpj') cnpj: string,
  ): Promise<ResponseEnterpriseDTO> {
    return await this.enterpriseService.findByCnpj(cnpj);
  }

  @Get(':uuid')
  @ApiOperation({
    summary: 'Find enterprise by UUID',
    description: 'Searches for a specific enterprise using its unique UUID.',
  })
  @ApiParam({
    name: 'uuid',
    description: 'The UUID of the enterprise',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Enterprise found.',
    type: ResponseEnterpriseDTO,
  })
  @ApiNotFoundResponse({ description: 'Enterprise not found.' })
  public async findByUuid(
    @Param('uuid') uuid: string,
  ): Promise<ResponseEnterpriseDTO> {
    return await this.enterpriseService.findByUuid(uuid);
  }

  @Patch(':uuid/status')
  @ApiOperation({
    summary: 'Update enterprise status',
    description: 'Activates or deactivates an enterprise.',
  })
  @ApiParam({ name: 'uuid', description: 'The UUID of the enterprise' })
  @ApiBody({ type: RequestUpdateEnterpriseDTO })
  @ApiResponse({
    status: 200,
    description: 'Status updated successfully.',
    type: UpdateEnterpriseDTO,
  })
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiBadRequestResponse({ description: 'Status is already the same.' })
  @ApiNotFoundResponse({ description: 'Enterprise not found.' })
  public async updateStatus(
    @Param('uuid') uuid: string,
    @Body() body: RequestUpdateEnterpriseDTO,
  ): Promise<UpdateEnterpriseDTO> {
    return await this.enterpriseService.updateStatus(uuid, body.isActive);
  }
}
