import { Client } from 'src/product/crm/entities/crm.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

@Entity('interaction')
export class Interection {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  type: 'call' | 'email' | 'note' | 'meeting';

  @Column('text')
  content: string;

  @Column()
  createdBy: number; // User ID

  @ManyToOne(() => Client, (client) => client.interections)
  @JoinColumn({ name: 'clientId' })
  client: Client;

  @Column()
  createdAt: Date;
}
