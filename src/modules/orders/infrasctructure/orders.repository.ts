import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Order } from "../domain/orders.entity";
import { OrderItem } from "../domain/order-items.entity";

@Injectable()
export class OrdersRepository {
    constructor(
        @InjectRepository(Order)
        private readonly orderRepository: Repository<Order>,
        @InjectRepository(OrderItem)
        private readonly orderItemRepository: Repository<OrderItem>,
    ) {}

    async createOrder(order: Partial<Order>): Promise<Order> {
        const newOrder = this.orderRepository.create(order);
        return this.orderRepository.save(newOrder);
    }

    async createOrderItem(item: Partial<OrderItem>): Promise<OrderItem> {
        const newItem = this.orderItemRepository.create(item);
        return this.orderItemRepository.save(newItem);
    }

    async findById(id: number): Promise<Order | null> {
        return this.orderRepository.findOne({ where: { id } });
    }

    async findByUnit(unit_id: number): Promise<Order[]> {
        return this.orderRepository.find({ where: { unit_id } });
    }

    async updateStatus(order: Order): Promise<Order> {
        return this.orderRepository.save(order);
    }
}