import { Injectable, NotFoundException } from "@nestjs/common";
import { ProductsUnitsRepository } from "../infrasctructure/products-units.repository";
import { ProductUnit } from "../domain/products-units.entity";

@Injectable()
export class ProductsUnitsService {
    constructor(private readonly productsUnitsRepository: ProductsUnitsRepository) {}

    async create(products_units: Partial<ProductUnit>) {
        return this.productsUnitsRepository.create(products_units);
    }

    async findByUnit(unit_id: number) {
        return this.productsUnitsRepository.findByUnit(unit_id);
    }

    async findOne(unit_id: number, product_id: number) {
        return this.productsUnitsRepository.findOne(unit_id, product_id);
    }

    async updateStock(unit_id: number, product_id: number, qtd: number) {
        const productUnit = await this.productsUnitsRepository.findOne(unit_id, product_id);

        if (!productUnit) {
            throw new NotFoundException('Produto naõ encontrado nesta unidade');
        }

        productUnit.qtd = qtd;

        return this.productsUnitsRepository.updateStock(productUnit);
    }
}