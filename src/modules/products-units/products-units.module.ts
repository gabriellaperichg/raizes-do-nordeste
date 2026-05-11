import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsUnitsRepository } from './infrasctructure/products-units.repository';
import { ProductsUnitsService } from './application/products-units.service';
import { ProductUnitController } from './products-units.controller';
import { ProductUnit } from './domain/products-units.entity';

@Module({
    controllers: [ProductUnitController],
    imports: [TypeOrmModule.forFeature([ProductUnit])],
    providers: [ProductsUnitsRepository, ProductsUnitsService],
    exports: [ProductsUnitsRepository, ProductsUnitsService]
})
export class ProductsUnitsModule {}