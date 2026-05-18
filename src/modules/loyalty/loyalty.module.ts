import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { LoyaltyHistory } from "./domain/loyalty.entity";
import { LoyaltyRepository } from "./infrastructure/loyalty.repository";
import { LoyaltyService } from "./application/loyalty.service";
import { LoyaltyController } from "./loyalty.controller";
import { UsersModule } from "../users/users.module";

@Module({
    controllers: [LoyaltyController],
    imports: [TypeOrmModule.forFeature([LoyaltyHistory]), UsersModule],
    providers: [LoyaltyRepository, LoyaltyService],
    exports: [LoyaltyRepository, LoyaltyService]
})
export class LoyaltyModule {}