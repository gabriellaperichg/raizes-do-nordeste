import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Product } from "../domain/products.entity";

@Injectable()
export class ProductsRepository {
    constructor(@InjectRepository(Product) private readonly repository: Repository<Product>) {}

    // cria produtos novos
    async create(product: Partial<Product>): Promise<Product> {
        const newProduct = this.repository.create(product);
        return this.repository.save(newProduct);
    }

    // procura por id
    async findById(id: number): Promise<Product | null> {
        return this.repository.findOne({ where: { id }});
    }

    // lista todos os produtos
    async findAll(): Promise<Product[]> {
        return this.repository.find()
    }
}