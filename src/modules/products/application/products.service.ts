import { Injectable } from "@nestjs/common";
import { ProductsRepository } from "../infrasctructure/products.repository";
import { Product } from "../domain/products.entity";

@Injectable()
export class ProductService {
    constructor(private readonly productsRepository: ProductsRepository) {}

    async create(product: Partial<Product>) {
        return this.productsRepository.create(product);
    }

    async findById(id: number) {
        return this.productsRepository.findById(id);
    }

    async findAll() {
        return this.productsRepository.findAll();
    }
}