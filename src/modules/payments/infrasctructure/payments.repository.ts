import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Payment } from "../domain/payments.entity";

@Injectable()
export class PaymentsRepository {
    constructor(
        @InjectRepository(Payment)
        private readonly paymentRepository: Repository<Payment>
    ) {}

    async create(payment: Partial<Payment>): Promise<Payment> {
        const newPayment = this.paymentRepository.create(payment);
        return this.paymentRepository.save(newPayment);
    }

    async findByOrder(order_id: number): Promise<Payment | null> {
        return this.paymentRepository.findOne({ where: { order_id } });
    }
}