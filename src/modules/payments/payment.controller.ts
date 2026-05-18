import { Controller, Post, Body } from '@nestjs/common';
import { Method } from './domain/payments.entity';
import { PaymentsService } from './application/payment.service';

@Controller('payments')
export class PaymentsController {
    constructor(private readonly paymentsService: PaymentsService) {}

    @Post()
    create(@Body() body: { order_id: number, method: Method }) {
        return this.paymentsService.processPayment(body.order_id, body.method);
    }
}