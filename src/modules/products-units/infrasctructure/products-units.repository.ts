import { Inject, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ProductUnit } from "../domain/products-units.entity";

@Injectable()
export class ProductsUnitsRepository {
    constructor(@InjectRepository(ProductUnit) private readonly repository: Repository<ProductUnit>) {}

    // adiciona um produto a uma unidade
    async create(products_units: Partial<ProductUnit>): Promise<ProductUnit> {
        const newProductUnit = this.repository.create(products_units);
        return this.repository.save(newProductUnit);
    }

    // lista produtos de uma unidade específica
    async findByUnit(unit_id: number): Promise<ProductUnit[]> {
        return this.repository.find({ where: { unit_id }});
    }

    // lista um registro específico por unidade e produto
    async findOne(unit_id: number, product_id: number): Promise<ProductUnit | null> {
        return this.repository.findOne({ where: { unit_id, product_id } });
    }

    // atualiza a quantidade em estoque
    async updateStock(productUnit: ProductUnit): Promise<ProductUnit> {
        return this.repository.save(productUnit);
    }
}