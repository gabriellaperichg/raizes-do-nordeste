import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { OrdersRepository } from "./infrasctructure/orders.repository";
import { OrdersService } from "./application/order.service";
import { Order } from "./domain/orders.entity";
import { OrdersController } from "./order.controller";
import { OrderItem } from "./domain/order-items.entity";
import { ProductsUnitsModule } from "../products-units/products-units.module";

@Module({
    controllers: [OrdersController],
    imports: [TypeOrmModule.forFeature([Order, OrderItem]), ProductsUnitsModule],
    providers: [OrdersRepository, OrdersService],
    exports: [OrdersRepository, OrdersService]
})
export class OrderModule {}