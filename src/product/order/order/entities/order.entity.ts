import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  productedName: string;

  @Column()
  amount: number;

  @Column({ default: 'PENDING' })
  status: string;
}
