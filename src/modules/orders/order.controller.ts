import { Controller, Post, Get, UseGuards, Body, Param, Patch} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { OrdersService } from './application/order.service';
import { Status } from './domain/orders.entity';

@Controller('orders')
export class OrdersController {
    constructor(private readonly orderService: OrdersService) {}

    @Post()
    @UseGuards(JwtAuthGuard)
    create(@Body() body: { user_id: number, unit_id: number, channel: string, items: { product_id: number, qtd: number }[]}) {
        return this.orderService.createOrder(body.user_id, body.unit_id, body.channel, body.items);
    }

    @Get(':unit_id')
    findByUnit(@Param('unit_id') unit_id: number) {
        return this.orderService.findByUnit(unit_id);
    }

    @Patch(':id/status')
    updateStatus(@Param('id') id: number, @Body() body: {status: Status}) {
        return this.orderService.updateStatus(id, body.status);
    }
}