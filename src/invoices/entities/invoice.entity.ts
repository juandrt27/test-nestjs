import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';

@Entity({ name: 'invoices', schema: 'bill' })
export class Invoice {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('decimal', { precision: 15, scale: 2 })
  total: number;

  @Column('decimal', { precision: 15, scale: 2 })
  taxes: number;

  @Column({ type: 'varchar', length: 50 })
  consecutive: string;

  @Column({ type: 'varchar', length: 100 })
  commerce: string;

  @Column({ type: 'varchar', length: 100 })
  createdBy: string;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ type: 'varchar', length: 100, nullable: true })
  updatedBy: string;

  @UpdateDateColumn({ nullable: true })
  updatedAt: Date;

  @Column({ type: 'varchar', length: 100, nullable: true })
  deletedBy: string;

  @DeleteDateColumn({ nullable: true })
  deletedAt: Date;
}
