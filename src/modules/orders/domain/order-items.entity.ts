import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity('order_items')
export class OrderItem {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    order_id: number;

    @Column()
    product_id: number;

    @Column()
    qtd: number;

    @Column()
    unity_price: number;
}