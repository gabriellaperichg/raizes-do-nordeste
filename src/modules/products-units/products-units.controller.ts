import { Controller, Post, Get, Body, UseGuards, Param, Patch } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { ProductsUnitsService } from "./application/products-units.service";

@Controller('products_units')
export class ProductUnitController {
    constructor(private readonly productUnitService: ProductsUnitsService) {}

    @Post()
    @UseGuards(JwtAuthGuard)
    create(@Body() body: {unit_id: number, product_id:number, qtd: number, price: number}) {
        return this.productUnitService.create({ unit_id: body.unit_id, product_id: body.product_id, qtd: body.qtd, price: body.price })
    }

    @Get(':unit_id')
    findByUnit(@Param('unit_id') unit_id: number) {
        return this.productUnitService.findByUnit(unit_id);
    }

    @Get(':unit_id/:product_id')
    findOne(@Param('unit_id') unit_id: number, @Param('product_id') product_id:number) {
        return this.productUnitService.findOne(unit_id, product_id);
    }

    @Patch(':unit_id/:product_id/stock')
    updateStock(
        @Param('unit_id') unit_id: number,
        @Param('product_id') product_id: number,
        @Body() body: { qtd: number }
    ) {
        return this.productUnitService.updateStock(unit_id, product_id, body.qtd);
    }

}