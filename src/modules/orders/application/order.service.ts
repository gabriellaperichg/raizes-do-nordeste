import { Injectable, NotFoundException, ConflictException } from "@nestjs/common";
import { OrdersRepository } from "../infrasctructure/orders.repository";
import { ProductsUnitsService } from "../../products-units/application/products-units.service";
import { Status } from "../domain/orders.entity";

@Injectable()
export class OrdersService {
    constructor(
        private readonly ordersRepository: OrdersRepository,
        private readonly productsUnitsService: ProductsUnitsService,
    ) {}

    async createOrder(user_id: number, unit_id: number, channel: string, items: { product_id: number, qtd: number }[]) {
        let total = 0;

        for (const item of items) {
            const productUnit = await this.productsUnitsService.findOne(unit_id, item.product_id);

            if (!productUnit) throw new NotFoundException('Produto não encontrado nesta unidade');
            if (productUnit.qtd < item.qtd) throw new ConflictException('Estoque insuficiente');

            total += productUnit.price * item.qtd;
        }

        const order = await this.ordersRepository.createOrder({ user_id, unit_id, channel, price: total, status: Status.WAITING_PAYMENT } as any);

    for (const item of items) {
        const productUnit = await this.productsUnitsService.findOne(unit_id, item.product_id);
        if (!productUnit) continue;
        await this.ordersRepository.createOrderItem({ order_id: order.id, product_id: item.product_id, qtd: item.qtd, unity_price: productUnit.price });
        await this.productsUnitsService.updateStock(unit_id, item.product_id, productUnit.qtd - item.qtd);
    }

        return order;
    }

    async updateStatus(id: number, status: Status) {
        const order = await this.ordersRepository.findById(id);
        if (!order) throw new NotFoundException('Pedido não encontrado');
        order.status = status;
        return this.ordersRepository.updateStatus(order);
    }

    async findById(id: number) {
        return this.ordersRepository.findById(id);
    }

    async findByUnit(unit_id: number) {
        return this.ordersRepository.findByUnit(unit_id);
    }
}