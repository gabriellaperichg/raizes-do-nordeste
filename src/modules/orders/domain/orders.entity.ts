import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn, UpdateDateColumn } from "typeorm";
import { User } from "src/modules/users/domain/user.entity";
import { Unit } from "src/modules/units/domain/unit.entity";

export enum Status {
    WAITING_PAYMENT = 'waiting_payment',
    PAID = 'paid',
    IN_PRODUCTION = 'in_production',
    READY = 'ready',
    DELIVERED = 'delivered',
    CANCELLED = 'cancelled'
}

export enum Channel {
    TOTEM = 'totem',
    WEB = 'web',
    APP = 'app',
    BALCONY = 'balcony'
}

@Entity('orders')
export class Order {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'user_id'})
    user: User;

    @Column()
    user_id: number;

    @ManyToOne(() => Unit)
    @JoinColumn({ name: 'unit_id'})
    unit: Unit;

    @Column()
    unit_id: number;

    @Column({ type: 'enum', enum: Status })
    status: Status;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    modified_at: Date;

    @Column()
    price: number;

    @Column({ type: 'enum', enum: Channel })
    channel: Channel;
}