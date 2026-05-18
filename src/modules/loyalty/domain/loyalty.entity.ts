import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../../users/domain/user.entity";

export enum LoyaltyType {
    ACCUMULATE = 'accumulate',
    REDEEM = 'redeem'
}

@Entity('loyalty_history')
export class LoyaltyHistory {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column()
    user_id: number;

    @Column()
    points: number;

    @Column({ type: 'enum', enum: LoyaltyType })
    type: LoyaltyType;

    @CreateDateColumn()
    created_at: Date;
}