import { Controller, Post, Get, Body, Param, UseGuards } from "@nestjs/common";
import { LoyaltyService } from "./application/loyalty.service";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";

@Controller('loyalty')
export class LoyaltyController {
    constructor(private readonly loyaltyService: LoyaltyService) {}

    @Post('accumulate')
    @UseGuards(JwtAuthGuard)
    accumulate(@Body() body: { user_id: number, points: number }) {
        return this.loyaltyService.accumulate(body.user_id, body.points);
    }

    @Post('redeem')
    @UseGuards(JwtAuthGuard)
    redeem(@Body() body: { user_id: number, points: number }) {
        return this.loyaltyService.redeem(body.user_id, body.points);
    }

    @Get(':user_id/history')
    @UseGuards(JwtAuthGuard)
    getHistory(@Param('user_id') user_id: number) {
        return this.loyaltyService.getHistory(user_id);
    }
}