import { LeadsEntity } from 'src/leads/models/leads.model';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'enterprise' })
export class EnterpriseEntity {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column({ type: 'varchar', nullable: false })
  name: string;

  @Column({ type: 'varchar', nullable: true })
  cnpj: string;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @ManyToOne(() => LeadsEntity, (leads) => leads.enterprise)
  leads: LeadsEntity[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updateAt: Date;
}
