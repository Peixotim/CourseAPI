import { Module } from '@nestjs/common';
import { EnterpriseService } from './enterprise.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EnterpriseEntity } from './models/enterprise.model';
import { EnterpriseController } from './enterprise.controller';

@Module({
  controllers: [EnterpriseController],
  imports: [TypeOrmModule.forFeature([EnterpriseEntity])],
  providers: [EnterpriseService],
  exports: [EnterpriseService],
})
export class EnterpriseModule {}
