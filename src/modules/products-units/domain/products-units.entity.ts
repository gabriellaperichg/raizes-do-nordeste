import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, JoinColumn } from 'typeorm';
import { Unit } from "../../units/domain/unit.entity";
import { Product } from "../../products/domain/products.entity";

@Entity('products_units')
export class ProductUnit {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Unit)
    @JoinColumn({ name: 'unit_id'})
    unit: Unit;

    @Column()
    unit_id: number;

    @ManyToOne(() => Product)
    @JoinColumn({ name: 'product_id'})
    product: Product;

    @Column()
    product_id: number;

    @Column()
    qtd: number;

    @Column()
    price: number;
}