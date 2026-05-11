import { Controller, Post, Get, UseGuards, Body, Param } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ProductService } from './application/products.service';

@Controller('products')
export class ProductController {
    constructor(private readonly productService: ProductService) {}

    @Post()
    @UseGuards(JwtAuthGuard)
    create(@Body() body: {name: string, description: string, category: string}) {
        return this.productService.create({name: body.name, description: body.description, category: body.category});
    }

    @Get(':id')
    findById(@Param('id') id: number) {
        return this.productService.findById(id);
    }

    @Get()
    findAll() {
        return this.productService.findAll()
    }
}