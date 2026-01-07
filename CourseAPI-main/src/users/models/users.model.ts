import { LoginHistory } from 'src/auth/entities/login-history.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class UsersEntity {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column({ type: 'varchar', nullable: false, length: 255 })
  name: string;

  @Column({ type: 'varchar', nullable: false, length: 254, unique: true })
  mail: string;

  @Column({ type: 'varchar', nullable: false, length: 255, select: false })
  password: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updateAt: Date;

  @Column({ type: 'boolean', nullable: true, default: true })
  isActive: boolean;

  @DeleteDateColumn()
  deletedAt: Date;

  @OneToMany(() => LoginHistory, (history) => history.user)
  loginHistories: LoginHistory[];
}
