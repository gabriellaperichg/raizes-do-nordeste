import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { PaymentsRepository } from "./infrasctructure/payments.repository";
import { PaymentsService } from "./application/payment.service";
import { Payment } from "./domain/payments.entity";
import { PaymentsController } from "./payment.controller";
import { OrderModule } from "../orders/orders.module";

@Module({
    controllers: [PaymentsController],
    imports: [TypeOrmModule.forFeature([Payment]), OrderModule],
    providers: [PaymentsRepository, PaymentsService],
    exports: [PaymentsRepository, PaymentsService]
})
export class PaymentModule {}