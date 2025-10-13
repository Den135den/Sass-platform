import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Deal } from 'src/product/deal/entities/deal.entity';
import { Interection } from 'src/product/interection/entities/interection.entity';

@Entity('client')
export class Client {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: null })
  name: string;

  @OneToMany(() => Deal, (deal) => deal.client)
  deals: Deal[];

  @OneToMany(() => Interection, (interaction) => interaction.client)
  interections: Interection[];
}
