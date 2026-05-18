import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { OrdersRepository } from "./infrasctructure/orders.repository";
import { OrdersService } from "./application/order.service";
import { Order } from "./domain/orders.entity";
import { OrdersController } from "./order.controller";

@Module({
    controllers: [OrdersController],
    imports: [TypeOrmModule.forFeature([Order])],
    providers: [OrdersRepository, OrdersService],
    exports: [OrdersRepository, OrdersService]
})
export class OrderModule {}