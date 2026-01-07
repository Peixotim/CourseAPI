import { EnterpriseEntity } from 'src/enterprise/models/enterprise.model';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'leads' })
export class LeadsEntity {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column({ type: 'varchar', nullable: false })
  name: string;

  @Column({ type: 'varchar', nullable: false })
  number: string;

  @Column({ type: 'varchar', nullable: true })
  mail: string;

  @ManyToOne(() => EnterpriseEntity, (enterprise) => enterprise.leads)
  enterprise: EnterpriseEntity;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updateAt: Date;
}
