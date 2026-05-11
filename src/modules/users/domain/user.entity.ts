import  { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Exclude } from 'class-transformer';

export enum UserRole {
    CLIENT = 'client',
    EMPLOYEE = 'employee',
    MANAGER = 'manager',
    ADMIN = 'admin',
}

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ unique: true })
    cpf: string;

    @Column({ unique: true })
    email: string;

    @Column({ type: 'enum', enum: UserRole, default: UserRole.CLIENT })
    role: UserRole;


    @Column({ default: 0 })
    score: number;

    @Column()
    @Exclude()
    password_hash: string;

    @CreateDateColumn()
    created_at: Date;
}