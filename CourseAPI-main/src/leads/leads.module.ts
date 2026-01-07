import { Module } from '@nestjs/common';
import { LeadsService } from './leads.service';
import { LeadsController } from './leads.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LeadsEntity } from './models/leads.model';
import { EnterpriseModule } from 'src/enterprise/enterprise.module';

@Module({
  controllers: [LeadsController],
  providers: [LeadsService],
  imports: [TypeOrmModule.forFeature([LeadsEntity]), EnterpriseModule],
})
export class LeadsModule {}
