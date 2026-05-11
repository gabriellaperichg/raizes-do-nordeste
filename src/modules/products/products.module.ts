import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsRepository } from './infrasctructure/products.repository';
import { ProductService } from './application/products.service';
import { Product } from './domain/products.entity';
import { ProductController } from './products.controller';

@Module({
    controllers: [ProductController],
    imports: [TypeOrmModule.forFeature([Product])],
    providers: [ProductsRepository, ProductService],
    exports: [ProductsRepository, ProductService]
})
export class ProductsModule {}