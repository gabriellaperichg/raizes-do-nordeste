import { Injectable } from "@nestjs/common";
import { PaymentsRepository } from "../infrasctructure/payments.repository";
import { OrdersService } from "../../orders/application/order.service";
import { Status as PaymentStatus, Method } from "../domain/payments.entity";
import { Status as OrderStatus } from "../../orders/domain/orders.entity";

@Injectable()
export class PaymentsService {
    constructor(
        private readonly paymentsRepository: PaymentsRepository,
        private readonly ordersService: OrdersService,
    ) {}

    async processPayment(order_id: number, method: Method) {
        const approved = Math.random() > 0.2;

        const payment = await this.paymentsRepository.create({
            order_id,
            method,
            status: approved ? PaymentStatus.APPROVED : PaymentStatus.REJECTED,
        });

        const newOrderStatus = approved ? OrderStatus.PAID : OrderStatus.CANCELLED;
        await this.ordersService.updateStatus(order_id, newOrderStatus);

        return payment;
    }
}