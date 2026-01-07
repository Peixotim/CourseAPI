import {
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LeadsEntity } from './models/leads.model';
import { Repository } from 'typeorm';
import { CreateLead } from './dtos/create.leads.dto';
import { EnterpriseService } from 'src/enterprise/enterprise.service';
import { LeadsResponseDTO } from './dtos/response.leads.dto';

@Injectable()
export class LeadsService {
  constructor(
    @InjectRepository(LeadsEntity)
    private readonly leadsRepository: Repository<LeadsEntity>,
    private readonly enterpriseService: EnterpriseService,
  ) {}

  private readonly logger = new Logger(LeadsService.name);

  public async create(request: CreateLead): Promise<LeadsResponseDTO> {
    const enterprise = await this.enterpriseService.findByUuid(
      request.enterpriseId,
    );

    if (!enterprise) {
      throw new NotFoundException(
        `Enterprise with ID ${request.enterpriseId} not found.`,
      );
    }

    try {
      const newLead = this.leadsRepository.create({
        name: request.name,
        mail: request.mail,
        number: request.number,
        enterprise: enterprise,
      });

      const createLead = await this.leadsRepository.save(newLead);

      const response: LeadsResponseDTO = {
        ...createLead,
        enterpriseId: enterprise.uuid,
      };
      this.logger.log(`Lead created successfully: ${newLead.uuid}`);
      return response;
    } catch (error) {
      this.logger.error(
        `Failed to create lead for Enterprise ${request.enterpriseId}`,
        (error as Error).stack,
      );
      throw new InternalServerErrorException(
        'An unexpected error occurred while creating the lead. Please try again later.',
      );
    }
  }

  public async getAll(): Promise<LeadsResponseDTO[]> {
    const getAllLeads = await this.leadsRepository.find({
      relations: ['enterprise'],
    });

    if (!getAllLeads || getAllLeads.length === 0) {
      throw new NotFoundException(`No leads were found!`);
    }

    const response: LeadsResponseDTO[] = getAllLeads.map((lead) => ({
      ...lead,
      enterpriseId: lead.enterprise?.uuid,
    }));

    return response;
  }

  public async findByEnterprise(
    enterpriseId: string,
  ): Promise<LeadsResponseDTO[]> {
    const enterprise = await this.enterpriseService.findByUuid(enterpriseId);

    const leads = await this.leadsRepository.find({
      where: { enterprise: { uuid: enterprise.uuid } },
      relations: ['enterprise'],
    });

    const response: LeadsResponseDTO[] = leads.map((lead) => ({
      ...lead,
      enterpriseId: lead.enterprise.uuid,
    }));

    return response;
  }
}
