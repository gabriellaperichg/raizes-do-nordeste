import { Controller, Post, Get, Body, UseGuards, Param } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UnitService } from './application/units.service';

@Controller('units')
export class UnitController {
    constructor(private readonly unitService: UnitService) {}

    @Post()
    @UseGuards(JwtAuthGuard)
    create(@Body() body: {city: string; state: string}) {
        return this.unitService.create({ city: body.city, state: body.state });
    }

    @Get()
    findAll() {
        return this.unitService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: number) {
        return this.unitService.findById(id);
    }
}