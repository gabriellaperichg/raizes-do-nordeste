import { Order } from 'src/modules/orders/domain/orders.entity';
import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn, UpdateDateColumn } from 'typeorm';

export enum Status {
    APPROVED = 'approved',
    REJECTED = 'rejected'
}

export enum Method {
    CREDIT = 'credit',
    MONEY = 'money',
    PIX = 'pix',
    DEBIT = 'debit'
}

@Entity('payments')
export class Payment {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Order)
    @JoinColumn({ name: 'order_id' })
    order: Order;

    @Column()
    order_id: number;

    @Column({ type: 'enum', enum: Status })
    status: Status;

    @Column({ type: 'enum', enum: Method })
    method: Method;

    @CreateDateColumn()
    created_at: Date;
}