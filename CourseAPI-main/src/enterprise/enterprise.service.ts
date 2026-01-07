import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EnterpriseEntity } from './models/enterprise.model';
import { CreateEnterpriseDTO } from './dtos/create.enterprise.dto';
import { ResponseEnterpriseDTO } from './dtos/enterprise-response.dto';
import { EnterpriseResponseCreateDTO } from './dtos/response-create.dto';
import { UpdateEnterpriseDTO } from './dtos/update.enterprise.dto';

@Injectable()
export class EnterpriseService {
  private readonly logger = new Logger(EnterpriseService.name);

  constructor(
    @InjectRepository(EnterpriseEntity)
    private readonly enterpriseRepository: Repository<EnterpriseEntity>,
  ) {}

  public async create(
    request: CreateEnterpriseDTO,
  ): Promise<EnterpriseResponseCreateDTO> {
    if (!request) {
      throw new BadRequestException('Request payload cannot be empty.');
    }

    if (request.cnpj) {
      const existingEnterprise = await this.enterpriseRepository.findOne({
        where: { cnpj: request.cnpj },
      });

      if (existingEnterprise) {
        throw new ConflictException(
          `An enterprise with CNPJ '${request.cnpj}' is already registered.`,
        );
      }
    }

    try {
      const newEnterprise = this.enterpriseRepository.create({ ...request });
      const savedEnterprise =
        await this.enterpriseRepository.save(newEnterprise);

      this.logger.log(
        `Enterprise created successfully: ${savedEnterprise.uuid}`,
      );

      return { ...savedEnterprise };
    } catch (error) {
      this.logger.error(
        `Failed to create enterprise. Name: ${request.name}`,
        (error as Error).stack,
      );

      throw new InternalServerErrorException(
        'An unexpected error occurred while registering the enterprise. Please try again later.',
      );
    }
  }

  public async findByUuid(uuid: string): Promise<ResponseEnterpriseDTO> {
    const enterprise = await this.enterpriseRepository.findOne({
      where: { uuid },
      relations: ['leads'],
    });

    if (!enterprise) {
      throw new NotFoundException(`Enterprise with UUID '${uuid}' not found.`);
    }

    return this.mapToResponseDTO(enterprise);
  }

  public async findByCnpj(cnpj: string): Promise<ResponseEnterpriseDTO> {
    const enterprise = await this.enterpriseRepository.findOne({
      where: { cnpj },
      relations: ['leads'],
    });

    if (!enterprise) {
      throw new NotFoundException(`Enterprise with CNPJ '${cnpj}' not found.`);
    }

    return this.mapToResponseDTO(enterprise);
  }

  public async getAllEnterprises(): Promise<ResponseEnterpriseDTO[]> {
    try {
      const enterprises = await this.enterpriseRepository.find({
        relations: ['leads'],
      });

      if (!enterprises || enterprises.length === 0) {
        throw new NotFoundException('No registered enterprises found.');
      }

      return enterprises.map((enterprise) => this.mapToResponseDTO(enterprise));
    } catch (error) {
      if (error instanceof NotFoundException) throw error;

      this.logger.error(
        'Failed to retrieve enterprises',
        (error as Error).stack,
      );
      throw new InternalServerErrorException(
        'Could not fetch enterprises at this time.',
      );
    }
  }

  public async updateStatus(
    uuid: string,
    status: boolean,
  ): Promise<UpdateEnterpriseDTO> {
    const enterprise = await this.enterpriseRepository.findOne({
      where: { uuid },
    });

    if (!enterprise) {
      throw new NotFoundException(`Enterprise with UUID '${uuid}' not found.`);
    }

    if (enterprise.isActive === status) {
      const statusText = status ? 'active' : 'inactive';
      throw new BadRequestException(
        `The enterprise is already ${statusText}. No status change required.`,
      );
    }

    try {
      enterprise.isActive = status;
      const updatedEnterprise =
        await this.enterpriseRepository.save(enterprise);

      this.logger.log(
        `Enterprise status updated. UUID: ${uuid}, New Status: ${status}`,
      );

      return { ...updatedEnterprise };
    } catch (error) {
      this.logger.error(
        `Failed to update status for enterprise ${uuid}`,
        (error as Error).stack,
      );
      throw new InternalServerErrorException(
        'An unexpected error occurred while updating the enterprise status.',
      );
    }
  }

  private mapToResponseDTO(entity: EnterpriseEntity): ResponseEnterpriseDTO {
    return {
      ...entity,
      leads:
        entity.leads?.map((lead) => ({
          ...lead,
          enterpriseId: entity.uuid,
        })) || [],
    };
  }
}
