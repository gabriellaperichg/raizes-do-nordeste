import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('units')
export  class Unit {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    city: string;

    @Column()
    state: string;
}